import mongoose, { Schema } from "mongoose";

const postSchema = new mongoose.Schema({
    user: { type: String, required: true },
    caption: { type: String, required: true },
    like: [{ type: Schema.Types.ObjectId, required: true }],
})

export const postModel = mongoose.model("post", postSchema)