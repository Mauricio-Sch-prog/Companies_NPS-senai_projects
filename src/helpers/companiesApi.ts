import createClient from '@thecompaniesapi/sdk'
const tca = createClient({ apiToken: process.env.THECOMPANIESAPI_TOKEN! })


export const companiesApi = async (domain:string) => {
    console.log(domain);
    
    try {
        const response = await tca.fetchCompany({
        domain,
        simplified: true,
        })
        
        return response.data;
    } catch (error: any) {
        // It's generally better to log the original error object
        console.error('Error in companiesApi:', error); 
        throw new Error(error.message);
    }
}