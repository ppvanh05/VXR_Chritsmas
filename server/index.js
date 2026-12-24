import express from 'express';
import multer from 'multer';
import path from 'node:path';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT_DIR, 'data');
const UPLOAD_DIR = path.join(DATA_DIR, 'uploads');
const DIST_DIR = path.join(ROOT_DIR, 'dist');

fs.mkdirSync(DATA_DIR, { recursive: true });
fs.mkdirSync(UPLOAD_DIR, { recursive: true });

const db = new DatabaseSync(path.join(DATA_DIR, 'wishes.db'));
db.exec(`
  CREATE TABLE IF NOT EXISTS wishes (
    id TEXT PRIMARY KEY,
    sender_name TEXT NOT NULL,
    message TEXT NOT NULL,
    image_url TEXT,
    envelope_style INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL
  )
`);

// Seed cozy initial team wishes if database is empty
const countRow = db.prepare('SELECT COUNT(*) AS count FROM wishes').get();
if (countRow.count === 0) {
  const starterWishes = [
    {
      id: 'starter-1',
      sender_name: 'Từ Miền Nam ❤️',
      message:
        'Gửi thật nhiều nắng ấm phương Nam ra ngoài Bắc dịp Giáng sinh này! Chúc cả team mình luôn vui vẻ, bình an, deadline nhẹ nhàng và lúc nào cũng đầy ắp tiếng cười bên nhau.',
      image_url: null,
      envelope_style: 0,
      created_at: '2026-12-20T09:00:00.000Z',
    },
    {
      id: 'starter-2',
      sender_name: 'Team Miền Bắc ✨',
      message:
        'Ngoài Bắc trời đang se lạnh nhưng nhận được tấm thiệp từ miền Nam thấy ấm lòng quá trời! Chúc mọi người một mùa Giáng sinh an lành và năm mới thật bùng nổ nhé!',
      image_url: null,
      envelope_style: 1,
      created_at: '2026-12-21T10:30:00.000Z',
    },
    {
      id: 'starter-3',
      sender_name: 'Chú Lùn Bí Mật 🎄',
      message:
        'Chúc team SI Seller đáng mến luôn có những tách cacao nóng hổi, khăn ấm áp, không bao giờ gặp bug ngoài production và thật nhiều kỷ niệm ngọt ngào mùa lễ hội này!',
      image_url: null,
      envelope_style: 2,
      created_at: '2026-12-22T14:15:00.000Z',
    },
    {
      id: 'starter-4',
      sender_name: 'Tuần Lộc Nhỏ 🦌',
      message:
        'Cảm ơn mọi người vì đã luôn hỗ trợ, chia sẻ và đồng hành cùng nhau suốt một năm vừa qua. Chúc mừng Giáng sinh đến team tuyệt vời nhất!',
      image_url: null,
      envelope_style: 0,
      created_at: '2026-12-23T08:45:00.000Z',
    },
  ];

  const insertStmt = db.prepare(`
    INSERT INTO wishes (id, sender_name, message, image_url, envelope_style, created_at)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  for (const w of starterWishes) {
    insertStmt.run(w.id, w.sender_name, w.message, w.image_url, w.envelope_style, w.created_at);
  }
}

const ALLOWED_MIME = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
]);

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOAD_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase() || '.png';
    const safeExt = ['.jpg', '.jpeg', '.png', '.webp', '.gif'].includes(ext) ? ext : '.png';
    cb(null, `wish-${Date.now()}-${crypto.randomBytes(4).toString('hex')}${safeExt}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_MIME.has(file.mimetype)) {
      cb(new Error('Vui lòng chọn ảnh định dạng PNG, JPG, WEBP hoặc GIF (tối đa 5MB).'));
      return;
    }
    cb(null, true);
  },
});

const app = express();
app.use(express.json({ limit: '1mb' }));
app.use('/uploads', express.static(UPLOAD_DIR, { maxAge: '7d' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, storage: 'sqlite' });
});

app.get('/api/wishes', (_req, res) => {
  try {
    const rows = db
      .prepare(
        'SELECT id, sender_name, message, image_url, envelope_style, created_at FROM wishes ORDER BY created_at ASC'
      )
      .all();
    res.json({ wishes: rows });
  } catch (err) {
    console.error('Failed to fetch wishes:', err);
    res.status(500).json({ error: 'Không thể tải danh sách lời chúc Giáng sinh.' });
  }
});

app.post('/api/wishes', (req, res) => {
  upload.single('image')(req, res, (uploadErr) => {
    if (uploadErr) {
      const msg =
        uploadErr instanceof multer.MulterError && uploadErr.code === 'LIMIT_FILE_SIZE'
          ? 'Dung lượng ảnh tối đa là 5MB.'
          : uploadErr.message || 'Tải ảnh lên thất bại.';
      return res.status(400).json({ error: msg });
    }

    const senderName = typeof req.body?.sender_name === 'string' ? req.body.sender_name.trim() : '';
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

    if (!senderName) {
      if (req.file) fs.unlink(req.file.path, () => {});
      return res.status(400).json({ error: 'Vui lòng nhập tên của bạn.' });
    }
    if (senderName.length > 60) {
      if (req.file) fs.unlink(req.file.path, () => {});
      return res.status(400).json({ error: 'Tên không được vượt quá 60 ký tự.' });
    }
    if (!message) {
      if (req.file) fs.unlink(req.file.path, () => {});
      return res.status(400).json({ error: 'Vui lòng viết lời chúc Giáng sinh.' });
    }
    if (message.length > 1000) {
      if (req.file) fs.unlink(req.file.path, () => {});
      return res.status(400).json({ error: 'Nội dung lời chúc không được vượt quá 1000 ký tự.' });
    }

    const id = `wish-${crypto.randomUUID()}`;
    const imageUrl = req.file ? `/uploads/${req.file.filename}` : null;
    const envelopeStyle = Math.floor(Math.random() * 3);
    const createdAt = new Date().toISOString();

    try {
      db.prepare(
        `INSERT INTO wishes (id, sender_name, message, image_url, envelope_style, created_at)
         VALUES (?, ?, ?, ?, ?, ?)`
      ).run(id, senderName, message, imageUrl, envelopeStyle, createdAt);

      const created = {
        id,
        sender_name: senderName,
        message,
        image_url: imageUrl,
        envelope_style: envelopeStyle,
        created_at: createdAt,
      };
      return res.status(201).json({ wish: created });
    } catch (err) {
      if (req.file) fs.unlink(req.file.path, () => {});
      console.error('Failed to save wish:', err);
      return res.status(500).json({ error: 'Không thể lưu lời chúc Giáng sinh của bạn.' });
    }
  });
});

// Serve built frontend in production
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR));
  app.get('*', (_req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'));
  });
}

const PORT = Number(process.env.PORT) || 3001;
app.listen(PORT, () => {
  console.log(`Christmas wish server running on http://localhost:${PORT}`);
});
