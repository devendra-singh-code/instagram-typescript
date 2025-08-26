import mongoose, { Document, Schema, Types } from "mongoose";

export interface Post extends Document {
  caption: string;
  image: string;
  video: string;
  content: string,
  author: mongoose.Types.ObjectId;
  comments: Types.Array<Types.ObjectId>;
  likes: Types.Array<Types.ObjectId>;
}

export interface Comments {
  comments: string;
  createdBy: mongoose.Types.ObjectId;
  createdAt: Date;
  // username: string;
  // profilePicture: string;
}

// export interface Likes {
//   likedBy: mongoose.Types.ObjectId;
//   username: string;
// }

// const LikesSchema: Schema<Likes> = new Schema({
//   username: {
//     type: String,
//   },
//   likedBy: {
//     type: Schema.Types.ObjectId,
//     ref: "User",
//   },
// });

const commentsSchema: Schema<Comments> = new Schema({
  comments: {
    type: String,
  },
  createdBy: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  // username: { type: String },
  // profilePicture: { type: String },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

const PostSchema: Schema<Post> = new Schema({
  author: {
    type: Schema.Types.ObjectId,
    ref: "User",
  },
  content: {
    type: String,
    default: ""
  },
  image: {
    type: String,
    default: "",
  },
  video: {
    type: String,
    default: "",
  },
  caption: {
    type: String,
    trim: true,
    maxlength: 200,
    default:""
  },
  comments: [commentsSchema],
  likes: [{
    type: Schema.Types.ObjectId,
    ref: "User"
  }],
});

const PostModel =
  (mongoose.models.Post as mongoose.Model<Post>) ||
  mongoose.model<Post>("Post", PostSchema);

export default PostModel;
