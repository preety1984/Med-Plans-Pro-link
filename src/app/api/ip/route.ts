
import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // Standard headers for IP address
    const forwarded = request.headers.get('x-forwarded-for');
    const realIp = request.headers.get('x-real-ip');

    // Vercel-specific header
    const vercelIp = request.headers.get('x-vercel-forwarded-for');
    
    // Determine the most likely IP address
    const ip = vercelIp || forwarded || realIp || request.ip;
    
    if (!ip) {
      return NextResponse.json({ error: 'Could not determine IP address.' }, { status: 400 });
    }

    // Sometimes x-forwarded-for can be a comma-separated list
    const firstIp = ip.split(',')[0].trim();

    return NextResponse.json({ ip: firstIp });
  } catch (error) {
    console.error('Error fetching IP address:', error);
    return NextResponse.json({ error: 'An internal error occurred.' }, { status: 500 });
  }
}
