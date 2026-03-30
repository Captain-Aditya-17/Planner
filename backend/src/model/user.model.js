import mongoose from 'mongoose';
import jwt from 'jsonwebtoken'
import bcrypt from 'bcryptjs'

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Username is required"],
        unique: true,
    },
    email:{
        type: String,
        required: [true, "email is required"],
        unique: true
    },
    password: {
        type: String,
        required: true
    }
})

userSchema.statics.hashPassword = async function(password){
    return await bcrypt.hash(password,10)
};

userSchema.methods.comparePassword = async function(password){
    return  bcrypt.compare(password,this.password)
}

userSchema.methods.generateAuthToken = async function(){
      const payload = {
            id: this._id,
            username: this.username,
            email: this.email,
            
        };

        return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '7d' });
}

const userModel = mongoose.model("users", userSchema)

export default userModel