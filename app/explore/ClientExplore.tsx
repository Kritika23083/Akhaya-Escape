"use client";

import { useState, useMemo } from "react";
import { Stay } from "@/data/stays"; // Revert to frontend Stay interface
import { StayCard } from "@/components/ui/StayCard";
import { motion, AnimatePresence } from "framer-motion";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { Search, Filter, X, SlidersHorizontal } from "lucide-react";
import Link from "next/link";

const DESTINATIONS = ["All", "Vrindavan", "Jaipur", "Rishikesh", "Mathura", "Delhi NCR Outskirts", "Manali", "Pondicherry"];
const BUDGETS = ["All", "Under ₹10,000", "₹10,000–₹20,000", "₹20,000+"];
const MOODS = ["All", "Romantic", "Spiritual", "Friends Trip", "Family Weekend", "Workation", "Celebration", "Nature"];
const PROPERTY_TYPES = ["All", "Boutique Homestay", "Villa", "Heritage Stay", "Retreat", "Cottage", "Apartment", "Farm Stay"];
const MUST_HAVES = ["Verified only", "Couple-friendly", "Family-friendly", "Pet-friendly", "Pool", "Parking", "Near temple", "Food available"];

export function ClientExplore({ initialStays }: { initialStays: Stay[] }) {
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  
  // Filter States
  const [selectedDestination, setSelectedDestination] = useState("All");
  const [selectedBudget, setSelectedBudget] = useState("All");
  const [selectedMood, setSelectedMood] = useState("All");
  const [selectedPropertyType, setSelectedPropertyType] = useState("All");
  const [selectedMustHaves, setSelectedMustHaves] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState("");

  const toggleMustHave = (item: string) => {
    setSelectedMustHaves(prev => 
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };

  const clearFilters = () => {
    setSelectedDestination("All");
    setSelectedBudget("All");
    setSelectedMood("All");
    setSelectedPropertyType("All");
    setSelectedMustHaves([]);
    setSearchQuery("");
  };

  const filteredStays = useMemo(() => {
    return initialStays.filter(stay => {
      // Destination
      if (selectedDestination !== "All" && stay.location !== selectedDestination && stay.city !== selectedDestination) return false;
      
      // Mood
      if (selectedMood !== "All" && !stay.moods.includes(selectedMood)) return false;
      
      // Property Type
      if (selectedPropertyType !== "All" && stay.propertyType !== selectedPropertyType) return false;
      
      // Budget
      if (selectedBudget === "Under ₹10,000" && stay.pricePerNight >= 10000) return false;
      if (selectedBudget === "₹10,000–₹20,000" && (stay.pricePerNight < 10000 || stay.pricePerNight > 20000)) return false;
      if (selectedBudget === "₹20,000+" && stay.pricePerNight <= 20000) return false;

      // Must-Haves
      if (selectedMustHaves.length > 0) {
        const hasAllMustHaves = selectedMustHaves.every(mustHave => {
          if (mustHave === "Verified only") return stay.isVerified;
          return stay.amenities.includes(mustHave) || stay.moods.includes(mustHave);
        });
        if (!hasAllMustHaves) return false;
      }

      // Search
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        if (!stay.name.toLowerCase().includes(query) && !stay.location.toLowerCase().includes(query)) {
          return false;
        }
      }

      return true;
    });
  }, [selectedDestination, selectedBudget, selectedMood, selectedPropertyType, selectedMustHaves, searchQuery]);

  const FilterSidebar = () => (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h3 className="font-serif text-xl text-neutral">Filters</h3>
        <button onClick={clearFilters} className="text-sm text-primary font-medium hover:underline">
          Clear all
        </button>
      </div>

      {/* Destination */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-neutral/70 uppercase tracking-wider">Destination</h4>
        <div className="flex flex-wrap gap-2">
          {DESTINATIONS.map(dest => (
            <button
              key={dest}
              onClick={() => setSelectedDestination(dest)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                selectedDestination === dest 
                ? "bg-primary text-white shadow-md" 
                : "bg-white border border-neutral/10 text-neutral hover:border-primary/50"
              }`}
            >
              {dest}
            </button>
          ))}
        </div>
      </div>

      {/* Budget */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-neutral/70 uppercase tracking-wider">Budget</h4>
        <div className="flex flex-col gap-2">
          {BUDGETS.map(budget => (
            <label key={budget} className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                selectedBudget === budget ? "border-primary bg-primary" : "border-neutral/20 group-hover:border-primary/50"
              }`}>
                {selectedBudget === budget && <div className="w-2 h-2 bg-white rounded-full" />}
              </div>
              <span className={`text-sm ${selectedBudget === budget ? "text-neutral font-medium" : "text-neutral/70"}`}>
                {budget}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Mood */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-neutral/70 uppercase tracking-wider">Mood</h4>
        <select 
          value={selectedMood} 
          onChange={(e) => setSelectedMood(e.target.value)}
          className="w-full p-3 rounded-xl border border-neutral/10 bg-white text-neutral focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none"
        >
          {MOODS.map(mood => (
            <option key={mood} value={mood}>{mood}</option>
          ))}
        </select>
      </div>

      {/* Property Type */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-neutral/70 uppercase tracking-wider">Property Type</h4>
        <select 
          value={selectedPropertyType} 
          onChange={(e) => setSelectedPropertyType(e.target.value)}
          className="w-full p-3 rounded-xl border border-neutral/10 bg-white text-neutral focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none"
        >
          {PROPERTY_TYPES.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      {/* Must-Have */}
      <div className="space-y-3">
        <h4 className="text-sm font-semibold text-neutral/70 uppercase tracking-wider">Must-Have</h4>
        <div className="flex flex-col gap-3">
          {MUST_HAVES.map(item => (
            <label key={item} className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                selectedMustHaves.includes(item) ? "border-primary bg-primary" : "border-neutral/20 group-hover:border-primary/50"
              }`}>
                {selectedMustHaves.includes(item) && <div className="w-3 h-3 bg-white mask mask-check" style={{ WebkitMaskImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'3\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpolyline points=\'20 6 9 17 4 12\'/%3E%3C/svg%3E")', maskImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'currentColor\' stroke-width=\'3\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpolyline points=\'20 6 9 17 4 12\'/%3E%3C/svg%3E")' }} />}
              </div>
              <span className={`text-sm ${selectedMustHaves.includes(item) ? "text-neutral font-medium" : "text-neutral/70"}`}>
                {item}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <main className="min-h-screen pt-24 pb-20 bg-sand/30">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Header Section */}
        <div className="mb-12 max-w-4xl">
          <h1 className="font-serif text-4xl md:text-5xl text-neutral mb-4">
            Explore handpicked escapes
          </h1>
          <p className="text-lg text-neutral/70 max-w-2xl">
            Discover beautiful, verified stays for weekends, celebrations, spiritual getaways and slow travel.
          </p>
        </div>

        {/* Search Bar */}
        <div className="glass bg-white/60 border border-white/40 p-2 rounded-2xl md:rounded-full flex items-center mb-8 shadow-sm">
          <div className="flex-1 flex items-center gap-3 px-4 py-2">
            <Search className="w-5 h-5 text-neutral/40" />
            <input 
              type="text" 
              placeholder="Search by name or location..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-transparent border-none outline-none text-neutral placeholder:text-neutral/40"
            />
          </div>
          <PremiumButton className="rounded-full px-8 py-3 hidden md:flex">
            Search
          </PremiumButton>
          {/* Mobile Filter Toggle */}
          <button 
            onClick={() => setIsMobileFilterOpen(true)}
            className="md:hidden p-3 bg-white rounded-xl shadow-sm border border-neutral/5"
          >
            <SlidersHorizontal className="w-5 h-5 text-neutral" />
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden md:block w-72 shrink-0 sticky top-28 h-[calc(100vh-8rem)] overflow-y-auto pr-4 custom-scrollbar">
            <FilterSidebar />
          </aside>

          {/* Results Grid */}
          <div className="flex-1">
            <div className="mb-6 flex items-center justify-between">
              <span className="text-sm font-medium text-neutral/60">
                Showing {filteredStays.length} {filteredStays.length === 1 ? 'escape' : 'escapes'}
              </span>
            </div>

            {filteredStays.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredStays.map((stay, index) => (
                  <motion.div
                    key={stay.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="h-full"
                  >
                    <StayCard stay={stay} />
                  </motion.div>
                ))}
              </div>
            ) : (
              /* Empty State */
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center py-20 text-center bg-white/60 backdrop-blur-sm border border-neutral/10 rounded-3xl"
              >
                <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center mb-6">
                  <Filter className="w-10 h-10 text-primary/40" />
                </div>
                <h3 className="font-serif text-2xl text-neutral mb-2">No perfect escape found yet</h3>
                <p className="text-neutral/60 max-w-md mb-8">
                  Try changing your mood, budget, or destination — or let our concierge help you find one.
                </p>
                <Link href="/concierge">
                  <PremiumButton>Ask Concierge</PremiumButton>
                </Link>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
              className="fixed inset-0 bg-black/40 z-50 md:hidden backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl z-50 rounded-t-3xl border-t border-neutral/10 p-6 h-[85vh] overflow-y-auto md:hidden"
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-serif text-2xl text-neutral">Filters</h3>
                <button 
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="p-2 bg-white/50 rounded-full hover:bg-white"
                >
                  <X className="w-5 h-5 text-neutral" />
                </button>
              </div>
              <FilterSidebar />
              <div className="sticky bottom-0 pt-6 pb-2 bg-gradient-to-t from-sand via-sand to-transparent mt-8">
                <PremiumButton className="w-full py-4" onClick={() => setIsMobileFilterOpen(false)}>
                  Show {filteredStays.length} {filteredStays.length === 1 ? 'escape' : 'escapes'}
                </PremiumButton>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  );
}
