import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Building, Bed, Bath, Maximize, MapPin, Eye, Edit, Trash2, Star } from "lucide-react";
import { PropertyTypes, ListingTypes, PropertyStatuses } from "@/types";
import type { PropertyWithDetails } from "@shared/schema";

interface PropertyCardProps {
  property: PropertyWithDetails;
  compact?: boolean;
  featured?: boolean;
  onEdit?: () => void;
  onDelete?: () => void;
  onToggleFeatured?: () => void;
}

export default function PropertyCard({ 
  property, 
  compact = false, 
  featured = false,
  onEdit,
  onDelete,
  onToggleFeatured
}: PropertyCardProps) {
  const primaryImage = Array.isArray(property.images) && property.images.length > 0 
    ? (typeof property.images[0] === 'string' ? property.images[0] : property.images[0]?.imageUrl)
    : null;
  
  console.log('PropertyCard images:', property.images, 'primaryImage:', primaryImage);
  const propertyTypeLabel = PropertyTypes[property.propertyType as keyof typeof PropertyTypes];
  const listingTypeLabel = ListingTypes[property.listingType as keyof typeof ListingTypes];
  const statusLabel = PropertyStatuses[property.status as keyof typeof PropertyStatuses];

  if (compact) {
    return (
      <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
        <div className="flex items-start space-x-4">
          <div className="w-16 h-16 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden">
            {primaryImage ? (
              <img
                src={primaryImage}
                alt={property.title}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <Building className="h-6 w-6 text-gray-400" />
              </div>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div>
                <h4 className="font-semibold text-gray-900 truncate">{property.title}</h4>
                <p className="text-sm text-gray-500 mt-1">
                  <MapPin className="inline h-3 w-3 mr-1" />
                  {property.address}
                </p>
                <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                  <span>{propertyTypeLabel}</span>
                  {property.bedrooms && (
                    <span>
                      <Bed className="inline h-3 w-3 mr-1" />
                      {property.bedrooms}
                    </span>
                  )}
                  {property.area && (
                    <span>
                      <Maximize className="inline h-3 w-3 mr-1" />
                      {property.area}m²
                    </span>
                  )}
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-primary">
                  ₺{parseFloat(property.price).toLocaleString('tr-TR')}
                  {property.listingType === 'kiralik' && '/ay'}
                </p>
                <Badge variant={property.status === 'active' ? 'default' : 'secondary'}>
                  {statusLabel}
                </Badge>
              </div>
            </div>
            
            <div className="flex items-center justify-between mt-3">
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <Eye className="h-4 w-4" />
                <span>{property.views || 0} görüntüleme</span>
                <span>•</span>
                <span>{new Date(property.createdAt!).toLocaleDateString('tr-TR')}</span>
              </div>
              <div className="flex space-x-2">
                {onEdit && (
                  <Button size="sm" variant="outline" onClick={onEdit}>
                    <Edit className="h-3 w-3 mr-1" />
                    Düzenle
                  </Button>
                )}
                {onDelete && (
                  <Button size="sm" variant="outline" onClick={onDelete} className="text-red-600 hover:text-red-800">
                    <Trash2 className="h-3 w-3 mr-1" />
                    Sil
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white border border-gray-100">
      <div className="relative">
        <div className="aspect-[4/3] bg-gray-200 overflow-hidden">
          {primaryImage ? (
            <img
              src={primaryImage}
              alt={property.title}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-200">
              <Building className="h-16 w-16 text-gray-400" />
            </div>
          )}
        </div>
        
        <div className="absolute top-4 left-4">
          {featured && (
            <Badge className="bg-green-600 text-white shadow-md">Öne Çıkan</Badge>
          )}
        </div>
        
        <div className="absolute top-4 right-4">
          <Badge variant="secondary" className="bg-white/90 text-gray-700 backdrop-blur-sm">{listingTypeLabel}</Badge>
        </div>
      </div>
      
      <CardContent className="p-6">
        <h3 className="font-bold text-lg text-gray-900 mb-3 line-clamp-2">{property.title}</h3>
        <div className="flex items-start text-gray-600 text-sm mb-4">
          <MapPin className="h-4 w-4 mr-2 mt-0.5 flex-shrink-0 text-green-600" />
          <span className="line-clamp-2">{property.address}</span>
        </div>
        
        <div className="flex items-center space-x-4 text-sm text-gray-600 mb-4">
          <span>{propertyTypeLabel}</span>
          {property.bedrooms && (
            <span>
              <Bed className="inline h-4 w-4 mr-1" />
              {property.bedrooms}
            </span>
          )}
          {property.bathrooms && (
            <span>
              <Bath className="inline h-4 w-4 mr-1" />
              {property.bathrooms}
            </span>
          )}
          {property.area && (
            <span>
              <Maximize className="inline h-4 w-4 mr-1" />
              {property.area}m²
            </span>
          )}
        </div>
        
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-2xl font-bold text-green-600">
              ₺{parseFloat(property.price).toLocaleString('tr-TR')}
            </p>
            <p className="text-sm text-gray-500">
              {property.listingType === 'kiralik' ? 'Aylık Kira' : 'Satış Fiyatı'}
            </p>
          </div>
          <Badge variant={property.status === 'active' ? 'default' : 'secondary'} className="bg-green-100 text-green-800">
            {statusLabel}
          </Badge>
        </div>
        
        {/* Admin Actions */}
        {(onEdit || onDelete || onToggleFeatured) && (
          <div className="flex space-x-2 mb-4">
            {onEdit && (
              <Button size="sm" variant="outline" onClick={onEdit}>
                <Edit className="h-4 w-4 mr-1" />
                Düzenle
              </Button>
            )}
            {onToggleFeatured && (
              <Button size="sm" variant="outline" onClick={onToggleFeatured}>
                <Star className="h-4 w-4 mr-1" />
                Öne Çıkar
              </Button>
            )}
            {onDelete && (
              <Button size="sm" variant="outline" onClick={onDelete} className="text-red-600 hover:text-red-800">
                <Trash2 className="h-4 w-4 mr-1" />
                Sil
              </Button>
            )}
          </div>
        )}
        
        {/* Public View Button */}
        {!onEdit && !onDelete && (
          <Button 
            className="w-full bg-green-600 hover:bg-green-700 text-white"
            onClick={() => window.location.href = `/property/${property.id}`}
          >
            Detayları Gör
          </Button>
        )}
      </CardContent>
    </Card>
  );
}
