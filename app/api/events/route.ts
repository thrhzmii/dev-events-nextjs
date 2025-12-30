import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Event from '@/database/event.model';
import mongoose from 'mongoose';

export async function POST(req: NextRequest) {
    try {
        console.log("1. Starting POST request");
        console.log("2. MONGODB_URI exists:", !!process.env.MONGODB_URI);

        await connectDB();
        console.log("3. Connected to DB, state:", mongoose.connection.readyState);

        const formData = await req.formData();
        console.log("4. FormData entries:", Array.from(formData.entries()));

        const event: any = {};

        for (const [key, value] of formData.entries()) {
            if (event[key]) {
                event[key] = Array.isArray(event[key]) ? [...event[key], value] : [event[key], value];
            } else {
                event[key] = value;
            }
        }

        // Ensure agenda and tags are arrays
        if (event.agenda && typeof event.agenda === 'string') {
            event.agenda = [event.agenda];
        }
        if (event.tags && typeof event.tags === 'string') {
            event.tags = [event.tags];
        }

        console.log("5. Event object:", event);

        const createdEvent = await Event.create(event);
        console.log("6. Event created:", createdEvent._id);

        return NextResponse.json({
            message: 'Event created successfully.',
            event: createdEvent
        }, { status: 201 });

    } catch (e: unknown) {
        console.error("ERROR:", e);

        if (e instanceof mongoose.Error.ValidationError) {
            return NextResponse.json({
                message: "Validation failed",
                error: e.message
            }, { status: 400 });
        }

        return NextResponse.json({
            message: "Event Creation Failed",
            error: e instanceof Error ? e.message : 'Unknown error'
        }, { status: 500 });
    }
}

export async function GET() {
    const con = await connectDB();
    console.log(con)
    return new NextResponse('connected');
}