const multer = require('multer');
const path = require('path');

const fileFilter = (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    const allowedExtentions = ['.png', '.jpg', '.jpeg', '.webp'];
    if (!allowedExtentions.includes(ext))
        return cb(new Error('Only Images Allowed: (.png, .jpg, .jpeg, .webp)'), false);
    cb(null, true)
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads');
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});
const MB = 1024 * 1024;
const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 20 * MB }
});

module.exports = { upload };