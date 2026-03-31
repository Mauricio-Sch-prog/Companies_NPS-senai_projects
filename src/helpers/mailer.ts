import nodemailer from "nodemailer";
import User from "@/models/user.model";
import bcryptjs from "bcryptjs";

export const sendEmail = async ({ email, emailType, userId }: any) => {
	try {
		const hashedToken = await bcryptjs.hash(userId.toString(), 10);

		if (emailType === "verify") {
			await User.findByIdAndUpdate(userId, {
				verifyToken: hashedToken,
				verifyTokenExpiry: Date.now() + 3600000,
			});
		} else if (emailType === "forgot") {
			await User.findByIdAndUpdate(userId, {
				forgotPasswordToken: hashedToken,
				forgotPasswordTokenExpiry: Date.now() + 3600000,
			});
		}

		const transport = nodemailer.createTransport({
			host: process.env.MAILTRAP_SMTP_HOST!,
			port: 2525,
			auth: {
				user: process.env.MAILTRAP_SMTP_USER!,
				pass: process.env.MAILTRAP_SMTP_PASS!,
			},
		});

		const mailOptions = {
			from: "mauricio.ass.2016@gmail.com",
			to: email,
			subject:
				emailType === "verify" ? "Verify your email" : "Reset your password",
			html: `<p>Click <a href="http://localhost:3010/${emailType === 'verify' ? "verifyEmail" : "resetpassword"}?token=${hashedToken}">here</a> to ${
				emailType === "verify" ? "verify your email" : "reset your password"
			}. or copy and paste the link below. <br/>http://localhost:3010/${emailType === 'verify' ? "verifyEmail" : "resetpassword"}?token=${hashedToken}</p>`,
		};

        const mailResponse = await transport.sendMail(mailOptions);



	} catch (error: any) {
		throw new Error(error.message);
	}
};
