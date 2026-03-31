import { connect } from "@/dbConfig/dbConfig";
import { NextRequest, NextResponse } from "next/server";
import User from "@/models/user.model";

connect();

export async function POST(request: NextRequest) {
	try {
		console.log("l");
		const reqBody = await request.json();
		const { token } = reqBody;

		const user = await User.findOne({
			verifyToken: token,
			verifyTokenExpiry: { $gt: Date.now() },
		});

        console.log('ff15');
        if(!user) return NextResponse.json({error: 'Invalid token'}, {status: 400});
		
        user.isVerified = true;
        user.verifyToken = undefined;
        user.verifyTokenExpiry = undefined;
        await user.save()

        return NextResponse.json({message: 'User successfully verified', success: true}, {status: 200})


	} catch (error: any) {
		return NextResponse.json({ error: error.message }, { status: 500 });
	}
}
