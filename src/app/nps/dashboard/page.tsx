"use client"

import toast from "react-hot-toast";
import React, { useEffect, useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Search, Building2 } from "lucide-react"; 
import { searchCompaniesApi } from "@/helpers/searchCompaniesApi";
import axios from "axios";
import { filterCompanyScores } from "@/helpers/filterCompanyScores"; // Assuming this calculates NPS
import { motion } from "framer-motion"; // Added for subtle animations (optional)
import Link from "next/link";


// --- TYPE DEFINITIONS FOR CLARITY (Optional, but highly recommended in TS/JS)
interface Score {
    _id: string;
    score: number;
    comment: string;
    user_id: string;
    company_domain: string;
    company_img_src: string;
    company_name: string;
    createdAt: string;
    __v: number;
}

interface CompanyNPSData {
    name: string;
    domain: string;
    scores: Score[];
    npsScore: number;
    npsMessage: string;
}

// --- SUB-COMPONENTS ---

interface CompanyNPSCardProps {
    company: CompanyNPSData;
    rank: number;
}

const CompanyNPSCard: React.FC<CompanyNPSCardProps> = ({ company, rank }) => {
    // Determine color based on NPS score
    const scoreColor = company.npsScore >= 50 ? "text-green-400" 
                     : company.npsScore >= 0 ? "text-yellow-400" 
                     : "text-red-400";

    const badgeColor = company.npsScore >= 50 ? "bg-green-700/30 border-green-500/50" 
                     : company.npsScore >= 0 ? "bg-yellow-700/30 border-yellow-500/50" 
                     : "bg-red-700/30 border-red-500/50";

    return (
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: rank * 0.05 }}
            className={`flex items-center justify-between p-4 mb-3 rounded-xl border ${badgeColor} transition duration-300 hover:scale-[1.01] bg-gray-900/50`}
        >
            <div className="flex items-center space-x-4">
                {/* Rank Badge */}
                <div className="w-8 h-8 rounded-full flex items-center justify-center bg-green-600 font-extrabold text-black text-lg flex-shrink-0">
                    {rank + 1}
                </div>
                
                {/* Company Info */}
                <div>
                    <div className="font-bold text-lg text-gray-50">{company.name}</div>
                    <div className="text-sm text-gray-400 flex items-center">
                        <Building2 className="w-4 h-4 mr-1"/> {company.domain}
                    </div>
                </div>
            </div>

            {/* NPS Score */}
            <div className={`font-extrabold text-3xl ${scoreColor} flex-shrink-0`}>
                {company.npsScore}
            </div>
        </motion.div>
    );
};


// --- MAIN COMPONENT ---

