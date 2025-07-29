
import dbConnect from '@/lib/dbConnect';
import UserModel from '@/models/User';
import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  await dbConnect();

  try {
    const { username, email, password } = await request.json();

    if (!username || !email || !password) {
      return NextResponse.json({ success: false, message: 'Username, email, and password are required.' }, { status: 400 });
    }
    if (password.length < 6) {
        return NextResponse.json({ success: false, message: 'Password must be at least 6 characters.' }, { status: 400 });
    }

    const existingUserByEmail = await UserModel.findOne({ email });
    if (existingUserByEmail) {
      return NextResponse.json(
        { success: false, message: 'Email already exists' },
        { status: 409 }
      );
    }
    
    const existingUserByUsername = await UserModel.findOne({ username });
    if (existingUserByUsername) {
      return NextResponse.json(
        { success: false, message: 'Username already exists' },
        { status: 409 }
      );
    }

    const userCount = await UserModel.countDocuments();
    const role = userCount === 0 ? 'admin' : 'user';

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new UserModel({
      username,
      email,
      password: hashedPassword,
      role,
    });

    await newUser.save();

    const userToReturn = {
        id: newUser._id.toString(),
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
        createdAt: newUser.createdAt.toISOString(),
    };

    return NextResponse.json(
      { success: true, message: `User registered successfully as ${role}`, user: userToReturn },
      { status: 201 }
    );
  } catch (error) {
    console.error('--- REGISTRATION ERROR ---');
    console.error(`Timestamp: ${new Date().toISOString()}`);
    if (error instanceof Error) {
        console.error(`Error Name: ${error.name}`);
        console.error(`Error Message: ${error.message}`);
        console.error(`Stack Trace: ${error.stack}`);
    } else {
        console.error('An unknown error object was caught:', error);
    }
    console.error('--- END REGISTRATION ERROR ---');
    
    return NextResponse.json(
      { success: false, message: 'An internal server error occurred during registration.' },
      { status: 500 }
    );
  }
}
