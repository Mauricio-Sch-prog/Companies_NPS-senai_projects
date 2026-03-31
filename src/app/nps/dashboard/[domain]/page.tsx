"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { use, useEffect, useState, useCallback, useMemo } from "react";
import { ArrowLeft } from "lucide-react";
import { Doughnut, Bar } from 'react-chartjs-2'

import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
} from 'chart.js';

ChartJS.register(
    ArcElement,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    BarElement,
    Title
);

interface Score {
    _id: string;
    score: number;
    comment: string;
    company_img_src: string;
}

interface CompanyData {
    name: string;
    domain: string;
    npsScore: number;
    npsMessage: string;
}

interface FetchedData {
    company: CompanyData;
    scores: Score[];
}

export default function CompanyScorePage({ params }: { params: Promise<{ domain: string }> }) {
    const { domain } = use(params);

    const router = useRouter();
    const [companyData, setCompanyData] = useState<Partial<CompanyData>>({
    name: "",
    domain: "",
    npsScore: 0,
    npsMessage: "",
});
    const [companyScores, setCompanyScores] = useState<Score[]>([]);
    const [isLoading, setIsLoading] = useState(true); 

    const goBack = () => {
        router.back();
    };

    // --- Data Fetching Logic ---
    const getCompanyDetail = useCallback(async () => {
        try {
            const res = await axios.post("/api/nps/company&scores", { domain });
            const data: FetchedData = res.data.data;

            setCompanyData(data.company);
            setCompanyScores(data.scores);
        } catch (error) {
            console.error("Error fetching company details:", error);
        } finally {
            setIsLoading(false); 
        }
    }, [domain]);

    // Initial Fetch and Auto-Refresh (every 15 seconds)
    useEffect(() => {
        getCompanyDetail();

        const intervalId = setInterval(() => {
            getCompanyDetail();
        }, 15000); 

        return () => clearInterval(intervalId);
    }, [getCompanyDetail]); 

    // --- NPS Calculation Logic ---
    const calculateNPSCategories = (scores: Score[]) => {
        let promoters = 0;
        let passives = 0;
        let detractors = 0;

        scores.forEach(score => {
            if (score.score >= 9) {
                promoters++;
            } else if (score.score >= 7) {
                passives++;
            } else {
                detractors++;
            }
        });

        const total = scores.length;
        const promoterPct = total > 0 ? (promoters / total) * 100 : 0;
        const passivePct = total > 0 ? (passives / total) * 100 : 0;
        const detractorPct = total > 0 ? (detractors / total) * 100 : 0;

        return {
            promoters: promoterPct,
            passives: passivePct,
            detractors: detractorPct,
        };
    };

    const npsCategories = useMemo(() => calculateNPSCategories(companyScores), [companyScores]);
    const totalNPS = companyData?.npsScore || 0;

    // --- Chart Data & Options (Unchanged) ---
    const doughnutData = {
        labels: ['Detractors (0-6)', 'Passives (7-8)', 'Promoters (9-10)'],
        datasets: [
            {
                label: 'Percentage of Responses',
                data: [npsCategories.detractors, npsCategories.passives, npsCategories.promoters],
                backgroundColor: [
                    'rgba(239, 68, 68, 0.8)', 
                    'rgba(251, 191, 36, 0.8)', 
                    'rgba(34, 197, 94, 0.8)', 
                ],
                borderColor: ['#1f2937', '#1f2937', '#1f2937'], 
                borderWidth: 2,
            },
        ],
    };

    const doughnutOptions = {
        responsive: true,
        plugins: {
            legend: {
                position: 'bottom' as const,
                labels: {
                    color: '#e5e7eb', 
                },
            },
            title: {
                display: true,
                text: 'NPS Category Breakdown',
                color: '#f9fafb', 
                font: {
                    size: 16
                }
            },
            tooltip: {
                callbacks: {
                    label: function (context: any) {
                        let label = context.label || '';
                        if (label) {
                            label += ': ';
                        }
                        if (context.parsed !== null) {
                            label += context.parsed.toFixed(2) + '%';
                        }
                        return label;
                    }
                }
            }
        },
    };

    const barData = {
        labels: ['NPS Score'],
        datasets: [
            {
                label: 'NPS',
                data: [totalNPS],
                backgroundColor: [
                    totalNPS >= 50 ? 'rgba(34, 197, 94, 0.8)' : 
                    totalNPS >= 0 ? 'rgba(251, 191, 36, 0.8)' : 
                    'rgba(239, 68, 68, 0.8)' 
                ],
                borderColor: ['#1f2937'],
                borderWidth: 1,
            },
        ],
    };

    const barOptions = {
        responsive: true,
        plugins: {
            legend: {
                display: false,
            },
            title: {
                display: true,
                text: 'Overall NPS Score',
                color: '#f9fafb', 
                font: {
                    size: 16
                }
            },
        },
        scales: {
            y: {
                min: -100,
                max: 100,
                ticks: {
                    color: '#e5e7eb',
                },
                grid: {
                    color: '#374151', 
                },
            },
            x: {
                ticks: {
                    color: '#e5e7eb',
                },
                grid: {
                    color: '#374151',
                },
            }
        }
    };

    // --- Loading State Render ---
    if (isLoading) {
        return (
            <div className="relative min-h-screen bg-black flex flex-col items-center justify-center">
                <svg 
                    className="animate-spin h-10 w-10 text-green-400" 
                    xmlns="http://www.w3.org/2000/svg" 
                    fill="none" 
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                >
                    <circle 
                        className="opacity-25" 
                        cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4">
                    </circle>
                    <path 
                        className="opacity-75" 
                        fill="currentColor" 
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z">
                    </path>
                </svg>
                <p className="text-gray-300 text-lg mt-4">Loading company data...</p>
            </div>
        );
    }

    if (companyScores.length === 0) {
        return (
            <div className="relative min-h-screen bg-black text-gray-50">
                <button
                    onClick={goBack}
                    className="top-4 left-4 p-2 rounded-full text-gray-300 hover:bg-gray-800 transition duration-150 z-50"
                    aria-label="Go Back"
                >
                    <ArrowLeft className="w-6 h-6" />
                </button>
                
                <div className="flex flex-col items-center justify-center h-screen -mt-20">
                    <h2 className="text-4xl font-bold text-gray-200 mb-4">No Data Available 😔</h2>
                    <p className="text-xl text-gray-400 text-center">
                        There are no scores recorded for the company {companyData?.name || domain} yet.
                    </p>
                    <p className="text-gray-500 mt-2">
                        
                        Check back later once some customer feedback has been collected.
                    </p>
                    <button>GO BACK</button>
                </div>
            </div>
        );
    }

   
    const companyImgSrc = companyScores[0].company_img_src || 'https://via.placeholder.com/150?text=Logo';


    return (
        <div className="relative min-h-screen bg-black text-gray-50">

            <button
                onClick={goBack}
                className="absolute top-4 left-4 p-2 rounded-full text-gray-300 hover:bg-gray-800 transition duration-150 z-50"
                aria-label="Go Back"
            >
                <ArrowLeft className="w-6 h-6" />
            </button>


    
            <div className="flex flex-col items-center pt-8 pb-12 px-4 max-w-6xl mx-auto">
                
                {/* 5. Company Profile Header */}
                <div className="w-full bg-gray-900 rounded-lg shadow-xl p-6 mb-8 mt-12 flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
                    <img
                        src={companyImgSrc}
                        alt={`${companyData?.name} Logo`}
                        className="w-20 h-20 object-contain rounded-full border-4 border-gray-700 bg-white p-1"
                    />
                    <div className="text-center md:text-left">
                        <h1 className="text-3xl font-bold text-white">{companyData?.name || 'Company Name'}</h1>
                        <p className="text-gray-400">Domain: {companyData?.domain || 'N/A'}</p>
                        <div className="mt-2 p-2 rounded bg-gray-800 text-sm italic" dangerouslySetInnerHTML={{ __html: companyData?.npsMessage || 'NPS message will appear here upon data fetch.' }} />
                        <p className="mt-2 text-gray-300">Total Scores Recorded: {companyScores.length}</p>
                    </div>
                </div>

                <hr className="w-full border-gray-700 mb-8" />

                {/* 6. Charts Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full">
                    
                    {/* Doughnut Chart Card */}
                    <div className="bg-gray-900 p-6 rounded-lg shadow-xl min-h-[300px] flex flex-col justify-center">
                        <Doughnut data={doughnutData} options={doughnutOptions as any} />
                        <div className="mt-4 text-center text-gray-400 text-sm">
                            <p>Promoters: {npsCategories.promoters.toFixed(2)}%</p>
                            <p>Passives: {npsCategories.passives.toFixed(2)}%</p>
                            <p>Detractors: {npsCategories.detractors.toFixed(2)}%</p>
                        </div>
                    </div>
                    
                    {/* Bar Chart Card */}
                    <div className="bg-gray-900 p-6 rounded-lg shadow-xl min-h-[300px] flex flex-col justify-center">
                        <Bar data={barData} options={barOptions as any} />
                        <div className="mt-4 text-center">
                            <h3 className="text-5xl font-extrabold" style={{ color: 
                                totalNPS >= 50 ? '#22c55e' : 
                                totalNPS >= 0 ? '#f59e0b' : 
                                '#ef4444' 
                            }}>
                                {totalNPS}
                            </h3>
                            <p className="text-gray-400 mt-1">Net Promoter Score</p>
                        </div>
                    </div>
                    
                </div>
                <div className="w-full bg-gray-900 rounded-lg shadow-xl p-6 mb-8 mt-12 flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6">
                    
                    {companyScores.length > 0 ? (
                            companyScores.map((score:any) => (
                                // NOTE: The button needs an onClick to navigate or select the score for score submission/view.
                                <div
                                    key={score._id}
                                    className="  w-full px-6 py-3 text-left text-gray-50 hover:bg-gray-700 hover:text-green-300 transition duration-150 focus:outline-none focus:bg-gray-700 border-b border-gray-700 last:border-b-0"
                                    role="option"
                                >
                                    <span className="font-medium truncate text-base">{score.score} </span>
                                    <p>   { score.comment}</p>
                                </div>
                            ))
                        ) : (
                            <div className="p-4 text-center text-gray-400">
                                No companies found matching your search. Try a different name.
                            </div>
                        )}
                    
                </div>
            </div>
        </div>
    );
}