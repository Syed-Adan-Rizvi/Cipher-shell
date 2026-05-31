import mongoose from 'mongoose';

const FileSchema = new mongoose.Schema(
  {
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', 
      required: true,
    },
    originalName: {
      type: String,
      required: true, 
    },
    cloudinaryUrl: {
      type: String,
      required: true, 
    },
    cloudinaryPublicId: {
      type: String, 
      required: true, 
    },
    fileSize: {
      type: Number, 
    },
  },
  { timestamps: true }
);

export default mongoose.models.File || mongoose.model('File', FileSchema);