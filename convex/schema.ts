import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    UserTable: defineTable({
        name: v.string(),
        imageUrl: v.string(),
        email: v.string(),
        subscription: v.optional(v.string()),
    }),
    
    Trips: defineTable({
        userId: v.string(),
        userEmail: v.string(),
        destination: v.string(),
        origin: v.string(),
        duration: v.string(),
        budget: v.string(),
        groupSize: v.string(),
        hotels: v.array(v.object({
            hotel_name: v.string(),
            hotel_address: v.string(),
            price_per_night: v.string(),
            hotel_image_url: v.string(),
            geo_coordinates: v.object({
                latitude: v.float64(),
                longitude: v.float64(),
            }),
            rating: v.float64(),
            description: v.string(),
        })),
        itinerary: v.array(v.object({
            day: v.float64(),
            day_plan: v.string(),
            best_time_to_visit_day: v.string(),
            activities: v.array(v.object({
                place_name: v.string(),
                place_details: v.string(),
                place_image_url: v.string(),
                geo_coordinates: v.object({
                    latitude: v.float64(),
                    longitude: v.float64(),
                }),
                place_address: v.string(),
                ticket_pricing: v.string(),
                time_travel_each_location: v.string(),
                best_time_to_visit: v.string(),
            })),
        })),
        createdAt: v.float64(),
    }).index("by_user", ["userId"]).index("by_email", ["userEmail"]),
})