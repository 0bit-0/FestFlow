const multer = require("multer");
const path = require("path");
const fs = require("fs");

const ALLOWED_TYPES = [
  "application/pdf",
  "application/msword",                                                // .doc
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document" // .docx
];
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

const uploadDir = path.join(process.cwd(), "uploads", "resumes");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const candidateId = req.user?.sub ?? "unknown";
    const ext = path.extname(file.originalname).toLowerCase();
    const filename = `resume_${candidateId}_${Date.now()}${ext}`; // e.g. resume_12_1720123456789.pdf
    cb(null, filename);
  },
});

const fileFilter = (req, file, cb) => {
  if (ALLOWED_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new Error("Invalid file type. Only PDF, DOC and DOCX are allowed."),
      false
    );
  }
};

const upload = multer({
  storage,
  limits: { fileSize: MAX_SIZE },
  fileFilter,
});

function uploadResumeFile(req, res, next) {
  upload.single("resume")(req, res, (err) => {
    if (!err) return next();

    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({ message: "File size must not exceed 5MB" });
    }

    return res.status(400).json({ message: err.message });
  });
}

module.exports = uploadResumeFile;