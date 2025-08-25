import mongoose, { Schema } from "mongoose";

const UserSchema = new Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // later we’ll hash this in real auth
  role: { type: String, enum: ["admin", "user"], default: "user" },
});

export default mongoose.model("User", UserSchema);
