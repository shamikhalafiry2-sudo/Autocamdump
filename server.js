// server.js
const express = require('express');
const fs      = require('fs');
const path    = require('path');
const app     = express();

// استقبال الجسم كـ JSON بحد 50 ميغابايت (لـ base64)
app.use(express.json({ limit: '50mb' }));

// نقطة استقبال الصورة
app.post('/upload', (req, res) => {
  if (!req.body.image) {
    return res.status(400).json({ status: 'error', message: 'No image data' });
  }

  // إزالة بادئة base64
  const data = req.body.image.replace(/^data:image\/\w+;base64,/, '');
  const buffer = Buffer.from(data, 'base64');

  // تأكد من وجود مجلد الحفظ
  const dir = path.join(__dirname, 'captures');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir);

  // حفظ الصورة باسم تاريخ+وقت
  const filename = Date.now() + '.jpg';
  fs.writeFileSync(path.join(dir, filename), buffer);

  return res.json({ status: 'ok', file: filename });
});

// خدمة الملفات الثابتة (صفحة الواجهة)
app.use('/', express.static(path.join(__dirname, 'public')));

// بدء السيرفر
const PORT = 8080;
app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
