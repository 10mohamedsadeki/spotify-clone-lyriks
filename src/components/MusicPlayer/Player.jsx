/* eslint-disable jsx-a11y/media-has-caption */
import React, { useRef, useEffect, useState } from 'react';

const Player = ({
  activeSong,
  isPlaying,
  volume,
  seekTime,
  onEnded,
  onTimeUpdate,
  onLoadedData,
  repeat,
}) => {
  const ref = useRef(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [isReady, setIsReady] = useState(false);

  const songId = activeSong?.songId;


  useEffect(() => {
    if (!songId) return;
    const fetchPreview = async () => {
      try {
        const res = await fetch(`https://itunes.apple.com/lookup?id=${songId}`);
        const data = await res.json();
        const url = data.results?.[0]?.previewUrl;
        if (url) setPreviewUrl(url);
        console.log('🎧 Preview URL:', url);
      } catch (err) {
        console.error('Error fetching preview:', err);
      }
    };
    fetchPreview();
  }, [songId]);


  useEffect(() => {
    if (!ref.current || !previewUrl) return;
    setIsReady(false); 
    ref.current.load(); 
  }, [previewUrl]);


  useEffect(() => {
    if (ref.current) ref.current.volume = volume;
  }, [volume]);


  useEffect(() => {
    if (ref.current && seekTime >= 0) {
      ref.current.currentTime = seekTime;
    }
  }, [seekTime]);


  useEffect(() => {
    if (isReady && isPlaying && ref.current) {
      ref.current.play().catch((err) => console.warn('Play prevented:', err));
    } else if (ref.current && !isPlaying) {
      ref.current.pause();
    }
  }, [isPlaying, isReady]);

  
  const handleLoadedData = (e) => {
    setIsReady(true);
    if (isPlaying) {
      e.target.play().catch((err) => console.warn('Play prevented:', err));
    }
    if (onLoadedData) onLoadedData(e);
  };

  return (
    <audio
      ref={ref}
      src={previewUrl}
      loop={repeat}
      onEnded={onEnded}
      onTimeUpdate={onTimeUpdate}
      onLoadedData={handleLoadedData}
    />
  );
};

export default Player;
