import mongoose from "mongoose"
import messageSchema from "../messages/messageSchema.js"
 
const Schema = mongoose.Schema

const channelSchema = new Schema({
	type: { type: String, default: "" },
	name: { type: String, default: "" },
	icon: {
		type: { type: String },
		name: { type: String },
		svg: { type: String }
	},
	description: { type: String, default: "" },
	messages: [messageSchema],
	bannedUsers: [{
    user: { type: Schema.Types.ObjectId, ref: "users"},
    bannedBy: { type: Schema.Types.ObjectId, ref: "users"},
    reason: { type: String, default: "" },
    bannedAt: { type: Date, default: Date.now }
  }]
});

export default channelSchema