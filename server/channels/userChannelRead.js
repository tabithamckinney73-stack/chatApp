// models/UserChannelRead.js
import mongoose from "mongoose";
const userChannelReadSchema = new mongoose.Schema(
	{
		userId: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "users",
		},
		channelName: {
			type: String,
			required: true
		},
		lastReadAt: {
			type: Date,
			required: true,
			default: () => new Date()
		}
	},
	{ timestamps: true }
);
userChannelReadSchema.index({ userId: 1, channelName: 1 }, { unique: true });
const UserChannelRead = mongoose.model(
	"UserChannelRead",
	userChannelReadSchema
);
export default UserChannelRead;
