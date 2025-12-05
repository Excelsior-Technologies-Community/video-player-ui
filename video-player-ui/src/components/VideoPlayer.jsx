import React, { useState, useRef } from "react";
import "./VideoPlayer.css";

export default function VideoPlayer() {
  const videoRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const togglePlay = () => {
    if (isPlaying) videoRef.current.pause();
    else videoRef.current.play();
    setIsPlaying(!isPlaying);
  };

  const updateProgress = () => {
    const current = videoRef.current.currentTime;
    const duration = videoRef.current.duration;
    setProgress((current / duration) * 100);
  };

  const seekVideo = (e) => {
    const value = e.target.value;
    const duration = videoRef.current.duration;
    videoRef.current.currentTime = (value / 100) * duration;
    setProgress(value);
  };

  return (
    <div className="player-wrapper">
      <h2 className="player-title">🎬 Video Player UI</h2>

      <div className="video-card">
        <video
          ref={videoRef}
          className="video-frame"
          onTimeUpdate={updateProgress}
        >
          <source 
            src="https://www.w3schools.com/html/mov_bbb.mp4"
            type="video/mp4"
          />
        </video>

        <div className="controls">
          <input
            type="range"
            min="0"
            max="100"
            value={progress}
            className="progress-bar"
            onChange={seekVideo}
          />

          <button className="play-btn" onClick={togglePlay}>
            {isPlaying ? "⏸ Pause" : "▶ Play"}
          </button>
        </div>
      </div>
    </div>
  );
}