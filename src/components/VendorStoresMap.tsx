import { useEffect, useRef } from 'react';
import { Store } from '../lib/mockData';
import { MapPin } from 'lucide-react';

interface VendorStoresMapProps {
  stores: Store[];
}

export function VendorStoresMap({ stores }: VendorStoresMapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);

  useEffect(() => {
    if (!mapRef.current) return;

    // Dynamically import Leaflet
    import('leaflet').then((L) => {
      // Prevent duplicate initialization
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
      }

      // Center on Cochabamba, Bolivia
      const cochabambaCenter: [number, number] = [-17.3935, -66.1570];
      
      // Initialize map
      const map = L.map(mapRef.current).setView(cochabambaCenter, 13);
      mapInstanceRef.current = map;

      // Add OpenStreetMap tiles
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(map);

      // Custom icon for stores
      const storeIcon = L.divIcon({
        html: `
          <div style="
            background-color: var(--orange);
            width: 32px;
            height: 32px;
            border-radius: 50% 50% 50% 0;
            transform: rotate(-45deg);
            border: 3px solid white;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            justify-content: center;
          ">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="white" 
              stroke-width="2" 
              stroke-linecap="round" 
              stroke-linejoin="round"
              style="transform: rotate(45deg);"
            >
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/>
              <path d="M3 6h18"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
          </div>
        `,
        className: 'custom-store-marker',
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32],
      });

      // Clear existing markers
      markersRef.current.forEach(marker => marker.remove());
      markersRef.current = [];

      // Add markers for each store
      if (stores.length > 0) {
        const bounds = L.latLngBounds([]);
        
        stores.forEach((store) => {
          const marker = L.marker([store.location.lat, store.location.lng], {
            icon: storeIcon
          }).addTo(map);

          // Add popup with store info
          marker.bindPopup(`
            <div style="padding: 8px; min-width: 200px;">
              <h4 style="margin: 0 0 8px 0; font-weight: 600; color: var(--orange);">${store.name}</h4>
              <p style="margin: 0 0 4px 0; font-size: 13px; color: #666;">
                <strong>Categoría:</strong> ${store.category}
              </p>
              <p style="margin: 0 0 4px 0; font-size: 13px; color: #666;">
                <strong>Dirección:</strong> ${store.address}
              </p>
              <p style="margin: 0; font-size: 12px; color: #888;">
                ${store.schedule}
              </p>
            </div>
          `);

          markersRef.current.push(marker);
          bounds.extend([store.location.lat, store.location.lng]);
        });

        // Fit map to show all stores
        if (stores.length > 1) {
          map.fitBounds(bounds, { padding: [50, 50] });
        }
      }

      // Fix for tiles not loading properly
      setTimeout(() => {
        map.invalidateSize();
      }, 100);
    });

    // Cleanup
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [stores]);

  return (
    <div className="relative">
      <div 
        ref={mapRef} 
        className="w-full rounded-lg overflow-hidden border border-border"
        style={{ height: '300px' }}
      />
      {stores.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-lg">
          <div className="text-center p-6">
            <MapPin className="w-12 h-12 mx-auto text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground">
              Registra tiendas para verlas en el mapa
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
