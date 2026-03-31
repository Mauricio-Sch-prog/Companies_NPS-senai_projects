"use client"

import toast from "react-hot-toast";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Search, Building2 } from "lucide-react"; 
import { searchCompaniesApi } from "@/helpers/searchCompaniesApi";
import axios from "axios";


export default function AddUserScorePage() {
    const router = useRouter();
    const goBack = () => {
        router.back()
    }
    
    const [searchQuery, setSearchQuery] = useState("")
    const [companies, setCompanies] = useState([])
    const [isResultsVisible, setIsResultsVisible] = useState(false)

    const [selectedCompany, setSelectedCompany] = useState({
        name: "",
        image: "",
        domain: "",
        about: ""
    })
    const [isSelected, setIsSelected] = useState(false)

    const [scoreData, setScoreData] = useState({score: 0, comment: ""})
    const [loading, setLoading] = useState(false);

    const handleInputChange = async() => {

    
    // 1. Check if we have a search query
    if(searchQuery){
        // 2. Fetch the data
        const response = await searchCompaniesApi(searchQuery);
        const newCompanies = response.companies || []; // Ensure it's an array for safety
        
        // 3. Set the companies state
        setCompanies(newCompanies);
        
        // 4. Set visibility based on the *NEW* data (newCompanies)
        if(newCompanies.length === 0){
            setIsResultsVisible(false);
        } else {
            setIsResultsVisible(true);
        }
        
    } else {
        // If query is empty, hide results and optionally clear companies
        setCompanies([]);
        setIsResultsVisible(false);
    }
}

    const handleScoreSubmit = async(e : React.FormEvent) => {
        e.preventDefault()
        try {
			setLoading(true)
			const response = await axios.post("/api/nps/addScore", {scoreData, selectedCompany} )
			console.log(`Company score success : ${ response.data }`);
			toast.success("Signed up succesfully");
			
			

		} catch (error: any) {
			console.log(`Company score failed: ${error.message}`);
			toast.error(error.message)
		}finally{
			setLoading(false)
		}
    }

    const selectCompany = async (company: any) => {
        console.log(company);
        setScoreData({score: 0,comment: ""})
        
        try {
            const response = await axios.post("/api/nps/getPreviousScore", {company_domain: company.domain.domain})
            const data = response.data.data
            console.log(data.score);

            
            setScoreData({
                score: data.score,
                comment: data.comment
        })
            
        } catch (error) {
            
        }

        setSelectedCompany({
            name: company.about.name,
            image : company?.assets?.logoSquare?.src,
            domain: company.domain.domain,
            about: company.descriptions?.tagline
        })
        setSearchQuery("")
        setIsResultsVisible(false)
        setIsSelected(true)

    }

    useEffect(() => {
            handleInputChange()
        }, [searchQuery]);


    return (
        <div className="relative min-h-screen bg-black text-gray-50"> {/* ⬅️ Switched main background to black */}
            
            {/* 1. Go Back Button: Positioned Absolutely */}
            <button 
                onClick={goBack}
                className="absolute top-4 left-4 p-2 rounded-full text-gray-300 hover:bg-gray-800 transition duration-150"
            >
                <ArrowLeft className="w-6 h-6" />
                {/* You can add text here too, e.g., <span className="ml-2">Go Back</span> */}
            </button>


            {/* 2. Main Content Wrapper: Centered and full-screen height */}
            <div className="flex flex-col justify-center items-center min-h-screen p-4">
                
                {/* Real Content Starts Here */}
                <div className="w-full max-w-3xl ">
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-green-600 mb-8 text-center">
                        Select Company to Score NPS
                    </h1>
                    
                    {/* Search Input Container */}
                    <div className="relative z-50 shadow-xl rounded-2xl transition duration-300 focus-within:ring-4 focus-within:ring-green-400/50"> {/* ⬅️ Focus ring changed to green/yellow */}
                        <input
                            type="text"
                            placeholder="Search company name (e.g., Google, Acme Corp...)"
                            value={searchQuery}
                            onChange={(e) => {setSearchQuery(e.target.value)}}
                            // Using group-focus to highlight the input wrapper
                            className="w-full py-5 pl-16 pr-6 text-xl border border-gray-700 bg-gray-800 text-gray-50 rounded-2xl focus:outline-none focus:border-green-600 transition duration-150 placeholder-gray-500 font-medium"
                            aria-label="Company Search Input"
                        />
                        <Search className="absolute left-6 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400" />
                        {isResultsVisible && (
                        <div 
                            className="absolute top-full mt-2 w-full bg-gray-800 border border-gray-700 rounded-2xl shadow-2xl overflow-hidden max-h-80 overflow-y-auto z-50"
                            role="listbox"
                        >
                            <div className="py-3 px-6 bg-green-900/50 text-sm font-bold text-green-300 border-b border-gray-700 sticky top-0 z-10">
                                Results for "<span className="font-extrabold">{searchQuery}</span>" ({companies.length})
                            </div>
                            
                            {companies.length > 0 ? (
                                companies.map((company:any) => (
                                    <button
                                        onClick={() => selectCompany(company)}
                                        key={company.domain.domain}
                                        className="flex items-center w-full px-6 py-4 text-left text-gray-50 hover:bg-gray-700 hover:text-green-300 transition duration-150 focus:outline-none focus:bg-gray-700 border-b border-gray-700 last:border-b-0"
                                        role="option"
                                    >
                                        <img src={company?.assets?.logoSquare?.src} alt="Company Icon" className="w-5 h-5 mr-4 text-green-400 flex-shrink-0" />
                                        <span className="font-medium truncate text-lg">{company.about.name}</span>
                                    </button>
                                ))
                            ) : (
                                <div className="p-6 text-center text-gray-400"> {/* ⬅️ Dark mode message text */}
                                    No companies found matching your search. Try a different name.
                                </div>
                            )}

                        </div>
                    )}
                    </div>

                    {/* Search Results Tab (Conditional Appearance) */}
                    

                    {isSelected && selectedCompany && (
                        <div className="mt-8 p-8 bg-gray-800 border border-gray-700 rounded-2xl shadow-2xl shadow-green-950">
                            <h2 className="text-2xl font-bold text-gray-50 mb-6">
                                How likely are you to recommend {selectedCompany.name}?
                            </h2>
                            <form onSubmit={handleScoreSubmit}>
                                
                                {/* Score Selection (1-10) */}
                                <div className="mb-8">
                                    
                                    <div className="flex justify-between space-x-1 sm:space-x-2">
                                        {[...Array(10)].map((_, i) => {
                                            const scoreValue = i + 1;
                                            const isSelectedScore = scoreData.score === scoreValue;
                                            
                                            // Determine color/style for score button
                                            let scoreStyle = 'bg-gray-700 text-gray-300 hover:bg-gray-600'; // ⬅️ Dark mode default score button
                                            if (scoreValue >= 9) { // Promoters (9-10)
                                                scoreStyle = isSelectedScore ? 'bg-green-600 text-white' : 'bg-green-800 text-green-300 hover:bg-green-700'; // ⬅️ Adjusted for dark mode
                                            } else if (scoreValue >= 7) { // Passives (7-8)
                                                scoreStyle = isSelectedScore ? 'bg-yellow-500 text-black' : 'bg-yellow-900/50 text-yellow-300 hover:bg-yellow-900/80'; // ⬅️ Adjusted for dark mode
                                            } else { // Detractors (0-6)
                                                scoreStyle = isSelectedScore ? 'bg-red-600 text-white' : 'bg-red-900/50 text-red-300 hover:bg-red-900/80'; // ⬅️ Adjusted for dark mode
                                            }

                                            return (
                                                <button
                                                    key={scoreValue}
                                                    type="button"
                                                    onClick={() => setScoreData(prev => ({ ...prev, score: scoreValue }))}
                                                    className={`flex-1 p-2 sm:p-4 text-sm sm:text-xl font-bold rounded-lg transition duration-150 shadow-md ${scoreStyle}`}
                                                    aria-pressed={isSelectedScore}
                                                >
                                                    {scoreValue}
                                                </button>
                                            );
                                        })}
                                    </div>
                                    <div className="flex justify-between text-xs mt-2 text-gray-500 font-medium">
                                        <span>1 - Detractors</span>
                                        <span>5</span>
                                        <span>10 - Promoters</span>
                                    </div>
                                </div>

                                {/* Comment Field */}
                                <div className="mb-8">
                                    <label htmlFor="comment" className="block text-lg font-medium text-gray-200 mb-3">
                                        Why did you choose this score? (Optional)
                                    </label>
                                    <textarea
                                        id="comment"
                                        rows={4}
                                        value={scoreData.comment}
                                        onChange={(e) => setScoreData(prev => ({ ...prev, comment: e.target.value }))}
                                        placeholder="Tell us about your experience..."
                                        className="w-full p-4 border border-gray-700 bg-gray-900 text-gray-50 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-150"
                                    />
                                </div>

                                {/* Submit Button */}
                                <div>
                                    <button
                                        type="submit"
                                        disabled={!scoreData.score || loading}
                                        className="w-full flex justify-center items-center py-4 px-6 border border-transparent rounded-xl shadow-lg text-lg font-bold text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-4 focus:ring-green-500 focus:ring-opacity-50 disabled:opacity-50 disabled:cursor-not-allowed transition duration-150"
                                    >
                                        {loading ? 'Submitting...' : 'Submit NPS Score'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}
                    
                </div>
                    
                </div>
                
                
                {/* Visual Filler below the search bar to keep the page centered */}
                <div className="mt-20 text-center text-gray-400 text-sm max-w-lg"> {/* ⬅️ Dark mode text */}
                    <p className="font-semibold text-gray-200 mb-2">Instructions:</p> {/* ⬅️ Dark mode text */}
                    <p>Start typing the company name above. The results list will appear automatically below the bar. Select a company to proceed with the NPS scoring process.</p>
                </div>
                
                {/* End Real Content Placeholder */}

            </div>
    );
}