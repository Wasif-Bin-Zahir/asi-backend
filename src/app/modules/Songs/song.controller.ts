import { Request, Response } from "express";
import catchAsync from "../../utils/catchAsync";
import sendResponse from "../../utils/sendResponse";
import { ISong } from "./song.interface";
import { SongService } from "./song.service";

// Create Song
const createSong = catchAsync(async (req: Request, res: Response) => {
  const { name, songUrl } = req.body;

  if (!songUrl) {
    return sendResponse(res, {
      success: false,
      statusCode: 400,
      message: "Song file is required",
      data: null,
    });
  }

  const data: ISong = { name, songUrl };

  const result = await SongService.createSong(data);

  sendResponse(res, {
    success: true,
    statusCode: 201,
    message: "Song created successfully",
    data: result,
  });
});

// Get All Songs
const getAllSongs = catchAsync(async (_req: Request, res: Response) => {
  const result = await SongService.getAllSongs();

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "All songs retrieved successfully",
    data: result,
  });
});

// Get Song by ID
const getSongById = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await SongService.getSongById(id);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "Song retrieved successfully",
    data: result,
  });
});

// Delete Song
const deleteSong = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await SongService.deleteSong(id);

  sendResponse(res, {
    success: true,
    statusCode: 200,
    message: "Song deleted successfully",
    data: result,
  });
});

export const SongController = {
  createSong,
  getAllSongs,
  getSongById,
  deleteSong,
};
