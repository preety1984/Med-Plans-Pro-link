
import dbConnect from '@/lib/dbConnect';
import UserModel from '@/models/User';
import bcrypt from 'bcryptjs';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  await dbConnect();

  try {
    const { username, email, password } = await request.json();

    // --- Input validation ---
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
        { status: 409 } // Use 409 Conflict for existing resources
      );
    }
    
    const existingUserByUsername = await UserModel.findOne({ username });
    if (existingUserByUsername) {
      return NextResponse.json(
        { success: false, message: 'Username already exists' },
        { status: 409 }
      );
    }

    // Check if this is the first user
    const userCount = await UserModel.countDocuments();
    const role = userCount === 0 ? 'admin' : 'user';

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new UserModel({
      username,
      email,
      password: hashedPassword,
      role, // Assign role here
    });

    await newUser.save();

    // Exclude password from the returned user object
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
    // --- Improved Error Logging ---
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
