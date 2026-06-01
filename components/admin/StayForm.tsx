"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Stay } from "@prisma/client";

interface StayFormProps {
  initialData?: Stay;
}

export function StayForm({ initialData }: StayFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = {
      name: formData.get("name"),
      slug: formData.get("slug"),
      location: formData.get("location"),
      city: formData.get("city"),
      state: formData.get("state"),
      propertyType: formData.get("propertyType"),
      pricePerNight: Number(formData.get("pricePerNight")),
      vibe: formData.get("vibe"),
      vibeLine: formData.get("vibeLine"),
      description: formData.get("description"),
      cancellationPolicy: formData.get("cancellationPolicy"),
      status: formData.get("status"),
      approvalStatus: formData.get("approvalStatus"),
      // Fallback or basic arrays for MVP
      images: initialData?.images || '[]',
      tags: initialData?.tags || '[]',
      moods: initialData?.moods || '[]',
      amenities: initialData?.amenities || '[]',
      bestFor: initialData?.bestFor || '[]',
      distanceHighlights: initialData?.distanceHighlights || '[]',
      houseRules: initialData?.houseRules || '[]',
      addOns: initialData?.addOns || '[]',
      vibeScore: initialData?.vibeScore || '{"aesthetic":5,"cleanliness":5,"location":5,"host":5,"peacefulness":5}',
      rating: initialData?.rating || 5.0,
      reviews: initialData?.reviews || 0,
    };

    try {
      const url = initialData ? `/api/admin/stays/${initialData.id}` : `/api/admin/stays`;
      const method = initialData ? "PUT" : "POST";
      
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        router.push("/admin/stays");
        router.refresh();
      } else {
        const result = await res.json();
        setError(result.message || "Failed to save property");
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-3xl">
      {error && <div className="p-4 bg-red-900/30 text-red-400 rounded-md border border-red-900/50">{error}</div>}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-300">Property Name</label>
          <input required name="name" defaultValue={initialData?.name} className="w-full bg-neutral-900 border border-white/10 rounded-md px-4 py-2 text-white focus:outline-none focus:border-[#C86744]" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-300">URL Slug</label>
          <input required name="slug" defaultValue={initialData?.slug} className="w-full bg-neutral-900 border border-white/10 rounded-md px-4 py-2 text-white focus:outline-none focus:border-[#C86744]" />
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-300">Location (Short)</label>
          <input required name="location" defaultValue={initialData?.location} className="w-full bg-neutral-900 border border-white/10 rounded-md px-4 py-2 text-white focus:outline-none focus:border-[#C86744]" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-300">City</label>
          <input required name="city" defaultValue={initialData?.city} className="w-full bg-neutral-900 border border-white/10 rounded-md px-4 py-2 text-white focus:outline-none focus:border-[#C86744]" />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-300">State</label>
          <input required name="state" defaultValue={initialData?.state} className="w-full bg-neutral-900 border border-white/10 rounded-md px-4 py-2 text-white focus:outline-none focus:border-[#C86744]" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-300">Property Type</label>
          <input required name="propertyType" defaultValue={initialData?.propertyType} className="w-full bg-neutral-900 border border-white/10 rounded-md px-4 py-2 text-white focus:outline-none focus:border-[#C86744]" />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-300">Price Per Night (₹)</label>
          <input required type="number" name="pricePerNight" defaultValue={initialData?.pricePerNight} className="w-full bg-neutral-900 border border-white/10 rounded-md px-4 py-2 text-white focus:outline-none focus:border-[#C86744]" />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-300">Status</label>
          <select name="status" defaultValue={initialData?.status || "ACTIVE"} className="w-full bg-neutral-900 border border-white/10 rounded-md px-4 py-2 text-white focus:outline-none focus:border-[#C86744]">
            <option value="ACTIVE">ACTIVE</option>
            <option value="DRAFT">DRAFT</option>
            <option value="INACTIVE">INACTIVE</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-medium text-neutral-300">Approval Status</label>
          <select name="approvalStatus" defaultValue={initialData?.approvalStatus || "APPROVED"} className="w-full bg-neutral-900 border border-white/10 rounded-md px-4 py-2 text-white focus:outline-none focus:border-[#C86744]">
            <option value="APPROVED">APPROVED</option>
            <option value="SUBMITTED">SUBMITTED</option>
            <option value="DRAFT">DRAFT</option>
            <option value="NEEDS_CHANGES">NEEDS_CHANGES</option>
            <option value="REJECTED">REJECTED</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-neutral-300">Vibe Tags (Comma separated logic visually handled)</label>
        <input required name="vibe" defaultValue={initialData?.vibe} placeholder="e.g. Cozy, Modern, Mountain View" className="w-full bg-neutral-900 border border-white/10 rounded-md px-4 py-2 text-white focus:outline-none focus:border-[#C86744]" />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-neutral-300">Vibe Line (One liner)</label>
        <input required name="vibeLine" defaultValue={initialData?.vibeLine} className="w-full bg-neutral-900 border border-white/10 rounded-md px-4 py-2 text-white focus:outline-none focus:border-[#C86744]" />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-neutral-300">Description</label>
        <textarea required name="description" defaultValue={initialData?.description} rows={4} className="w-full bg-neutral-900 border border-white/10 rounded-md px-4 py-2 text-white focus:outline-none focus:border-[#C86744]" />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-neutral-300">Cancellation Policy</label>
        <input required name="cancellationPolicy" defaultValue={initialData?.cancellationPolicy} className="w-full bg-neutral-900 border border-white/10 rounded-md px-4 py-2 text-white focus:outline-none focus:border-[#C86744]" />
      </div>

      <div className="flex gap-4 pt-4">
        <button
          type="button"
          onClick={() => router.push("/admin/stays")}
          className="px-6 py-2 rounded-md border border-white/10 text-neutral-300 hover:bg-white/5 transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="px-6 py-2 rounded-md bg-white text-black font-medium hover:bg-neutral-200 transition-colors disabled:opacity-50"
        >
          {isSubmitting ? "Saving..." : "Save Property"}
        </button>
      </div>
    </form>
  );
}
