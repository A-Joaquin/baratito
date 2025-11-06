import { useState } from 'react';
import { ArrowLeft, Plus, Edit, Trash2, Eye, Clock, AlertCircle } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '../ui/dialog';
import { mockVendorPromotions, mockStores, type VendorPromotion } from '../../lib/mockData';

interface PromotionManagementScreenProps {
  onNavigate: (screen: string) => void;
  isPremium?: boolean;
}

export function PromotionManagementScreen({ onNavigate, isPremium = false }: PromotionManagementScreenProps) {
  const [promotions, setPromotions] = useState<VendorPromotion[]>(mockVendorPromotions);
  const [showDialog, setShowDialog] = useState(false);
  const [editingPromotion, setEditingPromotion] = useState<VendorPromotion | null>(null);
  const [filter, setFilter] = useState<'all' | 'active' | 'inactive' | 'expired'>('all');

  const maxPromotions = isPremium ? Infinity : 2;
  const activeCount = promotions.filter(p => p.status === 'active').length;
  const canAddMore = activeCount < maxPromotions;

  const filteredPromotions = promotions.filter(p => {
    if (filter === 'all') return true;
    return p.status === filter;
  });

  const handleAddPromotion = () => {
    if (!canAddMore && !isPremium) {
      alert('Has alcanzado el límite de promociones activas. Actualiza a Premium para promociones ilimitadas.');
      return;
    }
    setEditingPromotion(null);
    setShowDialog(true);
  };

  const handleEditPromotion = (promotion: VendorPromotion) => {
    setEditingPromotion(promotion);
    setShowDialog(true);
  };

  const handleDeletePromotion = (id: string) => {
    if (confirm('¿Estás seguro de eliminar esta promoción?')) {
      setPromotions(promotions.filter(p => p.id !== id));
    }
  };

  const getStatusBadge = (status: string) => {
    const statusStyles = {
      active: { bg: 'rgba(34, 197, 94, 0.1)', color: '#16a34a' },
      inactive: { bg: 'rgba(156, 163, 175, 0.1)', color: '#6b7280' },
      expired: { bg: 'rgba(239, 68, 68, 0.1)', color: '#dc2626' }
    };
    const style = statusStyles[status as keyof typeof statusStyles];
    
    return (
      <Badge variant="secondary" style={{ backgroundColor: style.bg, color: style.color }}>
        {status === 'active' ? 'Activa' : status === 'inactive' ? 'Inactiva' : 'Expirada'}
      </Badge>
    );
  };

  return (
    <div className="min-h-screen pb-6" style={{ backgroundColor: 'var(--app-background)' }}>
      {/* Header */}
      <div className="bg-white border-b border-border p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => onNavigate('vendor-dashboard')}
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h2>Promociones</h2>
              <p className="text-sm text-muted-foreground">
                {activeCount}/{isPremium ? '∞' : maxPromotions} activas
              </p>
            </div>
          </div>
          <Button
            size="sm"
            onClick={handleAddPromotion}
            style={{ backgroundColor: 'var(--orange)', color: 'var(--orange-foreground)' }}
            disabled={!canAddMore && !isPremium}
          >
            <Plus className="w-4 h-4 mr-2" />
            Nueva
          </Button>
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto">
          {['all', 'active', 'inactive', 'expired'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors ${
                filter === f 
                  ? 'text-white' 
                  : 'bg-gray-100 text-muted-foreground'
              }`}
              style={filter === f ? { backgroundColor: 'var(--orange)' } : {}}
            >
              {f === 'all' ? 'Todas' : f === 'active' ? 'Activas' : f === 'inactive' ? 'Inactivas' : 'Expiradas'}
            </button>
          ))}
        </div>
      </div>

    {/* Limit Warning */}
    {/*
      {!isPremium && activeCount >= maxPromotions && (
        <div className="mx-6 mt-6 p-4 rounded-lg flex items-start gap-3" style={{ backgroundColor: 'rgba(255, 111, 0, 0.1)' }}>
          <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" style={{ color: 'var(--orange)' }} />
          <div className="flex-1">
            <p className="text-sm">Has alcanzado el límite de promociones activas.</p>
            <Button
              size="sm"
              variant="link"
              className="px-0 h-auto mt-1"
              onClick={() => onNavigate('premium')}
              style={{ color: 'var(--purple)' }}
            >
              Actualizar a Premium para promociones ilimitadas →
            </Button>
          </div>
        </div>
      )}
    */}

      {/* Promotions List */}
      <div className="p-6 space-y-4">
        {filteredPromotions.length === 0 ? (
          <div className="text-center py-12">
            <Clock className="w-12 h-12 mx-auto text-muted-foreground mb-3" />
            <p className="text-muted-foreground">
              {filter === 'all' ? 'No tienes promociones' : `No hay promociones ${filter === 'active' ? 'activas' : filter === 'inactive' ? 'inactivas' : 'expiradas'}`}
            </p>
            {canAddMore && filter === 'all' && (
              <Button
                size="sm"
                className="mt-4"
                onClick={handleAddPromotion}
                style={{ backgroundColor: 'var(--orange)', color: 'var(--orange-foreground)' }}
              >
                Crear Primera Promoción
              </Button>
            )}
          </div>
        ) : (
          filteredPromotions.map((promotion) => (
            <Card key={promotion.id} className="overflow-hidden">
              <div className="flex">
                <div className="w-24 h-24 bg-gray-200 flex-shrink-0">
                  <img src={promotion.image} alt={promotion.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex-1 min-w-0">
                      <h4 className="truncate">{promotion.title}</h4>
                      <p className="text-sm text-muted-foreground">{promotion.storeName}</p>
                    </div>
                    {getStatusBadge(promotion.status)}
                  </div>
                  
                  <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                    <span className="font-medium" style={{ color: 'var(--orange)' }}>
                      {promotion.discount}
                    </span>
                    <span>Hasta {promotion.endDate}</span>
                    {promotion.visibility === 'premium' && (
                      <Badge variant="secondary" className="text-xs" style={{ backgroundColor: 'var(--purple)', color: 'white' }}>
                        Premium
                      </Badge>
                    )}
                  </div>

                  {promotion.status === 'active' && (
                    <div className="flex items-center gap-4 text-xs">
                      <div className="flex items-center gap-1">
                        <Eye className="w-3 h-3" />
                        <span>{promotion.views || 0}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span>👆</span>
                        <span>{promotion.clicks || 0}</span>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-2 mt-3">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEditPromotion(promotion)}
                    >
                      <Edit className="w-3 h-3 mr-1" />
                      Editar
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDeletePromotion(promotion.id)}
                      className="text-red-600 hover:text-red-700"
                    >
                      <Trash2 className="w-3 h-3 mr-1" />
                      Eliminar
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Add/Edit Dialog */}
      <PromotionDialog
        open={showDialog}
        onClose={() => setShowDialog(false)}
        promotion={editingPromotion}
        stores={mockStores}
        isPremium={isPremium}
        onSave={(data) => {
          if (editingPromotion) {
            setPromotions(promotions.map(p => p.id === editingPromotion.id ? { ...p, ...data } : p));
          } else {
            const newPromotion: VendorPromotion = {
              id: `vp${Date.now()}`,
              ...data,
              status: 'active',
              views: 0,
              clicks: 0
            };
            setPromotions([...promotions, newPromotion]);
          }
          setShowDialog(false);
        }}
      />
    </div>
  );
}

// Promotion Dialog Component
interface PromotionDialogProps {
  open: boolean;
  onClose: () => void;
  promotion: VendorPromotion | null;
  stores: any[];
  isPremium: boolean;
  onSave: (data: any) => void;
}

function PromotionDialog({ open, onClose, promotion, stores, isPremium, onSave }: PromotionDialogProps) {
  const [formData, setFormData] = useState({
    storeId: promotion?.storeId || '',
    storeName: promotion?.storeName || '',
    title: promotion?.title || '',
    description: promotion?.description || '',
    discount: promotion?.discount || '',
    category: promotion?.category || '',
    visibility: promotion?.visibility || 'free',
    startDate: promotion?.startDate || '',
    endDate: promotion?.endDate || '',
    image: promotion?.image || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.storeId || !formData.title || !formData.discount || !formData.endDate) {
      alert('Por favor completa todos los campos obligatorios');
      return;
    }

    const selectedStore = stores.find(s => s.id === formData.storeId);
    onSave({
      ...formData,
      storeName: selectedStore?.name || formData.storeName
    });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{promotion ? 'Editar Promoción' : 'Nueva Promoción'}</DialogTitle>
          <DialogDescription>
            {promotion ? 'Actualiza los detalles de tu promoción' : 'Completa los detalles para crear una nueva promoción'}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>Tienda *</Label>
            <Select value={formData.storeId} onValueChange={(value) => setFormData({ ...formData, storeId: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Selecciona una tienda" />
              </SelectTrigger>
              <SelectContent>
                {stores.map((store) => (
                  <SelectItem key={store.id} value={store.id}>{store.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Título *</Label>
            <Input
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Ej: 50% de descuento"
              required
            />
          </div>

          <div className="space-y-2">
            <Label>Descripción</Label>
            <Textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Describe la oferta..."
              rows={2}
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>Descuento *</Label>
              <Input
                value={formData.discount}
                onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                placeholder="Ej: 50%"
                required
              />
            </div>
            <div className="space-y-2">
              <Label>Categoría</Label>
              <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                <SelectTrigger>
                  <SelectValue placeholder="Categoría" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Comida">Comida</SelectItem>
                  <SelectItem value="Moda">Moda</SelectItem>
                  <SelectItem value="Electrónica">Electrónica</SelectItem>
                  <SelectItem value="Hogar">Hogar</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label>Fecha Inicio</Label>
              <Input
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Fecha Fin *</Label>
              <Input
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Visibilidad</Label>
            <Select value={formData.visibility} onValueChange={(value: any) => setFormData({ ...formData, visibility: value })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="free">Usuarios Gratis</SelectItem>
                <SelectItem value="premium" disabled={!isPremium}>
                  Usuarios Premium {!isPremium && '(requiere plan premium)'}
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onClose} className="flex-1">
              Cancelar
            </Button>
            <Button 
              type="submit" 
              className="flex-1"
              style={{ backgroundColor: 'var(--orange)', color: 'var(--orange-foreground)' }}
            >
              {promotion ? 'Actualizar' : 'Publicar'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
