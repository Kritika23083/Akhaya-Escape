"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MapPin } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { destinations } from "@/data/destinations";

const heroImages = [
  "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?q=100&w=3840&auto=format&fit=crop", // Vrindavan Temple
  "https://images.unsplash.com/photo-1548013146-72479768bada?q=100&w=3840&auto=format&fit=crop", // Taj Mahal
  "/images/hero-tea-hd.png", // Ultra HD generated Tea Gardens
  "https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?q=100&w=3840&auto=format&fit=crop"  // Kerala Backwaters
];

const moodsList = [
  "Couple Friendly", "Birthday Stay", "Spiritual Retreat", 
  "Pool Villa", "Workation", "Family Weekend"
];

export function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showDestinations, setShowDestinations] = useState(false);
  const [destinationInput, setDestinationInput] = useState("");
  const [fetchedCities, setFetchedCities] = useState<any[]>([]);
  const [isFetchingCities, setIsFetchingCities] = useState(false);

  useEffect(() => {
    if (destinationInput.trim().length < 2) {
      setFetchedCities([]);
      return;
    }

    const timer = setTimeout(async () => {
      setIsFetchingCities(true);
      try {
        const res = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(destinationInput)}&count=6&language=en&format=json`);
        const data = await res.json();
        if (data.results) {
          setFetchedCities(data.results);
        } else {
          setFetchedCities([]);
        }
      } catch (error) {
        console.error("Failed to fetch cities", error);
      } finally {
        setIsFetchingCities(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [destinationInput]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 6000); // Change image every 6 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full flex flex-col items-center">
      {/* Massive Top Image Area */}
      <div className="relative w-full h-[70vh] min-h-[600px] flex flex-col items-center justify-center pt-20 px-6">
        {/* Background Image Slider */}
        <div className="absolute inset-0 w-full h-full z-0 bg-neutral">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={currentImageIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="absolute inset-0 w-full h-full"
            >
              <Image 
                src={heroImages[currentImageIndex]}
                alt="Luxury Heritage Hero"
                fill
                className="object-cover"
                priority
                quality={100}
                unoptimized
              />
            </motion.div>
          </AnimatePresence>
          {/* Subtle gradient overlay to ensure text remains readable without dimming the whole image */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>

        {/* Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 text-center flex flex-col items-center max-w-3xl mt-auto pb-32"
        >
          <h1 className="font-serif text-3xl md:text-5xl text-white font-medium leading-tight mb-4 tracking-wide shadow-black/20 text-shadow-sm">
            Beautiful stays for your next escape.
          </h1>
          <p className="text-base md:text-lg text-white/90 max-w-2xl text-balance shadow-black/20 text-shadow-sm">
            Handpicked, verified escapes for weekends, celebrations, spiritual getaways, and slow travel.
          </p>
        </motion.div>
      </div>

      {/* Overlapping Search Bar */}
      <div className="relative z-20 w-full max-w-5xl px-6 -mt-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="bg-tertiary rounded-[2rem] p-2 shadow-xl flex flex-col lg:flex-row items-center border border-black/5"
        >
          <div className="flex-1 w-full hover:bg-black/5 transition-colors rounded-full px-6 py-3 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-black/5 relative group cursor-pointer"
               onClick={() => setShowDestinations(true)}>
            <label htmlFor="destination" className="text-[10px] font-bold text-neutral uppercase tracking-wider mb-0.5 cursor-pointer">Destination</label>
            <input 
              id="destination"
              type="text" 
              autoComplete="off"
              value={destinationInput}
              onChange={(e) => {
                setDestinationInput(e.target.value);
                setShowDestinations(true);
              }}
              onFocus={() => setShowDestinations(true)}
              onBlur={() => setTimeout(() => setShowDestinations(false), 200)}
              placeholder="Where are you going?" 
              className="bg-transparent border-none outline-none text-foreground placeholder:text-neutral/50 font-medium text-sm w-full focus:ring-0 p-0 cursor-text" 
            />
            
            {/* Custom Dropdown */}
            <AnimatePresence>
              {showDestinations && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-full left-0 mt-4 w-full md:w-[350px] bg-white rounded-2xl shadow-2xl border border-black/5 overflow-hidden z-50 py-4"
                >
                  <div className="px-4 pb-2 text-xs font-bold text-neutral/50 uppercase tracking-wider">Suggested Destinations</div>
                  <div className="max-h-[300px] overflow-y-auto">
                    {destinationInput.trim().length < 2 ? (
                      <>
                        {destinations.map((dest) => (
                          <div 
                            key={dest.name}
                            onClick={() => {
                              setDestinationInput(dest.name);
                              setShowDestinations(false);
                            }}
                            className="px-4 py-3 hover:bg-neutral-50 cursor-pointer flex items-center gap-4 transition-colors"
                          >
                            <div className="w-10 h-10 rounded-lg bg-neutral-100 flex items-center justify-center shrink-0 overflow-hidden relative">
                              <Image src={dest.heroImage} alt={dest.name} fill sizes="40px" className="object-cover" />
                            </div>
                            <span className="font-medium text-sm text-neutral-900">{dest.name}</span>
                          </div>
                        ))}
                      </>
                    ) : (
                      <>
                        {isFetchingCities ? (
                          <div className="px-4 py-4 text-sm text-neutral-500 flex items-center gap-3">
                            <motion.div 
                              animate={{ rotate: 360 }} 
                              transition={{ repeat: Infinity, duration: 1, ease: "linear" }} 
                              className="w-4 h-4 border-2 border-neutral-200 border-t-primary rounded-full" 
                            />
                            Searching cities globally...
                          </div>
                        ) : fetchedCities.length > 0 ? (
                          fetchedCities.map((city) => (
                            <div 
                              key={city.id}
                              onClick={() => {
                                setDestinationInput(`${city.name}, ${city.country}`);
                                setShowDestinations(false);
                              }}
                              className="px-4 py-3 hover:bg-neutral-50 cursor-pointer flex items-center gap-4 transition-colors"
                            >
                              <div className="w-10 h-10 rounded-lg bg-neutral-50 flex items-center justify-center shrink-0 text-neutral-400">
                                <MapPin className="w-5 h-5" />
                              </div>
                              <div className="flex flex-col">
                                <span className="font-medium text-sm text-neutral-900">{city.name}</span>
                                <span className="text-xs text-neutral-500">
                                  {city.admin1 ? `${city.admin1}, ` : ""}{city.country}
                                </span>
                              </div>
                            </div>
                          ))
                        ) : (
                          <div className="px-4 py-3 text-sm text-neutral-500">No cities found matching "{destinationInput}".</div>
                        )}
                      </>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <div className="flex-1 w-full hover:bg-black/5 transition-colors rounded-full px-6 py-3 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-black/5 cursor-pointer">
            <label htmlFor="checkin" className="text-[10px] font-bold text-neutral uppercase tracking-wider mb-0.5 cursor-pointer">Check In</label>
            <input 
              id="checkin"
              type="date" 
              className="bg-transparent border-none outline-none text-foreground text-sm w-full focus:ring-0 p-0 cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-50 hover:[&::-webkit-calendar-picker-indicator]:opacity-100" 
            />
          </div>
          
          <div className="flex-1 w-full hover:bg-black/5 transition-colors rounded-full px-6 py-3 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-black/5 cursor-pointer">
            <label htmlFor="checkout" className="text-[10px] font-bold text-neutral uppercase tracking-wider mb-0.5 cursor-pointer">Check Out</label>
            <input 
              id="checkout"
              type="date" 
              className="bg-transparent border-none outline-none text-foreground text-sm w-full focus:ring-0 p-0 cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-50 hover:[&::-webkit-calendar-picker-indicator]:opacity-100" 
            />
          </div>
          
          <div className="flex-1 w-full hover:bg-black/5 transition-colors rounded-full pl-6 pr-2 py-2 flex flex-col justify-center cursor-pointer relative">
            <label htmlFor="guests" className="text-[10px] font-bold text-neutral uppercase tracking-wider mb-0.5 cursor-pointer">Guests</label>
            <div className="flex items-center justify-between w-full">
              <select 
                id="guests"
                defaultValue=""
                className="bg-transparent border-none outline-none text-foreground text-sm w-full focus:ring-0 p-0 cursor-pointer appearance-none"
              >
                <option value="" disabled className="text-neutral/50">Add guests</option>
                <option value="1" className="text-black">1 Guest</option>
                <option value="2" className="text-black">2 Guests</option>
                <option value="3" className="text-black">3 Guests</option>
                <option value="4" className="text-black">4 Guests</option>
                <option value="5" className="text-black">5 Guests</option>
                <option value="6+" className="text-black">6+ Guests</option>
              </select>
              <Link href="/explore" className="shrink-0 ml-2">
                <button className="bg-primary text-white w-12 h-12 rounded-full flex items-center justify-center hover:bg-primary/90 transition-colors shadow-md">
                  <Search className="w-5 h-5" />
                </button>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Small Tags */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-2 mt-6"
        >
          {moodsList.map((mood, idx) => (
            <button key={mood} className={`px-4 py-1.5 rounded-full text-xs font-semibold border transition-colors ${idx === 0 ? 'bg-[#E5F5ED] text-[#2D7A5D] border-[#2D7A5D]/20' : 'bg-white text-neutral border-neutral/20 hover:border-primary/50'}`}>
              {mood}
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
