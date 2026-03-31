import { getDataFromToken } from "@/helpers/extractToken";
import { NextRequest, NextResponse } from "next/server";
import { connect } from "@/dbConfig/dbConfig";
import UserScore from "@/models/userScore.model";
import { companiesApi } from "@/helpers/companiesApi";
import { filterCompanyScores } from "@/helpers/filterCompanyScores";

connect()

export async function POST(request: NextRequest) {
    const reqBody = await request.json()
    const { domain } = reqBody

    
    
    const companyData = await companiesApi(domain);
    if(!companyData) return NextResponse.json({error: "Domain company not found"}, {status: 404})

    try {
        
        const scores = await UserScore.find({company_domain: companyData.domain?.domain})
        if(!scores) return NextResponse.json({error: "Company scores not found"}, {status: 404})

        const company = filterCompanyScores(scores)
        
        return NextResponse.json({
            message: "Data fetched succesfully",
            data: {company: company[0], scores}
        })
 
    } catch (error:any) {
        return NextResponse.json({error: error.message}, {status: 400})
    }
}