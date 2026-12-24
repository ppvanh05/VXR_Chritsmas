import React, { useEffect, useRef, useState } from 'react';
import { ImagePlus, Trash2, X } from 'lucide-react';
import { ALLOWED_IMAGE_TYPES, MAX_IMAGE_BYTES, validateWishInput } from '../services/wishesService';

export default function CreateWishModal({ isOpen, onClose, onSubmit }) {
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fileInputRef = useRef(null);
  const nameInputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setError('');
      window.setTimeout(() => nameInputRef.current?.focus(), 60);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape' && !isSubmitting) onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, isSubmitting, onClose]);

  useEffect(() => {
    return () => {
      if (imagePreview) URL.revokeObjectURL(imagePreview);
    };
  }, [imagePreview]);

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setError('Vui lòng chọn ảnh định dạng PNG, JPG, WEBP hoặc GIF.');
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      setError('Dung lượng ảnh tối đa là 5MB.');
      return;
    }

    setError('');
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
  };

  const clearImage = () => {
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErr = validateWishInput({ senderName, message, imageFile });
    if (validationErr) {
      setError(validationErr);
      return;
    }

    setError('');
    setIsSubmitting(true);
    try {
      await onSubmit({ senderName, message, imageFile });
      setSenderName('');
      setMessage('');
      clearImage();
    } catch (err) {
      setError(err?.message || 'Có lỗi xảy ra khi treo lời chúc. Bạn thử lại nhé.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="vintage-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-wish-title"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isSubmitting) onClose();
      }}
    >
      <div className="vintage-modal-card stationery-modal">
        <div className="modal-striped-trim" aria-hidden="true" />

        <button
          type="button"
          onClick={onClose}
          disabled={isSubmitting}
          className="modal-close-btn"
          aria-label="Đóng biểu mẫu viết lời chúc"
        >
          <X size={18} />
        </button>

        <div className="stationery-inner">
          <div className="stationery-header">
            <span className="stationery-badge" aria-hidden="true">❄ ✦ ❄</span>
            <h2 id="create-wish-title" className="stationery-title">
              Viết Lời Chúc Giáng Sinh
            </h2>
            <p className="stationery-subtitle">
              Phong thư của bạn sẽ được treo ngay lên cây thông để cả team cùng đọc.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="wish-form" noValidate>
            <div className="form-field">
              <label htmlFor="wish-sender-name" className="vintage-label">
                Tên của bạn <span className="required-star">*</span>
              </label>
              <input
                ref={nameInputRef}
                id="wish-sender-name"
                type="text"
                maxLength={60}
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="VD: Vân Anh (từ miền Nam)"
                className="vintage-input"
                disabled={isSubmitting}
              />
            </div>

            <div className="form-field">
              <div className="label-row">
                <label htmlFor="wish-message" className="vintage-label">
                  Lời chúc Giáng sinh của bạn <span className="required-star">*</span>
                </label>
                <span className="char-counter">{message.length}/1000</span>
              </div>
              <textarea
                id="wish-message"
                rows={4}
                maxLength={1000}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Viết một lời chúc ấm áp, kỷ niệm hoặc nhắn gửi yêu thương đến cả team..."
                className="vintage-textarea"
                disabled={isSubmitting}
              />
            </div>

            <div className="form-field">
              <span className="vintage-label">Đính kèm hình ảnh (Không bắt buộc)</span>
              {!imagePreview ? (
                <label className="vintage-upload-box">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/png,image/jpeg,image/webp,image/gif"
                    onChange={handleFileChange}
                    className="sr-only-input"
                    disabled={isSubmitting}
                  />
                  <ImagePlus size={20} className="upload-icon" />
                  <span className="upload-title">Thêm một bức ảnh kỷ niệm hoặc ảnh của team</span>
                  <span className="upload-hint">PNG, JPG, WEBP hoặc GIF • Tối đa 5MB</span>
                </label>
              ) : (
                <div className="upload-preview-wrap">
                  <img
                    src={imagePreview}
                    alt="Xem trước ảnh đính kèm"
                    className="upload-preview-img"
                  />
                  <button
                    type="button"
                    onClick={clearImage}
                    disabled={isSubmitting}
                    className="remove-image-btn"
                  >
                    <Trash2 size={14} />
                    <span>Xóa ảnh</span>
                  </button>
                </div>
              )}
            </div>

            {error && (
              <div className="form-error-banner" role="alert">
                {error}
              </div>
            )}

            <div className="form-actions">
              <button
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                className="btn-vintage-outline"
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-vintage-burgundy"
              >
                {isSubmitting ? 'ĐANG TREO LỜI CHÚC...' : 'TREO LỜI CHÚC'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
