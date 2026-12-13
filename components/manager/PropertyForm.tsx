"use client";
import { useRef, useState } from "react";
import { ImagePlus, Upload } from "lucide-react";
import { AMENITIES, PROPERTY_TYPES } from "@/lib/manager";

export type PropertyFormValues = {
  name: string;
  address: string;
  area: string;
  type: "Villa" | "Apartment" | "Bungalow" | "Suite";
  description: string;
  amenities: string[];
  images: string[];
  nightlyPrice: number;
  bedrooms: number;
  baths: number;
  guests: number;
};

export const IMAGE_LIBRARY = [
  { src: "/images/New%20Hero/Image%201.png", label: "Beach villa" },
  { src: "/images/New%20Hero/Image%203.png", label: "Pool" },
  { src: "/images/New%20Hero/Image%204.png", label: "Lounge" },
  { src: "/images/New%20Hero/Image%205.png", label: "Terrace" },
  { src: "/images/zanzibar/north-coast.png", label: "North coast" },
  { src: "/images/zanzibar/east-coast.png", label: "East coast" },
  { src: "/images/zanzibar/north-east-coast.png", label: "Reef" },
  { src: "/images/zanzibar/stone-town-west.png", label: "Stone Town" },
  { src: "/images/Image%201.png", label: "Interior" },
  { src: "/images/Image%203.png", label: "Bedroom" },
  { src: "/images/Image%204.png", label: "Garden" },
  { src: "/images/landing/villa-specialist.png", label: "Facade" },
];

const empty: PropertyFormValues = {
  name: "",
  address: "",
  area: "",
  type: "Villa",
  description: "",
  amenities: ["Wi-Fi", "Air conditioning"],
  images: [],
  nightlyPrice: 250,
  bedrooms: 2,
  baths: 1,
  guests: 4,
};

