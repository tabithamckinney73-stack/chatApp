import mongoose from "mongoose";
import dmMessageSchema from "./dmMessageSchema.js";

const Schema = mongoose.Schema;

const conversationSchema = new Schema({
	type: { type: String, default: "dm" },
	participants: [{
		type: Schema.Types.ObjectId,
		ref: "users",
		required: true
	}],
	messages: [dmMessageSchema],
	 bannedUsers: [{
    user: { type: Schema.Types.ObjectId, ref: "users" },
    bannedBy: { type: Schema.Types.ObjectId, ref: "users" },
    reason: { type: String, default: "" },
    bannedAt: { type: Date, default: Date.now }
  }]
}, { timestamps: true });

export default conversationSchema;
