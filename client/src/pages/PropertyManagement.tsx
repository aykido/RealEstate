import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import Header from "@/components/Header";
import AdminSidebar from "@/components/AdminSidebar";
import PropertyCard from "@/components/PropertyCard";
import PropertyForm from "@/components/PropertyForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Search, Filter, Download, Plus, Eye, Building } from "lucide-react";
import { PropertyTypes, ListingTypes, PropertyStatuses, Cities } from "@/types";
import type { PropertyWithDetails } from "@shared/schema";
import type { PropertyFilters } from "@/types";

export default function PropertyManagement() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();
  const [filters, setFilters] = useState<PropertyFilters>({});
  const [activeTab, setActiveTab] = useState("all");
  const [isFormOpen, setIsFormOpen] = useState(false);

  // Redirect to home if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Yetkisiz Erişim",
        description: "Giriş yapılıyor...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

  const isAdmin = user?.role === 'admin';

  // Build query params
  const queryParams = new URLSearchParams();
  if (!isAdmin) queryParams.set('userId', user?.id || '');
  if (filters.search) queryParams.set('search', filters.search);
  if (filters.propertyType) queryParams.set('propertyType', filters.propertyType);
  if (filters.listingType) queryParams.set('listingType', filters.listingType);
  if (filters.city) queryParams.set('city', filters.city);
  if (activeTab !== 'all') queryParams.set('status', activeTab);

  const { data: propertiesData, isLoading: propertiesLoading, error } = useQuery({
    queryKey: ["/api/properties", queryParams.toString()],
    enabled: isAuthenticated,
  });

  useEffect(() => {
    if (error && isUnauthorizedError(error as Error)) {
      toast({
        title: "Yetkisiz Erişim",
        description: "Giriş yapılıyor...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 500);
    }
  }, [error, toast]);

  if (isLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const properties = propertiesData?.properties || [];
  const totalProperties = propertiesData?.total || 0;

  const handleFilterChange = (key: keyof PropertyFilters, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value || undefined
    }));
  };

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { label: 'Beklemede', variant: 'secondary' as const },
      active: { label: 'Aktif', variant: 'default' as const },
      inactive: { label: 'Pasif', variant: 'outline' as const },
      sold: { label: 'Satıldı', variant: 'destructive' as const },
      rented: { label: 'Kiralandı', variant: 'destructive' as const },
    };
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.active;
    return <Badge variant={config.variant}>{config.label}</Badge>;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex">
        {isAdmin && <AdminSidebar />}
        
        <main className={`flex-1 overflow-auto ${isAdmin ? '' : 'ml-0'}`}>
          <div className="p-6">
            <div className="max-w-7xl mx-auto">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-2xl">İlan Yönetimi</CardTitle>
                    <div className="flex space-x-2">
                      <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                        <DialogTrigger asChild>
                          <Button>
                            <Plus className="h-4 w-4 mr-2" />
                            Yeni İlan
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>Yeni İlan Ekle</DialogTitle>
                          </DialogHeader>
                          <PropertyForm onSuccess={() => setIsFormOpen(false)} />
                        </DialogContent>
                      </Dialog>
                      
                      <Button variant="outline">
                        <Filter className="h-4 w-4 mr-2" />
                        Filtrele
                      </Button>
                      <Button variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Dışa Aktar
                      </Button>
                    </div>
                  </div>

                  {/* Status Tabs */}
                  <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-4">
                    <TabsList>
                      <TabsTrigger value="all">Tümü ({totalProperties})</TabsTrigger>
                      <TabsTrigger value="active">Aktif</TabsTrigger>
                      <TabsTrigger value="pending">Beklemede</TabsTrigger>
                      <TabsTrigger value="inactive">Pasif</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </CardHeader>

                <CardContent>
                  {/* Search and Filter Bar */}
                  <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3 mb-6">
                    <div className="flex-1 relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <Input
                        placeholder="Başlık, açıklama veya adres ara..."
                        value={filters.search || ''}
                        onChange={(e) => handleFilterChange('search', e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    
                    <Select
                      value={filters.propertyType || ''}
                      onValueChange={(value) => handleFilterChange('propertyType', value)}
                    >
                      <SelectTrigger className="w-full sm:w-48">
                        <SelectValue placeholder="Tüm Kategoriler" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">Tüm Kategoriler</SelectItem>
                        {Object.entries(PropertyTypes).map(([key, label]) => (
                          <SelectItem key={key} value={key}>{label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <Select
                      value={filters.listingType || ''}
                      onValueChange={(value) => handleFilterChange('listingType', value)}
                    >
                      <SelectTrigger className="w-full sm:w-48">
                        <SelectValue placeholder="Satılık & Kiralık" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">Satılık & Kiralık</SelectItem>
                        {Object.entries(ListingTypes).map(([key, label]) => (
                          <SelectItem key={key} value={key}>{label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    <Select
                      value={filters.city || ''}
                      onValueChange={(value) => handleFilterChange('city', value)}
                    >
                      <SelectTrigger className="w-full sm:w-48">
                        <SelectValue placeholder="Tüm Şehirler" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">Tüm Şehirler</SelectItem>
                        {Cities.map((city) => (
                          <SelectItem key={city} value={city}>{city}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Properties List */}
                  {propertiesLoading ? (
                    <div className="flex items-center justify-center py-12">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                    </div>
                  ) : properties.length > 0 ? (
                    <div className="space-y-4">
                      {properties.map((property: PropertyWithDetails) => (
                        <div key={property.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                          <div className="flex items-start space-x-4">
                            <div className="w-20 h-20 bg-gray-200 rounded-lg flex-shrink-0 overflow-hidden">
                              {property.images?.[0]?.imageUrl ? (
                                <img
                                  src={property.images[0].imageUrl}
                                  alt={property.title}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                  <Building className="h-8 w-8 text-gray-400" />
                                </div>
                              )}
                            </div>
                            
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between">
                                <div>
                                  <h4 className="font-semibold text-gray-900 truncate">{property.title}</h4>
                                  <p className="text-sm text-gray-500 mt-1">📍 {property.address}</p>
                                  <div className="flex items-center space-x-4 mt-2 text-sm text-gray-600">
                                    <span>{PropertyTypes[property.propertyType as keyof typeof PropertyTypes]}</span>
                                    <span>{ListingTypes[property.listingType as keyof typeof ListingTypes]}</span>
                                    {property.bedrooms && (
                                      <span>🛏️ {property.bedrooms}</span>
                                    )}
                                    {property.bathrooms && (
                                      <span>🚿 {property.bathrooms}</span>
                                    )}
                                    {property.area && (
                                      <span>📐 {property.area}m²</span>
                                    )}
                                  </div>
                                </div>
                                <div className="text-right">
                                  <p className="text-lg font-bold text-primary">
                                    ₺{parseFloat(property.price).toLocaleString('tr-TR')}
                                    {property.listingType === 'kiralik' && '/ay'}
                                  </p>
                                  {getStatusBadge(property.status)}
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
                                  {isAdmin && property.status === 'pending' && (
                                    <Button size="sm" variant="outline" className="text-green-600 hover:text-green-800">
                                      Onayla
                                    </Button>
                                  )}
                                  <Button size="sm" variant="outline">
                                    Düzenle
                                  </Button>
                                  <Button size="sm" variant="outline" className="text-red-600 hover:text-red-800">
                                    Sil
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Building className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">Henüz ilan bulunmuyor</h3>
                      <p className="text-gray-500 mb-4">
                        {filters.search || filters.propertyType || filters.listingType || filters.city
                          ? 'Arama kriterlerinize uygun ilan bulunamadı.'
                          : 'İlk ilanınızı ekleyerek başlayın.'}
                      </p>
                      <Button onClick={() => setIsFormOpen(true)}>
                        <Plus className="h-4 w-4 mr-2" />
                        Yeni İlan Ekle
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
