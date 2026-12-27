import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { prisma } from "./prisma";
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  host: "smtp.example.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),

  user: {
    additionalFields: {
      role: {
        type: "string",
        defaultValue: "USER",
        required: true,
      },
      phone: {
        type: "string",
        required: false,
      },
      status: {
        type: "string",
        defaultValue: "ACTIVE",
        required: true,
      },
    },
  },

  emailAndPassword: {
    enabled: true,
    autoSignIn: false,
    requireEmailVerification: true,
  },

  emailVerification: {
    sendOnSignUp: true,

    sendVerificationEmail: async ({ user, url, token }, request) => {
      const verificationUrl = `${process.env.APP_URL}/verify-email?token=${token}`;

      await transporter.sendMail({
        from: '"Your App" <team@example.com>',
        to: user.email,
        subject: "Verify your email address",
        text: `Hello ${user.name || "there"}, please verify your email address by visiting: ${verificationUrl}`,

        html: `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8" />
          <meta name="viewport" content="width=device-width, initial-scale=1.0" />
          <title>Verify Your Email</title>
        </head>

        <body style="
          margin: 0;
          padding: 0;
          background-color: #f4f5f7;
          font-family: Arial, Helvetica, sans-serif;
          color: #1f2937;
        ">

          <table width="100%" cellpadding="0" cellspacing="0" role="presentation"
            style="background-color: #f4f5f7; padding: 40px 16px;">
            <tr>
              <td align="center">

                <table width="100%" cellpadding="0" cellspacing="0" role="presentation"
                  style="
                    max-width: 520px;
                    background-color: #ffffff;
                    border-radius: 12px;
                    overflow: hidden;
                  ">

                  <!-- Header -->
                  <tr>
                    <td align="center" style="padding: 32px 24px 20px;">
                      <h2 style="
                        margin: 0;
                        font-size: 24px;
                        font-weight: 700;
                        color: #111827;
                      ">
                        Your App
                      </h2>
                    </td>
                  </tr>

                  <!-- Content -->
                  <tr>
                    <td style="padding: 20px 36px 36px;">

                      <h1 style="
                        margin: 0 0 16px;
                        font-size: 25px;
                        line-height: 1.4;
                        text-align: center;
                        color: #111827;
                      ">
                        Verify your email address
                      </h1>

                      <p style="
                        margin: 0 0 16px;
                        font-size: 15px;
                        line-height: 1.7;
                        color: #4b5563;
                      ">
                        Hi ${user.name || "there"},
                      </p>

                      <p style="
                        margin: 0 0 28px;
                        font-size: 15px;
                        line-height: 1.7;
                        color: #4b5563;
                        text-align: center;
                      ">
                        Thanks for signing up! We're excited to have you on board.
                        Please verify your email address to activate your account
                        and get started.
                      </p>

                      <!-- CTA Button -->
                      <table cellpadding="0" cellspacing="0" role="presentation"
                        align="center">
                        <tr>
                          <td align="center" bgcolor="#4F46E5"
                            style="border-radius: 8px;">
                            <a href="${verificationUrl}"
                              target="_blank"
                              style="
                                display: inline-block;
                                padding: 15px 32px;
                                color: #ffffff;
                                font-size: 15px;
                                font-weight: 600;
                                text-decoration: none;
                                border-radius: 8px;
                              ">
                              Verify Email Address
                            </a>
                          </td>
                        </tr>
                      </table>

                      <p style="
                        margin: 28px 0 10px;
                        font-size: 13px;
                        line-height: 1.6;
                        color: #6b7280;
                        text-align: center;
                      ">
                        If the button doesn't work, copy and paste this link
                        into your browser:
                      </p>

                      <p style="
                        margin: 0;
                        font-size: 12px;
                        line-height: 1.6;
                        text-align: center;
                        word-break: break-all;
                      ">
                        <a href="${verificationUrl}"
                          style="color: #4F46E5; text-decoration: underline;">
                          ${verificationUrl}
                        </a>
                      </p>

                      <p style="
                        margin: 28px 0 0;
                        font-size: 13px;
                        line-height: 1.6;
                        color: #6b7280;
                        text-align: center;
                      ">
                        If you didn't create an account, you can safely ignore
                        this email.
                      </p>

                    </td>
                  </tr>

                  <!-- Footer -->
                  <tr>
                    <td align="center" style="
                      padding: 20px 24px;
                      background-color: #f9fafb;
                      border-top: 1px solid #e5e7eb;
                    ">
                      <p style="
                        margin: 0;
                        font-size: 12px;
                        color: #9ca3af;
                      ">
                        © ${new Date().getFullYear()} Your App. All rights reserved.
                      </p>
                    </td>
                  </tr>

                </table>

              </td>
            </tr>
          </table>

        </body>
        </html>
      `,
      });

      console.log("Verification email sent successfully");
    },
  },
});
