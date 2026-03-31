import { connect } from "@/dbConfig/dbConfig";
import { NextRequest, NextResponse } from "next/server";
import User from "@/models/user.model";
import bcryptjs from "bcryptjs";

connect();

export async function POST(request: NextRequest) {
	try {
		const reqBody = await request.json();
		const { token, newPassword } = reqBody;

		const user = await User.findOne({
			forgotPasswordToken: token,
		});

        

		if (!user)
			return NextResponse.json({ error: "Invalid token" }, { status: 400 });

		if (user.forgotPasswordTokenExpiry < Date.now()){
            
            return NextResponse.json({ error: "Token expired" }, { status: 403 });
        }


		//hash password
		const salt = await bcryptjs.genSalt(10);
		const hashedPassword = await bcryptjs.hash(newPassword, salt);

		//reset password
		user.password = hashedPassword;
		user.forgotPasswordToken = undefined;
		user.forgotPasswordTokenExpiry = undefined;

		await user.save();

		return NextResponse.json(
			{ message: "User successfully verified", success: true },
			{ status: 200 }
		);
	} catch (error: any) {
		return NextResponse.json({ error: error.message }, { status: 500 });
	}
}
