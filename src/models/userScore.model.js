import mongoose from "mongoose";


const userScoreSchema = new mongoose.Schema({
    score: {
        type: Number,
        required: [true, "Please enter a score from 1 to 10"],
        min: [1, "Score must be at least 1"],
        max: [10, "Score cannot exceed 10"]
    },
    comment: {
        type: String,
        trim: true,
        maxlength: [500, "comment cannot be more than 500 characters"],
        default: ''
    },
    user_id: {
        type: String,
        ref: 'User',
        required: true 
    },
    company_domain: {
        type: String,
        required: true
    },
    company_img_src: {
        type: String,
        required: false
    },
    company_name: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const UserScore = mongoose.models.scores || mongoose.model("scores", userScoreSchema);

export default UserScore;