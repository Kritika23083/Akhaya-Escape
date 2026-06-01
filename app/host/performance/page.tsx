"use client";

import React, { useState, useEffect } from "react";
import { Star, Shield, HelpCircle, Award, CheckCircle, TrendingUp, AlertTriangle, Users } from "lucide-react";

interface PerformanceData {
  hasStays: boolean;
  staysCount: number;
  tier: string;
  stats: {
    avgRating: number;
    responseRate: number;
    avgQualityScore: number;
    cancellationRate: number;
    activeDisputes: number;
  };
  stays: Array<{
    id: string;
    name: string;
    qualityScore: number;
    location: string;
  }>;
}

export default function HostPerformance() {
  const [data, setData] = useState<PerformanceData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/host/performance")
      .then(res => res.json())
      .then(d => {
        setData(d);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96 text-neutral/50">
        Loading performance dashboard...
      </div>
    );
  }

  if (!data || !data.hasStays) {
    return (
      <div className="max-w-3xl mx-auto text-center py-16 space-y-4">
        <Award className="w-16 h-16 mx-auto text-neutral-400" />
        <h2 className="text-2xl font-serif text-neutral-800">No properties active</h2>
        <p className="text-neutral-500 max-w-sm mx-auto">
          Add properties to your host account and verify them to start tracking your operational performance, quality scores, and earnings.
        </p>
      </div>
    );
  }

  // Choose colors for the overall tier
  let tierColor = "text-neutral-500 bg-neutral-100";
  let tierDesc = "Your properties meet the basic quality guidelines of Akhaya Escapes.";
  
  if (data.tier === "SIGNATURE") {
    tierColor = "text-purple-700 bg-purple-100 border border-purple-200";
    tierDesc = "Congratulations! Your properties represent the pinnacle of luxury, curation, and operations.";
  } else if (data.tier === "PREMIUM") {
    tierColor = "text-emerald-700 bg-emerald-100 border border-emerald-200";
    tierDesc = "Superb! Your properties display excellent amenities and very high traveler review ratings.";
  } else if (data.tier === "CURATED") {
    tierColor = "text-blue-700 bg-blue-100 border border-blue-200";
    tierDesc = "Great job! Your properties are hand-picked for quality and comfort.";
  }

  return (
    <div className="max-w-5xl mx-auto space-y-10 pb-16">
      
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-serif text-neutral-800 mb-2">Performance & Quality</h1>
          <p className="text-neutral-500">Track traveler feedback, response rates, and property quality compliance metrics.</p>
        </div>
        <div className={`px-4 py-2 rounded-xl text-sm font-bold uppercase tracking-wider ${tierColor} flex items-center gap-1.5`}>
          <Award className="w-4 h-4" /> {data.tier} Status
        </div>
      </div>

      {/* Intro Box */}
      <div className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm flex items-start gap-4">
        <div className="p-3 bg-primary/5 text-primary rounded-full">
          <Shield className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-serif text-neutral-800 text-lg">Operational Quality Summary</h3>
          <p className="text-sm text-neutral-500 mt-1">{tierDesc}</p>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Rating */}
        <div className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <p className="text-xs text-neutral-500 font-semibold uppercase tracking-wider mb-2">Traveler Rating</p>
            <p className="text-3xl font-light text-neutral-800">{data.stats.avgRating} / 5.0</p>
          </div>
          <div className="flex items-center gap-1 mt-4 text-xs text-neutral-400">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span>Target: &gt; 4.5 rating</span>
          </div>
        </div>

        {/* Quality Score */}
        <div className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <p className="text-xs text-neutral-500 font-semibold uppercase tracking-wider mb-2">Avg Quality Score</p>
            <p className="text-3xl font-light text-neutral-800">{data.stats.avgQualityScore} / 100</p>
          </div>
          <div className="flex items-center gap-1 mt-4 text-xs text-neutral-400">
            <CheckCircle className="w-4 h-4 text-emerald-500" />
            <span>Tier: {data.tier}</span>
          </div>
        </div>

        {/* Response Rate */}
        <div className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <p className="text-xs text-neutral-500 font-semibold uppercase tracking-wider mb-2">Response Rate</p>
            <p className="text-3xl font-light text-neutral-800">{data.stats.responseRate}%</p>
          </div>
          <div className="flex items-center gap-1 mt-4 text-xs text-neutral-400">
            <TrendingUp className="w-4 h-4 text-primary" />
            <span>Target: &gt; 95% response</span>
          </div>
        </div>

        {/* Cancellations */}
        <div className="bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <p className="text-xs text-neutral-500 font-semibold uppercase tracking-wider mb-2">Cancellation Rate</p>
            <p className={`text-3xl font-light ${data.stats.cancellationRate > 5 ? "text-red-500" : "text-neutral-800"}`}>
              {data.stats.cancellationRate}%
            </p>
          </div>
          <div className="flex items-center gap-1 mt-4 text-xs text-neutral-400">
            {data.stats.cancellationRate > 5 ? (
              <AlertTriangle className="w-4 h-4 text-red-500" />
            ) : (
              <CheckCircle className="w-4 h-4 text-emerald-500" />
            )}
            <span>Target: &lt; 5% cancels</span>
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Quality Score Breakdown of Stays */}
        <div className="lg:col-span-2 bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-serif text-neutral-800 mb-4">Quality Score by Stay</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-neutral-600">
              <thead className="bg-neutral-50 text-neutral-500 uppercase text-[10px] tracking-wider border-b border-neutral-100">
                <tr>
                  <th className="p-3 font-semibold">Stay Name</th>
                  <th className="p-3 font-semibold">Location</th>
                  <th className="p-3 font-semibold">Quality Score</th>
                  <th className="p-3 font-semibold text-right">Suggested Tier</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100">
                {data.stays.map((stay) => {
                  let stayTier = "BASIC";
                  let stayColor = "bg-neutral-100 text-neutral-500";
                  if (stay.qualityScore >= 95) {
                    stayTier = "SIGNATURE";
                    stayColor = "bg-purple-100 text-purple-700";
                  } else if (stay.qualityScore >= 85) {
                    stayTier = "PREMIUM";
                    stayColor = "bg-green-100 text-green-700";
                  } else if (stay.qualityScore >= 70) {
                    stayTier = "CURATED";
                    stayColor = "bg-blue-100 text-blue-700";
                  }
                  
                  return (
                    <tr key={stay.id}>
                      <td className="p-3 font-medium text-neutral-800">{stay.name}</td>
                      <td className="p-3 text-xs">{stay.location}</td>
                      <td className="p-3 font-semibold text-neutral-800">{stay.qualityScore}/100</td>
                      <td className="p-3 text-right">
                        <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] uppercase font-bold ${stayColor}`}>
                          {stayTier}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Actionable Recommendations */}
        <div className="lg:col-span-1 bg-white border border-neutral-200 rounded-2xl p-6 shadow-sm space-y-4">
          <h3 className="text-lg font-serif text-neutral-800">Quality Recommendations</h3>
          <p className="text-xs text-neutral-500">
            Admins audit property features. Implement these changes to boost your stay's visibility score:
          </p>

          <div className="space-y-3">
            {data.stats.avgQualityScore < 85 && (
              <div className="bg-amber-50 border border-amber-200/50 p-4 rounded-xl space-y-1">
                <p className="text-xs font-bold text-amber-800 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 flex-shrink-0" /> Boost Quality Checklist
                </p>
                <p className="text-[11px] text-amber-700">
                  Ensure power backup (generator) and high-speed Wi-Fi details are verified by admin on site visit to gain +10 points.
                </p>
              </div>
            )}

            <div className="bg-neutral-50 border border-neutral-200 p-4 rounded-xl space-y-1">
              <p className="text-xs font-bold text-neutral-700 flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" /> Improve Response Rate
              </p>
              <p className="text-[11px] text-neutral-600">
                Host response rate is at {data.stats.responseRate}%. Reply to traveler requests within 2 hours to get boosted in sorting algorithms.
              </p>
            </div>

            <div className="bg-neutral-50 border border-neutral-200 p-4 rounded-xl space-y-1">
              <p className="text-xs font-bold text-neutral-700 flex items-center gap-1.5">
                <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" /> Reduce Cancellations
              </p>
              <p className="text-[11px] text-neutral-600">
                Keeping host-driven cancellation rates under 2% is a prerequisite for keeping your stays in the Curated/Signature listings.
              </p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
