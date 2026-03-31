export const npsCal = (scores: any) => {
    if (!scores || scores.length === 0) {
        return {
            npsScore: 0,
            npsMessage: "No scores provided to calculate NPS. Please submit feedback to begin the assessment."
        };
    }

    const totalResponses = scores.length;
    let promoters = 0;
    let passives = 0;
    let detractors = 0;

    // 1. Classify scores
    for (const item of scores) {
        const score = item.score;
        if (score >= 9) {
            promoters++;
        } else if (score >= 7) {
            passives++;
        } else {
            detractors++;
        }
    }

    // 2. Calculate percentages
    const percentPromoters = (promoters / totalResponses) * 100;
    const percentDetractors = (detractors / totalResponses) * 100;

    // 3. Calculate NPS (The score is an integer between -100 and 100)
    const npsScore = Math.round(percentPromoters - percentDetractors);

    // 4. Determine the message based on common NPS benchmarks
    let npsMessage;
    // Common benchmarks: -100 to 0 (Bad), 0 to 50 (Good/Needs Improvement), 50+ (Excellent)
    if (npsScore >= 50) {
        npsMessage = "🟢 **Excellent!** Your score is world-class and suggests extremely high customer loyalty. Focus on maintaining this momentum and thanking your Promoters.";
    } else if (npsScore >= 30) {
        npsMessage = "🟡 **Good.** Your score is strong and healthy. You have a solid base of loyal customers, but there's room to convert Passives into Promoters. Keep working!";
    } else if (npsScore >= 0) {
        npsMessage = "🟠 **Fair.** Your score is acceptable, but it can definitely get better. You have as many Detractors as Promoters, or close to it. Focus on identifying and fixing the pain points for Detractors.";
    } else {
        npsMessage = "🔴 **Bad.** Your score is in the negative. Customer loyalty is low, and Detractors outnumber Promoters. Immediate action is required to address customer dissatisfaction and prevent brand damage.";
    }


    return {
        npsScore: npsScore,
        npsMessage: npsMessage
    };
}