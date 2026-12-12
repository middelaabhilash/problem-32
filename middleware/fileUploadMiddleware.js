import { mkdir } from "node:fs";
import multer from "multer";
import path from "path";

const uploadDirectory = path.resolve("public", "uploads");

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    mkdir(uploadDirectory, { recursive: true }, (error) => {
      if (error) {
        return cb(error);
      }
      cb(null, uploadDirectory);
    });
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

export default multer({ storage });
