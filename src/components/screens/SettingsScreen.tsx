import { ArrowLeft, Globe, MapPin, HelpCircle, FileText, LogOut, ChevronRight } from 'lucide-react';
import { Button } from '../ui/button';
import { Switch } from '../ui/switch';
import { Card } from '../ui/card';

interface SettingsScreenProps {
  onNavigate: (screen: string) => void;
}

export function SettingsScreen({ onNavigate }: SettingsScreenProps) {
  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--app-background)' }}>
      <div className="bg-white border-b border-border p-4">
        <div className="flex items-center gap-3">
          <Button
            size="icon"
            variant="ghost"
            onClick={() => onNavigate('profile')}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h2>Configuración</h2>
        </div>
      </div>

      <div className="p-6 space-y-6">
        <Card className="divide-y divide-border">
          <button className="w-full flex items-center justify-between p-4 hover:bg-accent transition-colors">
            <div className="flex items-center gap-3">
              <Globe className="w-5 h-5 text-muted-foreground" />
              <div className="text-left">
                <p>Idioma</p>
                <p className="text-sm text-muted-foreground">Español</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>

          <div className="flex items-center justify-between p-4">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-muted-foreground" />
              <div className="text-left">
                <p>Servicios de Ubicación</p>
                <p className="text-sm text-muted-foreground">Permitir acceso a la ubicación</p>
              </div>
            </div>
            <Switch defaultChecked />
          </div>
        </Card>

        <Card className="divide-y divide-border">
          <button 
            className="w-full flex items-center justify-between p-4 hover:bg-accent transition-colors"
            onClick={() => onNavigate('notifications')}
          >
            <div className="flex items-center gap-3">
              <HelpCircle className="w-5 h-5 text-muted-foreground" />
              <p>Centro de Ayuda</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>

          <button className="w-full flex items-center justify-between p-4 hover:bg-accent transition-colors">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-muted-foreground" />
              <p>Términos y Condiciones</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>

          <button className="w-full flex items-center justify-between p-4 hover:bg-accent transition-colors">
            <div className="flex items-center gap-3">
              <FileText className="w-5 h-5 text-muted-foreground" />
              <p>Política de Privacidad</p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </button>
        </Card>

        <Card className="p-4">
          <div className="text-center space-y-2 text-sm text-muted-foreground">
            <p>BaratitoApp Versión 1.0.0</p>
            <p>© 2025 BaratitoApp. Todos los derechos reservados.</p>
          </div>
        </Card>

        <Button
          variant="outline"
          className="w-full text-destructive border-destructive hover:bg-destructive hover:text-destructive-foreground"
          onClick={() => onNavigate('welcome')}
        >
          <LogOut className="w-5 h-5 mr-2" />
          Cerrar Sesión
        </Button>
      </div>
    </div>
  );
}