import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Plus, RefreshCw } from 'lucide-react';
import GarlandHeader from './GarlandHeader';
import WishDetailModal from './WishDetailModal';
import CreateWishModal from './CreateWishModal';
import { MAIN_CHRISTMAS_LETTER } from '../config/mainLetter';

// Carefully positioned branch anchor points (% inside the tree container)
// All anchors sit on the visible upper & outer pine boughs so the Main Christmas Letter never covers them!
const TREE_BRANCH_SLOTS = [
  { x: 50, y: 22, tilt: -2 },
  { x: 40, y: 30, tilt: 3 },
  { x: 60, y: 30, tilt: -3 },
  { x: 33, y: 39, tilt: -2 },
  { x: 50, y: 38, tilt: 2 },
  { x: 67, y: 39, tilt: 3 },
  { x: 26, y: 48, tilt: 2 },
  { x: 42, y: 47, tilt: -3 },
  { x: 58, y: 47, tilt: 2 },
  { x: 74, y: 48, tilt: -2 },
  { x: 22, y: 56, tilt: -2 },
  { x: 78, y: 56, tilt: 2 },
  { x: 34, y: 55, tilt: 3 },
  { x: 66, y: 55, tilt: -3 },
  { x: 18, y: 63, tilt: 2 },
  { x: 82, y: 63, tilt: -2 },
  { x: 46, y: 33, tilt: -1 },
  { x: 54, y: 43, tilt: 2 },
];

const TWINKLE_LIGHTS = [
  { x: 49, y: 19, delay: '0s', size: 7 },
  { x: 43, y: 27, delay: '0.5s', size: 6 },
  { x: 57, y: 26, delay: '1.1s', size: 7 },
  { x: 37, y: 35, delay: '0.3s', size: 6 },
  { x: 51, y: 34, delay: '1.4s', size: 7 },
  { x: 64, y: 35, delay: '0.8s', size: 6 },
  { x: 31, y: 44, delay: '1.2s', size: 7 },
  { x: 46, y: 43, delay: '0.2s', size: 6 },
  { x: 60, y: 43, delay: '0.9s', size: 7 },
  { x: 70, y: 45, delay: '1.6s', size: 6 },
  { x: 25, y: 53, delay: '0.6s', size: 7 },
  { x: 39, y: 52, delay: '1.3s', size: 6 },
  { x: 62, y: 52, delay: '0.4s', size: 6 },
  { x: 75, y: 53, delay: '1.0s', size: 7 },
  { x: 21, y: 63, delay: '0.7s', size: 7 },
  { x: 79, y: 63, delay: '1.5s', size: 7 },
];

