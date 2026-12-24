import React, { useState } from 'react';
import GarlandHeader from './GarlandHeader';

export default function Screen1Letter({ onOpen }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenClick = () => {
    if (isOpening) return;
    setIsOpening(true);
    onOpen();
  };

  return (
    <section className="screen screen-1" aria-label="Lá thư Giáng sinh">
      <GarlandHeader />

      {/* Decorative vintage hand-drawn corner illustrations */}
      <div className="s1-corner-decor s1-snow-left" aria-hidden="true">
        <svg viewBox="0 0 120 120" className="decor-svg">
          {/* Little vintage snowman */}
          <ellipse cx="60" cy="105" rx="34" ry="8" fill="#E9DAC0" opacity="0.7" />
          <circle cx="60" cy="84" r="21" fill="#FBF5E8" stroke="#7D5B3C" strokeWidth="2" />
          <circle cx="60" cy="54" r="15" fill="#FBF5E8" stroke="#7D5B3C" strokeWidth="2" />
          {/* Scarf */}
          <path d="M 46 65 Q 60 72 74 65" fill="none" stroke="#8E302E" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M 67 66 L 73 82" fill="none" stroke="#8E302E" strokeWidth="4.5" strokeLinecap="round" />
          {/* Beanie hat */}
          <path d="M 46 45 C 48 31, 72 31, 74 45 Z" fill="#8E302E" stroke="#6D2220" strokeWidth="1.8" />
          <rect x="44" y="42" width="32" height="6" rx="3" fill="#EFE2C8" stroke="#7D5B3C" strokeWidth="1.5" />
          <circle cx="60" cy="30" r="4" fill="#EFE2C8" stroke="#7D5B3C" strokeWidth="1.4" />
          {/* Face */}
          <circle cx="55" cy="52" r="1.7" fill="#4A3222" />
          <circle cx="65" cy="52" r="1.7" fill="#4A3222" />
          <polygon points="60,55 68,57 60,59" fill="#C97C46" />
          <circle cx="51" cy="57" r="2.5" fill="#D57A6E" opacity="0.5" />
          <circle cx="69" cy="57" r="2.5" fill="#D57A6E" opacity="0.5" />
          {/* Buttons */}
          <circle cx="60" cy="79" r="1.8" fill="#5E4229" />
          <circle cx="60" cy="88" r="1.8" fill="#5E4229" />
        </svg>
      </div>

      <div className="s1-corner-decor s1-gifts-right" aria-hidden="true">
        <svg viewBox="0 0 150 125" className="decor-svg">
          {/* Small pine tree */}
          <path d="M 118 22 L 96 58 L 106 58 L 91 80 L 103 80 L 86 105 L 150 105 L 133 80 L 145 80 L 130 58 L 140 58 Z" fill="#40563D" stroke="#2F422D" strokeWidth="1.8" strokeLinejoin="round" />
          <rect x="113" y="105" width="10" height="10" fill="#7D5B3C" />
          {/* Green gift */}
          <rect x="44" y="72" width="40" height="38" rx="3" fill="#40563D" stroke="#2F422D" strokeWidth="1.8" />
          <rect x="61" y="72" width="6" height="38" fill="#8E302E" />
          <rect x="44" y="88" width="40" height="6" fill="#8E302E" />
          <path d="M 64 72 C 55 60, 48 68, 60 72 M 64 72 C 73 60, 80 68, 68 72" fill="none" stroke="#8E302E" strokeWidth="2.4" strokeLinecap="round" />
          {/* Red gift */}
          <rect x="12" y="85" width="28" height="25" rx="2.5" fill="#8E302E" stroke="#6D2220" strokeWidth="1.8" />
          <rect x="23" y="85" width="5" height="25" fill="#C9A46A" />
          <rect x="12" y="95" width="28" height="5" fill="#C9A46A" />
          <path d="M 25 85 C 18 76, 14 82, 23 85 M 25 85 C 32 76, 36 82, 27 85" fill="none" stroke="#C9A46A" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>

      {/* Main Centered Envelope Stage */}
      <div className="s1-stage">
        {/* Scattered stars & snowflakes around envelope */}
        <span className="sparkle-star st-1" aria-hidden="true">✦</span>
        <span className="sparkle-star st-2" aria-hidden="true">❄</span>
        <span className="sparkle-star st-3" aria-hidden="true">✧</span>
        <span className="sparkle-star st-4" aria-hidden="true">❄</span>
        <span className="sparkle-star st-5" aria-hidden="true">✦</span>

        <button
          type="button"
          onClick={handleOpenClick}
          className={`envelope-button ${isOpening ? 'is-opening' : ''}`}
          aria-label="Mở lá thư Giáng sinh của bạn"
        >
          <div className="vintage-envelope">
            {/* Striped airmail/Christmas border */}
            <div className="envelope-striped-frame">
              <div className="envelope-paper-body">
                {/* Peeking letter card inside when opening */}
                <div className="peeking-letter-card" aria-hidden="true">
                  <span className="peeking-heart">♥</span>
                  <span className="peeking-line" />
                  <span className="peeking-line short" />
                </div>

                {/* Envelope creases */}
                <svg viewBox="0 0 420 270" className="envelope-folds-svg" aria-hidden="true">
                  {/* Bottom & side fold shadows */}
                  <polygon points="0,270 210,130 420,270" fill="#F2E4CA" stroke="#C7AD84" strokeWidth="1.4" />
                  <polygon points="0,0 165,140 0,270" fill="#F6EAD3" stroke="#C7AD84" strokeWidth="1.4" />
                  <polygon points="420,0 255,140 420,270" fill="#F6EAD3" stroke="#C7AD84" strokeWidth="1.4" />
                  {/* Subtle postage / handwritten corner hint */}
                  <text x="24" y="238" fill="#A77C55" fontSize="13" fontFamily="'Patrick Hand', cursive" opacity="0.88">
                    Từ phương Nam, gửi trọn yêu thương ❄
                  </text>
                </svg>

                {/* Top Flap that rotates open */}
                <div className="envelope-flap">
                  <svg viewBox="0 0 420 165" className="envelope-flap-svg" aria-hidden="true">
                    <path
                      d="M 2 2 L 418 2 L 222 152 Q 210 161 198 152 Z"
                      fill="#FBF2DF"
                      stroke="#B99A6B"
                      strokeWidth="1.8"
                    />
                  </svg>
                </div>

                {/* Holly & Wax Seal */}
                <div className={`wax-seal-wrap ${isOpening ? 'is-melting' : ''}`} aria-hidden="true">
                  <svg viewBox="0 0 110 110" className="wax-seal-svg">
                    {/* Holly leaves behind seal */}
                    <g transform="translate(56, 22)">
                      <path d="M 0 16 C -14 4, -8 -14, 8 -14 C 6 -2, 12 4, 0 16 Z" fill="#40563D" stroke="#2F422D" strokeWidth="1.4" />
                      <path d="M 4 18 C 18 14, 30 0, 22 -12 C 12 -4, 6 6, 4 18 Z" fill="#5B7356" stroke="#2F422D" strokeWidth="1.4" />
                      <circle cx="2" cy="14" r="4" fill="#8E302E" stroke="#6D2220" strokeWidth="1" />
                      <circle cx="9" cy="17" r="3.5" fill="#A13B38" stroke="#6D2220" strokeWidth="1" />
                    </g>
                    {/* Organic wax puddle */}
                    <path
                      d="M 55 24 C 72 23, 86 35, 86 54 C 87 72, 74 87, 55 86 C 36 87, 23 73, 24 55 C 23 36, 37 24, 55 24 Z"
                      fill="#8E302E"
                      stroke="#6D2220"
                      strokeWidth="2"
                    />
                    <circle cx="55" cy="55" r="23" fill="#9B3735" stroke="#752422" strokeWidth="1.6" />
                    {/* Embossed Pine Tree inside Wax Seal */}
                    <path
                      d="M 55 39 L 45 52 L 50 52 L 43 62 L 50 62 L 42 70 L 68 70 L 60 62 L 67 62 L 60 52 L 65 52 Z"
                      fill="#C9A46A"
                      opacity="0.92"
                    />
                    <rect x="53" y="70" width="4" height="4" fill="#C9A46A" opacity="0.92" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </button>

        <div className="s1-copy">
          <h1 className="s1-title">Giáng sinh team SI Seller</h1>
          <p className="s1-subtitle">Một điều bất ngờ nhỏ đang chờ bạn mở ra...</p>

          <div className="vintage-divider" aria-hidden="true">
            <span className="divider-line" />
            <span className="divider-bow">🎀</span>
            <span className="divider-line" />
          </div>

          <button
            type="button"
            onClick={handleOpenClick}
            disabled={isOpening}
            className="btn-vintage-burgundy s1-cta"
          >
            <span>{isOpening ? 'ĐANG MỞ THƯ...' : 'MỞ THƯ NGAY'}</span>
            <span className="btn-sparkle" aria-hidden="true">✦</span>
          </button>
        </div>
      </div>
    </section>
  );
}
