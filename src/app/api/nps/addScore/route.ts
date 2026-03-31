import { connect } from "@/dbConfig/dbConfig";
import { NextRequest, NextResponse } from "next/server";
import UserScore from "@/models/userScore.model";
import { getDataFromToken } from "@/helpers/extractToken";
import { companiesApi } from "@/helpers/companiesApi";



connect();

export async function POST(request: NextRequest) {
	const reqBody = await request.json();
	const { scoreData, selectedCompany } = reqBody;
	const user_id = getDataFromToken(request)

	
	const company = await companiesApi(selectedCompany.domain)
	console.log(company);
	

	try {
		let score = await UserScore.findOne({user_id, selectedCompany}) || null
		if(!score) {
			score = new UserScore({
			user_id: user_id,
			score: scoreData.score,
			comment: scoreData.comment,
			company_domain: selectedCompany.domain,
			company_img_src: company?.assets?.logoSquare?.src,
			company_name: company?.about?.name,
			
		});
		}else{
			score.score = scoreData.score;
			score.comment = scoreData.comment
		}

		await score.save()
		

		

		

		return NextResponse.json(
			{ message: "User created succesfully", success: true, score},
			{ status: 201 }
		);
	} catch (error: any) {
		return NextResponse.json({ error: error.message }, { status: 500 });
	}
}
