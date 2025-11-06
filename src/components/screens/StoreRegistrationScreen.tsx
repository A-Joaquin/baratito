import { useState } from 'react';
import { ArrowLeft, MapPin, Upload, X } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Card } from '../ui/card';
import type { Store } from '../../lib/mockData';

interface StoreRegistrationScreenProps {
  onNavigate: (screen: string) => void;
  store?: Store;
}

export function StoreRegistrationScreen({ onNavigate, store }: StoreRegistrationScreenProps) {
  const isEditing = !!store;
  const [formData, setFormData] = useState({
    name: store?.name || '',
    category: store?.category || '',
    description: store?.description || '',
    schedule: store?.schedule || '',
    address: store?.address || '',
    logo: store?.logo || ''
  });

  const [location, setLocation] = useState(store?.location || { lat: 0, lng: 0 });
  const [hasSetLocation, setHasSetLocation] = useState(!!store);

  const categories = ['Comida', 'Moda', 'Electrónica', 'Hogar', 'Belleza', 'Deportes', 'Salud', 'Servicios'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.category || !hasSetLocation) {
      alert('Por favor completa todos los campos obligatorios y establece la ubicación');
      return;
    }

    // Here would be Supabase integration
    console.log('Store data:', { ...formData, location });
    alert(isEditing ? 'Tienda actualizada exitosamente' : 'Tienda registrada exitosamente');
    onNavigate('vendor-dashboard');
  };

  const handleSetLocation = () => {
    // Simulate location picker
    setLocation({ lat: 40.7128 + Math.random() * 0.01, lng: -74.0060 + Math.random() * 0.01 });
    setHasSetLocation(true);
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--app-background)' }}>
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
          <h2>{isEditing ? 'Editar Tienda' : 'Registrar Tienda'}</h2>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Logo */}
        <div className="space-y-2">
          <Label>Logo de la Tienda</Label>
          {formData.logo ? (
            <div className="relative w-24 h-24 rounded-lg overflow-hidden bg-gray-200">
              <img src={formData.logo} alt="Logo" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => setFormData({ ...formData, logo: '' })}
                className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setFormData({ ...formData, logo: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400' })}
              className="w-24 h-24 rounded-lg border-2 border-dashed border-border flex items-center justify-center hover:bg-gray-50"
            >
              <Upload className="w-6 h-6 text-muted-foreground" />
            </button>
          )}
          <p className="text-xs text-muted-foreground">Tamaño recomendado: 400x400px</p>
        </div>

        {/* Store Name */}
        <div className="space-y-2">
          <Label htmlFor="name">Nombre de la Tienda *</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Ej: Mi Tienda Fashion"
            required
          />
        </div>

        {/* Category */}
        <div className="space-y-2">
          <Label htmlFor="category">Categoría *</Label>
          <Select
            value={formData.category}
            onValueChange={(value) => setFormData({ ...formData, category: value })}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecciona una categoría" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat} value={cat}>{cat}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label htmlFor="description">Descripción</Label>
          <Textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Describe tu negocio..."
            rows={3}
          />
        </div>

        {/* Schedule */}
        <div className="space-y-2">
          <Label htmlFor="schedule">Horario de Atención</Label>
          <Input
            id="schedule"
            value={formData.schedule}
            onChange={(e) => setFormData({ ...formData, schedule: e.target.value })}
            placeholder="Ej: Lun-Vie: 9:00-18:00"
          />
        </div>

        {/* Address */}
        <div className="space-y-2">
          <Label htmlFor="address">Dirección *</Label>
          <Input
            id="address"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            placeholder="Calle, número, colonia..."
            required
          />
        </div>

        {/* Location Picker */}
        <div className="space-y-2">
          <Label>Ubicación en el Mapa *</Label>
          <Card className="p-4">
            {hasSetLocation ? (
              <div className="space-y-3">
                <div className="h-32 bg-gray-200 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <MapPin className="w-8 h-8 mx-auto mb-2" style={{ color: 'var(--orange)' }} />
                    <p className="text-sm">Lat: {location.lat.toFixed(5)}</p>
                    <p className="text-sm">Lng: {location.lng.toFixed(5)}</p>
                  </div>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  className="w-full"
                  onClick={handleSetLocation}
                >
                  Cambiar Ubicación
                </Button>
              </div>
            ) : (
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={handleSetLocation}
              >
                <MapPin className="w-4 h-4 mr-2" />
                Establecer Ubicación en el Mapa
              </Button>
            )}
          </Card>
          <p className="text-xs text-muted-foreground">
            Los usuarios verán tu tienda en el mapa según esta ubicación
          </p>
        </div>

        {/* Submit Button */}
        <div className="sticky bottom-0 bg-white pt-4 pb-2 -mx-6 px-6 border-t">
          <Button
            type="submit"
            className="w-full"
            style={{ backgroundColor: 'var(--orange)', color: 'var(--orange-foreground)' }}
          >
            {isEditing ? 'Actualizar Tienda' : 'Guardar Tienda'}
          </Button>
        </div>
      </form>
    </div>
  );
}
