const multer = require('multer');
const path = require('path');
const USE_S3 = process.env.USE_S3 === 'true';

// local storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + '-' + Math.round(Math.random()*1E9) + ext);
  }
});

const fileFilter = (req, file, cb) => {
  // accept images and pdf
  const allowed = ['.png','.jpg','.jpeg','.gif','.pdf'];
  const ext = path.extname(file.originalname).toLowerCase();
  cb(null, allowed.includes(ext));
}

const upload = multer({ storage, fileFilter, limits: { fileSize: 10 * 1024 * 1024 } }); // 10MB

module.exports = upload;
