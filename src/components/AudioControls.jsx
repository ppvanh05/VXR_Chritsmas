import React, { useEffect, useState } from 'react';
import { Music, Volume2, VolumeX } from 'lucide-react';
import { christmasAudio } from '../audio/christmasAudio';

export default function AudioControls() {
  const [audioState, setAudioState] = useState({
    isPlaying: christmasAudio.isPlaying,
    sfxEnabled: christmasAudio.sfxEnabled,
  });

  useEffect(() => {
    return christmasAudio.subscribe(setAudioState);
  }, []);

  return (
    <div className="audio-controls" role="region" aria-label="Điều khiển nhạc và âm thanh">
      <button
        type="button"
        onClick={() => christmasAudio.toggleMusic()}
        className={`audio-pill ${audioState.isPlaying ? 'is-playing' : ''}`}
        title={audioState.isPlaying ? 'Tạm dừng nhạc Giáng sinh' : 'Phát nhạc Giáng sinh'}
        aria-pressed={audioState.isPlaying}
      >
        <span className="music-note-icon" aria-hidden="true">
          <Music size={15} />
          {audioState.isPlaying && <span className="note-float">♪</span>}
        </span>
        <span className="audio-label">
          {audioState.isPlaying ? 'Đang phát nhạc' : 'Tắt nhạc'}
        </span>
        {audioState.isPlaying && (
          <span className="eq-bars" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
        )}
      </button>

      <button
        type="button"
        onClick={() => christmasAudio.toggleSfx()}
        className={`audio-pill sfx-pill ${audioState.sfxEnabled ? 'is-playing' : ''}`}
        title={audioState.sfxEnabled ? 'Tắt hiệu ứng âm thanh' : 'Bật hiệu ứng âm thanh'}
        aria-pressed={audioState.sfxEnabled}
      >
        {audioState.sfxEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}
        <span className="audio-label-sm">Hiệu ứng</span>
      </button>
    </div>
  );
}
