import express from "express";
import auth from "../../middlewares/auth";
import { upload } from "../../middlewares/upload";
import { SongController } from "./song.controller";

const router = express.Router();

// 🎵 Create Song (with file upload)
router.post(
  "/",
  auth("admin"), // only admin can upload songs
  upload.single("songFile"), // handle MP3 upload
  SongController.createSong
);

// 🎧 Get all songs
router.get("/", SongController.getAllSongs);

// 🎵 Get song by ID
router.get("/:id", SongController.getSongById);

// ❌ Delete song by ID
router.delete("/:id", auth("admin"), SongController.deleteSong);

export const SongRoutes = router;
