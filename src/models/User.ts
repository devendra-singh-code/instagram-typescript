import mongoose, { Document, Schema, Types } from "mongoose";

export interface User extends Document {
  username: string;
  email: string;
  password: string;
  verifyCode: string;
  isVerified: boolean;
  profilePicture?: string;
  bio?: string;
  followers: Types.Array<Types.ObjectId>;
  following: mongoose.Types.ObjectId[];
  isPrivate: boolean;
  fullName: string;
}



const UserSchema: Schema<User> = new Schema(
  {
    username: {
      type: String,
      // required: [true, "Username must be given"],
      trim: true,
      unique: true,
      default: "",
      lowercase: true,
    },
    fullName: {
      type: String,
      // required: [true, "Name must be given"],
      trim: true,
    },
    email: {
      type: String,
      // required: [true, "email must be given"],
      trim: true,
      unique: true,

      lowercase: true,
    },
    password: {
      type: String,
      // required: true,
      trim: true,
    },
    profilePicture: {
      type: String,
      default: "",
    },
    bio: {
      type: String,
      default: "",
    },
    followers: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    following: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    isPrivate: {
      type: Boolean,
      default: false,
    },
    isVerified: {
      type: Boolean,
      default: false,
    },
    verifyCode: {
      type: String,
    },
  },
  { timestamps: true }
);

const UserModel =
  (mongoose.models.User as mongoose.Model<User>) ||
  mongoose.model<User>("User", UserSchema);

export default UserModel;
