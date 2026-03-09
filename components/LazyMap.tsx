"use client";

import dynamic from "next/dynamic";

const PropertyMap = dynamic(() => import("./PropertyMap"), { ssr: false });

interface LazyMapProps {
  locationString: string;
  lat?: number | null;
  lng?: number | null;
}

export default function LazyMap({ locationString, lat, lng }: LazyMapProps) {
  return <PropertyMap locationString={locationString} lat={lat} lng={lng} />;
}
