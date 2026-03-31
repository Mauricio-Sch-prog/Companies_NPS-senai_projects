import { getDataFromToken } from "@/helpers/extractToken";
import { NextRequest, NextResponse } from "next/server";
import User from "@/models/user.model";
import { connect } from "@/dbConfig/dbConfig";

connect()

export async function GET(request: NextRequest) {
    try {
        
        const id = await getDataFromToken(request)       
        const user = await User.findById(id).select('-password -isAdmin');
        return NextResponse.json({
            message: "User Found",
            data: user
        })
 
    } catch (error:any) {
        return NextResponse.json({error: error.message}, {status: 400})
    }
}