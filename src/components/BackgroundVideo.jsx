import React, { useEffect, useRef } from 'react';
import Hls from 'hls.js';

export function BackgroundVideo({ src, className = '', poster, autoPlay = true, loop = true, muted = true }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    if (src.endsWith('.m3u8')) {
      if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = src;
      } else if (Hls.isSupported()) {
        const hls = new Hls();
        hls.loadSource(src);
        hls.attachMedia(video);

        return () => {
          hls.destroy();
        };
      }
    } else {
      video.src = src;
    }

    return undefined;
  }, [src]);

  return (
    <video
      ref={videoRef}
      className={className}
      autoPlay={autoPlay}
      loop={loop}
      muted={muted}
      playsInline
      poster={poster}
      preload="metadata"
    />
  );
}
