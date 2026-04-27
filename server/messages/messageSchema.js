import mongoose from "mongoose"

const Schema = mongoose.Schema

const messageSchema = new Schema(
	{
		message: { type: String, default: "" },
		user: {
			id: { type: Schema.Types.ObjectId, ref: "users", required: true },
			username: { type: String, default: "" },
			avatar: { type: String, default: "" }
		}
	},
	{ timestamps: true }
);

export default messageSchema