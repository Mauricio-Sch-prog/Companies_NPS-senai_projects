import { connect } from "@/dbConfig/dbConfig";
import User from "@/models/user.model.js";
import { NextRequest, NextResponse } from "next/server";


connect();

export async function POST(request: NextRequest) {
    console.log(2);
    
	try {
		const reqBody = await request.json();
        console.log(reqBody);
		const { user, id } = reqBody;
        console.log(user);
        
		
        const updatedUser = await User.findById(id);
		if (!user) {
			return NextResponse.json(
				{ error: "User doesn't exists" },
				{ status: 400 }
			);
		}
        updatedUser.username = user.username;
        updatedUser.save();
        
		console.log(updatedUser);


		return NextResponse.json({
			message: "Login successful",
			success: true,
			data: updatedUser
		});

	} catch (error: any) {
		return NextResponse.json({ error: error.message }, { status: 500 });
	}
}
