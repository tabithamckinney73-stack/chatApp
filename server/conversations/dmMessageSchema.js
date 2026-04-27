import mongoose from "mongoose";

const Schema = mongoose.Schema;

const dmMessageSchema = new Schema(
	{
		message: { type: String, default: "" },
		sender: {
			type: Schema.Types.ObjectId,
			ref: "users",
			required: true
		}
	},
	{ timestamps: true }
);

export default dmMessageSchema;
