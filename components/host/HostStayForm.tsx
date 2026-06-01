"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { TextInput } from "@/components/forms/TextInput";
import { SelectInput } from "@/components/forms/SelectInput";
import { PremiumButton } from "@/components/ui/PremiumButton";
import { ImageUpload } from "@/components/ui/ImageUpload";

interface HostStayFormProps {
  initialData?: any;
  isEdit?: boolean;
}

export function HostStayForm({ initialData, isEdit = false }: HostStayFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [images, setImages] = useState<string[]>(() => {
    if (initialData?.images) {
      try { return JSON.parse(initialData.images); } catch { return []; }
    }
    return [];
  });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const url = isEdit ? `/api/host/stays/${initialData.id}` : "/api/host/stays";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          pricePerNight: Number(data.pricePerNight),
          images: JSON.stringify(images),
        }),
      });

      if (res.ok) {
        router.push("/host/stays");
        router.refresh();
      } else {
        const result = await res.json();
        setError(result.message || "Failed to save stay");
      }
    } catch (err) {
      setError("An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl bg-white p-8 rounded-2xl border border-sand-100 shadow-soft">
      {error && (
        <div className="p-3 bg-red-50 text-red-600 text-sm rounded-xl border border-red-100">
          {error}
        </div>
      )}

      <div className="space-y-4">
        <h3 className="font-outfit text-xl font-bold text-forest-900">Basic Information</h3>
        
        <TextInput
          id="name"
          name="name"
          label="Stay Name"
          placeholder="e.g. The Glasshouse"
          defaultValue={initialData?.name}
          required
        />

        <div className="grid grid-cols-2 gap-4">
          <TextInput
            id="city"
            name="city"
            label="City"
            defaultValue={initialData?.city}
            required
          />
          <TextInput
            id="state"
            name="state"
            label="State"
            defaultValue={initialData?.state}
            required
          />
        </div>

        <TextInput
          id="location"
          name="location"
          label="Full Address / Location"
          defaultValue={initialData?.location}
          required
        />

        <TextInput
          id="pricePerNight"
          name="pricePerNight"
          type="number"
          label="Price Per Night (₹)"
          defaultValue={initialData?.pricePerNight}
          required
        />

        <div className="space-y-2">
          <label className="text-sm font-medium text-forest-900">Description</label>
          <textarea
            id="description"
            name="description"
            rows={5}
            defaultValue={initialData?.description}
            className="w-full px-4 py-3 bg-sand-50 rounded-xl border border-sand-200 focus:outline-none focus:ring-2 focus:ring-forest-900/20"
            required
          />
        </div>
      </div>

      <div className="space-y-4 pt-6 border-t border-sand-100">
        <h3 className="font-outfit text-xl font-bold text-forest-900">Photos</h3>
        <p className="text-sm text-forest-900/60 mb-2">Upload beautiful, high-quality images of your property. The first image will be used as the cover. Minimum 1, Maximum 10.</p>
        <ImageUpload
          value={images}
          onChange={(newImages) => setImages(newImages)}
          onRemove={(urlToRemove) => setImages(images.filter((url) => url !== urlToRemove))}
          maxFiles={10}
        />
      </div>

      <div className="space-y-4 pt-6 border-t border-sand-100">
        <h3 className="font-outfit text-xl font-bold text-forest-900">Property Details</h3>
        
        <SelectInput
          id="propertyType"
          name="propertyType"
          label="Property Type"
          defaultValue={initialData?.propertyType || "VILLA"}
          required
          options={[
            { value: "VILLA", label: "Villa" },
            { value: "ESTATE", label: "Estate" },
            { value: "CHALET", label: "Chalet" },
            { value: "APARTMENT", label: "Apartment" },
            { value: "TREEHOUSE", label: "Treehouse" },
          ]}
        />

        <TextInput
          id="vibe"
          name="vibe"
          label="Primary Vibe"
          placeholder="e.g. Modernist, Heritage"
          defaultValue={initialData?.vibe}
          required
        />

        <TextInput
          id="vibeLine"
          name="vibeLine"
          label="Short Tagline"
          placeholder="e.g. A brutalist sanctuary in the hills"
          defaultValue={initialData?.vibeLine}
          required
        />
      </div>

      <div className="pt-6 border-t border-sand-100 flex justify-end gap-4">
        <PremiumButton 
          type="button" 
          variant="outline" 
          onClick={() => router.push("/host/stays")}
        >
          Cancel
        </PremiumButton>
        <PremiumButton type="submit" disabled={isLoading}>
          {isLoading ? "Saving..." : isEdit ? "Save Changes" : "Create Stay"}
        </PremiumButton>
      </div>
    </form>
  );
}
