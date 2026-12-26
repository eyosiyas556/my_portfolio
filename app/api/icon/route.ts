import { NextResponse } from 'next/server';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { prisma } from '@/lib/prisma';

const MIME_BY_EXT: Record<string, string> = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
};

async function fallbackSvgResponse() {
  const svgPath = path.join(process.cwd(), 'public', 'icon.svg');
  const svg = await readFile(svgPath);
  return new NextResponse(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=300, must-revalidate',
    },
  });
}

export async function GET() {
  try {
    const profile = await prisma.profile.findFirst({
      select: { profile_image_url: true },
    });

    const imageUrl = profile?.profile_image_url;
    if (!imageUrl) {
      return await fallbackSvgResponse();
    }

    if (imageUrl.startsWith('http://') || imageUrl.startsWith('https://')) {
      const res = await fetch(imageUrl, { signal: AbortSignal.timeout(5000) });
      if (!res.ok) return await fallbackSvgResponse();
      const buffer = await res.arrayBuffer();
      const contentType = res.headers.get('content-type') || 'image/png';
      return new NextResponse(buffer, {
        headers: {
          'Content-Type': contentType,
          'Cache-Control': 'public, max-age=300, must-revalidate',
        },
      });
    }

    if (imageUrl.startsWith('/')) {
      const publicDir = path.resolve(process.cwd(), 'public');
      const filePath = path.resolve(publicDir, imageUrl.replace(/^\/+/, ''));
      if (!filePath.startsWith(publicDir + path.sep)) {
        return await fallbackSvgResponse();
      }
      const data = await readFile(filePath);
      const ext = path.extname(filePath).toLowerCase();
      return new NextResponse(data, {
        headers: {
          'Content-Type': MIME_BY_EXT[ext] || 'image/png',
          'Cache-Control': 'public, max-age=300, must-revalidate',
        },
      });
    }

    return await fallbackSvgResponse();
  } catch (error) {
    console.error('Icon route fallback triggered:', error);
    return await fallbackSvgResponse();
  }
}
