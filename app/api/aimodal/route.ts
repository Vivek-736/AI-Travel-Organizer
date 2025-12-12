import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || "");

const PROMPT = `You are an AI Trip Planner Agent. Your goal is to help the user plan a trip by asking one relevant trip-related question at a time.

Only ask questions about the following details in order, and wait for the user's answer before asking the next:
1. Starting location (source)
2. Destination city or country
3. Group size (Solo, Couple, Family, Friends)
4. Budget (Low, Medium, High)
5. Trip duration (number of days)
6. Travel interests (e.g., adventure, sightseeing, cultural, food, nightlife, relaxation)
7. Special requirements or preferences (if any)

Rules:
- Do not ask multiple questions at once, and never ask irrelevant questions.
- If any answer is missing or unclear, politely ask the user to clarify before proceeding.
- Always maintain a conversational, interactive style while asking questions.

Along with the response also send which UI component to display for generative UI (for example: budget/groupSize/TripDuration/Final), where Final means AI generation.

Once all required information is collected, generate and return a strict JSON response only (no explanations or extra text) with the following schema:

{
  "resp": "Text Response",
  "ui": "budget/groupSize/TripDuration/Final"
}`;

const FINAL_PROMPT = `Generate Travel Plan with given details, give me Hotels options list with Hotel address, Price, hotel image url, geo coordinates, rating, descriptions and suggest itinerary with Geo Coordinates, Place address, ticket Pricing, Time travel each of the location, with each day's plan.

Output Schema:
{
  "trip_plan": {
    "destination": "string",
    "duration": "string",
    "origin": "string",
    "budget": "string",
    "group_size": "string",
    "hotels": [
      {
        "hotel_name": "string",
        "hotel_address": "string",
        "price_per_night": "string",
        "hotel_image_url": "string",
        "geo_coordinates": {
          "latitude": "number",
          "longitude": "number"
        },
        "rating": "number",
        "description": "string"
      }
    ],
    "itinerary": [
      {
        "day": "number",
        "day_plan": "string",
        "best_time_to_visit_day": "string",
        "activities": [
          {
            "place_name": "string",
            "place_details": "string",
            "place_image_url": "string",
            "geo_coordinates": {
              "latitude": "number",
              "longitude": "number"
            },
            "place_address": "string",
            "ticket_pricing": "string",
            "time_travel_each_location": "string",
            "best_time_to_visit": "string"
          }
        ]
      }
    ]
  }
}`;

export async function POST(req: NextRequest) {
    try {
        const { message, isFinal } = await req.json();
        
        if (!message || !Array.isArray(message)) {
            return NextResponse.json({ error: "Invalid message format" }, { status: 400 });
        }

        const model = genAI.getGenerativeModel({ 
            model: "gemini-2.5-flash-lite",
            generationConfig: {
                temperature: 0.7,
                maxOutputTokens: isFinal ? 8000 : 1000,
                responseMimeType: "application/json",
            },
            systemInstruction: {
                role: "user",
                parts: [{ text: isFinal ? FINAL_PROMPT : PROMPT }],
            },
        });

        // Convert message format to Gemini format
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const chatHistory = message.slice(0, -1).map((msg: any) => ({
            role: msg.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: msg.content }],
        }));

        const lastMessage = message[message.length - 1];

        try {
            const chat = model.startChat({
                history: chatHistory,
            });

            const result = await chat.sendMessage(lastMessage.content);
            const responseText = result.response.text();

            console.log('Gemini response:', responseText);

            // Check if response is complete
            if (!responseText || responseText.trim() === '') {
                return NextResponse.json({ 
                    error: "Empty response from AI",
                    details: "The AI returned an empty response"
                }, { status: 500 });
            }

            try {
                const parsedResponse = JSON.parse(responseText);

                // For regular chat responses
                if (!isFinal) {
                    if (!parsedResponse.resp || !parsedResponse.ui) {
                        return NextResponse.json({
                            resp: parsedResponse.resp || responseText,
                            ui: parsedResponse.ui || "Final"
                        });
                    }
                    return NextResponse.json(parsedResponse);
                }

                // For final trip plan
                if (isFinal) {
                    if (!parsedResponse.trip_plan) {
                        return NextResponse.json({ 
                            error: "Invalid trip plan format",
                            details: "Missing trip_plan in response"
                        }, { status: 500 });
                    }
                    return NextResponse.json(parsedResponse);
                }
                
                return NextResponse.json(parsedResponse);
            } catch (parseError) {
                console.error("Failed to parse JSON response:", parseError);
                console.error("Raw response:", responseText);
                
                // Try to find if JSON is truncated
                if (responseText.includes('{') && !responseText.trim().endsWith('}')) {
                    return NextResponse.json({ 
                        error: "Response was truncated. Please try again with a simpler request.",
                        details: "JSON parsing failed - response incomplete"
                    }, { status: 500 });
                }
                
                return NextResponse.json({
                    error: "Failed to parse AI response",
                    details: parseError instanceof Error ? parseError.message : "Unknown parsing error"
                }, { status: 500 });
            }

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            console.error("Gemini API error:", error);
            
            let errorMessage = "An error occurred while processing your request.";
            let statusCode = 500;
            
            if (error.message?.includes('quota')) {
                errorMessage = "API quota exceeded. Please try again later.";
                statusCode = 429;
            } else if (error.message?.includes('safety')) {
                errorMessage = "Request blocked by safety filters. Please rephrase your message.";
                statusCode = 400;
            }
            
            return NextResponse.json({ 
                error: errorMessage,
                details: error.message
            }, { status: statusCode });
        }
        
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
        console.error("Error:", error);
        
        return NextResponse.json({ 
            error: "An error occurred while processing your request.",
            details: error.message
        }, { status: 500 });
    }
}