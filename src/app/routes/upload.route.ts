/* eslint-disable @typescript-eslint/no-explicit-any */
import express, { Request, Response, RequestHandler } from 'express';
import multer from 'multer';
import { Readable } from 'stream';
import cloudinary from '../config/cloudinary';

const router = express.Router();

// Use memory storage so file stays in buffer
const upload = multer({ storage: multer.memoryStorage() });

// Helper to upload buffer to Cloudinary
const uploadToCloudinary = (buffer: Buffer, filename: string): Promise<any> => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        resource_type: 'video', // for mp3/mp4 use "video"
        folder: 'songs', // optional: folder name in Cloudinary
        public_id: filename, // unique file name
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      },
    );

    // Convert buffer to stream and pipe to cloudinary
    Readable.from(buffer).pipe(stream);
  });
};

// Controller for uploading audio
const uploadAudio: RequestHandler = async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      res
        .status(400)
        .json({ success: false, message: 'No audio file uploaded' });
      return;
    }

    const uniqueName = `${Date.now()}-${req.file.originalname}`;

    const result = await uploadToCloudinary(req.file.buffer, uniqueName);

    res.status(200).json({
      success: true,
      songUrl: result.secure_url, // Cloudinary MP3 URL
      public_id: result.public_id,
      message: 'Audio uploaded successfully',
    });
  } catch (err) {
    console.error('Audio upload failed:', err);
    res
      .status(500)
      .json({ success: false, message: 'Upload failed', error: err });
  }
};

// Route for uploading songs
router.post('/song', upload.single('audio'), uploadAudio);

export const UploadRoutes = router;
