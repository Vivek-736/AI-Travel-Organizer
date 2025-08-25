import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
    baseURL: "https://openrouter.ai/api/v1",
    apiKey: process.env.OPENROUTER_API_KEY,
});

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

async function retryWithBackoff<T>(
    fn: () => Promise<T>,
    maxRetries: number = 3,
    baseDelay: number = 1000
): Promise<T> {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let lastError: any;
    
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
            return await fn();
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } catch (error: any) {
            lastError = error;
            
            if (error.status && error.status >= 400 && error.status < 500 && error.status !== 429) {
                throw error;
            }
            
            if (attempt === maxRetries) {
                throw error;
            }

            const delay = baseDelay * Math.pow(2, attempt);
            console.log(`Attempt ${attempt + 1} failed, retrying in ${delay}ms...`);
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }
    
    throw lastError;
}

export async function POST(req: NextRequest) {
    try {
        const { message, isFinal } = await req.json();
        
        if (!message || !Array.isArray(message)) {
            return NextResponse.json({ error: "Invalid message format" }, { status: 400 });
        }

        const models = [
            "openai/gpt-3.5-turbo",
            "meta-llama/llama-3.1-8b-instruct:free",
            "microsoft/wizardlm-2-8x22b:nitro",
            "openai/gpt-oss-20b:free"
        ];

        let completion;
        let lastError;

        for (const model of models) {
            try {
                console.log(`Trying model: ${model}`);
                
                completion = await retryWithBackoff(async () => {
                    return await openai.chat.completions.create({
                        model: model,
                        response_format: { type: 'json_object' },
                        messages: [
                            {
                                role: 'system',
                                content: isFinal ? FINAL_PROMPT : PROMPT,
                            },
                            ...message
                        ],
                        max_tokens: isFinal ? 3000 : 1000,
                        temperature: 0.7,
                    });
                });

                console.log(`Successfully used model: ${model}`);
                break;
                
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            } catch (error: any) {
                console.error(`Model ${model} failed:`, error.message);
                lastError = error;
                
                if (error.status === 503 || error.status === 502) {
                    continue;
                }
                
                if (error.status >= 500) {
                    continue;
                }

                break;
            }
        }

        if (!completion) {
            console.error("All models failed:", lastError);
            return NextResponse.json({ 
                error: "All AI models are currently unavailable. Please try again in a moment.",
                details: lastError?.message || "Service temporarily unavailable"
            }, { status: 503 });
        }

        const responseMessage = completion.choices[0].message;
        
        if (!responseMessage.content) {
            return NextResponse.json({ error: "No response content received" }, { status: 500 });
        }

        try {
            const parsedResponse = JSON.parse(responseMessage.content);

            if (!parsedResponse.resp || !parsedResponse.ui) {
                return NextResponse.json({
                    resp: parsedResponse.resp || responseMessage.content,
                    ui: parsedResponse.ui || "Final"
                });
            }
            
            return NextResponse.json(parsedResponse);
        } catch (parseError) {
            console.error("Failed to parse JSON response:", parseError);
            return NextResponse.json({
                resp: responseMessage.content,
                ui: "Final"
            });
        }
        
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (error: any) {
        console.error("Error:", error);
        
        let errorMessage = "An error occurred while processing your request.";
        let statusCode = 500;
        
        if (error.status === 503) {
            errorMessage = "The AI service is temporarily unavailable. Please try again in a moment.";
            statusCode = 503;
        } else if (error.status === 429) {
            errorMessage = "Rate limit exceeded. Please wait a moment before trying again.";
            statusCode = 429;
        } else if (error.status === 401) {
            errorMessage = "Authentication failed. Please check your API key.";
            statusCode = 401;
        }
        
        return NextResponse.json({ 
            error: errorMessage,
            details: error.message
        }, { status: statusCode });
    }
}