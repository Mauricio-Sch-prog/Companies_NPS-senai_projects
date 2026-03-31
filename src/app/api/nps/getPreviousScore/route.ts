import { getDataFromToken } from "@/helpers/extractToken";
import { NextRequest, NextResponse } from "next/server";
import { connect } from "@/dbConfig/dbConfig";
import UserScore from "@/models/userScore.model";

connect()

export async function POST(request: NextRequest) {
    try {
        const reqBody = await request.json()
        const { company_domain } = reqBody
        
        const user_id = await getDataFromToken(request)

        console.log(user_id);
        console.log(company_domain);
        
        const scoreData = await UserScore.findOne({user_id, company_domain})

        

        return NextResponse.json({
            message: "Score Found",
            data: scoreData
        })
 
    } catch (error:any) {
        return NextResponse.json({error: error.message}, {status: 400})
    }
}