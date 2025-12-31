'use client';

import { useState } from 'react';

type Quality = 'auto' | '1080p' | '720p' | '480p' | '360p';

export const useVideoQuality = () => {
  const [quality, setQuality] = useState<Quality>('auto');
  const qualities: Quality[] = ['auto', '1080p', '720p', '480p', '360p'];

  return { quality, qualities, setQuality };
};
