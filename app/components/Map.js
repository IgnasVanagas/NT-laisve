"use client";

import { GoogleMap, useJsApiLoader, Marker } from '@react-google-maps/api';
import { useMemo } from 'react';

const containerStyle = {
  width: '100%',
  height: '100%',
  borderRadius: '0'
};

// Laisvės al. 72b, Kaunas coordinates
const center = {
  lat: 54.89790844133338,
  lng: 23.912075365737792
};

const mapOptions = {
  disableDefaultUI: true,
  zoomControl: true,
  styles: [
    {
      "elementType": "geometry",
      "stylers": [{ "color": "#2C241F" }]
    },
    {
      "elementType": "labels",
      "stylers": [{ "visibility": "off" }]
    },
    {
      "featureType": "poi.park",
      "elementType": "geometry",
      "stylers": [{ "color": "#26201b" }]
    },
    {
      "featureType": "road",
      "elementType": "geometry",
      "stylers": [{ "color": "#382e28" }]
    },
    {
      "featureType": "road",
      "elementType": "geometry.stroke",
      "stylers": [{ "color": "#212a37" }]
    },
    {
      "featureType": "road.highway",
      "elementType": "geometry",
      "stylers": [{ "color": "#746855" }]
    },
    {
      "featureType": "road.highway",
      "elementType": "geometry.stroke",
      "stylers": [{ "color": "#1f2835" }]
    },
    {
      "featureType": "transit",
      "elementType": "geometry",
      "stylers": [{ "color": "#2f3948" }]
    },
    {
      "featureType": "water",
      "elementType": "geometry",
      "stylers": [{ "color": "#17263c" }]
    }
  ]
};

export default function Map() {
  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "" // Fallback to empty string if not set
  });

  const markerIcon = useMemo(() => {
    if (!isLoaded) return null;
    return {
      url: "/uploads/Pinpoint-AN.png",
      scaledSize: new window.google.maps.Size(60, 82)
    };
  }, [isLoaded]);

  if (!isLoaded) {
    return (
      <div className="w-full h-full bg-stone-100 animate-pulse rounded-3xl flex items-center justify-center text-stone-400">
        Kraunamas žemėlapis...
      </div>
    );
  }

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={15}
      options={mapOptions}
    >
      <Marker position={center} icon={markerIcon} zIndex={2} />
    </GoogleMap>
  );
}