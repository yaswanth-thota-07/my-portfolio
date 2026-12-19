import { useEffect, useRef } from 'react';
import './BackgroundVideo.css';

// Same background video as before — just played slower for a calmer feel.
const VIDEO_SRC = 'https://zxdefgavgwfxastwmmjm.supabase.co/storage/v1/object/public/assets/flux.mp4';
const PLAYBACK_RATE = 0.6;

export default function BackgroundVideo() {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const applyRate = () => {
      video.defaultPlaybackRate = PLAYBACK_RATE;
      video.playbackRate = PLAYBACK_RATE;
    };

    const sync = async () => {
      applyRate();
      if (reduceMotion.matches) {
        video.pause();
        return;
      }
      try {
        await video.play();
      } catch {
        /* autoplay blocked — the poster colour shows instead */
      }
    };

    video.addEventListener('loadedmetadata', applyRate);
    video.addEventListener('canplay', sync);
    reduceMotion.addEventListener('change', sync);
    sync();

    return () => {
      video.removeEventListener('loadedmetadata', applyRate);
      video.removeEventListener('canplay', sync);
      reduceMotion.removeEventListener('change', sync);
    };
  }, []);

  return (
    <div className="bg-video" aria-hidden="true">
      <video
        ref={videoRef}
        className="bg-video__element"
        src={VIDEO_SRC}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
      />
      <div className="bg-video__scrim" />
    </div>
  );
}
