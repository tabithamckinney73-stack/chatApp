import userModel from "./userModel.js" 
import * as argon2 from "argon2"

const createUser = async (req, res) => {
     const { 
      firstName, 
      lastName, 
      email, 
      username, 
      avatar,
      securityQuestion,
      securityQuestionAnswer,
      password, 
      roles,
      tokens, 
    } = req.body;

const encryptedPass = await argon2.hash(password)
const encryptedAns = await argon2.hash(securityQuestionAnswer)
    try {
      const user = await userModel.create({
				firstName,
				lastName,
				email,
				username,
				avatar,
				securityQuestion,
				securityQuestionAnswer: encryptedAns,
				password: encryptedPass,
				roles,
				authStrategy: "local",
				tokens
			});
      
      res.status(200).json({ success: true, user: user});
          } catch (err) {
      console.log(err)
      res.status(500).json({ success: false, user: {}, message: "There was an error"})
    }
}

export default createUser