/** Shrink a user upload before it goes into browser storage. */
async function readImage(file: File): Promise<string> {
  const raw = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read the image."));
    reader.readAsDataURL(file);
  });
  return new Promise<string>((resolve) => {
    const image = new Image();
    image.onload = () => {
      const scale = Math.min(1, 900 / Math.max(image.width, image.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(image.width * scale);
      canvas.height = Math.round(image.height * scale);
      const ctx = canvas.getContext("2d");
      if (!ctx) return resolve(raw);
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      resolve(canvas.toDataURL("image/jpeg", 0.72));
    };
    image.onerror = () => resolve(raw);
    image.src = raw;
  });
}

export function PropertyForm({
  initial,
  submitLabel,
  onSubmit,
  footer,
}: {
  initial?: Partial<PropertyFormValues>;
  submitLabel: string;
  onSubmit: (values: PropertyFormValues) => void;
  footer?: React.ReactNode;
}) {
  const [values, setValues] = useState<PropertyFormValues>({ ...empty, ...initial });
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  const set = <K extends keyof PropertyFormValues>(key: K, value: PropertyFormValues[K]) =>
    setValues((prev) => ({ ...prev, [key]: value }));

  function toggleAmenity(item: string) {
    set(
      "amenities",
      values.amenities.includes(item)
        ? values.amenities.filter((a) => a !== item)
        : [...values.amenities, item],
    );
  }

  function toggleImage(src: string) {
    set(
      "images",
      values.images.includes(src) ? values.images.filter((i) => i !== src) : [...values.images, src],
    );
  }

  async function onFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      const next: string[] = [];
      for (const file of Array.from(files).slice(0, 6)) {
        if (!file.type.startsWith("image/")) continue;
        next.push(await readImage(file));
      }
      set("images", [...values.images, ...next]);
    } catch {
      setError("One image could not be read. Try a smaller JPG or PNG.");
    } finally {
      setUploading(false);
    }
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!values.name.trim()) return setError("Add the property name.");
    if (!values.address.trim()) return setError("Add the street address.");
    if (!values.area.trim()) return setError("Add the area or location.");
    if (!Number.isFinite(values.nightlyPrice) || values.nightlyPrice <= 0) {
      return setError("Set a nightly price above zero.");
    }
    if (values.images.length === 0) return setError("Select or upload at least one photo.");
    setError("");
    onSubmit({ ...values, name: values.name.trim(), address: values.address.trim(), area: values.area.trim() });
  }

  return (
    <form className="pm-form" onSubmit={submit} noValidate>
      <div className="pm-grid-2">
        <label className="pm-field">
          Property name
          <input value={values.name} onChange={(e) => set("name", e.target.value)} placeholder="Sunset Dhow Villas" required />
        </label>
        <label className="pm-field">
          Property type
          <select value={values.type} onChange={(e) => set("type", e.target.value as PropertyFormValues["type"])}>
            {PROPERTY_TYPES.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="pm-grid-2">
        <label className="pm-field">
          Street address
          <input value={values.address} onChange={(e) => set("address", e.target.value)} placeholder="Nungwi Beach Road 12" required />
        </label>
        <label className="pm-field">
          Area / location
          <input value={values.area} onChange={(e) => set("area", e.target.value)} placeholder="Nungwi, North coast" required />
        </label>
      </div>

      <label className="pm-field">
        Description
        <textarea
          value={values.description}
          onChange={(e) => set("description", e.target.value)}
          placeholder="Describe the property, the rooms and what guests can do nearby."
        />
        <small>A clear description helps guests choose your property.</small>
      </label>

      <div className="pm-grid-4">
        <label className="pm-field">
          Nightly price (USD)
          <input
            type="number"
            min={1}
            value={values.nightlyPrice}
            onChange={(e) => set("nightlyPrice", Number(e.target.value))}
          />
        </label>
        <label className="pm-field">
          Bedrooms
          <input type="number" min={1} value={values.bedrooms} onChange={(e) => set("bedrooms", Number(e.target.value))} />
        </label>
        <label className="pm-field">
          Bathrooms
          <input type="number" min={1} value={values.baths} onChange={(e) => set("baths", Number(e.target.value))} />
        </label>
        <label className="pm-field">
          Max guests
          <input type="number" min={1} value={values.guests} onChange={(e) => set("guests", Number(e.target.value))} />
        </label>
      </div>

      <div className="pm-field">
        Amenities and facilities
        <div className="pm-check-grid">
          {AMENITIES.map((item) => (
            <label key={item} className="pm-check">
              <input
                type="checkbox"
                checked={values.amenities.includes(item)}
                onChange={() => toggleAmenity(item)}
              />
              {item}
            </label>
          ))}
        </div>
      </div>

      <div className="pm-field">
        Photos
        <div className="pm-thumbs">
          {values.images.map((src, index) => (
            <button
              key={`${src.slice(0, 24)}-${index}`}
              type="button"
              aria-pressed="true"
              title="Remove this photo"
              onClick={() => set("images", values.images.filter((_, i) => i !== index))}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={`Selected photo ${index + 1}`} />
            </button>
          ))}
          {values.images.length === 0 && <span className="none">No photo</span>}
        </div>
        <small>Tap a selected photo to remove it. Choose from the library or upload your own.</small>
      </div>

      <div className="pm-thumbs" role="group" aria-label="Photo library">
        {IMAGE_LIBRARY.map((image) => (
          <button
            key={image.src}
            type="button"
            aria-pressed={values.images.includes(image.src)}
            onClick={() => toggleImage(image.src)}
            title={image.label}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image.src} alt={image.label} />
          </button>
        ))}
      </div>

      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
        <button type="button" className="pm-btn" onClick={() => fileInput.current?.click()} disabled={uploading}>
          <Upload size={15} aria-hidden="true" />
          {uploading ? "Reading photos…" : "Upload photos"}
        </button>
        <span className="pm-hint">
          <ImagePlus size={13} aria-hidden="true" style={{ display: "inline", verticalAlign: -2 }} />{" "}
          Uploads stay in this browser until the API is connected.
        </span>
        <input
          ref={fileInput}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(e) => onFiles(e.target.files)}
        />
      </div>

      {error && <p className="pm-error" role="alert">{error}</p>}

      <div className="pm-form-actions">
        <button type="submit" className="pm-btn primary">{submitLabel}</button>
        {footer}
      </div>
    </form>
  );
}
