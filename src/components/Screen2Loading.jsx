import React, { useEffect, useState } from 'react';
import GarlandHeader from './GarlandHeader';

const LOADING_ICONS = [
  { src: '/assets/icon-house.png', alt: 'Gingerbread house', delay: '0s' },
  { src: '/assets/icon-bow.png', alt: 'Burgundy bow', delay: '0.18s' },
  { src: '/assets/icon-gingerbread.png', alt: 'Gingerbread cookie', delay: '0.32s' },
  { src: '/assets/icon-tree.png', alt: 'Christmas tree', delay: '0.45s' },
  { src: '/assets/icon-candycane.png', alt: 'Candy cane', delay: '0.6s' },
  { src: '/assets/icon-gift.png', alt: 'Christmas gift', delay: '0.75s' },
  { src: '/assets/icon-cocoa.png', alt: 'Warm cocoa mug', delay: '0.9s' },
];

export default function Screen2Loading({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  useEffect(() => {
    const durationMs = 3400;
    const startTime = performance.now();
    let frameId = null;
    let finishTimer = null;

    const tick = (now) => {
      const elapsed = now - startTime;
      const ratio = Math.min(1, elapsed / durationMs);
      // Smooth ease-in-out curve
      const eased = ratio < 0.5 ? 2 * ratio * ratio : 1 - Math.pow(-2 * ratio + 2, 2) / 2;
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        frameId = window.requestAnimationFrame(tick);
      } else {
        setProgress(100);
        setIsFadingOut(true);
        finishTimer = window.setTimeout(() => {
          onComplete();
        }, 420);
      }
    };

    frameId = window.requestAnimationFrame(tick);

    return () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      if (finishTimer) window.clearTimeout(finishTimer);
    };
  }, [onComplete]);

  return (
    <section
      className={`screen screen-2 ${isFadingOut ? 'is-fading-out' : ''}`}
      aria-label="Đang chuẩn bị món quà Giáng sinh"
    >
      <GarlandHeader />

      <div className="s2-center">
        {/* Sparkling ornaments around the loading illustration */}
        <span className="s2-twinkle tw-1" aria-hidden="true">✦</span>
        <span className="s2-twinkle tw-2" aria-hidden="true">♥</span>
        <span className="s2-twinkle tw-3" aria-hidden="true">✧</span>
        <span className="s2-twinkle tw-4" aria-hidden="true">❄</span>
        <span className="s2-twinkle tw-5" aria-hidden="true">✦</span>

        {/* Extracted watercolor icons matching the reference loading illustration */}
        <div className="loading-icons-row" aria-hidden="true">
          {LOADING_ICONS.map((icon) => (
            <img
              key={icon.src}
              src={icon.src}
              alt=""
              className="loading-icon-item"
              style={{ animationDelay: icon.delay }}
              draggable={false}
            />
          ))}
        </div>

        {/* Candy-cane striped pill progress bar */}
        <div
          className="candy-progress-track"
          role="progressbar"
          aria-valuenow={progress}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Đang tải bất ngờ Giáng sinh"
        >
          <div
            className="candy-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="loading-caption-row">
          <span className="pine-sprig-left" aria-hidden="true">🌿</span>
          <p className="loading-caption-text">
            Đang chuẩn bị món quà Giáng sinh cho bạn...
          </p>
          <span className="pine-sprig-right" aria-hidden="true">🌿</span>
        </div>

        <div className="loading-percent-row">
          <span className="loading-percent">{progress}%</span>
        </div>
      </div>
    </section>
  );
}
