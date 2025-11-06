import { ArrowLeft, TrendingUp, Eye, MousePointerClick, Users, Crown } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { mockVendorStats, mockVendorPromotions } from '../../lib/mockData';

interface VendorStatsScreenProps {
  onNavigate: (screen: string) => void;
  isPremium?: boolean;
}

export function VendorStatsScreen({ onNavigate, isPremium = false }: VendorStatsScreenProps) {
  const stats = mockVendorStats;
  const topPromotions = mockVendorPromotions
    .filter(p => p.status === 'active')
    .sort((a, b) => (b.views || 0) - (a.views || 0))
    .slice(0, 3);

  // If not premium, show upgrade message
  if (!isPremium) {
    return (
      <div className="min-h-screen" style={{ backgroundColor: 'var(--app-background)' }}>
        <div className="bg-white border-b border-border p-4">
          <div className="flex items-center gap-3">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => onNavigate('vendor-dashboard')}
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <h2>Estadísticas</h2>
          </div>
        </div>

        <div className="flex items-center justify-center p-6 min-h-[70vh]">
          <Card className="p-8 max-w-md text-center">
            <div 
              className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center"
              style={{ backgroundColor: 'rgba(106, 27, 154, 0.1)' }}
            >
              <Crown className="w-8 h-8" style={{ color: 'var(--purple)' }} />
            </div>
            <h3 className="mb-2">Estadísticas Premium</h3>
            <p className="text-muted-foreground mb-6">
              Accede a métricas avanzadas, rendimiento detallado y análisis de tus promociones actualizando a Premium
            </p>
            <div className="space-y-3 text-left mb-6">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(106, 27, 154, 0.1)' }}>
                  <Eye className="w-4 h-4" style={{ color: 'var(--purple)' }} />
                </div>
                <span className="text-sm">Visualizaciones en tiempo real</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(106, 27, 154, 0.1)' }}>
                  <TrendingUp className="w-4 h-4" style={{ color: 'var(--purple)' }} />
                </div>
                <span className="text-sm">Gráficos de rendimiento semanal</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: 'rgba(106, 27, 154, 0.1)' }}>
                  <Users className="w-4 h-4" style={{ color: 'var(--purple)' }} />
                </div>
                <span className="text-sm">Usuarios cercanos a tu tienda</span>
              </div>
            </div>
            <Button
              className="w-full"
              onClick={() => onNavigate('premium')}
              style={{ backgroundColor: 'var(--purple)', color: 'var(--purple-foreground)' }}
            >
              Actualizar a Premium
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-6" style={{ backgroundColor: 'var(--app-background)' }}>
      {/* Header */}
      <div className="bg-white border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => onNavigate('vendor-dashboard')}
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h2>Estadísticas</h2>
              <p className="text-xs text-muted-foreground">Última actualización: hoy</p>
            </div>
          </div>
          <Badge style={{ backgroundColor: 'var(--purple)', color: 'white' }}>
            Premium
          </Badge>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Main Stats */}
        <div className="grid grid-cols-3 gap-3">
          <Card className="p-4 text-center">
            <Eye className="w-6 h-6 mx-auto mb-2" style={{ color: 'var(--orange)' }} />
            <div className="text-2xl">{stats.totalViews.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Visualizaciones</p>
          </Card>
          <Card className="p-4 text-center">
            <MousePointerClick className="w-6 h-6 mx-auto mb-2" style={{ color: 'var(--orange)' }} />
            <div className="text-2xl">{stats.totalClicks.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Clics</p>
          </Card>
          <Card className="p-4 text-center">
            <Users className="w-6 h-6 mx-auto mb-2" style={{ color: 'var(--orange)' }} />
            <div className="text-2xl">{stats.nearbyUsers.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Cercanos</p>
          </Card>
        </div>

        {/* Conversion Rate */}
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <h4>Tasa de Conversión</h4>
            <Badge variant="outline" style={{ color: 'var(--orange)', borderColor: 'var(--orange)' }}>
              {((stats.totalClicks / stats.totalViews) * 100).toFixed(1)}%
            </Badge>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="h-2 rounded-full"
              style={{
                backgroundColor: 'var(--orange)',
                width: `${(stats.totalClicks / stats.totalViews) * 100}%`
              }}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            {stats.totalClicks} clics de {stats.totalViews} visualizaciones
          </p>
        </Card>

        {/* Weekly Performance Chart */}
        <Card className="p-4">
          <h4 className="mb-4">Rendimiento Semanal</h4>
          <div className="space-y-3">
            {stats.weeklyPerformance.map((day, index) => {
              const maxViews = Math.max(...stats.weeklyPerformance.map(d => d.views));
              const viewsPercentage = (day.views / maxViews) * 100;
              
              return (
                <div key={index}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-muted-foreground w-10">{day.day}</span>
                    <div className="flex-1 mx-3">
                      <div className="w-full bg-gray-200 rounded-full h-6 relative overflow-hidden">
                        <div
                          className="h-full rounded-full flex items-center justify-end pr-2"
                          style={{
                            backgroundColor: 'var(--orange)',
                            width: `${viewsPercentage}%`,
                            minWidth: day.views > 0 ? '40px' : '0'
                          }}
                        >
                          {day.views > 0 && (
                            <span className="text-xs text-white">{day.views}</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs text-muted-foreground w-12 text-right">
                      {day.clicks} 👆
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex items-center justify-between text-xs text-muted-foreground mt-4 pt-3 border-t">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded" style={{ backgroundColor: 'var(--orange)' }} />
              <span>Visualizaciones</span>
            </div>
            <span>👆 Clics</span>
          </div>
        </Card>

        {/* Top Performing Promotions */}
        <div className="space-y-3">
          <h4>Promociones Destacadas</h4>
          {topPromotions.map((promo, index) => (
            <Card key={promo.id} className="p-4">
              <div className="flex gap-3">
                <div 
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ 
                    backgroundColor: index === 0 ? 'rgba(255, 111, 0, 0.1)' : 'rgba(156, 163, 175, 0.1)'
                  }}
                >
                  <span className="text-lg">
                    {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm truncate">{promo.title}</h4>
                  <p className="text-xs text-muted-foreground">{promo.storeName}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs">
                    <div className="flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      <span>{promo.views}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MousePointerClick className="w-3 h-3" />
                      <span>{promo.clicks}</span>
                    </div>
                    <div className="text-muted-foreground">
                      {((promo.clicks! / promo.views!) * 100).toFixed(1)}% conversión
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Insights */}
        <Card className="p-4" style={{ backgroundColor: 'rgba(255, 111, 0, 0.05)' }}>
          <div className="flex gap-3">
            <TrendingUp className="w-5 h-5 flex-shrink-0" style={{ color: 'var(--orange)' }} />
            <div>
              <h4 className="mb-1">💡 Insight de la Semana</h4>
              <p className="text-sm text-muted-foreground">
                Tus promociones tienen mayor rendimiento los viernes. Considera publicar nuevas ofertas ese día para maximizar el alcance.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
