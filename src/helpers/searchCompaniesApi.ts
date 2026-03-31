

export const searchCompaniesApi = async (name:string) => {
    try {

        const response: Response = await fetch(`https://api.thecompaniesapi.com/v2/companies/by-name?name=${name}&size=10`);

        if (!response.ok) {
             throw new Error(`API request failed with status: ${response.status}`);
        }
        
        const companies = await response.json(); 

        return companies;
    } catch (error: any) {
        // It's generally better to log the original error object
        console.error('Error in companiesApi:', error); 
        throw new Error(error.message);
    }
}