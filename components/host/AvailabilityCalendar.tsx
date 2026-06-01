"use client";

import React, { useState, useEffect } from "react";
import { format, addMonths, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, isToday } from "date-fns";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";
import { SelectInput } from "@/components/forms/SelectInput";
import { PremiumButton } from "@/components/ui/PremiumButton";

export function AvailabilityCalendar({ stays }: { stays: any[] }) {
  const [selectedStayId, setSelectedStayId] = useState(stays[0]?.id || "");
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [availabilities, setAvailabilities] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const fetchAvailabilities = async () => {
    if (!selectedStayId) return;
    setIsLoading(true);
    try {
      const res = await fetch(`/api/host/availability?stayId=${selectedStayId}&month=${currentMonth.toISOString()}`);
      if (res.ok) {
        const data = await res.json();
        setAvailabilities(data);
      }
    } catch (error) {
      console.error("Failed to fetch availabilities");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAvailabilities();
  }, [selectedStayId, currentMonth]);

  const toggleAvailability = async (date: Date) => {
    if (!selectedStayId) return;
    
    const existing = availabilities.find(a => isSameDay(new Date(a.date), date));
    const newStatus = existing?.status === "BLOCKED" ? "AVAILABLE" : "BLOCKED";

    try {
      const res = await fetch("/api/host/availability", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stayId: selectedStayId,
          date: date.toISOString(),
          status: newStatus
        })
      });

      if (res.ok) {
        fetchAvailabilities();
      }
    } catch (error) {
      console.error("Failed to update availability");
    }
  };

  const daysInMonth = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  });

  return (
    <div className="bg-white rounded-2xl p-8 border border-sand-100 shadow-soft space-y-6">
      <div className="flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
        <div className="w-full md:w-64">
          <label className="block text-sm font-medium text-forest-900 mb-2">Select Property</label>
          <select 
            className="w-full px-4 py-3 bg-sand-50 rounded-xl border border-sand-200 text-forest-900 focus:outline-none focus:ring-2 focus:ring-forest-900/20"
            value={selectedStayId}
            onChange={(e) => setSelectedStayId(e.target.value)}
          >
            {stays.map(stay => (
              <option key={stay.id} value={stay.id}>{stay.name}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={() => setCurrentMonth(addMonths(currentMonth, -1))}
            className="p-2 bg-sand-50 rounded-full hover:bg-sand-100 transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-forest-900" />
          </button>
          <h2 className="font-outfit text-xl font-bold text-forest-900 min-w-[150px] text-center">
            {format(currentMonth, "MMMM yyyy")}
          </h2>
          <button 
            onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
            className="p-2 bg-sand-50 rounded-full hover:bg-sand-100 transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-forest-900" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-2">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
          <div key={day} className="text-center font-medium text-forest-900/60 text-sm py-2">
            {day}
          </div>
        ))}
        
        {/* Empty cells for starting day offset */}
        {Array.from({ length: startOfMonth(currentMonth).getDay() }).map((_, i) => (
          <div key={`empty-${i}`} className="h-24 bg-sand-50/30 rounded-xl"></div>
        ))}

        {/* Days */}
        {daysInMonth.map((date) => {
          const availability = availabilities.find(a => isSameDay(new Date(a.date), date));
          const isBlocked = availability?.status === "BLOCKED";
          const isBooked = availability?.status === "BOOKED";
          const isPast = date < new Date(new Date().setHours(0,0,0,0));

          return (
            <button
              key={date.toISOString()}
              onClick={() => !isBooked && !isPast && toggleAvailability(date)}
              disabled={isBooked || isPast}
              className={`
                h-24 rounded-xl border p-2 flex flex-col justify-between transition-all relative overflow-hidden
                ${isPast ? 'bg-sand-50/50 border-transparent opacity-50 cursor-not-allowed' : 
                  isBooked ? 'bg-orange-50 border-orange-200 cursor-not-allowed' :
                  isBlocked ? 'bg-red-50 border-red-200 hover:border-red-300' : 
                  'bg-white border-sand-200 hover:border-forest-900/50 hover:bg-sand-50'
                }
              `}
            >
              <div className="flex justify-between items-start w-full">
                <span className={`font-semibold ${isToday(date) ? 'bg-forest-900 text-white w-7 h-7 rounded-full flex items-center justify-center' : 'text-forest-900'}`}>
                  {format(date, "d")}
                </span>
                
                {isBooked && <span className="text-[10px] font-bold text-orange-700 bg-orange-100 px-1.5 py-0.5 rounded">BOOKED</span>}
              </div>

              {!isPast && !isBooked && (
                <div className="w-full text-center">
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${isBlocked ? 'text-red-700 bg-red-100' : 'text-green-700 bg-green-100'}`}>
                    {isBlocked ? 'BLOCKED' : 'AVAILABLE'}
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>

      <div className="flex items-center gap-6 pt-6 border-t border-sand-100 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded border border-sand-200 bg-white"></div>
          <span className="text-forest-900">Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded border border-red-200 bg-red-50"></div>
          <span className="text-forest-900">Blocked</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded border border-orange-200 bg-orange-50"></div>
          <span className="text-forest-900">Booked</span>
        </div>
      </div>
    </div>
  );
}
