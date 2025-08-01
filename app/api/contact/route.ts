import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: Request) {
  const { name, email, message } = await req.json();

  // Setup transport using your Gmail
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: 'mosbehhassen321@gmail.com',
      pass: process.env.EMAIL_PASS, // Store this in a .env file
    },
  });

  const mailOptions = {
    from: email,
    to: 'mosbehhassen321@gmail.com',
    subject: `New contact from ${name}`,
    text: `Name: ${name}\nEmail: ${email}\nMessage: ${message}`,
  };

  try {
    await transporter.sendMail(mailOptions);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Email error:', error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
