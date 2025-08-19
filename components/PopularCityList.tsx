"use client";

import React from "react";
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";

export function PopularCityList() {
  const cards = data.map((card, index) => (
    <Card key={card.src} card={card} index={index} />
  ));

  return (
    <div className="w-full h-full pt-20 py-8 px-6">
      <h2 className="max-w-7xl pl-4 mx-auto text-xl md:text-3xl font-bold text-neutral-800 dark:text-neutral-200 font-sans flex justify-center">
        Popular destinations to visit
      </h2>
      <Carousel items={cards} />
    </div>
  );
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const DummyContent = ({ destination }: any) => {
  const getDestinationContent = (dest: string) => {
    switch (dest) {
      case "New York, USA":
        return {
          title: "The City That Never Sleeps",
          description: "Experience the vibrant energy of NYC with its iconic skyline, world-class museums, and Broadway shows. From the bright lights of Times Square to the tranquility of Central Park, New York offers endless possibilities for every traveler.",
          highlights: ["Times Square & Broadway", "Central Park", "Statue of Liberty", "Empire State Building"],
          image: "https://images.unsplash.com/photo-1541963463532-d68292c34d19?w=800&h=600&fit=crop&crop=focalpoint&auto=format&q=80"
        };
      case "Tokyo, Japan":
        return {
          title: "Where Tradition Meets Innovation",
          description: "Discover the perfect blend of ancient temples and cutting-edge technology. Tokyo enchants visitors with its cherry blossoms, bustling districts like Shibuya, and incredible culinary scene from street food to Michelin-starred restaurants.",
          highlights: ["Cherry Blossom Season", "Shibuya Crossing", "Traditional Temples", "Modern Architecture"],
          image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&h=600&fit=crop&crop=focalpoint&auto=format&q=80"
        };
      case "Rome, Italy":
        return {
          title: "The Eternal City",
          description: "Walk through 2,000 years of history in Rome's ancient streets. From the mighty Colosseum to the spiritual Vatican City, every corner tells a story of emperors, gladiators, and Renaissance masters.",
          highlights: ["Ancient Colosseum", "Vatican City", "Roman Forum", "Trevi Fountain"],
          image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&h=600&fit=crop&crop=focalpoint&auto=format&q=80"
        };
      case "Dubai, UAE":
        return {
          title: "City of Gold and Innovation",
          description: "Marvel at architectural wonders and luxury experiences in this desert oasis. Dubai combines traditional Arabian culture with futuristic innovations, offering everything from desert safaris to world-class shopping.",
          highlights: ["Burj Khalifa", "Desert Safari", "Luxury Shopping", "Modern Architecture"],
          image: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=800&h=600&fit=crop&crop=focalpoint&auto=format&q=80"
        };
      default:
        return {
          title: "Discover Amazing Destinations",
          description: "Explore incredible places around the world with unforgettable experiences.",
          highlights: ["Amazing Views", "Cultural Heritage", "Local Cuisine", "Adventure Activities"],
          image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop&crop=focalpoint&auto=format&q=80"
        };
    }
  };

  const content = getDestinationContent(destination);

  return (
    <>
      {[...new Array(3).fill(1)].map((_, index) => {
        return (
          <div
            key={"dummy-content" + index}
            className="bg-[#F5F5F7] dark:bg-neutral-800 p-8 md:p-14 rounded-3xl mb-4"
          >
            <h3 className="text-neutral-800 dark:text-neutral-200 text-lg md:text-xl font-bold mb-4">
              {content.title}
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400 text-base md:text-lg font-sans max-w-3xl mx-auto mb-6">
              {content.description}
            </p>
            
            <div className="mb-6">
              <h4 className="text-neutral-700 dark:text-neutral-300 font-semibold mb-3">Must-Visit Attractions:</h4>
              <ul className="list-disc list-inside text-neutral-600 dark:text-neutral-400 space-y-1">
                {content.highlights.map((highlight, idx) => (
                  <li key={idx}>{highlight}</li>
                ))}
              </ul>
            </div>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={content.image}
              alt={`${destination} travel destination`}
              height="400"
              width="600"
              className="md:w-3/4 md:h-3/4 h-full w-full mx-auto object-cover rounded-2xl"
            />
          </div>
        );
      })}
    </>
  );
};

const data = [
  {
    category: "New York, USA", 
    title: "Experience NYC – Times Square, Central Park, Broadway",
    src: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=2000&h=1333&auto=format&fit=crop&q=95&ixlib=rb-4.0.3",
    content: <DummyContent destination="New York, USA" />,
  },
  {
    category: "Tokyo, Japan",
    title: "Discover Tokyo – Shibuya, Cherry Blossoms, Temples",
    src: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=2000&h=1333&auto=format&fit=crop&q=95&ixlib=rb-4.0.3",
    content: <DummyContent destination="Tokyo, Japan" />,
  },
  {
    category: "Rome, Italy",
    title: "Walk through History – Colosseum, Vatican, Roman Forum", 
    src: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=2000&h=1333&auto=format&fit=crop&q=95&ixlib=rb-4.0.3",
    content: <DummyContent destination="Rome, Italy" />,
  },
  {
    category: "Dubai, UAE",
    title: "Luxury and Innovation – Burj Khalifa, Desert Safari",
    src: "https://images.unsplash.com/photo-1518684079-3c830dcef090?w=2000&h=1333&auto=format&fit=crop&q=95&ixlib=rb-4.0.3",
    content: <DummyContent destination="Dubai, UAE" />,
  },
];