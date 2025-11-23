import { Schema, model } from 'mongoose';
import { ISong } from './song.interface';

const SongSchema = new Schema<ISong>(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
    },
    songUrl: {
      type: String,
      required: [true, 'PDF URL is required'],
    }
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const SongModel = model<ISong>('Song', SongSchema);
