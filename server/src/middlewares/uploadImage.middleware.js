const multer = require("multer");
const path = require("path");
const fs = require("fs");

const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
const MAX_SIZE_MB = 2 * 1024 * 1024; // 2MB

// Ensure upload directory exists
const uploadDir = path.join(process.cwd(), "uploads", "profiles");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const userId = req.user?.sub ?? "unknown";
    const ext = path.extname(file.originalname).toLowerCase();
    const filename = `profile_${userId}_${Date.now()}${ext}`; // e.g. profile_12_1720123456789.jpg
    cb(null, filename);
  },
});

const fileFilter = (req, file, cb) => {
  if (ALLOWED_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new Error("Invalid file type. Only JPEG, JPG, PNG and WEBP are allowed."),
      false
    );
  }
};

const upload = multer({
  storage,
  limits: { fileSize: MAX_SIZE_MB },
  fileFilter,
});

// Wraps multer to return a clean JSON error instead of crashing
function uploadProfileImage(req, res, next) {
  upload.single("profile_image")(req, res, (err) => {
    if (!err) return next();

    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({ message: "File size must not exceed 2MB" });
    }

    return res.status(400).json({ message: err.message });
  });
}

module.exports = uploadProfileImage;