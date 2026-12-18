import path from 'node:path'//look for file extension 
import multer from "multer";
import { AppError } from '../utils/appError.js';

const MAX_FILE_SIZE = 1 * 1024 * 1024; //1MB
export const uploadFile = multer ({
  storage: multer.memoryStorage(),
  limits: {fileSize: MAX_FILE_SIZE},
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase()

    if (ext !== '.md' && ext !== '.markdown') {
      return cb(new AppError('Only .md and .markdown files are allowed', 400))
    }
    cb(null, true)
  },})
