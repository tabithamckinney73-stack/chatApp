import userModel from "./userModel.js"
import * as argon2 from "argon2"

const checkUsersSecurityAnswer = async (req, res) => {
  const { email, securityQuestionAnswer } = req.body

  const user = await userModel.findOne({ email: email })
  if (!user) {
    res.status(404).json({ success: false, message: "User not found."})
  }

  // Compare provided answer with hashed answer
  const isCorrectAnswer = await argon2.verify(user.securityQuestionAnswer, securityQuestionAnswer)
  console.log(user.securityQuestionAnswer, securityQuestionAnswer)
  if(!isCorrectAnswer){
    return res.status(401).json({ success: false, message: "Incorrect Answer"})
  }

  res.status(200).json({ success: true, answer: securityQuestionAnswer, message: "Correct Answer"})
}

export default checkUsersSecurityAnswer