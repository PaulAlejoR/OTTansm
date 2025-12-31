'use client';

import { useCallback, useEffect, useState, RefObject } from 'react';

export const useVideoPIP = (videoRef: RefObject<HTMLVideoElement | null>) => {
  const [isPip, setIsPip] = useState(false);

  const enterPip = useCallback(async () => {
    const video = videoRef.current;
    if (!video || !('pictureInPictureEnabled' in document)) return;
    try {
      await video.requestPictureInPicture();
      setIsPip(true);
    } catch (err) {
      console.error('Enter PiP failed', err);
    }
  }, [videoRef]);

  const exitPip = useCallback(async () => {
    if (document.pictureInPictureElement) {
      try {
        await document.exitPictureInPicture();
        setIsPip(false);
      } catch (err) {
        console.error('Exit PiP failed', err);
      }
    }
  }, []);

  useEffect(() => {
    const onChange = () => setIsPip(Boolean(document.pictureInPictureElement));
    document.addEventListener('enterpictureinpicture', onChange);
    document.addEventListener('leavepictureinpicture', onChange);
    return () => {
      document.removeEventListener('enterpictureinpicture', onChange);
      document.removeEventListener('leavepictureinpicture', onChange);
    };
  }, []);

  return { isPip, enterPip, exitPip };
};
