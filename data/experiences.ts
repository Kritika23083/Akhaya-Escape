import { Utensils, PartyPopper, Landmark, Map, Car, Camera, Leaf, Activity } from "lucide-react";

export interface Experience {
  id: string;
  title: string;
  description: string;
  priceStart: number;
  iconName: string;
}

export const experiences: Experience[] = [
  { id: "1", title: "Private Dinner", description: "Curated in-stay rooftop dinner with a private chef.", priceStart: 5000, iconName: "Utensils" },
  { id: "2", title: "Birthday Decoration", description: "Premium floral & light setups for special celebrations.", priceStart: 3000, iconName: "PartyPopper" },
  { id: "3", title: "Temple Darshan", description: "Guided VIP access to heritage temples and sites.", priceStart: 1500, iconName: "Landmark" },
  { id: "4", title: "Local Guide", description: "Hidden trails and local stories with a certified historian.", priceStart: 2500, iconName: "Map" },
  { id: "5", title: "Cab Pickup", description: "Seamless airport or station transfers in luxury.", priceStart: 1200, iconName: "Car" },
  { id: "6", title: "Photoshoot", description: "Professional editorial photography session.", priceStart: 8000, iconName: "Camera" },
  { id: "7", title: "Satvik Meals", description: "Daily chef-curated organic ayurvedic meals.", priceStart: 1200, iconName: "Leaf" },
  { id: "8", title: "Meditation", description: "Morning sunrise meditation and Hatha yoga flows.", priceStart: 1000, iconName: "Activity" }
];
