import { MapPin } from 'lucide-react';

interface StoreLocationMapProps {
  location: { lat: number; lng: number };
  storeName: string;
}

export function StoreLocationMap({ location, storeName }: StoreLocationMapProps) {
  // Generate a static map URL from OpenStreetMap
  const zoom = 15;
  const width = 600;
  const height = 400;
  
  // Using OpenStreetMap static map service
  const staticMapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${location.lng - 0.01},${location.lat - 0.01},${location.lng + 0.01},${location.lat + 0.01}&layer=mapnik&marker=${location.lat},${location.lng}`;

  return (
    <div className="w-full h-full rounded-lg overflow-hidden relative bg-gradient-to-br from-blue-50 to-green-50">
      {/* Embedded Map */}
      <iframe
        width="100%"
        height="100%"
        frameBorder="0"
        scrolling="no"
        marginHeight={0}
        marginWidth={0}
        src={staticMapUrl}
        className="absolute inset-0"
        style={{ border: 0 }}
        title={`Mapa de ${storeName}`}
      />
      
      {/* Store Info Overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4 pointer-events-none">
        <div className="flex items-center gap-2 text-white">
          <div 
            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: 'var(--orange)' }}
          >
            <MapPin className="w-4 h-4" />
          </div>
          <div>
            <p className="text-sm">{storeName}</p>
            <p className="text-xs opacity-90">Cochabamba, Bolivia</p>
          </div>
        </div>
      </div>
    </div>
  );
}
