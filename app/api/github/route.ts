import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { fetchGitHubContributions } from '@/lib/github';

export async function GET() {
  try {
    const profile = await prisma.profile.findFirst({
      select: { github_url: true },
    });

    const data = await fetchGitHubContributions(profile?.github_url, true);
    if (!data) {
      return NextResponse.json({ error: 'GitHub profile URL not configured' }, { status: 404 });
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('GitHub API route error:', error);
    return NextResponse.json({ error: 'Failed to refresh GitHub contributions' }, { status: 500 });
  }
}
