import { Store, TrendingUp, Settings, Plus, Package, ArrowLeft, MapPin } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { mockStores, mockVendorPromotions } from '../../lib/mockData';
import { VendorStoresMap } from '../VendorStoresMap';

interface VendorDashboardScreenProps {
  onNavigate: (screen: string, data?: any) => void;
}

export function VendorDashboardScreen({ onNavigate }: VendorDashboardScreenProps) {
  const stores = mockStores;
  const activePromotions = mockVendorPromotions.filter(p => p.status === 'active');

  return (
    <div className="min-h-screen pb-6" style={{ backgroundColor: 'var(--app-background)' }}>
      {/* Header */}
      <div className="bg-white border-b border-border p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => onNavigate('profile')}
              title="Volver al Modo Usuario"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h2>Panel del Vendedor</h2>
              <p className="text-sm text-muted-foreground mt-1">Hola, Comerciante 👋</p>
            </div>
          </div>
          <Button
            size="icon"
            variant="ghost"
            onClick={() => onNavigate('vendor-settings')}
          >
            <Settings className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-3 gap-3">
          <Card className="p-4 text-center">
            <div className="text-2xl" style={{ color: 'var(--orange)' }}>{stores.length}</div>
            <p className="text-sm text-muted-foreground mt-1">Tiendas</p>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl" style={{ color: 'var(--orange)' }}>{activePromotions.length}</div>
            <p className="text-sm text-muted-foreground mt-1">Activas</p>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl" style={{ color: 'var(--orange)' }}>
              ∞
            </div>
            <p className="text-sm text-muted-foreground mt-1">Ilimitadas</p>
          </Card>
        </div>

        {/* Store Locations Map */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5" style={{ color: 'var(--orange)' }} />
            <h3>Ubicación de Tiendas</h3>
          </div>
          <VendorStoresMap stores={stores} />
          <p className="text-xs text-center text-muted-foreground">
            Cochabamba, Bolivia • {stores.length} {stores.length === 1 ? 'tienda registrada' : 'tiendas registradas'}
          </p>
        </div>

        {/* My Stores */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3>Mis Tiendas</h3>
            <Button
              size="sm"
              onClick={() => onNavigate('store-registration')}
              style={{ backgroundColor: 'var(--orange)', color: 'var(--orange-foreground)' }}
            >
              <Plus className="w-4 h-4 mr-2" />
              Agregar
            </Button>
          </div>

          <div className="space-y-3">
            {stores.map((store) => (
              <Card key={store.id} className="p-4">
                <div className="flex gap-4">
                  <div className="w-16 h-16 rounded-lg bg-gray-200 flex-shrink-0 overflow-hidden">
                    <img src={store.logo} alt={store.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="truncate">{store.name}</h4>
                      <Badge variant="outline" className="text-xs">{store.category}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{store.address}</p>
                    <p className="text-xs text-muted-foreground mt-1">{store.schedule}</p>
                  </div>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => onNavigate('store-registration', store)}
                  >
                    <Settings className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            ))}

            {stores.length === 0 && (
              <div className="text-center py-12">
                <Store className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
                <p className="text-muted-foreground">No tienes tiendas registradas</p>
                <Button
                  size="sm"
                  className="mt-4"
                  onClick={() => onNavigate('store-registration')}
                  style={{ backgroundColor: 'var(--orange)', color: 'var(--orange-foreground)' }}
                >
                  Registrar Primera Tienda
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            className="h-auto py-4 flex flex-col items-center gap-2"
            onClick={() => onNavigate('promotion-management')}
          >
            <Package className="w-6 h-6" style={{ color: 'var(--orange)' }} />
            <span className="text-sm">Promociones</span>
          </Button>
          <Button
            variant="outline"
            className="h-auto py-4 flex flex-col items-center gap-2"
            onClick={() => onNavigate('vendor-stats')}
          >
            <TrendingUp className="w-6 h-6" style={{ color: 'var(--orange)' }} />
            <span className="text-sm">Estadísticas</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
