import userModel from "./userModel.js";

const userGetOne = async (req, res) => {
const {username} = req.params

const user = await userModel.findOne({username: username})

console.log("userGetOne", user)
res.status(200).json({ success: true, user: user})

if (!user) {
  res.status(500).json({ success: false, user: {}, message: "There was an error"})
}

}
export default userGetOne