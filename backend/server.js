const express = require('express');
const multer = require('multer');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = 5000;

// In-memory storage
const images = new Map();

// Middleware
app.use(cors());
app.use(express.json());

// Multer configuration for memory storage
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 3 * 1024 * 1024 }, // 3MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/png') {
      cb(null, true);
    } else {
      cb(new Error('Only JPEG and PNG files are allowed'), false);
    }
  }
});

// Routes
app.post('/upload', upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const id = uuidv4();
    const imageData = {
      id,
      filename: req.file.originalname,
      mimetype: req.file.mimetype,
      data: req.file.buffer,
      uploadedAt: new Date().toISOString()
    };

    images.set(id, imageData);

    res.json({
      id,
      filename: imageData.filename,
      mimetype: imageData.mimetype,
      uploadedAt: imageData.uploadedAt
    });
  } catch (error) {
    res.status(500).json({ error: 'Upload failed' });
  }
});

// Error handling middleware for multer
app.use((error, req, res, next) => {
  if (error instanceof multer.MulterError) {
    if (error.code === 'LIMIT_FILE_SIZE') {
      return res.status(413).json({ error: 'File too large' });
    }
  }
  if (error.message === 'Only JPEG and PNG files are allowed') {
    return res.status(400).json({ error: error.message });
  }
  res.status(500).json({ error: 'Internal server error' });
});

app.get('/images', (req, res) => {
  const imageList = Array.from(images.values()).map(img => ({
    id: img.id,
    filename: img.filename,
    mimetype: img.mimetype,
    uploadedAt: img.uploadedAt
  }));
  res.json(imageList);
});

app.get('/images/:id', (req, res) => {
  const image = images.get(req.params.id);
  if (!image) {
    return res.status(404).json({ error: 'Image not found' });
  }
  
  res.set('Content-Type', image.mimetype);
  res.send(image.data);
});

app.delete('/images/:id', (req, res) => {
  const { id } = req.params;
  if (!images.has(id)) {
    return res.status(404).json({ error: 'Image not found' });
  }
  
  images.delete(id);
  res.json({ message: 'Image deleted successfully' });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

module.exports = app;