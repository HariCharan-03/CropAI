import { useEffect, useRef } from 'react';

const HlsVideo = ({ src, className = '', style = {}, ...props }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    let hls;
    const video = videoRef.current;
    if (!video) return;

    const loadVideo = async () => {
      if (video.canPlayType('application/vnd.apple.mpegurl')) {
        video.src = src;
      } else {
        const Hls = (await import('hls.js')).default;
        if (Hls.isSupported()) {
          hls = new Hls({ autoStartLoad: true, startLevel: -1 });
          hls.loadSource(src);
          hls.attachMedia(video);
        }
      }
    };

    loadVideo();
    return () => {
      if (hls) hls.destroy();
    };
  }, [src]);

  return (
    <video
      ref={videoRef}
      className={className}
      style={style}
      autoPlay
      loop
      muted
      playsInline
      {...props}
    />
  );
};

export default HlsVideo;
