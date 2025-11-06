import { useState } from 'react';
import { ArrowLeft, Filter } from 'lucide-react';
import { Button } from '../ui/button';
import { OfferCard } from '../OfferCard';
import { mockOffers, categories, type Offer } from '../../lib/mockData';
import { Badge } from '../ui/badge';

interface OfferListScreenProps {
  onNavigate: (screen: string, data?: any) => void;
  savedOfferIds?: Set<string>;
  onToggleSave?: (offerId: string) => void;
}

export function OfferListScreen({ onNavigate, savedOfferIds = new Set(), onToggleSave }: OfferListScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState('Todas');

  const filteredOffers = mockOffers.filter(offer => 
    selectedCategory === 'Todas' || offer.category === selectedCategory
  );

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--app-background)' }}>
      <div className="bg-white border-b border-border p-4 space-y-4">
        <div className="flex items-center gap-3">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => onNavigate('map')}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h2>Todas las Ofertas</h2>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((category) => (
            <Badge
              key={category}
              variant="outline"
              className="cursor-pointer whitespace-nowrap transition-colors"
              onClick={() => setSelectedCategory(category)}
              style={{
                backgroundColor: selectedCategory === category ? 'var(--orange)' : 'transparent',
                borderColor: selectedCategory === category ? 'var(--orange)' : 'var(--border)',
                color: selectedCategory === category ? 'var(--orange-foreground)' : 'var(--foreground)'
              }}
            >
              {category}
            </Badge>
          ))}
        </div>
      </div>

      <div className="flex-1 p-4 space-y-4 pb-20">
        {filteredOffers.map((offer) => (
          <OfferCard
            key={offer.id}
            offer={offer}
            onViewDetails={(offer) => onNavigate('detail', offer)}
            isSaved={savedOfferIds.has(offer.id)}
            onToggleSave={onToggleSave}
          />
        ))}
      </div>
    </div>
  );
}