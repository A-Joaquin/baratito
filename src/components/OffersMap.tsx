import { useEffect, useRef } from 'react';
import { Offer } from '../lib/mockData';

interface OffersMapProps {
  offers: Offer[];
  selectedOffer: Offer | null;
  onSelectOffer: (offer: Offer | null) => void;
  searchRadius?: number; // Distance in kilometers
}

export function OffersMap({ offers, selectedOffer, onSelectOffer, searchRadius = 5 }: OffersMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const userMarkerRef = useRef<any>(null);
  const searchRadiusCircleRef = useRef<any>(null);
  const zoomFromMarkerClickRef = useRef<string | null>(null);
  const isInitializedRef = useRef<boolean>(false);
  
  // User location (Cochabamba, Bolivia)
  const USER_LOCATION: [number, number] = [-17.3935, -66.1570];

  // Helper function to add markers to map
  const addMarkersToMap = (map: any, L: any, currentOffers: Offer[], currentSelectedOffer: Offer | null) => {
    // Clear existing markers
    markersRef.current.forEach(marker => {
      if (marker && marker.remove) {
        marker.remove();
      }
    });
    markersRef.current = [];

    // Add markers for each offer (if offers exist)
    if (currentOffers && currentOffers.length > 0) {
      currentOffers.forEach((offer) => {
        if (!offer || !offer.location) return;
        
        const color = '#FF6F00'; // All offers use orange color
        const isSelected = currentSelectedOffer && currentSelectedOffer.id === offer.id;
      
        const offerIcon = L.divIcon({
          html: `
            <div style="
              background-color: ${color};
              width: 36px;
              height: 36px;
              border-radius: 50% 50% 50% 0;
              transform: rotate(-45deg) ${isSelected ? 'scale(1.2)' : 'scale(1)'};
              border: 3px solid white;
              box-shadow: 0 3px 10px rgba(0,0,0,0.3);
              display: flex;
              align-items: center;
              justify-content: center;
              cursor: pointer;
              transition: transform 0.2s;
            ">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="18" 
                height="18" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="white" 
                stroke-width="2.5" 
                stroke-linecap="round" 
                stroke-linejoin="round"
                style="transform: rotate(45deg);"
              >
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
          `,
          className: 'custom-offer-marker',
          iconSize: [36, 36],
          iconAnchor: [18, 36],
          popupAnchor: [0, -36],
        });

        const marker = L.marker([offer.location.lat, offer.location.lng], {
          icon: offerIcon
        }).addTo(map);

        // Add click event with smooth zoom animation
        marker.on('click', () => {
          // Mark that zoom was initiated by marker click to avoid duplicate zoom
          zoomFromMarkerClickRef.current = offer.id;
          
          onSelectOffer(offer);
          
          // Animate map to marker location with smooth transition (like Google Maps)
          const targetLatLng: [number, number] = [offer.location.lat, offer.location.lng];
          const currentZoom = map.getZoom();
          const currentCenter = map.getCenter();
          
          // Calculate distance to determine if we need to zoom
          const distance = map.distance(currentCenter, L.latLng(targetLatLng[0], targetLatLng[1]));
          
          // Smart zoom: zoom in more if far away, less if close
          let targetZoom;
          if (distance > 5000) {
            targetZoom = Math.max(16, currentZoom + 3); // Far away, zoom in more
          } else if (distance > 1000) {
            targetZoom = Math.max(17, currentZoom + 2); // Medium distance
          } else {
            targetZoom = Math.max(17, currentZoom + 1); // Close, minimal zoom
          }
          
          // Use flyTo with smooth easing for Google Maps-like experience
          map.flyTo(targetLatLng, targetZoom, {
            duration: 0.75, // Fast and responsive like Google Maps
            easeLinearity: 0.05, // Very smooth curve
            animate: true
          });

          // Reset the flag after animation completes
          setTimeout(() => {
            zoomFromMarkerClickRef.current = null;
          }, 900);
        });

        markersRef.current.push(marker);
      });
    }
  };

  // Initialize map only once
  useEffect(() => {
    if (!mapRef.current || isInitializedRef.current) return;

    // Dynamically import Leaflet
    import('leaflet').then((L) => {
      // Initialize map
      const map = L.map(mapRef.current, {
        zoomControl: false, // Remove default zoom controls
        preferCanvas: true // Better performance
      }).setView(USER_LOCATION, 14);
      mapInstanceRef.current = map;
      isInitializedRef.current = true; // Mark as initialized immediately

      // Add OpenStreetMap tiles
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map);

      // User location marker (blue dot)
      const userIcon = L.divIcon({
        html: `
          <div style="
            width: 20px;
            height: 20px;
            background-color: #3B82F6;
            border-radius: 50%;
            border: 4px solid white;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          "></div>
        `,
        className: 'user-location-marker',
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      });

      userMarkerRef.current = L.marker(USER_LOCATION, {
        icon: userIcon,
        zIndexOffset: 1000
      }).addTo(map);

      // Add search radius circle (very subtle)
      const radiusInMeters = searchRadius * 1000; // Convert km to meters
      searchRadiusCircleRef.current = L.circle(USER_LOCATION, {
        radius: radiusInMeters,
        color: '#FF6F00',
        fillColor: '#FF6F00',
        fillOpacity: 0.05, // Very subtle fill
        weight: 1.5,
        opacity: 0.3 // Very subtle border
      }).addTo(map);

      // Fix for tiles not loading properly
      setTimeout(() => {
        map.invalidateSize();
      }, 100);
      
      // Add markers after map is ready (if offers are available)
      map.whenReady(() => {
        if (offers && offers.length > 0) {
          addMarkersToMap(map, L, offers, selectedOffer);
        }
      });
    });

    // Cleanup
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        isInitializedRef.current = false;
      }
    };
  }, []); // Only run once on mount

  // Update markers when offers or selectedOffer change (without reinitializing map)
  useEffect(() => {
    if (!mapInstanceRef.current || !isInitializedRef.current) return;

    import('leaflet').then((L) => {
      const map = mapInstanceRef.current;
      if (!map) return;

      // Ensure map is ready before adding markers
      if (map.loaded()) {
        addMarkersToMap(map, L, offers, selectedOffer);
      } else {
        map.whenReady(() => {
          addMarkersToMap(map, L, offers, selectedOffer);
        });
      }
    });
  }, [offers, selectedOffer]);

  // Update search radius circle when distance changes
  useEffect(() => {
    if (!mapInstanceRef.current || !isInitializedRef.current || !searchRadiusCircleRef.current) return;

    import('leaflet').then((L) => {
      const map = mapInstanceRef.current;
      if (!map) return;

      const radiusInMeters = searchRadius * 1000; // Convert km to meters
      
      // Update circle radius
      searchRadiusCircleRef.current.setRadius(radiusInMeters);
      
      // Calculate appropriate zoom level based on search radius
      // Formula: larger radius = lower zoom, smaller radius = higher zoom
      let targetZoom: number;
      
      if (searchRadius >= 8) {
        // Very large radius (8-10km), zoom out to show entire area
        targetZoom = 12;
      } else if (searchRadius >= 5) {
        // Large radius (5-8km)
        targetZoom = 13;
      } else if (searchRadius >= 3) {
        // Medium-large radius (3-5km)
        targetZoom = 14;
      } else if (searchRadius >= 1.5) {
        // Medium radius (1.5-3km)
        targetZoom = 15;
      } else if (searchRadius >= 0.8) {
        // Small radius (0.8-1.5km)
        targetZoom = 16;
      } else {
        // Very small radius (<0.8km), zoom in close
        targetZoom = 17;
      }
      
      const currentZoom = map.getZoom();
      
      // Only animate zoom if it's significantly different (avoid micro-adjustments)
      if (Math.abs(targetZoom - currentZoom) >= 0.5) {
        map.setZoom(targetZoom, { 
          animate: true,
          duration: 0.6 // Smooth animation
        });
      }
    });
  }, [searchRadius]);

  // Separate effect to handle zoom when selectedOffer changes from outside (e.g., from list)
  useEffect(() => {
    if (!mapInstanceRef.current || !selectedOffer || !isInitializedRef.current) return;
    
    // Skip zoom if it was already handled by marker click
    if (zoomFromMarkerClickRef.current === selectedOffer.id) return;

    // Dynamically import Leaflet to access the map instance
    import('leaflet').then((L) => {
      const map = mapInstanceRef.current;
      if (!map) return;

      const targetLatLng: [number, number] = [selectedOffer.location.lat, selectedOffer.location.lng];
      const currentZoom = map.getZoom();
      const currentCenter = map.getCenter();
      
      // Calculate distance for smart zoom
      const distance = map.distance(currentCenter, L.latLng(targetLatLng[0], targetLatLng[1]));
      
      let targetZoom;
      if (distance > 5000) {
        targetZoom = Math.max(16, currentZoom + 3);
      } else if (distance > 1000) {
        targetZoom = Math.max(17, currentZoom + 2);
      } else {
        targetZoom = Math.max(17, currentZoom + 1);
      }
      
      // Smooth animation to the selected offer location (Google Maps-like)
      map.flyTo(targetLatLng, targetZoom, {
        duration: 0.75,
        easeLinearity: 0.05,
        animate: true
      });
    });
  }, [selectedOffer]);

  return (
    <div 
      ref={mapRef} 
      className="w-full h-full"
      style={{ position: 'absolute', inset: 0, zIndex: 0 }}
    />
  );
}
