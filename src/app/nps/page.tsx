"use client"

import toast from "react-hot-toast";
import React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import axios from "axios";

const buttonBaseClasses = `
    w-full 
    p-8 
    text-white 
    text-2xl 
    font-semibold 
    rounded-2xl 
    shadow-xl 
    cursor-pointer
    
    transition-all 
    duration-300 
    ease-in-out
    
    transform 
    hover:scale-[1.03] 
    hover:shadow-2xl 
    
    tracking-wide
`;

// Updated component to remove unused variables (like router)
export default function MainNpsFunctionsPage() {
    const router = useRouter(); 

    const logout = async () => {
		try {
			const res = await axios.get("/api/users/logout");
			toast.success("Logout successful");
			router.push("/login");
		} catch (error: any) {
			console.log(`login failed: ${error.message}`);
			toast.error(error.message);
		}
	};

    return (
  
        <div className="flex flex-col justify-center items-center min-h-screen p-4">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-8 max-w-7xl w-full">
                
                <Link href={`/nps/addscore`}>
                <button 
                    className={`${buttonBaseClasses} bg-blue-700 hover:bg-blue-600`}
                    >
                    Score a Company
                </button>
                </Link>

        
                <Link href={`/nps/dashboard`}>
                <button 
                    className={`${buttonBaseClasses} bg-green-500 hover:bg-green-400`}
                    >
                    Company Dashboard
                </button>
                </Link>

               <button
				onClick={logout}
				className={`${buttonBaseClasses} bg-red-500 hover:bg-red-400`}
                >
				Logout
			</button>


            </div>
        </div>
    );
}