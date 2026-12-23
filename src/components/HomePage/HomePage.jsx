'use client';
import { useEffect, useState, useRef } from "react";
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import LocationIco from '../icon/LocationIco';
import Arrow from '../icon/Arrow';
import { useGetVenueQuery } from '@/redux/Api/venueApi';
import { Input } from 'antd';
import {
  Autocomplete,
  useJsApiLoader,
} from '@react-google-maps/api';

import { CardListSkeleton } from "../skeletons";
import LoadMore from "../shared/LoadMore";
import { useGrowingList } from "@/lib/useGrowingList";

const HomePage = () => {
  const [locationValue, setLocationValue] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [lat, setLat] = useState();
  const [lng, setLng] = useState();
  const [maxDistance, setMaxDistance] = useState(5);

  const [autocomplete, setAutocomplete] = useState(null);
  // venues load once we know the location, or without it if the visitor
  // blocks location or doesn't answer the prompt
  const [locationReady, setLocationReady] = useState(false);
  const [locationOff, setLocationOff] = useState(false);


  const currentLocationRef = useRef({ lat: null, lng: null, address: "" });

  const venues = useGrowingList(
    useGetVenueQuery,
    { searchTerm, lat, lng, maxDistance },
    { skip: !locationReady },
  );

  // nothing to show yet: waiting for the location or for the first venues
  const isListLoading = !locationReady || venues.isFirstLoading;

  const { isLoaded } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY,
    libraries: ["places"],
  });

  // ✅ Reverse geocoding — lat/lng থেকে address বের করো
  const reverseGeocode = (latitude, longitude) => {
    if (!window.google) return;
    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode(
      { location: { lat: latitude, lng: longitude } },
      (results, status) => {
        if (status === "OK" && results[0]) {
          const address = results[0].formatted_address;
          setLocationValue(address);
          currentLocationRef.current.address = address;
        }
      }
    );
  };

  useEffect(() => {
    const showAllVenues = () => {
      setLocationOff(true);
      setLocationReady(true);
    };
    // don't keep the page empty while the permission prompt is open
    const fallback = setTimeout(() => setLocationReady(true), 6000);

    if (!navigator.geolocation) {
      clearTimeout(fallback);
      showAllVenues();
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const currentLat = pos.coords.latitude;
        const currentLng = pos.coords.longitude;

        clearTimeout(fallback);
        setLat(currentLat);
        setLng(currentLng);
        setLocationOff(false);
        setLocationReady(true);

        currentLocationRef.current.lat = currentLat;
        currentLocationRef.current.lng = currentLng;

        // ✅ Google Maps load হলে address দেখাও
        if (window.google) {
          reverseGeocode(currentLat, currentLng);
        } else {
       
          const interval = setInterval(() => {
            if (window.google) {
              clearInterval(interval);
              reverseGeocode(currentLat, currentLng);
            }
          }, 300);
        }
      },
      () => {
        clearTimeout(fallback);
        showAllVenues();
      }
    );
    return () => clearTimeout(fallback);
  }, []);

  const handlePlaceChanged = () => {
    if (autocomplete) {
      const place = autocomplete.getPlace();
      if (place?.geometry) {
        const newLat = place.geometry.location.lat();
        const newLng = place.geometry.location.lng();

        setLat(newLat);
        setLng(newLng);
        setLocationOff(false);
        setLocationReady(true);
        setLocationValue(place.formatted_address);
      }
    }
  };


  const handleLocationBlur = () => {
    if (!locationValue.trim() && currentLocationRef.current.lat) {
      setLat(currentLocationRef.current.lat);
      setLng(currentLocationRef.current.lng);
      setLocationValue(currentLocationRef.current.address);
    }
  };

  const handleSearch = (value) => {
    setSearchTerm(value);
  };

  return (
    <div className="space-y-4 pt-[84px] px-3 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">

      {/* 🔍 Search */}
      <div className="grid grid-cols-[minmax(0,1fr)_104px] sm:grid-cols-3 gap-3 items-center">
        <Input
          placeholder="Search venue..."
          className="custom-input col-span-2 sm:col-span-1"
          value={searchTerm}
          onChange={(e) => handleSearch(e.target.value)}
        />

        {isLoaded ? (
          <Autocomplete
            onLoad={(auto) => setAutocomplete(auto)}
            onPlaceChanged={handlePlaceChanged}
          >
            <Input
              placeholder="Search location"
              className="custom-input"
              value={locationValue}
              onChange={(e) => setLocationValue(e.target.value)}
              onBlur={handleLocationBlur} 
            />
          </Autocomplete>
        ) : (
          <Input placeholder="Search location" className="custom-input" disabled />
        )}

        <Input
          type="number"
          inputMode="numeric"
          min={1}
          suffix="km"
          aria-label="Maximum distance in km"
          placeholder="Distance"
          className="custom-input"
          value={maxDistance}
          disabled={!lat || !lng}
          onChange={(e) => {
            setMaxDistance(Number(e.target.value));
          }}
        />
      </div>

      {locationOff && !lat && (
        <p className="text-sm text-[#C9C6D6] bg-[#1A0E2E] border border-[#2A2448] rounded-xl p-3">
          Location is off, so all venues are shown. Search by venue name or
          type your city above to see bars near you.
        </p>
      )}

      {/* 📦 Venue List */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {venues.items.map((item) => (
        <div
          key={item._id}
          className="bg-[#1A0E2E] rounded-2xl p-4 shadow-lg border border-[#2A2448]"
        >
          <Link href={"/venue/" + item._id}>
            <div className="flex justify-between items-center gap-3">
              <div className="flex min-w-0 items-center gap-3 sm:gap-4">
                <Image
                  src={item.logo || "/img/shopImage.png"}
                  alt={item.name}
                  width={70}
                  height={70}
                  className="w-[70px] h-[70px] shrink-0 object-cover rounded-2xl"
                />
                <div className="min-w-0 space-y-1.5">
                  <h2 className="text-[17px] leading-snug text-white font-semibold line-clamp-2">{item.name}</h2>
                  <span className={`inline-block py-[3px] px-[12px] rounded-full text-sm ${
                    item.isOpen ? "text-[#22C55E] bg-[#22C55E33]" : "text-[#EF4444] bg-[#EF444433]"
                  }`}>
                    {item.isOpen ? "• Open" : "• Closed"}
                  </span>
                  <p className="text-gray-400 text-[12px] flex gap-1 items-center">
                    <LocationIco /> <span className="min-w-0 line-clamp-2">{item.address}</span>
                  </p>
                </div>
              </div>
              <Arrow />
            </div>
          </Link>
        </div>
      ))}
      </div>

      {isListLoading && (
        <CardListSkeleton variant="venue" count={4} className="grid grid-cols-1 gap-4 md:grid-cols-2" label="Loading venues…" />
      )}
      <LoadMore list={venues} variant="venue" label="Loading more venues…" />

      {venues.isLoaded && venues.items.length === 0 && (
        <div className="text-center text-[#C9C6D6] py-10">
          <p className="font-semibold text-white">No venues found</p>
          <p className="text-sm mt-1">
            {lat
              ? "Try a bigger distance or search by venue name."
              : "Try a different venue name."}
          </p>
        </div>
      )}
    </div>
  );
};

export default HomePage;