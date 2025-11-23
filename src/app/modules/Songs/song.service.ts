import { ISong } from "./song.interface";
import { SongModel } from "./song.model";

// Create Song
const createSong = async (data: ISong) => {
  const song = await SongModel.create(data);
  return song;
};

// Get All Songs
const getAllSongs = async () => {
  const songs = await SongModel.find();
  return songs;
};

// Get Song by ID
const getSongById = async (id: string) => {
  const song = await SongModel.findById(id);
  return song;
};

// Delete Song
const deleteSong = async (id: string) => {
  const deletedSong = await SongModel.findByIdAndDelete(id);
  return deletedSong;
};

export const SongService = {
  createSong,
  getAllSongs,
  getSongById,
  deleteSong,
};
