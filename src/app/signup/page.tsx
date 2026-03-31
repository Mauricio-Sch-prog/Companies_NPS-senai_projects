"use client";
import Link from "next/link";
import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";

export default function SignUpPage() {
	const router = useRouter();

	const [user, setUser] = React.useState({
		email: "",
		password: "",
		username: "",
	});
	const [buttonDisabled, setButtonDisabled] = React.useState(false);
	const [loading, setLoading] = React.useState(false);

	const signup = async () => {
		try {
			setLoading(true)
			const response = await axios.post("/api/users/signup", user )
			console.log(`Signup success : ${ response.data }`);
			toast.success("Signed up succesfully");
			router.push("/login")
			

		} catch (error: any) {
			console.log(`signup failed: ${error.message}`);
			toast.error(error.message)
		}finally{
			setLoading(false)
		}
	};

	useEffect(() => {
		if (
			user.email.length > 0 &&
			user.password.length > 0 &&
			user.username.length > 0
		) {
			setButtonDisabled(false);
		} else {
			setButtonDisabled(true);
		}
	}, [user]);

	return (
		<div className="flex justify-center items-center flex-col min-h-screen">
			<h1>{loading ? "Processing" : "Sing up"}</h1>
			<label htmlFor="username"></label>
			<input
				className="focus:outline-none bg-white rounded-[7px]  m-3 p-1 text-black"
				type="text"
				id="username"
				name="username"
				value={user.username}
				onChange={(e) => setUser({ ...user, username: e.target.value })}
				placeholder="Username"
			/>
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
				onClick={signup}
			>
				{buttonDisabled ? "Please don't signup" : "Singup"}
			</button>
			<h2>
				Already have an account?{" "}
				<Link className="font-bold" href={"/login"}>
					Login
				</Link>
			</h2>
		</div>
	);
}
