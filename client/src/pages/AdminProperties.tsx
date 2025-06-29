import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import AdminLogin from "./AdminLogin";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from "@/components/ui/dialog";
import { ArrowLeft, Plus, Edit, Trash2, Eye, Search, MapPin, Star } from "lucide-react";
import PropertyForm from "@/components/PropertyForm";
import type { PropertyWithDetails } from "@shared/schema";

export default function AdminProperties() {
  const { toast } = useToast();
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProperty, setSelectedProperty] = useState<PropertyWithDetails | null>(null);
  const [showPropertyForm, setShowPropertyForm] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);

  useEffect(() => {
    // Admin login kontrolü
    const adminLoggedIn = localStorage.getItem("adminLoggedIn");
    const loginTime = localStorage.getItem("adminLoginTime");
    
    if (adminLoggedIn === "true" && loginTime) {
      const now = Date.now();
      const loginTimestamp = parseInt(loginTime);
      const sessionDuration = 24 * 60 * 60 * 1000; // 24 saat
      
      if (now - loginTimestamp < sessionDuration) {
        setIsAdminLoggedIn(true);
      } else {
        localStorage.removeItem("adminLoggedIn");
        localStorage.removeItem("adminLoginTime");
      }
    }
    
    setIsAuthLoading(false);
  }, []);

  const handleLogin = () => {
    setIsAdminLoggedIn(true);
  };

  const { data: propertiesData, isLoading: propertiesLoading } = useQuery({
    queryKey: ["/api/properties"],
    enabled: isAdminLoggedIn
  });

  const properties = (propertiesData as any)?.properties || [];

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest('DELETE', `/api/properties/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/properties"] });
      toast({
        title: "Başarılı",
        description: "İlan başarıyla silindi.",
      });
    },
    onError: (error) => {
      toast({
        title: "Hata",
        description: "İlan silinirken bir hata oluştu.",
        variant: "destructive",
      });
    },
  });

  const toggleFeaturedMutation = useMutation({
    mutationFn: async (property: PropertyWithDetails) => {
      await apiRequest('PUT', `/api/properties/${property.id}`, {
        ...property,
        featured: !property.featured
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/properties"] });
      toast({
        title: "Başarılı",
        description: "İlan durumu güncellendi.",
      });
    },
    onError: (error) => {
      toast({
        title: "Hata",
        description: "İlan güncellenirken bir hata oluştu.",
        variant: "destructive",
      });
    },
  });

  const filteredProperties = properties.filter((property: PropertyWithDetails) =>
    property.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    property.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
    property.city.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatPrice = (price: string) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(parseInt(price));
  };

  if (isAuthLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (!isAdminLoggedIn) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  if (propertiesLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">İlanlar yükleniyor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => window.location.href = '/admin'}
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Admin Panel
            </Button>
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xs">A</span>
              </div>
              <span className="text-lg font-bold">AraziSat</span>
              <span className="text-sm text-gray-500">İlan Yönetimi</span>
            </div>
          </div>
          <Button 
            onClick={() => setShowAddForm(true)}
            className="bg-green-600 hover:bg-green-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Yeni İlan
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">İlan Yönetimi</h1>
          <p className="text-gray-600">Tüm arazi ilanlarınızı buradan yönetebilirsiniz.</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="İlan ara (başlık, adres, şehir)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Badge variant="outline" className="px-3 py-1">
              {filteredProperties.length} İlan
            </Badge>
          </div>
        </div>

        {/* Properties Grid */}
        {propertiesLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto mb-4"></div>
            <p className="text-gray-600">İlanlar yükleniyor...</p>
          </div>
        ) : filteredProperties.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">Henüz ilan bulunmuyor veya ilanlar yükleniyor.</p>
            <div className="space-y-4">
              <p className="text-sm text-gray-500">Veritabanında henüz ilan yoksa test ilanları ekleyebilirsiniz.</p>
              <Button 
                onClick={() => setShowAddForm(true)}
                className="bg-green-600 hover:bg-green-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                İlk İlanınızı Ekleyin
              </Button>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((property: PropertyWithDetails) => (
              <Card key={property.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="relative">
                  <img 
                    src={property.images?.[0]?.imageUrl || "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=400&h=250&fit=crop"}
                    alt={property.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-2 left-2 flex gap-2">
                    <Badge 
                      variant={property.status === 'active' ? 'default' : 'secondary'}
                      className="bg-green-600"
                    >
                      {property.status === 'active' ? 'Aktif' : 'Pasif'}
                    </Badge>
                    {property.featured && (
                      <Badge variant="secondary" className="bg-orange-600 text-white">
                        Öne Çıkan
                      </Badge>
                    )}
                  </div>
                  <div className="absolute top-2 right-2">
                    <div className="flex items-center space-x-1 bg-black bg-opacity-50 rounded px-2 py-1">
                      <Eye className="h-3 w-3 text-white" />
                      <span className="text-white text-xs">{property.views || 0}</span>
                    </div>
                  </div>
                </div>
                <CardContent className="p-4">
                  <h3 className="font-bold text-lg mb-2 line-clamp-2">{property.title}</h3>
                  <div className="flex items-center text-gray-600 mb-2">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span className="text-sm line-clamp-1">{property.address}</span>
                  </div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-green-600 font-bold text-lg">
                      {formatPrice(property.price)}
                    </span>
                    <span className="text-sm text-gray-500">
                      {property.area} m²
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        window.location.href = `/property/${property.id}`;
                      }}
                      className="flex-1"
                    >
                      <Eye className="h-3 w-3 mr-1" />
                      Görüntüle
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        console.log("Edit button clicked", property);
                        setSelectedProperty(property);
                        setShowPropertyForm(true);
                        console.log("Dialog should open now");
                      }}
                    >
                      <Edit className="h-3 w-3 mr-1" />
                      Düzenle
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        toggleFeaturedMutation.mutate(property);
                      }}
                      className={property.featured ? "bg-orange-50" : ""}
                    >
                      <Star className={`h-3 w-3 mr-1 ${property.featured ? 'fill-current' : ''}`} />
                      {property.featured ? "Öne Çıkarma" : "Öne Çıkar"}
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        if (confirm('Bu ilanı silmek istediğinizden emin misiniz?')) {
                          deleteMutation.mutate(property.id);
                        }
                      }}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Add New Property Dialog */}
      <Dialog open={showAddForm} onOpenChange={setShowAddForm}>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Yeni İlan Ekle</DialogTitle>
            <DialogDescription>
              Yeni arazi ilanı eklemek için aşağıdaki formu doldurun.
            </DialogDescription>
          </DialogHeader>
          <PropertyForm 
            onSuccess={() => {
              setShowAddForm(false);
              queryClient.invalidateQueries({ queryKey: ["/api/properties"] });
            }}
          />
        </DialogContent>
      </Dialog>

      {/* Edit Property Dialog */}
      <Dialog open={showPropertyForm} onOpenChange={(open) => {
        console.log("Dialog onOpenChange", open);
        setShowPropertyForm(open);
        if (!open) {
          setSelectedProperty(null);
        }
      }}>
        {(() => {
          console.log("Dialog rendering, showPropertyForm:", showPropertyForm, "selectedProperty:", selectedProperty);
          return null;
        })()}
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>İlan Düzenle: {selectedProperty?.title}</DialogTitle>
            <DialogDescription>
              Seçili ilanın bilgilerini düzenleyin.
            </DialogDescription>
          </DialogHeader>

          {selectedProperty ? (
            <div className="space-y-4">
              <div className="text-sm text-gray-600">
                İlan ID: {selectedProperty.id} | Başlık: {selectedProperty.title}
              </div>
              <PropertyForm 
                key={selectedProperty.id}
                property={selectedProperty}
                onSuccess={() => {
                  console.log("PropertyForm onSuccess called");
                  setShowPropertyForm(false);
                  setSelectedProperty(null);
                  queryClient.invalidateQueries({ queryKey: ["/api/properties"] });
                }}
              />
            </div>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500">İlan seçilmedi</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}