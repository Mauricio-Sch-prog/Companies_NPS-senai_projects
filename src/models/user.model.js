import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
	username: {
		type: String,
		required: [true, "please enter your username"],
		unique: [true, "username already in use"],
	},
	email: {
		type: String,
		required: [true, "please enter your email"],
		unique: [true, "email already in use"],
	},
	password: {
		type: String,
		required: [true, "please enter your password"],
	},
	isVerified: {
		type: Boolean,
		default: false,
	},
	isAdmin: {
		type: Boolean,
		default: false,
	},
	forgotPasswordToken: String,
	forgotPasswordTokenExpiry: Date,
	
	verifyToken: String,
	verifyTokenExpiry: Date,
});

const User = mongoose.models.users || mongoose.model("users", userSchema);

export default User;
