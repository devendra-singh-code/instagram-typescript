import mongoose, { Document, Schema } from "mongoose";

export interface Story extends Document {
  createdBy: mongoose.Schema.Types.ObjectId;
  content: string;
  image: string;
  video: string;
  createdAt: Date;
}

const StorySchema: Schema<Story> = new Schema({
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  content: {
    type: String,
    default: "",
  },
  image: {
    type: String,
    default: "",
    trim: true,
  },
  video: {
    type: String,
    default: "",
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const StoryModel =
  (mongoose.models.Story as mongoose.Model<Story>) ||
  mongoose.model<Story>("Story", StorySchema);

export default StoryModel;
