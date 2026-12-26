'use client';

import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function MapEmbed({ location }: { location: string }) {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  const isDark = mounted && theme === 'dark';

  return (
    <iframe
      title="Adama Science and Technology University Location Map"
      src="https://maps.google.com/maps?q=Adama%20Science%20and%20Technology%20University&t=&z=15&ie=UTF8&iwloc=&output=embed"
      className="absolute inset-0 w-full h-full border-0 opacity-90 hover:opacity-100 transition-all duration-500"
      style={isDark ? { filter: 'invert(1) hue-rotate(180deg) contrast(1.2)', opacity: 0.85 } : {}}
      allowFullScreen={false}
      loading="lazy"
    />
  );
}
