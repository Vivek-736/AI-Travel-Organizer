import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const createTrip = mutation({
    args: {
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
    },
    handler: async (ctx, args) => {
        const tripId = await ctx.db.insert("Trips", {
            ...args,
            createdAt: Date.now(),
        });
        return tripId;
    },
});

export const getTripsByUser = query({
    args: { userId: v.string() },
    handler: async (ctx, args) => {
        const trips = await ctx.db
            .query("Trips")
            .withIndex("by_user", (q) => q.eq("userId", args.userId))
            .order("desc")
            .collect();
        return trips;
    },
});

export const getTripById = query({
    args: { tripId: v.id("Trips") },
    handler: async (ctx, args) => {
        return await ctx.db.get(args.tripId);
    },
});

export const deleteTrip = mutation({
    args: { tripId: v.id("Trips") },
    handler: async (ctx, args) => {
        await ctx.db.delete(args.tripId);
    },
});