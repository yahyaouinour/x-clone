import mongoose from "mongoose";

export interface User {
  _id: mongoose.Types.ObjectId
  fullName: string
  password: string
  profilePicture: string
  createdAt: Date
  updatedAt: Date
  email: string
}

const userSchema = new mongoose.Schema<User>({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  password: { type: String, required: true },
  profilePicture: {
        type: String,
        required:true,
        default:
        
    }
    created:Date,
    
})
export const userModel = Mongoose.modelr("users", userSchema)
