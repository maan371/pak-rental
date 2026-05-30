import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Car from '@/models/Car';

export async function GET(request) {
  await dbConnect();
  try {
    const { searchParams } = new URL(request.url);
    const city = searchParams.get('city');
    const type = searchParams.get('type');
    const maxPrice = searchParams.get('maxPrice');

    // Build functional database query based on filters
    let query = {};
    if (city) query.city = new RegExp(city, 'i');
    if (type) query.type = type;
    if (maxPrice) query.pricePerDay = { $lte: Number(maxPrice) };

    const cars = await Car.find(query);
    return NextResponse.json({ success: true, data: cars }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function POST(request) {
  await dbConnect();
  try {
    const body = await request.json();
    const newCar = await Car.create(body);
    return NextResponse.json({ success: true, data: newCar }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}