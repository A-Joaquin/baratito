import { ArrowLeft, Crown, CreditCard, HelpCircle, LogOut, ChevronRight, Bell, MapPin, TrendingUp } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { Separator } from '../ui/separator';

interface VendorSettingsScreenProps {
  onNavigate: (screen: string) => void;
  isPremium?: boolean;
}

export function VendorSettingsScreen({ onNavigate, isPremium = false }: VendorSettingsScreenProps) {
  const handleLogout = () => {
    if (confirm('¿Estás seguro de cerrar sesión?')) {
      onNavigate('login');
    }
  };

  return (
    <div className="min-h-screen pb-6" style={{ backgroundColor: 'var(--app-background)' }}>
      {/* Header */}
      <div className="bg-white border-b border-border p-4">
        <div className="flex items-center gap-3">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => onNavigate('vendor-dashboard')}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h2>Configuración</h2>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Account Info */}
        <Card className="p-4">
          <div className="flex items-center gap-4">
            <div 
              className="w-16 h-16 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: 'var(--orange)' }}
            >
              <span className="text-xl text-white">MC</span>
            </div>
            <div className="flex-1 min-w-0">
              <h4>Mi Comercio</h4>
              <p className="text-sm text-muted-foreground">comercio@baratoapp.com</p>
              <div className="flex items-center gap-2 mt-2">
                <Badge 
                  style={{ 
                    backgroundColor: isPremium ? 'var(--purple)' : 'var(--orange)', 
                    color: 'white' 
                  }}
                >
                  {isPremium ? 'Premium' : 'Free'}
                </Badge>
                <span className="text-xs text-muted-foreground">
                  ID: #VND12345
                </span>
              </div>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {/* Edit profile */}}
            >
              Editar
            </Button>
          </div>
        </Card>

        {/* Plan & Billing */}
        <div className="space-y-3">
          <h3 className="text-sm text-muted-foreground">Plan y Facturación</h3>
          
          {!isPremium ? (
            <Card 
              className="p-4 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => onNavigate('premium')}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: 'rgba(106, 27, 154, 0.1)' }}
                  >
                    <Crown className="w-5 h-5" style={{ color: 'var(--purple)' }} />
                  </div>
                  <div>
                    <h4>Actualizar a Premium</h4>
                    <p className="text-sm text-muted-foreground">
                      Promociones ilimitadas y estadísticas
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </Card>
          ) : (
            <Card className="p-4">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div 
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: 'rgba(106, 27, 154, 0.1)' }}
                  >
                    <Crown className="w-5 h-5" style={{ color: 'var(--purple)' }} />
                  </div>
                  <div>
                    <h4>Plan Premium</h4>
                    <p className="text-sm text-muted-foreground">
                      $29.99/mes
                    </p>
                  </div>
                </div>
                <Badge style={{ backgroundColor: 'var(--purple)', color: 'white' }}>
                  Activo
                </Badge>
              </div>
              <Separator className="my-3" />
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Próxima facturación:</span>
                  <span>21 Nov 2025</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Método de pago:</span>
                  <span>•••• 4242</span>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4" size="sm">
                Administrar Suscripción
              </Button>
            </Card>
          )}

          <button className="w-full flex items-center justify-between p-4 bg-white rounded-lg border border-border hover:shadow-sm transition-shadow">
            <div className="flex items-center gap-3">
              <CreditCard className="w-5 h-5 text-muted-foreground" />
              <span>Historial de Facturación</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Notifications */}
        <div className="space-y-3">
          <h3 className="text-sm text-muted-foreground">Notificaciones</h3>
          
          <Card className="p-4 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-5 h-5 text-muted-foreground" />
                <div>
                  <h4 className="text-sm">Promociones por expirar</h4>
                  <p className="text-xs text-muted-foreground">
                    Alerta 3 días antes
                  </p>
                </div>
              </div>
              <Switch defaultChecked />
            </div>
            
            <Separator />
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-muted-foreground" />
                <div>
                  <h4 className="text-sm">Alto rendimiento</h4>
                  <p className="text-xs text-muted-foreground">
                    Cuando una promoción destaca
                  </p>
                </div>
              </div>
              <Switch defaultChecked />
            </div>

            <Separator />
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-muted-foreground" />
                <div>
                  <h4 className="text-sm">Usuarios cercanos</h4>
                  <p className="text-xs text-muted-foreground">
                    Picos de tráfico en tu área
                  </p>
                </div>
              </div>
              <Switch />
            </div>
          </Card>
        </div>

        {/* Support & Legal */}
        <div className="space-y-3">
          <h3 className="text-sm text-muted-foreground">Soporte y Legal</h3>
          
          <button className="w-full flex items-center justify-between p-4 bg-white rounded-lg border border-border hover:shadow-sm transition-shadow">
            <div className="flex items-center gap-3">
              <HelpCircle className="w-5 h-5 text-muted-foreground" />
              <span>Centro de Ayuda</span>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>

          <button className="w-full flex items-center justify-between p-4 bg-white rounded-lg border border-border hover:shadow-sm transition-shadow">
            <span>Términos y Condiciones</span>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>

          <button className="w-full flex items-center justify-between p-4 bg-white rounded-lg border border-border hover:shadow-sm transition-shadow">
            <span>Política de Privacidad</span>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* App Info */}
        <Card className="p-4 text-center">
          <p className="text-sm text-muted-foreground">
            BaratitoApp Vendedor v1.0.0
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            © 2025 BaratitoApp. Todos los derechos reservados.
          </p>
        </Card>

        {/* Logout */}
        <Button
          variant="outline"
          className="w-full text-red-600 hover:text-red-700 hover:bg-red-50"
          onClick={handleLogout}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Cerrar Sesión
        </Button>
      </div>
    </div>
  );
}
