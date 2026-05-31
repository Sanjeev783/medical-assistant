import { NextRequest, NextResponse } from 'next/server';
import { model } from '@/lib/gemini';

export async function POST(req: NextRequest) {
  try {
    const { lat, lng, country } = await req.json();

    if (!country && (!lat || !lng)) {
      return NextResponse.json({ error: 'Location coordinates or country selection is required' }, { status: 400 });
    }

    let locationInfo = '';
    if (lat && lng && country) {
      locationInfo = `latitude ${lat} and longitude ${lng} in ${country}`;
    } else if (country) {
      locationInfo = `${country}`;
    } else {
      locationInfo = `latitude ${lat} and longitude ${lng}`;
    }

    let originParam = '';
    if (lat && lng) {
      originParam = `origin=${lat},${lng}&`;
    }

    const prompt = `You are a helpful medical assistant. A user is currently located at or interested in finding hospitals near ${locationInfo}. 
    Please recommend 3-5 HIGHLY RECOMMENDED, top-tier hospitals in that specific region/country. 
    For each hospital, you MUST provide:
    1. The **Hospital Name** (use bold text).
    2. A brief description of its specialties and why it is highly recommended.
    3. Step-by-step directions on how to get there from the user's general location via public transport or the quickest route.
    4. A direct Google Maps Directions link formatted exactly as a markdown link, like this:
       [🗺️ Get Directions to Hospital Name](https://www.google.com/maps/dir/?api=1&${originParam}destination=Hospital+Name+City)
    
    Format your response cleanly in Markdown using bullet points, and make it visually appealing and easy to read.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ recommendations: text });
  } catch (error) {
    console.error('Error finding hospitals:', error);
    return NextResponse.json({ error: 'Failed to find hospitals' }, { status: 500 });
  }
}
