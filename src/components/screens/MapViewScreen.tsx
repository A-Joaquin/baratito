import { useState, useMemo } from 'react';
import { Search, MapPin, Filter, List, Navigation, X } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '../ui/dialog';
import { Slider } from '../ui/slider';
import { Badge } from '../ui/badge';
import { mockOffers, categories, type Offer } from '../../lib/mockData';
import { OffersMap } from '../OffersMap';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface MapViewScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  savedOfferIds?: Set<string>;
  onToggleSave?: (offerId: string) => void;
}

// User location (Cochabamba, Bolivia)
const USER_LOCATION = { lat: -17.3935, lng: -66.1570 };

// Helper function to calculate distance between two coordinates in kilometers
function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;
  return Math.round(distance * 10) / 10; // Round to 1 decimal place
}

export function MapViewScreen({ onNavigate, savedOfferIds = new Set(), onToggleSave }: MapViewScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState('Todas');
  const [distance, setDistance] = useState([5]);
  const [offerType, setOfferType] = useState<'all' | 'free' | 'premium'>('all');
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);

  // Calculate distance for each offer and filter based on criteria
  const filteredOffers = useMemo(() => {
    return mockOffers
      .map(offer => {
        // Calculate real distance from user location
        const realDistance = calculateDistance(
          USER_LOCATION.lat,
          USER_LOCATION.lng,
          offer.location.lat,
          offer.location.lng
        );
        return {
          ...offer,
          calculatedDistance: realDistance
        };
      })
      .filter(offer => {
        // Filter by category
        if (selectedCategory !== 'Todas' && offer.category !== selectedCategory) return false;
        
        // Filter by distance (using calculated distance)
        if (offer.calculatedDistance > distance[0]) return false;
        
        // Filter by offer type (if needed in future)
        // Note: isPremium field doesn't exist in current mock data
        // if (offerType === 'free' && offer.isPremium) return false;
        // if (offerType === 'premium' && !offer.isPremium) return false;
        
        return true;
      });
  }, [selectedCategory, distance, offerType]);

  return (
    <div className="h-screen flex flex-col">
      <div className="bg-white border-b border-border p-4 space-y-3 relative z-10">
        <div className="flex items-center justify-between">
          <h2>Ofertas Cercanas</h2>
          <button onClick={() => onNavigate('profile')}>
            <div className="w-10 h-10 rounded-full bg-orange flex items-center justify-center">
              <span className="text-white">U</span>
            </div>
          </button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Buscar ofertas..."
            className="pl-10"
          />
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Navigation className="w-4 h-4" style={{ color: 'var(--orange)' }} />
          <span>Ubicación actual</span>
        </div>
      </div>

      <div className="flex-1 relative" style={{ backgroundColor: 'var(--app-background)' }}>
        <OffersMap 
          offers={filteredOffers} 
          selectedOffer={selectedOffer}
          onSelectOffer={setSelectedOffer}
          searchRadius={distance[0]}
        />

        {selectedOffer && (
          <div className="absolute bottom-20 left-4 right-4 bg-white rounded-xl shadow-2xl overflow-hidden z-10">
            <div className="flex gap-3 p-4">
              <div className="w-20 h-20 rounded-lg flex-shrink-0 overflow-hidden">
                <ImageWithFallback
                  src={selectedOffer.image}
                  alt={selectedOffer.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <div className="flex-1 min-w-0">
                    <h4 className="truncate">{selectedOffer.storeName}</h4>
                    <p className="text-sm text-muted-foreground line-clamp-1">{selectedOffer.title}</p>
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="flex-shrink-0 h-6 w-6"
                    onClick={() => setSelectedOffer(null)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2">
                    <Badge 
                      className="text-xs"
                      style={{ 
                        backgroundColor: selectedOffer.isPremium ? 'var(--purple)' : 'var(--orange)', 
                        color: 'white' 
                      }}
                    >
                      {selectedOffer.discount}
                    </Badge>
                    <span className="text-xs text-muted-foreground">
                      {filteredOffers.find(o => o.id === selectedOffer.id)?.calculatedDistance || selectedOffer.distance}km
                    </span>
                  </div>
                  <Button
                    size="sm"
                    className="h-8"
                    onClick={() => onNavigate('detail', selectedOffer)}
                    style={{ backgroundColor: 'var(--orange)', color: 'var(--orange-foreground)' }}
                  >
                    Ver
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="absolute top-32 right-4 space-y-2 z-10">
        <Dialog>
          <DialogTrigger asChild>
            <Button
              size="icon"
              className="w-12 h-12 rounded-full shadow-lg"
              style={{ backgroundColor: 'var(--orange)', color: 'var(--orange-foreground)' }}
            >
              <Filter className="w-5 h-5" />
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Filtrar Ofertas</DialogTitle>
              <DialogDescription>
                Personaliza los resultados según tus preferencias
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-6 py-4">
              <div className="space-y-3">
                <Label>Categorías</Label>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setSelectedCategory(category)}
                      className="px-4 py-2 rounded-full border transition-colors"
                      style={{
                        backgroundColor: selectedCategory === category ? 'var(--orange)' : 'transparent',
                        borderColor: selectedCategory === category ? 'var(--orange)' : 'var(--border)',
                        color: selectedCategory === category ? 'var(--orange-foreground)' : 'var(--foreground)'
                      }}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <Label>Distancia: {distance[0]}km</Label>
                <Slider
                  value={distance}
                  onValueChange={setDistance}
                  min={0.5}
                  max={10}
                  step={0.5}
                  className="[&_[role=slider]]:bg-orange"
                />
              </div>

              <div className="space-y-3">
                <Label>Tipo de Oferta</Label>
                <div className="flex gap-2">
                  {[
                    { value: 'all', label: 'Todas las Ofertas' },
                    { value: 'free', label: 'Solo Gratis' },
                    { value: 'premium', label: 'Solo Premium' }
                  ].map((type) => (
                    <button
                      key={type.value}
                      onClick={() => setOfferType(type.value as any)}
                      className="flex-1 px-4 py-2 rounded-lg border transition-colors"
                      style={{
                        backgroundColor: offerType === type.value 
                          ? (type.value === 'premium' ? 'var(--purple)' : 'var(--orange)')
                          : 'transparent',
                        borderColor: offerType === type.value 
                          ? (type.value === 'premium' ? 'var(--purple)' : 'var(--orange)')
                          : 'var(--border)',
                        color: offerType === type.value ? 'white' : 'var(--foreground)'
                      }}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        <Button
          size="icon"
          className="w-12 h-12 rounded-full shadow-lg"
          onClick={() => onNavigate('list')}
          style={{ backgroundColor: 'var(--orange)', color: 'var(--orange-foreground)' }}
        >
          <List className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <label className="block">{children}</label>;
}