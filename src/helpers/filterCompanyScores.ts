import { npsCal } from "./npsLogic";

/**
 * Filters an array of unordered scores, grouping them by company_domain,
 * and calculates the NPS for each company.
 *
 * @param {Array<Object>} scores - An array of score objects.
 * @returns {Array<Object>} An array of company objects with grouped scores and calculated NPS.
 */
export const filterCompanyScores = (scores: any) => {
    // 1. Use a Map to group scores by a unique identifier (company_domain)
    
    const companyMap = new Map();

    for (const scoreItem of scores) {
        const domain = scoreItem.company_domain;

        if (!domain) {
            // Optional: Skip scores missing a domain or handle the error
            console.warn("Score item is missing 'company_domain' and will be skipped:", scoreItem);
            continue;
        }

        // Get the current company object from the Map, or initialize a new one
        if (!companyMap.has(domain)) {
            companyMap.set(domain, {
                // Initialize the object structure
                name: scoreItem.company_name || domain, // Use name if available, otherwise domain
                domain: domain,
                image: scoreItem.company_img_src,
                scores: [],

                // npsScore and npsMessage will be added later
            });
        }

        // Add the current score object to the company's scores array
        companyMap.get(domain).scores.push(scoreItem);
    }

    // 2. Convert the Map values back to an array and calculate NPS for each company
    const result = Array.from(companyMap.values()).map(company => {
        // We only need the score property for npsCal
        const scoresForNPS = company.scores.map((s: { score: any; comment: any; }) => ({
            score: s.score,
            comment: s.comment
        }));

        // Calculate NPS using the imported function
        const npsResult = npsCal(scoresForNPS);

        return {
            name: company.name,
            domain: company.domain,
            scores: company.scores, // Keep the full score objects
            npsScore: npsResult.npsScore,
            npsMessage: npsResult.npsMessage // Optional, but good for quick assessment
        };
    });
    
    return result;
};