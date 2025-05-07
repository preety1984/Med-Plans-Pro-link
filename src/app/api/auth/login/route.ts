import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ success: false, error: 'Email and password are required.' }, { status: 400 });
    }

    const apiKey = process.env.FIREBASE_WEB_API_KEY;
    if (!apiKey) {
      console.error('Firebase Web API Key is not configured.');
      return NextResponse.json({ success: false, error: 'Server configuration error.' }, { status: 500 });
    }

    const firebaseAuthUrl = `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${apiKey}`;

    const response = await fetch(firebaseAuthUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        password,
        returnSecureToken: true,
      }),
    });

    const responseData = await response.json();

    if (!response.ok) {
      let errorMessage = 'Authentication failed.';
      if (responseData.error?.message) {
        switch (responseData.error.message) {
          case 'INVALID_LOGIN_CREDENTIALS':
            errorMessage = 'Invalid email or password.';
            break;
          case 'USER_DISABLED':
            errorMessage = 'This user account has been disabled.';
            break;
          // Add more specific Firebase error messages as needed
          default:
            errorMessage = responseData.error.message;
        }
      }
      return NextResponse.json({ success: false, error: errorMessage, firebaseError: responseData.error }, { status: response.status });
    }

    // On success, Firebase returns idToken, refreshToken, expiresIn, localId, etc.
    // You might want to set a cookie here or return the idToken to the client.
    // For simplicity, returning relevant parts of the response.
    return NextResponse.json({
      success: true,
      message: 'Login successful.',
      idToken: responseData.idToken,
      email: responseData.email,
      localId: responseData.localId,
      // expiresIn: responseData.expiresIn, // Client can use this to manage token refresh
    });

  } catch (error) {
    console.error('Login API error:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred during login.';
    return NextResponse.json({ success: false, error: `Login failed: ${errorMessage}` }, { status: 500 });
  }
}