export default function Screen3Tree({
  wishes,
  isLoadingWishes,
  loadError,
  onRetryLoad,
  onCreateWish,
  onOpenWish,
  newlyAddedId,
  successToast,
}) {
  const [selectedWish, setSelectedWish] = useState(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isMainLetterMinimized, setIsMainLetterMinimized] = useState(false);

  const treeWishes = useMemo(() => wishes.slice(0, TREE_BRANCH_SLOTS.length), [wishes]);
  const overflowWishes = useMemo(() => wishes.slice(TREE_BRANCH_SLOTS.length), [wishes]);

  const handleOpenEnvelope = (wish) => {
    setSelectedWish(wish);
    onOpenWish?.(wish);
  };

  const handleCreateSubmit = async (payload) => {
    await onCreateWish(payload);
    setIsCreateOpen(false);
  };

  return (
    <section className="screen screen-3" aria-label="Cây thông Giáng sinh của team">
      <GarlandHeader />

      {/* Vintage Postcard Sub-header */}
      <header className="s3-header">
        <span className="s3-postmark">{MAIN_CHRISTMAS_LETTER.postmark}</span>
        <h1 className="s3-title">Cây Thông Điều Ước Của Team</h1>
        <p className="s3-subtitle">
          Nhấp vào bất kỳ phong thư nào trên cây thông để đọc lời chúc, hoặc tự viết lời chúc của bạn bên dưới nhé.
        </p>
      </header>

      {/* Success notification when a new wish is hung */}
      {successToast && (
        <div className="wish-success-toast" role="status" aria-live="polite">
          <span>✦</span>
          <span>{successToast}</span>
        </div>
      )}

      {/* Main Tree + Elves + Main Letter Stage */}
      <div className="tree-scene-wrapper">
        {/* Left 3 Team Elves (Original faces preserved from 1.png) */}
        <div className="team-elves-flank elves-left" aria-label="Các thành viên team bên trái">
          <img
            src="/assets/team-elves-left.png"
            alt="Bốn thành viên trong team hóa thân thành chú lùn Giáng sinh nắm tay nhau"
            className="team-elves-img"
            draggable={false}
          />
        </div>

        {/* Center Decorated Christmas Tree */}
        <div className="christmas-tree-stage">
          {/* Hand-crafted vintage watercolor-inspired Christmas tree SVG */}
          <svg
            viewBox="0 0 600 680"
            className="christmas-tree-svg"
            role="img"
            aria-label="Cây thông Giáng sinh cổ điển được trang trí"
          >
            <defs>
              <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFE69D" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#FFE69D" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="treeBough" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#4F694B" />
                <stop offset="100%" stopColor="#354B33" />
              </linearGradient>
              <linearGradient id="treeBoughDark" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#40563D" />
                <stop offset="100%" stopColor="#2B3D29" />
              </linearGradient>
            </defs>

            {/* Warm floor snow shadow */}
            <ellipse cx="300" cy="645" rx="225" ry="22" fill="#EADBC0" opacity="0.75" />

            {/* Tree Trunk */}
            <rect x="268" y="555" width="64" height="82" rx="6" fill="#7D5B3C" stroke="#5E4229" strokeWidth="2.5" />
            <path d="M 285 562 L 285 630 M 312 566 L 312 628" stroke="#5E4229" strokeWidth="1.6" opacity="0.45" />

            {/* Layer 5 (Bottom widest boughs) */}
            <path
              d="M 300 375 C 215 440, 115 510, 56 566 C 125 588, 210 578, 300 584 C 390 578, 475 588, 544 566 C 485 510, 385 440, 300 375 Z"
              fill="url(#treeBoughDark)"
              stroke="#2C3E2A"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />

            {/* Layer 4 */}
            <path
              d="M 300 288 C 228 350, 145 415, 90 475 C 155 496, 225 488, 300 494 C 375 488, 445 496, 510 475 C 455 415, 372 350, 300 288 Z"
              fill="url(#treeBough)"
              stroke="#2C3E2A"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />

            {/* Layer 3 */}
            <path
              d="M 300 210 C 238 265, 175 322, 130 380 C 185 398, 240 390, 300 395 C 360 390, 415 398, 470 380 C 425 322, 362 265, 300 210 Z"
              fill="url(#treeBoughDark)"
              stroke="#2C3E2A"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />

            {/* Layer 2 */}
            <path
              d="M 300 135 C 250 185, 200 238, 168 292 C 215 308, 255 300, 300 305 C 345 300, 385 308, 432 292 C 400 238, 350 185, 300 135 Z"
              fill="url(#treeBough)"
              stroke="#2C3E2A"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />

            {/* Layer 1 (Crown) */}
            <path
              d="M 300 72 C 266 116, 232 162, 206 208 C 238 222, 268 216, 300 220 C 332 216, 362 222, 394 208 C 368 162, 334 116, 300 72 Z"
              fill="url(#treeBoughDark)"
              stroke="#2C3E2A"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />

            {/* Gentle Snow Tufts on Branches */}
            <g fill="#FBF5E8" opacity="0.88">
              <path d="M 244 162 Q 262 152 280 165 Q 260 171 244 162 Z" />
              <path d="M 332 248 Q 354 238 376 254 Q 352 260 332 248 Z" />
              <path d="M 185 335 Q 208 324 232 340 Q 206 346 185 335 Z" />
              <path d="M 390 368 Q 418 358 446 374 Q 418 380 390 368 Z" />
              <path d="M 122 465 Q 152 452 178 470 Q 148 477 122 465 Z" />
              <path d="M 438 462 Q 466 452 492 468 Q 464 475 438 462 Z" />
            </g>

            {/* Golden Bead Garlands draped across tree */}
            <g fill="none" stroke="#C9A46A" strokeWidth="2.4" strokeDasharray="3 6" strokeLinecap="round" opacity="0.85">
              <path d="M 235 182 Q 300 206 365 182" />
              <path d="M 185 276 Q 300 315 415 276" />
              <path d="M 145 370 Q 300 416 455 370" />
              <path d="M 102 470 Q 300 520 498 470" />
            </g>

            {/* Decorative Baubles & Red Bows */}
            <g>
              {/* Red Bows */}
              <g transform="translate(300, 130)">
                <path d="M 0 0 C -12 -8 -18 0 -10 7 C -5 9 0 3 0 1 Z" fill="#8E302E" stroke="#6D2220" strokeWidth="1.2" />
                <path d="M 0 0 C 12 -8 18 0 10 7 C 5 9 0 3 0 1 Z" fill="#8E302E" stroke="#6D2220" strokeWidth="1.2" />
                <circle cx="0" cy="1" r="3" fill="#A13B38" />
              </g>
              <g transform="translate(226, 295)">
                <path d="M 0 0 C -14 -9 -20 0 -11 8 C -5 10 0 4 0 1 Z" fill="#8E302E" stroke="#6D2220" strokeWidth="1.2" />
                <path d="M 0 0 C 14 -9 20 0 11 8 C 5 10 0 4 0 1 Z" fill="#8E302E" stroke="#6D2220" strokeWidth="1.2" />
                <path d="M -2 2 L -8 16 M 2 2 L 8 16" stroke="#8E302E" strokeWidth="2.8" strokeLinecap="round" />
                <circle cx="0" cy="1" r="3.2" fill="#A13B38" />
              </g>
              <g transform="translate(382, 340)">
                <path d="M 0 0 C -14 -9 -20 0 -11 8 C -5 10 0 4 0 1 Z" fill="#8E302E" stroke="#6D2220" strokeWidth="1.2" />
                <path d="M 0 0 C 14 -9 20 0 11 8 C 5 10 0 4 0 1 Z" fill="#8E302E" stroke="#6D2220" strokeWidth="1.2" />
                <path d="M -2 2 L -8 16 M 2 2 L 8 16" stroke="#8E302E" strokeWidth="2.8" strokeLinecap="round" />
                <circle cx="0" cy="1" r="3.2" fill="#A13B38" />
              </g>

              {/* Vintage Baubles */}
              <circle cx="272" cy="168" r="7.5" fill="#8E302E" stroke="#6D2220" strokeWidth="1.4" />
              <circle cx="332" cy="192" r="7" fill="#C9A46A" stroke="#8B683B" strokeWidth="1.4" />
              <circle cx="255" cy="242" r="8" fill="#C9A46A" stroke="#8B683B" strokeWidth="1.4" />
              <circle cx="350" cy="272" r="8.5" fill="#8E302E" stroke="#6D2220" strokeWidth="1.4" />
              <circle cx="176" cy="364" r="9" fill="#8E302E" stroke="#6D2220" strokeWidth="1.4" />
              <circle cx="430" cy="378" r="8.5" fill="#C9A46A" stroke="#8B683B" strokeWidth="1.4" />
              <circle cx="148" cy="495" r="9" fill="#C9A46A" stroke="#8B683B" strokeWidth="1.4" />
              <circle cx="468" cy="500" r="9.5" fill="#8E302E" stroke="#6D2220" strokeWidth="1.4" />
            </g>

            {/* Presents tucked beneath the tree */}
            <g transform="translate(105, 576)">
              <rect x="0" y="14" width="44" height="36" rx="3" fill="#8E302E" stroke="#6D2220" strokeWidth="1.8" />
              <rect x="19" y="14" width="6" height="36" fill="#C9A46A" />
              <rect x="0" y="29" width="44" height="6" fill="#C9A46A" />
              <path d="M 22 14 C 13 4 9 10 20 14 M 22 14 C 31 4 35 10 24 14" fill="none" stroke="#C9A46A" strokeWidth="2.2" />
            </g>
            <g transform="translate(445, 572)">
              <rect x="0" y="14" width="48" height="38" rx="3" fill="#40563D" stroke="#2F422D" strokeWidth="1.8" />
              <rect x="21" y="14" width="6" height="38" fill="#8E302E" />
              <rect x="0" y="30" width="48" height="6" fill="#8E302E" />
              <path d="M 24 14 C 14 4 10 10 22 14 M 24 14 C 34 4 38 10 26 14" fill="none" stroke="#8E302E" strokeWidth="2.2" />
            </g>

            {/* Glowing Top Star */}
            <circle cx="300" cy="54" r="46" fill="url(#starGlow)" />
            <g transform="translate(300, 54)">
              <g className="tree-top-star">
                <polygon
                  points="0,-28 8,-10 27,-8 13,5 16,24 0,15 -16,24 -13,5 -27,-8 -8,-10"
                  fill="#C9A46A"
                  stroke="#8B683B"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <polygon
                  points="0,-19 5,-6 18,-5 9,4 11,16 0,10 -11,16 -9,4 -18,-5 -5,-6"
                  fill="#F7DF9C"
                  opacity="0.7"
                />
              </g>
            </g>
          </svg>

          {/* Twinkling Warm Fairy Lights Overlay */}
          <div className="twinkle-lights-layer" aria-hidden="true">
            {TWINKLE_LIGHTS.map((light, idx) => (
              <span
                key={idx}
                className="tree-fairy-light"
                style={{
                  left: `${light.x}%`,
                  top: `${light.y}%`,
                  width: `${light.size}px`,
                  height: `${light.size}px`,
                  animationDelay: light.delay,
                }}
              />
            ))}
          </div>

          {/* Hanging Wish Envelopes on the Tree */}
          <div className="hanging-wishes-layer">
            {treeWishes.map((wish, idx) => {
              const slot = TREE_BRANCH_SLOTS[idx];
              const isNew = wish.id === newlyAddedId;
              const styleVariant = wish.envelope_style ?? idx % 3;
              return (
                <button
                  key={wish.id}
                  type="button"
                  onClick={() => handleOpenEnvelope(wish)}
                  className={`hanging-envelope-btn variant-${styleVariant} ${isNew ? 'is-newly-hung' : ''}`}
                  style={{
                    left: `${slot.x}%`,
                    top: `${slot.y}%`,
                    '--base-tilt': `${slot.tilt}deg`,
                    animationDelay: `${(idx % 5) * 0.45}s`,
                  }}
                  title={`Đọc lời chúc Giáng sinh từ ${wish.sender_name}`}
                  aria-label={`Đọc lời chúc Giáng sinh từ ${wish.sender_name}`}
                >
                  <span className="hanging-twine" aria-hidden="true" />
                  <span className="mini-envelope">
                    <span className="mini-envelope-flap" aria-hidden="true" />
                    <span className="mini-heart-seal" aria-hidden="true">♥</span>
                    {wish.image_url && (
                      <span className="mini-photo-dot" title="Có ảnh đính kèm" aria-hidden="true" />
                    )}
                  </span>
                  <span className="hanging-sender-pill">{wish.sender_name}</span>
                </button>
              );
            })}
          </div>

          {/* Main Opened Christmas Letter centered at the front-bottom of the tree */}
          <div className={`main-letter-anchor ${isMainLetterMinimized ? 'is-minimized' : ''}`}>
            <div className="main-letter-envelope-wrap">
              <div className="main-letter-card">
                <button
                  type="button"
                  onClick={() => setIsMainLetterMinimized((prev) => !prev)}
                  className="letter-collapse-toggle"
                  aria-expanded={!isMainLetterMinimized}
                  title={isMainLetterMinimized ? 'Mở lá thư Giáng sinh chính' : 'Thu gọn lá thư để ngắm cây thông'}
                >
                  {isMainLetterMinimized ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                  <span>{isMainLetterMinimized ? 'Mở Thư Chính' : 'Thu Gọn Thư'}</span>
                </button>

                {/* Pine & star corner illustrations */}
                <span className="letter-corner-flora tl" aria-hidden="true">🌿✦</span>
                <span className="letter-corner-flora tr" aria-hidden="true">✦🌿</span>

                <h2 className="main-letter-heading">{MAIN_CHRISTMAS_LETTER.title}</h2>

                {!isMainLetterMinimized && (
                  <div className="main-letter-content">
                    {MAIN_CHRISTMAS_LETTER.paragraphs.map((para, i) => (
                      <p key={i} className="main-letter-paragraph">
                        {para}
                      </p>
                    ))}
                    <p className="main-letter-signature">{MAIN_CHRISTMAS_LETTER.signature}</p>
                  </div>
                )}
              </div>

              {/* Striped bottom envelope pocket hugging the letter */}
              <div className="main-envelope-pocket" aria-hidden="true">
                <div className="main-envelope-striped-edge" />
              </div>
            </div>
          </div>
        </div>

        {/* Right 3 Team Elves (Original faces preserved from 1.png) */}
        <div className="team-elves-flank elves-right" aria-label="Các thành viên team bên phải">
          <img
            src="/assets/team-elves-right.png"
            alt="Ba thành viên khác trong team hóa thân thành chú lùn Giáng sinh nắm tay nhau"
            className="team-elves-img"
            draggable={false}
          />
        </div>
      </div>

      {/* Loading / Error status for wishes */}
      {isLoadingWishes && (
        <p className="wishes-status-note">Đang tải những lời chúc trên cây thông...</p>
      )}
      {loadError && (
        <div className="wishes-error-note" role="alert">
          <span>{loadError}</span>
          <button type="button" onClick={onRetryLoad} className="retry-link-btn">
            <RefreshCw size={14} /> Thử lại
          </button>
        </div>
      )}

      {/* Overflow garland if team hangs more than 18 wishes */}
      {overflowWishes.length > 0 && (
        <div className="overflow-wishes-garland" aria-label="Danh sách thêm lời chúc">
          <p className="overflow-garland-label">Thêm Nhiều Lời Chúc Treo Quanh Cây Thông ✦</p>
          <div className="overflow-wishes-row">
            {overflowWishes.map((wish, idx) => (
              <button
                key={wish.id}
                type="button"
                onClick={() => handleOpenEnvelope(wish)}
                className={`overflow-envelope-card ${wish.id === newlyAddedId ? 'is-newly-hung' : ''}`}
              >
                <span className="mini-envelope">
                  <span className="mini-envelope-flap" aria-hidden="true" />
                  <span className="mini-heart-seal" aria-hidden="true">♥</span>
                </span>
                <span className="overflow-sender-name">
                  {wish.sender_name}
                  {idx >= 0 && wish.image_url ? ' 📷' : ''}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Prominent + CREATE A WISH CTA below the tree */}
      <div className="s3-cta-wrap">
        {successToast && (
          <div className="wish-inline-confirmation" role="status">
            <span>✦</span>
            <span>{successToast}</span>
          </div>
        )}
        <button
          type="button"
          onClick={() => setIsCreateOpen(true)}
          className="btn-vintage-burgundy create-wish-cta"
        >
          <Plus size={18} strokeWidth={2.5} />
          <span>VIẾT LỜI CHÚC</span>
        </button>
        <p className="wish-count-caption">
          {wishes.length} lời chúc đang treo trên cây thông của team
        </p>
      </div>

      {/* Modals */}
      <WishDetailModal wish={selectedWish} onClose={() => setSelectedWish(null)} />
      <CreateWishModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onSubmit={handleCreateSubmit}
      />
    </section>
  );
}
