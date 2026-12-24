import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL?.trim();
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

const useSupabase = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
const supabase = useSupabase ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

export function validateWishInput({ senderName, message, imageFile }) {
  const cleanName = (senderName || '').trim();
  const cleanMessage = (message || '').trim();

  if (!cleanName) {
    return 'Vui lòng nhập tên của bạn trước khi treo lời chúc.';
  }
  if (cleanName.length > 60) {
    return 'Tên không được vượt quá 60 ký tự.';
  }
  if (!cleanMessage) {
    return 'Vui lòng viết lời chúc Giáng sinh gửi đến team.';
  }
  if (cleanMessage.length > 1000) {
    return 'Nội dung lời chúc không được vượt quá 1000 ký tự.';
  }
  if (imageFile) {
    if (!ALLOWED_IMAGE_TYPES.includes(imageFile.type)) {
      return 'Vui lòng chọn ảnh định dạng PNG, JPG, WEBP hoặc GIF.';
    }
    if (imageFile.size > MAX_IMAGE_BYTES) {
      return 'Dung lượng ảnh tối đa là 5MB.';
    }
  }
  return null;
}

export async function fetchWishes() {
  if (useSupabase && supabase) {
    const { data, error } = await supabase
      .from('wishes')
      .select('id, sender_name, message, image_url, envelope_style, created_at')
      .order('created_at', { ascending: true });

    if (error) {
      throw new Error(error.message || 'Không thể tải danh sách lời chúc.');
    }
    return data || [];
  }

  const res = await fetch('/api/wishes', { cache: 'no-store' });
  const payload = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(payload.error || 'Không thể tải danh sách lời chúc.');
  }
  return payload.wishes || [];
}

export async function createWish({ senderName, message, imageFile }) {
  const validationError = validateWishInput({ senderName, message, imageFile });
  if (validationError) {
    throw new Error(validationError);
  }

  if (useSupabase && supabase) {
    let imageUrl = null;
    if (imageFile) {
      const ext = imageFile.name?.split('.').pop()?.toLowerCase() || 'png';
      const safeExt = ['jpg', 'jpeg', 'png', 'webp', 'gif'].includes(ext) ? ext : 'png';
      const filePath = `wishes/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${safeExt}`;

      const { error: uploadError } = await supabase.storage
        .from('wish-images')
        .upload(filePath, imageFile, { contentType: imageFile.type, upsert: false });

      if (uploadError) {
        throw new Error(uploadError.message || 'Không thể tải ảnh lên.');
      }
      const { data: publicUrlData } = supabase.storage.from('wish-images').getPublicUrl(filePath);
      imageUrl = publicUrlData?.publicUrl || null;
    }

    const { data, error } = await supabase
      .from('wishes')
      .insert([
        {
          sender_name: senderName.trim(),
          message: message.trim(),
          image_url: imageUrl,
          envelope_style: Math.floor(Math.random() * 3),
        },
      ])
      .select('id, sender_name, message, image_url, envelope_style, created_at')
      .single();

    if (error) {
      throw new Error(error.message || 'Không thể lưu lời chúc của bạn.');
    }
    return data;
  }

  const formData = new FormData();
  formData.append('sender_name', senderName.trim());
  formData.append('message', message.trim());
  if (imageFile) {
    formData.append('image', imageFile);
  }

  const res = await fetch('/api/wishes', {
    method: 'POST',
    body: formData,
  });
  const payload = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(payload.error || 'Không thể lưu lời chúc của bạn.');
  }
  return payload.wish;
}
