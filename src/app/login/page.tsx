"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function LoginPage() {
	const router = useRouter();

	const [user, setUser] = React.useState({
		email: "",
		password: "",
	});
	const [buttonDisabled, setButtonDisabled] = React.useState(false);
	const [loading, setLoading] = React.useState(false);

	const login = async () => {
		try {
			setLoading(true)
			const response = await axios.post("/api/users/login", user);
			console.log(`Signup success : ${response.data}`);
			toast.success("Logged up succesfully");
			router.push("/nps");

		} catch (error: any) {
			console.log(`login failed: ${error.message}`);
			toast.error(error.message);
		} finally{
			setLoading(false)
		}
	};

	useEffect(() => {
		if (user.email.length > 0 && user.password.length > 0) {
			setButtonDisabled(false);
		} else {
			setButtonDisabled(true);
		}
	}, [user]);

	return (
		<div className="flex justify-center items-center flex-col min-h-screen">
			<h1>{loading ? "Processing" : "Login"}</h1>

			<label htmlFor="email"></label>
			<input
				className="focus:outline-none bg-white rounded-[7px] m-3 p-1 text-black"
				type="text"
				id="email"
				name="email"
				value={user.email}
				onChange={(e) => setUser({ ...user, email: e.target.value })}
				placeholder="Email"
			/>
			<label htmlFor="password"></label>
			<input
				className="focus:outline-none bg-white rounded-[7px] m-3 p-1 text-black"
				type="password"
				id="password"
				name="password"
				value={user.password}
				onChange={(e) => setUser({ ...user, password: e.target.value })}
				placeholder="Password"
			/>
			<button
				className="font-bold text-2xl mb-5 border-3 rounded-[6px] p-3 border-[#0a0a0a] hover:border-white transition-all duration-500"
				onClick={login}
			>
				{buttonDisabled ? "Don't login, please, explode" : "Login"}
			</button>
			<h2>
				Don't have an account yet?{" "}
				<Link className="font-bold" href={"/signup"}>
					Sign Up
				</Link>
			</h2>
			<h2>
				Forgot your password?{" "}
				<Link className="font-bold" href={"/forgotpassword"}>
					Forgot password
				</Link>
			</h2>
		</div>
	);
}
