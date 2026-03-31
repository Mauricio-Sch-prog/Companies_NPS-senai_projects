import { NextRequest, NextResponse } from "next/server";
import User from "@/models/user.model";
import { connect } from "@/dbConfig/dbConfig";
import { sendEmail } from "@/helpers/mailer";

connect();

export async function POST(request: NextRequest) {
	
	try {
		const reqBody = await request.json();
		const { email } = reqBody;
		
        const user = await User.findOne({email})
        if(!user) return NextResponse.json({error : "User not found"}, {status: 400})
            
		await sendEmail({ email, emailType: "forgot", userId: user._id })




        return NextResponse.json({ message: 'Request sent', success: true}, {status: 201})

	} catch (error: any) {
		return NextResponse.json({ error: error.message }, { status: 400 });
	}
}