export default function CompanyNPSLeaderboardPage() { // Renamed component
    const router = useRouter();
    const goBack = () => {
        router.back()
    }
    
    const [searchQuery, setSearchQuery] = useState("")
    const [companies, setCompanies] = useState<any[]>([]) // Search results
    const [isResultsVisible, setIsResultsVisible] = useState(false)
    const [displayCompanies, setDisplayCompanies] = useState<CompanyNPSData[]>([]) // All scored companies

    const fetchScores = async() => {
        try {
            // NOTE: The endpoint is hardcoded as per your provided code
            const response = await axios.get("/api/nps/getAllScores")
            // console.log(`Fetch scores success:`, response.data.data);
            return response.data.data // Assuming data is at response.data.data
        } catch (error:any) {
            console.error(`Company score fetch failed: ${error.message}`);
            toast.error("Failed to load company scores.")
            return []
        }
    }
    
    useEffect( () => {
        // Fetch and filter scores on component mount
        fetchScores().then((fetchedData) => {
            // This line uses your assumed helper function
            const filteredCompanies: CompanyNPSData[] = filterCompanyScores(fetchedData) 
            setDisplayCompanies(filteredCompanies)
        })
    },[])

    const handleInputChange = async() => {
        if(searchQuery){
            const response = await searchCompaniesApi(searchQuery);
            const newCompanies = response.companies || []; // Ensure it's an array for safety

            setCompanies(newCompanies);
            
            if(newCompanies.length === 0){
                setIsResultsVisible(false);
            } else {
                setIsResultsVisible(true);
            }
            
        } else {
            setCompanies([]);
            setIsResultsVisible(false);
        }
    }

    useEffect(() => {
        handleInputChange()
    }, [searchQuery]);

    // Use useMemo to calculate the Top 10 list, optimizing performance
    const top10Companies = useMemo(() => {
        if (displayCompanies.length === 0) return [];

        // 1. Sort by npsScore descending
        const sorted = [...displayCompanies].sort((a, b) => b.npsScore - a.npsScore);

        // 2. Take the top 10
        return sorted.slice(0, 10);
    }, [displayCompanies]);


    return (
        <div className="relative min-h-screen bg-black text-gray-50">
            
<button 
                onClick={goBack}
                className="absolute top-4 left-4 p-2 rounded-full text-gray-300 hover:bg-gray-800 transition duration-150 z-50"
                aria-label="Go Back"
            >
                <ArrowLeft className="w-6 h-6" />
            </button>


            <div className="flex flex-col items-center pt-8 pb-12 px-4 max-w-4xl mx-auto">
                
                <h1 className="text-3xl sm:text-4xl font-extrabold text-green-600 mt-12 mb-4 text-center">
                    NPS Company Leaderboard
                </h1>
                <p className="text-lg text-gray-400 mb-8 text-center">
                    Find a company's score or see the top-rated companies globally.
                </p>
                
                {/* Search Input Container - Smaller and towards the top */}
                <div className="w-full relative z-30 mb-12 max-w-xl shadow-xl rounded-xl transition duration-300 focus-within:ring-4 focus-within:ring-green-400/50"> 
                    <input
                        type="text"
                        placeholder="Search company name..."
                        value={searchQuery}
                        onChange={(e) => {setSearchQuery(e.target.value.trim())}}
                        onBlur={() => {
                            setTimeout(() => {
                                    setCompanies([]);
                                    setIsResultsVisible(false)
                                }, 200);
                            
                        }}
                        className="w-full py-3 pl-14 pr-6 text-lg border border-gray-700 bg-gray-800 text-gray-50 rounded-xl focus:outline-none focus:border-green-600 transition duration-150 placeholder-gray-500 font-medium" // Adjusted padding/size
                        aria-label="Company Search Input"
                    />
                    <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" /> {/* Adjusted size/position */}
                    
                    {/* Search Results Dropdown */}
                    {isResultsVisible && (
                    <div 
                        className="absolute top-full mt-2 w-full bg-gray-800 border border-gray-700 rounded-xl shadow-2xl overflow-hidden max-h-80 overflow-y-auto z-40"
                        role="listbox"
                    >
                        <div className="py-2 px-6 bg-green-900/50 text-sm font-bold text-green-300 border-b border-gray-700 sticky top-0 z-10">
                            Results for "<span className="font-extrabold">{searchQuery}</span>" ({companies.length})
                        </div>
                        
                        {companies.length > 0 ? (
                            companies.map((company:any) => (
                                // NOTE: The button needs an onClick to navigate or select the company for score submission/view.
                                <Link
                                    key={company.domain.domain}
                                    href={`/nps/dashboard/${company.domain.domain}`}
                                    className="flex items-center w-full px-6 py-3 text-left text-gray-50 hover:bg-gray-700 hover:text-green-300 transition duration-150 focus:outline-none focus:bg-gray-700 border-b border-gray-700 last:border-b-0"
                                    role="option"
                                >
                                    <img src={company.assets?.logoSquare?.src} alt="Company Icon" className="w-5 h-5 mr-4 text-green-400 flex-shrink-0" />
                                    <span className="font-medium truncate text-base">{company.about.name}</span>
                                </Link>
                            ))
                        ) : (
                            <div className="p-4 text-center text-gray-400">
                                No companies found matching your search. Try a different name.
                            </div>
                        )}

                    </div>
                    )}
                </div>

                {/* Main Scoreboard Content */}
                <div className="w-full">
                    <h2 className="text-2xl font-bold text-green-400 mb-6 border-b border-gray-700 pb-2 flex items-center">
                        <Building2 className="w-6 h-6 mr-2"/> Top 10 NPS Scores
                    </h2>

                    {top10Companies.length > 0 ? (
                        <div className="space-y-4">
                            {top10Companies.map((company, index) => (
                        <Link
                        key={company.domain}
                        href={`/nps/dashboard/${company.domain}`}
                        >
                                <CompanyNPSCard key={company.domain} company={company} rank={index} />
                        </Link>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center p-10 bg-gray-800/50 rounded-xl text-gray-400 border border-gray-700">
                            {displayCompanies.length === 0 
                                ? "Loading company scores..." 
                                : "No companies found with an NPS score to display in the leaderboard."}
                        </div>
                    )}
                </div>
            </div>
            
        </div>
    );
}

// NOTE: You will need the `framer-motion` library installed for the subtle animations: `npm install framer-motion`