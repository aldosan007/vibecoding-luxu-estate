"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { createProperty, updateProperty, uploadPropertyImages } from "../properties/actions";
import { Property } from "@/lib/properties";
import Link from "next/link";
import LazyMap from "@/components/LazyMap";

export default function PropertyForm({ property }: { property?: Property }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [title, setTitle] = useState(property?.title || "");
  const [price, setPrice] = useState(property?.price || "");
  const [isRent, setIsRent] = useState(property?.is_rent ? "true" : "false");
  const [tag, setTag] = useState(property?.tag || "Apartment");
  const [location, setLocation] = useState(property?.location || "");
  const [area, setArea] = useState(property?.area || "");
  const [beds, setBeds] = useState(property?.beds || 1);
  const [baths, setBaths] = useState(property?.baths || 1);
  const [period, setPeriod] = useState(property?.period || "/month");
  
  const [description, setDescription] = useState(property?.description || "");
  const [yearBuilt, setYearBuilt] = useState<number | string>(property?.year_built || "");
  const [parking, setParking] = useState<number | string>(property?.parking || "");
  const [amenities, setAmenities] = useState(property?.amenities?.join(", ") || "");
  const [lat, setLat] = useState<number | string>(property?.lat ?? "");
  const [lng, setLng] = useState<number | string>(property?.lng ?? "");

  const [existingImages, setExistingImages] = useState<string[]>(property?.images || []);
  const [newFiles, setNewFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArray = Array.from(e.target.files);
      setNewFiles((prev) => [...prev, ...filesArray]);

      const newPreviews = filesArray.map((file) => URL.createObjectURL(file));
      setPreviewUrls((prev) => [...prev, ...newPreviews]);
    }
  };

  const removeNewFile = (index: number) => {
    setNewFiles((prev) => prev.filter((_, i) => i !== index));
    setPreviewUrls((prev) => prev.filter((_, i) => i !== index));
  };

  const removeExistingImage = (index: number) => {
    setExistingImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      let uploadedUrls: string[] = [];
      if (newFiles.length > 0) {
        const formData = new FormData();
        newFiles.forEach((file) => formData.append("files", file));
        uploadedUrls = await uploadPropertyImages(formData);
      }

      const allImages = [...existingImages, ...uploadedUrls];

      const propertyData = {
        title,
        description,
        price: Number(price),
        is_rent: isRent === "true",
        tag,
        location,
        area: Number(area),
        beds: Number(beds),
        baths: Number(baths),
        year_built: yearBuilt ? Number(yearBuilt) : null,
        parking: parking ? Number(parking) : 0,
        amenities: amenities.split(",").map(a => a.trim()).filter(a => a),
        period: isRent === "true" ? period : null,
        images: allImages,
        lat: lat ? Number(lat) : null,
        lng: lng ? Number(lng) : null,
        is_featured: property?.is_featured || false,
      };

      if (property?.id) {
        await updateProperty(property.id, propertyData);
      } else {
        await createProperty(propertyData);
      }
      
      router.push("/admin");
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Failed to save property");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-gray-200 pb-8">
        <div className="space-y-4">
          <nav aria-label="Breadcrumb" className="flex">
            <ol className="flex items-center space-x-2 text-sm text-gray-500 font-medium font-sf-pro">
              <li>
                <Link href="/admin" className="hover:text-mosque transition-colors">
                  Properties
                </Link>
              </li>
              <li>
                <span className="material-icons text-xs text-gray-400">chevron_right</span>
              </li>
              <li aria-current="page" className="text-nordic">
                {property ? "Edit Property" : "Add New"}
              </li>
            </ol>
          </nav>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-nordic tracking-tight mb-2">
              {property ? "Edit Property" : "Add New Property"}
            </h1>
            <p className="text-base text-gray-500 max-w-2xl font-normal font-sf-pro">
              Fill in the details below to {property ? "update the" : "create a new"} listing. Fields marked with * are mandatory.
            </p>
          </div>
        </div>
        <div className="flex gap-3">
          <Link
            href="/admin"
            className="px-5 py-2.5 rounded-lg border border-gray-300 bg-white text-nordic hover:bg-gray-50 transition-colors font-medium font-sf-pro text-sm flex items-center"
          >
            Cancel
          </Link>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="px-5 py-2.5 rounded-lg bg-primary hover:bg-primary/90 text-white font-medium shadow-md hover:shadow-lg transition-all duration-200 flex items-center gap-2 font-sf-pro text-sm disabled:opacity-50"
          >
            <span className="material-icons text-sm">save</span>
            {loading ? "Saving..." : "Save Property"}
          </button>
        </div>
      </header>

      <form className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start" onSubmit={handleSubmit}>
        <div className="xl:col-span-8 space-y-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-8 py-6 border-b border-hint-green/30 flex items-center gap-3 bg-gradient-to-r from-hint-green/10 to-transparent">
              <div className="w-8 h-8 rounded-full bg-hint-green flex items-center justify-center text-nordic">
                <span className="material-icons text-lg text-primary">info</span>
              </div>
              <h2 className="text-xl font-bold text-nordic">Basic Information</h2>
            </div>
            <div className="p-8 space-y-6">
              <div className="group">
                <label className="block text-sm font-medium text-nordic mb-1.5 font-sf-pro" htmlFor="title">
                  Property Title <span className="text-red-500">*</span>
                </label>
                <input
                  className="w-full text-base px-4 py-2.5 rounded-md border-gray-200 bg-white text-nordic placeholder-gray-400 focus:ring-1 focus:ring-primary focus:border-primary transition-all font-sf-pro border"
                  id="title"
                  placeholder="e.g. Modern Penthouse with Ocean View"
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>

              <div className="group">
                <label className="block text-sm font-medium text-nordic mb-1.5 font-sf-pro" htmlFor="description">
                  Description
                </label>
                <textarea
                  className="w-full text-base px-4 py-2.5 rounded-md border-gray-200 bg-white text-nordic placeholder-gray-400 focus:ring-1 focus:ring-primary focus:border-primary transition-all font-sf-pro border min-h-[100px]"
                  id="description"
                  placeholder="Write a detailed description of the property..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-nordic mb-1.5 font-sf-pro" htmlFor="price">
                    Price <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 font-sf-pro text-sm">$</span>
                    <input
                      className="w-full pl-7 pr-4 py-2.5 rounded-md border-gray-200 bg-white text-nordic placeholder-gray-400 focus:ring-1 focus:ring-primary focus:border-primary transition-all text-base font-medium font-sf-pro border"
                      id="price"
                      placeholder="0.00"
                      type="number"
                      required
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-nordic mb-1.5 font-sf-pro" htmlFor="status">
                    Status
                  </label>
                  <select
                    className="w-full px-4 py-2.5 rounded-md border-gray-200 bg-white text-nordic focus:ring-1 focus:ring-primary focus:border-primary transition-all text-base font-sf-pro cursor-pointer border"
                    id="status"
                    value={isRent}
                    onChange={(e) => setIsRent(e.target.value)}
                  >
                    <option value="false">For Sale</option>
                    <option value="true">For Rent</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-nordic mb-1.5 font-sf-pro" htmlFor="type">
                    Property Type
                  </label>
                  <select
                    className="w-full px-4 py-2.5 rounded-md border-gray-200 bg-white text-nordic focus:ring-1 focus:ring-primary focus:border-primary transition-all text-base font-sf-pro cursor-pointer border"
                    id="type"
                    value={tag}
                    onChange={(e) => setTag(e.target.value)}
                  >
                    <option value="Apartment">Apartment</option>
                    <option value="House">House</option>
                    <option value="Villa">Villa</option>
                    <option value="Luxury">Luxury</option>
                    <option value="Commercial">Commercial</option>
                  </select>
                </div>
              </div>
              
              {isRent === "true" && (
                <div className="group">
                  <label className="block text-sm font-medium text-nordic mb-1.5 font-sf-pro" htmlFor="period">
                    Rental Period <span className="text-red-500">*</span>
                  </label>
                  <input
                    className="w-full text-base px-4 py-2.5 rounded-md border-gray-200 bg-white text-nordic placeholder-gray-400 focus:ring-1 focus:ring-primary focus:border-primary transition-all font-sf-pro border"
                    id="period"
                    placeholder="e.g. /month, /year"
                    type="text"
                    required={isRent === "true"}
                    value={period}
                    onChange={(e) => setPeriod(e.target.value)}
                  />
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-8 py-6 border-b border-hint-green/30 flex justify-between items-center bg-gradient-to-r from-hint-green/10 to-transparent">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-hint-green flex items-center justify-center text-nordic">
                  <span className="material-icons text-lg text-primary">image</span>
                </div>
                <h2 className="text-xl font-bold text-nordic">Gallery</h2>
              </div>
              <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded font-sf-pro">
                JPG, PNG, WEBP
              </span>
            </div>
            <div className="p-8">
              <div
                className="relative border-2 border-dashed border-gray-300 rounded-xl bg-gray-50/50 p-10 text-center hover:bg-hint-green/10 hover:border-primary/40 transition-colors cursor-pointer group"
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  className="hidden"
                  multiple
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                />
                <div className="flex flex-col items-center justify-center space-y-3 pointer-events-none">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm text-primary group-hover:scale-110 transition-transform duration-300">
                    <span className="material-icons text-2xl">cloud_upload</span>
                  </div>
                  <div className="space-y-1">
                    <p className="text-base font-medium text-nordic font-sf-pro">Click or drag images here</p>
                    <p className="text-xs text-gray-400 font-sf-pro">Max file size 5MB per image</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
                {existingImages.map((url, index) => (
                  <div key={`existing-${index}`} className="aspect-square rounded-lg overflow-hidden relative group shadow-sm bg-gray-100">
                    <img alt={`Property ${index}`} className="w-full h-full object-cover" src={url} />
                    <div className="absolute inset-0 bg-nordic/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-[2px]">
                      <button
                        className="w-8 h-8 rounded-full bg-white text-red-500 hover:bg-red-50 flex items-center justify-center transition-colors"
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeExistingImage(index);
                        }}
                      >
                        <span className="material-icons text-sm">delete</span>
                      </button>
                    </div>
                    {index === 0 && (
                      <span className="absolute top-2 left-2 bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-sm font-sf-pro uppercase tracking-wider">
                        Main
                      </span>
                    )}
                  </div>
                ))}

                {previewUrls.map((url, index) => (
                  <div key={`new-${index}`} className="aspect-square rounded-lg overflow-hidden relative group shadow-sm bg-gray-100">
                    <img alt={`New Upload ${index}`} className="w-full h-full object-cover" src={url} />
                    <div className="absolute inset-0 bg-nordic/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 backdrop-blur-[2px]">
                      <button
                        className="w-8 h-8 rounded-full bg-white text-red-500 hover:bg-red-50 flex items-center justify-center transition-colors"
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeNewFile(index);
                        }}
                      >
                        <span className="material-icons text-sm">delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="xl:col-span-4 space-y-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="px-6 py-4 border-b border-hint-green/30 flex items-center gap-3 bg-gradient-to-r from-hint-green/10 to-transparent">
              <div className="w-8 h-8 rounded-full bg-hint-green flex items-center justify-center text-nordic">
                <span className="material-icons text-lg text-primary">place</span>
              </div>
              <h2 className="text-lg font-bold text-nordic">Location</h2>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-nordic mb-1.5 font-sf-pro" htmlFor="location">
                  Address
                </label>
                <input
                  className="w-full px-4 py-2.5 rounded-md border-gray-200 bg-white text-nordic placeholder-gray-400 focus:ring-1 focus:ring-primary focus:border-primary transition-all text-sm font-sf-pro border"
                  id="location"
                  placeholder="Street Address, City, Zip"
                  type="text"
                  required
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="group">
                  <label className="block text-sm font-medium text-nordic mb-1.5 font-sf-pro" htmlFor="lat">
                    Latitude
                  </label>
                  <input
                    className="w-full px-4 py-2.5 rounded-md border-gray-200 bg-white text-nordic placeholder-gray-400 focus:ring-1 focus:ring-primary focus:border-primary transition-all text-sm font-sf-pro border"
                    id="lat"
                    placeholder="0.000000"
                    type="number"
                    step="any"
                    value={lat}
                    onChange={(e) => setLat(e.target.value)}
                  />
                </div>
                <div className="group">
                  <label className="block text-sm font-medium text-nordic mb-1.5 font-sf-pro" htmlFor="lng">
                    Longitude
                  </label>
                  <input
                    className="w-full px-4 py-2.5 rounded-md border-gray-200 bg-white text-nordic placeholder-gray-400 focus:ring-1 focus:ring-primary focus:border-primary transition-all text-sm font-sf-pro border"
                    id="lng"
                    placeholder="0.000000"
                    type="number"
                    step="any"
                    value={lng}
                    onChange={(e) => setLng(e.target.value)}
                  />
                </div>
              </div>

              {lat !== "" && lng !== "" && !isNaN(Number(lat)) && !isNaN(Number(lng)) && (
                <div className="mt-4 rounded-lg overflow-hidden border border-gray-100 shadow-sm">
                  <LazyMap 
                    locationString={location} 
                    lat={Number(lat)} 
                    lng={Number(lng)} 
                  />
                </div>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden sticky top-24">
            <div className="px-6 py-4 border-b border-hint-green/30 flex items-center gap-3 bg-gradient-to-r from-hint-green/10 to-transparent">
              <div className="w-8 h-8 rounded-full bg-hint-green flex items-center justify-center text-nordic">
                <span className="material-icons text-lg text-primary">straighten</span>
              </div>
              <h2 className="text-lg font-bold text-nordic">Details</h2>
            </div>
            <div className="p-6 space-y-6">
              <div className="group">
                <label className="text-xs text-gray-500 font-medium font-sf-pro mb-1 block" htmlFor="area">
                  Area (sqft)
                </label>
                <input
                  className="w-full text-left px-3 py-2 rounded border border-gray-200 bg-white text-nordic focus:bg-white focus:ring-1 focus:ring-primary focus:border-primary transition-all font-sf-pro text-sm"
                  id="area"
                  placeholder="0"
                  type="number"
                  required
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="group">
                  <label className="text-xs text-gray-500 font-medium font-sf-pro mb-1 block" htmlFor="yearBuilt">
                    Year Built
                  </label>
                  <input
                    className="w-full text-left px-3 py-2 rounded border border-gray-200 bg-white text-nordic focus:bg-white focus:ring-1 focus:ring-primary focus:border-primary transition-all font-sf-pro text-sm"
                    id="yearBuilt"
                    placeholder="e.g. 2020"
                    type="number"
                    value={yearBuilt}
                    onChange={(e) => setYearBuilt(e.target.value)}
                  />
                </div>
                
                <div className="group">
                  <label className="text-xs text-gray-500 font-medium font-sf-pro mb-1 block" htmlFor="parking">
                    Parking Spots
                  </label>
                  <input
                    className="w-full text-left px-3 py-2 rounded border border-gray-200 bg-white text-nordic focus:bg-white focus:ring-1 focus:ring-primary focus:border-primary transition-all font-sf-pro text-sm"
                    id="parking"
                    placeholder="0"
                    type="number"
                    value={parking}
                    onChange={(e) => setParking(e.target.value)}
                  />
                </div>
              </div>

              <div className="group">
                <label className="text-xs text-gray-500 font-medium font-sf-pro mb-1 block" htmlFor="amenities">
                  Amenities (comma separated)
                </label>
                <input
                  className="w-full text-left px-3 py-2 rounded border border-gray-200 bg-white text-nordic focus:bg-white focus:ring-1 focus:ring-primary focus:border-primary transition-all font-sf-pro text-sm"
                  id="amenities"
                  placeholder="Pool, Gym, Balcony..."
                  type="text"
                  value={amenities}
                  onChange={(e) => setAmenities(e.target.value)}
                />
              </div>

              <hr className="border-gray-100" />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-nordic font-sf-pro flex items-center gap-2">
                    <span className="material-icons text-gray-400 text-sm">bed</span> Bedrooms
                  </label>
                  <div className="flex items-center border border-gray-200 rounded-md overflow-hidden bg-white shadow-sm">
                    <button
                      className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 text-gray-600 transition-colors border-r border-gray-100"
                      type="button"
                      onClick={() => setBeds((b) => Math.max(0, b - 1))}
                    >
                      -
                    </button>
                    <input
                      className="w-10 text-center border-none bg-transparent text-nordic p-0 focus:ring-0 text-sm font-medium font-sf-pro"
                      readOnly
                      type="text"
                      value={beds}
                    />
                    <button
                      className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 text-gray-600 transition-colors border-l border-gray-100"
                      type="button"
                      onClick={() => setBeds((b) => b + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-nordic font-sf-pro flex items-center gap-2">
                    <span className="material-icons text-gray-400 text-sm">shower</span> Bathrooms
                  </label>
                  <div className="flex items-center border border-gray-200 rounded-md overflow-hidden bg-white shadow-sm">
                    <button
                      className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 text-gray-600 transition-colors border-r border-gray-100"
                      type="button"
                      onClick={() => setBaths((b) => Math.max(0, b - 1))}
                    >
                      -
                    </button>
                    <input
                      className="w-10 text-center border-none bg-transparent text-nordic p-0 focus:ring-0 text-sm font-medium font-sf-pro"
                      readOnly
                      type="text"
                      value={baths}
                    />
                    <button
                      className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 text-gray-600 transition-colors border-l border-gray-100"
                      type="button"
                      onClick={() => setBaths((b) => b + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
