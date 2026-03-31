"use client";

import axios from "axios";
import React, { useState, useEffect } from "react";
import Link from "next/link";

export default function verifyEmailPage() {
	const [token, setToken] = useState("");
	const [verified, setVerified] = useState(false);
	const [error, setError] = useState(false);

	const verifyEmail = async () => {
		try {
			console.log('w');
			await axios.post("/api/users/verifyemail", { token });
			setVerified(true)
		} catch (error: any) {
			
			
			setError(true);
			console.log(error.response.data);
		}
	};

	useEffect(() => {
		const urlToken = window.location.search.split("=")[1];
		console.log(urlToken);
		
		setToken(urlToken || '');
	}, []);

	useEffect(() => {
		if (token.length > 0) {
			verifyEmail();
		}
	}, [token]);

	return (
		<div className="flex flex-col items-center justify-center min-h-screen py-2">
			<h1>Verify email</h1>
			<h2>{token ? `${token}` : "No token"}</h2>

			{verified && (
				<div>
					<h2>Your email is verified</h2>
					<Link href="/login">Login</Link>
				</div>
			)}

			{error && (
				<div>
					<h2>Error</h2>
				</div>
			)}
		</div>
	);
}
