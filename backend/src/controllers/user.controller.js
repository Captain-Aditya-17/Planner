import userModel from "../model/user.model.js";
import tokenBlacklistModel from "../model/blacklist.model.js";

export const register = async (req, res) => {
    const { username, email, password } = req.body

    if (!username || !email || !password) {
        return res.status(400).json({ message: "All fields are required" })
    }


    try {
        const isUserExists = await userModel.findOne({
            $or: [{ email }, { username }]
        })

        if (isUserExists) {
            return res.status(400).json({
                message: "Account already exists with this email or username"
            })
        }

        const hashedPassword = await userModel.hashPassword(password)

        const user = await userModel.create({
            username,
            email,
            password: hashedPassword
        })

        const token = await user.generateAuthToken()

        res.cookie("token", token)

        return res.json({
            user,
            token
        })
    } catch (error) {
        console.log(error)
    }
}


export const login = async (req, res) => {
    const { email, password } = req.body

    const user = await userModel.findOne({ email })

    if (!user) {
        return res.status(400).json({ message: "Invalid email or password" })
    }

    const isPasswordValid = await user.comparePassword(password)

    if (!isPasswordValid) {
        return res.status(400).json({ message: "Invalid email or password" })
    }
    const token = await user.generateAuthToken()
    res.cookie("token", token)

    return res.json({
        user,
        token
    })
}


export const logout = async (req,res)=>{
    const token = req.cookies.token

    if (!token) {
        return res.status(400).json({ message: "No token provided" })
    }

    if(token){
        await tokenBlacklistModel.create({ token })
    }
    res.clearCookie("token")

    res.status(200).json({ message: "Logged out successfully" })
}

export const getProfile = async (req, res) => {
    const user =  await userModel.findById(req.user.id)
    res.status(200).json({ user })
}