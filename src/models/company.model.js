import mongoose from "mongoose";

const companySchema = new mongoose.Schema({
	name: {
		type: String,
		required: [true, "please enter the company name"],
		unique: [true, "name already in use"],
	}
});

const Company = mongoose.models.companies || mongoose.model("companies", companySchema);

export default Company;
