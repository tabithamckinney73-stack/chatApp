import userModel from "./userModel.js"

const findUserAccount = async (req, res) => {
  const { email } = req.body

  try {
    const user = await userModel.findOne({ email: email });
    if(!user) {
      return res.status(404).json({ success: false, message: "Account not found."})
    }
    // Never return the security answer or password!
    res.json({ success: true, securityQuestion: user.securityQuestion, email: email })
  } catch (err) {
    console.log(err)
    res.status(500).json({ success: false, message: "There was an error."})
  }
}

export default findUserAccount