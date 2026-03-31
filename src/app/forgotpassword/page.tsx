"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";

export default function ForgotPasswordPage() {
	const router = useRouter();

	const [email, setEmail] = React.useState({email : ''});
	const [buttonDisabled, setButtonDisabled] = React.useState(false);
	const [loading, setLoading] = React.useState(false);

	const send = async () => {
		try {
			setLoading(true);
			const response = await axios.post("/api/users/forgotpassword", email);
			console.log(`Reset password email sent : ${response.data}`);
			toast.success("Reset password send to your email");
			router.push("/login");
		} catch (error: any) {
			console.log(`Reset request failed: ${error.message}`);
			toast.error(error.message);
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		if (email.email.length > 0) {
			setButtonDisabled(false);
		} else {
			setButtonDisabled(true);
		}
	}, [email]);

	return (
		<div className="flex justify-center items-center flex-col min-h-screen">
			<h2 className="mb-8 text-2xl">{loading ? 'Loading...' : "Send your email and we'll send you a reset password to your email"}</h2>

			<label htmlFor="email"></label>
			<input
				className="focus:outline-none bg-white rounded-[7px] m-3 p-1 text-black"
				type="text"
				id="email"
				name="email"
				value={email.email}
				onChange={(e) => setEmail({email: e.target.value})}
				placeholder="Email"
			/>

			<button
				className="font-bold text-2xl mb-5 border-3 rounded-[6px] p-3 border-[#0a0a0a] hover:border-white transition-all duration-500"
				onClick={send}
			>
				{buttonDisabled ? "Please type your email" : "Send request"}
			</button>
		</div>
	);
}
