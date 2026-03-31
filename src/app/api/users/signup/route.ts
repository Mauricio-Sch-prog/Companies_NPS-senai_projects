import { connect } from "@/dbConfig/dbConfig";
import User from "@/models/user.model.js";
import { NextRequest, NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import { sendEmail } from "@/helpers/mailer";


connect();

export async function POST(request: NextRequest) {
	try {
		const reqBody = await request.json();
		const { username, password, email } = reqBody;

		console.log(reqBody);

		//check if user exists
		const user = await User.findOne({ email });
		if (user) {
			return NextResponse.json(
				{ error: "user already exists" },
				{ status: 400 }
			);
		}

		//hash password
		const salt = await bcryptjs.genSalt(10);
		const hashedPassword = await bcryptjs.hash(password, salt);

		//create user
		const newUser = new User({
			username,
			email,
			password: hashedPassword,
		});

		//save user
		const savedUser = await newUser.save();

		await sendEmail({email, emailType:'verify', userId: savedUser._id})
		

		return NextResponse.json(
			{ message: "User created succesfully", success: true, savedUser },
			{ status: 201 }
		);
	} catch (error: any) {
		return NextResponse.json({ error: error.message }, { status: 500 });
	}
}
