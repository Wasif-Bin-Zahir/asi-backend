// src/app/modules/shorolipi/shorolipi.model.ts
import { Schema, model } from 'mongoose';
import { IShorolipi } from './shorolipi.interface';

const shorolipiSchema = new Schema<IShorolipi>(
  {
    songName: {
      type: String,
      required: [true, 'Song name is required'],
      trim: true,
    },
    lyrics: {
      type: String,
      required: [true, 'Lyrics are required'],
    },
    shorolipi: {
      type: String,
      required: [true, 'Shorolipi content is required'],
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

export const Shorolipi = model<IShorolipi>('Shorolipi', shorolipiSchema);
