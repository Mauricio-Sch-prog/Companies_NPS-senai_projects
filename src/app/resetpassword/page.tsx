"use client";

import axios from "axios";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function resetPasswordPage() {
	const router = useRouter();

	const [token, setToken] = useState("");
	const [password, setPassword] = useState({
		newPassword: "",
		confirmPassword: "",
	});
	const [buttonDisabled, setButtonDisabled] = useState(false);
	const [error, setError] = useState(false);

	const resetPassword = async () => {
		try {
			if (password.newPassword !== password.confirmPassword)
				return toast.error(
					"Your confirm password doesn't match your new password"
				);

			console.log(password);
			await axios.post("/api/users/resetpassword", {
				token,
				newPassword: password.newPassword,
			});
			toast.success("Your password has been successfully reseted");
			router.push("/login");
		} catch (error: any) {
			setError(true);
			toast.error(`error: ${error.response.data.error}`);
		}
	};

	useEffect(() => {
		const urlToken = window.location.search.split("=")[1];
		console.log(urlToken);

		setToken(urlToken || "");
	}, []);

	useEffect(() => {
		if (token.length > 0) {
		}
	}, [token]);

	useEffect(() => {
		if (
			password.newPassword.length > 0 &&
			password.confirmPassword.length > 0
		) {
			setButtonDisabled(false);
		} else {
			setButtonDisabled(true);
		}
	}, [password]);

	return (
		<div className="flex flex-col items-center justify-center min-h-screen py-2">
			<h1>Reset your password</h1>

			<label htmlFor="newPassword"></label>
			<input
				className="focus:outline-none bg-white rounded-[7px] m-3 p-1 text-black"
				type="password"
				id="newPassword"
				name="newPassword"
				value={password.newPassword}
				onChange={(e) =>
					setPassword({ ...password, newPassword: e.target.value })
				}
				placeholder="New password"
			/>

			<label htmlFor="confirmPassword"></label>
			<input
				className="focus:outline-none bg-white rounded-[7px] m-3 p-1 text-black"
				type="password"
				id="confirmPassword"
				name="confirmPassword"
				value={password.confirmPassword}
				onChange={(e) =>
					setPassword({ ...password, confirmPassword: e.target.value })
				}
				placeholder="Confirm password"
			/>

			<button
				className="font-bold text-2xl mb-5 border-3 rounded-[6px] p-3 border-[#0a0a0a] hover:border-white transition-all duration-500"
				onClick={resetPassword}
			>
				{buttonDisabled ? "Please fill the fields" : "Reset password"}
			</button>

			{error && (
				<div>
					<h2>Error</h2>
				</div>
			)}
		</div>
	);
}
