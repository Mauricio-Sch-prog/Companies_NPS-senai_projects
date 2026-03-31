import { getDataFromToken } from "@/helpers/extractToken";
import { NextRequest, NextResponse } from "next/server";
import { connect } from "@/dbConfig/dbConfig";
import UserScore from "@/models/userScore.model";

connect()

export async function GET() {
    try {
        const scores = await UserScore.find()
        return NextResponse.json({
            message: "Score Found",
            data: scores
        })
 
    } catch (error:any) {
        return NextResponse.json({error: error.message}, {status: 400})
    }
}