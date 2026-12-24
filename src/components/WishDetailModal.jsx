import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export default function WishDetailModal({ wish, onClose }) {
  useEffect(() => {
    if (!wish) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [wish, onClose]);

  if (!wish) return null;

  const formattedDate = wish.created_at
    ? new Date(wish.created_at).toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      })
    : '24/12/2026';

  return (
    <div
      className="vintage-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wish-modal-sender"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="vintage-modal-card wish-reader-card">
        {/* Striped postcard top & bottom edge */}
        <div className="modal-striped-trim" aria-hidden="true" />

        <button
          type="button"
          onClick={onClose}
          className="modal-close-btn"
          aria-label="Đóng lá thư chúc mừng"
        >
          <X size={18} />
        </button>

        <div className="wish-reader-inner">
          {/* Corner pine & star accents */}
          <div className="letter-corner-tag" aria-hidden="true">
            <span>❄</span>
            <span>LỜI CHÚC GIÁNG SINH</span>
            <span>✦</span>
          </div>

          <h3 id="wish-modal-sender" className="wish-reader-heading">
            Gửi cả team thân yêu,
          </h3>

          <p className="wish-reader-body">{wish.message}</p>

          {wish.image_url && (
            <figure className="wish-polaroid-frame">
              <span className="polaroid-tape" aria-hidden="true" />
              <img
                src={wish.image_url}
                alt={`Kỷ niệm được chia sẻ bởi ${wish.sender_name}`}
                className="wish-attached-image"
              />
            </figure>
          )}

          <div className="wish-reader-footer">
            <div>
              <span className="wish-from-label">Gửi trọn thương mến,</span>
              <p className="wish-sender-signature">{wish.sender_name}</p>
            </div>
            <span className="wish-date-stamp">{formattedDate}</span>
          </div>

          <div className="wish-reader-actions">
            <button type="button" onClick={onClose} className="btn-vintage-outline">
              Quay lại cây thông
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
