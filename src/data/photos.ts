import { Collection } from "../types";

export const collections: Collection[] = [
  {
    id: "1",
    title: "Short Finals",
    slug: "short-finals",
    coverImage: "https://picsum.photos/seed/aviation-landing/1200/800",
    description: "Capturing the final moments before touchdown at major international airports.",
    photos: [
      { id: "1-1", url: "https://picsum.photos/seed/a380-landing/1200/800", title: "A380 Final Approach", description: "The giant of the skies on short final to Heathrow.", category: "Commercial" },
      { id: "1-2", url: "https://picsum.photos/seed/747-landing/1200/800", title: "Queen of the Skies", description: "Boeing 747-8i landing at sunset.", category: "Commercial" },
      { id: "1-3", url: "https://picsum.photos/seed/787-landing/1200/800", title: "Dreamliner Touchdown", description: "Smooth landing for the 787-9.", category: "Commercial" },
    ]
  },
  {
    id: "2",
    title: "Mach Loop",
    slug: "mach-loop",
    coverImage: "https://picsum.photos/seed/mach-loop-f15/1200/800",
    description: "Low-level tactical flying through the valleys of Wales.",
    photos: [
      { id: "2-1", url: "https://picsum.photos/seed/f15-valley/1200/800", title: "F-15 Strike Eagle", description: "Low level through the Cad West pass.", category: "Military" },
      { id: "2-2", url: "https://picsum.photos/seed/typhoon-loop/1200/800", title: "Eurofighter Typhoon", description: "Pulling Gs in the Mach Loop.", category: "Military" },
      { id: "2-3", url: "https://picsum.photos/seed/hercules-low/1200/800", title: "C-130 Hercules", description: "Tactical transport at low altitude.", category: "Military" },
    ]
  },
  {
    id: "3",
    title: "Red Flag 25-2",
    slug: "red-flag-25-2",
    coverImage: "https://picsum.photos/seed/red-flag-jets/1200/800",
    description: "The world's premier air-to-air combat training exercise at Nellis AFB.",
    photos: [
      { id: "3-1", url: "https://picsum.photos/seed/f35-nellis/1200/800", title: "F-35 Lightning II", description: "Fifth-gen stealth fighter departing for a mission.", category: "Military" },
      { id: "3-2", url: "https://picsum.photos/seed/f22-raptor/1200/800", title: "F-22 Raptor", description: "Air superiority at its finest.", category: "Military" },
      { id: "3-3", url: "https://picsum.photos/seed/awacs-sunset/1200/800", title: "E-3 Sentry", description: "Command and control over the desert.", category: "Military" },
    ]
  },
  {
    id: "4",
    title: "Warbirds",
    slug: "warbirds",
    coverImage: "https://picsum.photos/seed/spitfire-flying/1200/800",
    description: "Honoring the legends of the past. Spitfires, Mustangs, and more.",
    photos: [
      { id: "4-1", url: "https://picsum.photos/seed/spitfire-cockpit/1200/800", title: "Spitfire Mk IX", description: "The iconic elliptical wing in flight.", category: "Vintage" },
      { id: "4-2", url: "https://picsum.photos/seed/p51-mustang/1200/800", title: "P-51D Mustang", description: "Cadillac of the skies.", category: "Vintage" },
      { id: "4-3", url: "https://picsum.photos/seed/b17-flying/1200/800", title: "B-17 Flying Fortress", description: "Heavy bomber on a memorial flight.", category: "Vintage" },
    ]
  },
  {
    id: "5",
    title: "Blue Thunder",
    slug: "blue-thunder",
    coverImage: "https://picsum.photos/seed/helicopter-night/1200/800",
    description: "Rotary wing operations across the globe.",
    photos: [
      { id: "5-1", url: "https://picsum.photos/seed/apache-hover/1200/800", title: "AH-64 Apache", description: "Attack helicopter in a hover.", category: "Military" },
      { id: "5-2", url: "https://picsum.photos/seed/chinook-lifting/1200/800", title: "CH-47 Chinook", description: "Heavy lift operations.", category: "Military" },
      { id: "5-3", url: "https://picsum.photos/seed/blackhawk-forest/1200/800", title: "UH-60 Black Hawk", description: "Tactical insertion.", category: "Military" },
    ]
  },
  {
    id: "6",
    title: "Concorde",
    slug: "concorde",
    coverImage: "https://picsum.photos/seed/concorde-museum/1200/800",
    description: "A tribute to the fastest airliner ever built.",
    photos: [
      { id: "6-1", url: "https://picsum.photos/seed/concorde-nose/1200/800", title: "Droop Nose", description: "The unique profile of Concorde.", category: "Commercial" },
      { id: "6-2", url: "https://picsum.photos/seed/concorde-takeoff/1200/800", title: "Supersonic Departure", description: "Leaving a trail of thunder.", category: "Commercial" },
    ]
  }
];
