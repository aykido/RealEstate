import { useEffect, useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

import { MapPin, Phone, Mail, Edit, ArrowLeft, X, ChevronLeft, ChevronRight } from "lucide-react";
import type { PropertyWithDetails } from "@shared/schema";

interface PropertyDetailProps {
  propertyId: string;
  onBack: () => void;
}

export default function PropertyDetail({ propertyId, onBack }: PropertyDetailProps) {
  const { isAuthenticated } = useAuth();
  const { toast } = useToast();
  const [contactForm, setContactForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [showImageModal, setShowImageModal] = useState(false);

  // Contact form mutation
  const contactMutation = useMutation({
    mutationFn: async (formData: typeof contactForm) => {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          propertyId: propertyId
        })
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Mesaj gönderilirken bir hata oluştu');
      }
      
      return await response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Mesaj Gönderildi",
        description: data.message,
        variant: "default",
      });
      setContactForm({ name: "", phone: "", email: "", message: "" });
    },
    onError: (error: any) => {
      toast({
        title: "Hata",
        description: error.message || "Mesaj gönderilirken bir hata oluştu",
        variant: "destructive",
      });
    }
  });

  const { data: propertyData, isLoading } = useQuery({
    queryKey: [`/api/properties/${propertyId}`],
    enabled: !!propertyId
  });

  const property = (propertyData as PropertyWithDetails);
  const displayProperty = property;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (!isLoading && !displayProperty) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">İlan Bulunamadı</h1>
          <p className="text-gray-600 mb-4">Aradığınız ilan mevcut değil.</p>
          <Button onClick={onBack}>Ana Sayfaya Dön</Button>
        </div>
      </div>
    );
  }

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    contactMutation.mutate(contactForm);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Geri
            </Button>
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-xs">A</span>
              </div>
              <span className="text-lg font-bold">AraziSat</span>
            </div>
          </div>

        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Property Header */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-2xl font-bold mb-2">{displayProperty.title}</CardTitle>
                    <div className="flex items-center text-gray-600 mb-2">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span>{displayProperty.address}</span>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="flex items-center">
                        <span className="w-2 h-2 bg-green-600 rounded-full mr-2"></span>
                        {displayProperty.area} m²
                      </span>
                      <span className="text-orange-600 font-bold text-2xl">
                        {formatPrice(parseInt(displayProperty.price))}
                      </span>
                    </div>
                  </div>
                  <Badge variant="default" className="bg-green-600">
                    {displayProperty.status === 'active' ? 'Satılık' : displayProperty.status}
                  </Badge>
                </div>
              </CardHeader>
            </Card>

            {/* Photos */}
            <Card>
              <CardHeader>
                <CardTitle>Fotoğraflar</CardTitle>
              </CardHeader>
              <CardContent>
                {Array.isArray(displayProperty.images) && displayProperty.images.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {displayProperty.images.map((image: any, index: number) => {
                      const imageUrl = typeof image === 'string' ? image : image?.imageUrl;
                      return (
                        <div key={index} className="relative cursor-pointer group">
                          <img 
                            src={imageUrl} 
                            alt={`${displayProperty.title} - ${index + 1}`}
                            className="w-full h-48 object-cover rounded-lg transition-all hover:scale-105 hover:brightness-75"
                            onClick={() => {
                              setSelectedImageIndex(index);
                              setShowImageModal(true);
                            }}
                          />
                          <div className="absolute top-2 right-2 bg-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                            <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                            </svg>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <p>Henüz görsel eklenmedi</p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Description */}
            <Card>
              <CardHeader>
                <CardTitle>Açıklama</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 leading-relaxed">
                  {displayProperty.description || `Şehir merkezinde konut imarlı arsa. Ana cadde üzerinde konumlanmış olan bu arsa, 
                  toplu taşıma araçlarına yakın mesafede bulunmaktadır. Elektrik, su, doğalgaz altyapısı hazır durumda. 
                  Yatırım için ideal bir fırsat.`}
                </p>
              </CardContent>
            </Card>

            {/* Property Details */}
            <Card>
              <CardHeader>
                <CardTitle>Arazi Detayları</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <span className="text-sm text-gray-600">İmar Durumu:</span>
                    <p className="font-medium">
                      {displayProperty.amenities && Array.isArray(displayProperty.amenities) && 
                       displayProperty.amenities.find((item: any) => item.includes('İmar'))
                        ? displayProperty.amenities.find((item: any) => item.includes('İmar'))
                        : 'Konut İmarlı'}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Tapu Durumu:</span>
                    <p className="font-medium">
                      {displayProperty.amenities && Array.isArray(displayProperty.amenities) && 
                       displayProperty.amenities.find((item: any) => item.includes('Tapu'))
                        ? displayProperty.amenities.find((item: any) => item.includes('Tapu'))
                        : 'Temiz Tapu'}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Alan:</span>
                    <p className="font-medium">{displayProperty.area || '0'} m²</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Durum:</span>
                    <Badge variant="default" className="bg-green-600">
                      {displayProperty.status === 'active' ? 'Satışta' : 
                       displayProperty.status === 'sold' ? 'Satıldı' :
                       displayProperty.status === 'pending' ? 'Onay Bekliyor' : 'Pasif'}
                    </Badge>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">İlan Tarihi:</span>
                    <p className="font-medium">
                      {displayProperty.createdAt ? new Date(displayProperty.createdAt.toString()).toLocaleDateString('tr-TR') : 'Bilinmiyor'}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Altyapı:</span>
                    <p className="font-medium">
                      {displayProperty.amenities && Array.isArray(displayProperty.amenities) && 
                       displayProperty.amenities.find((item: any) => item.includes('Altyapı') || item.includes('Elektrik') || item.includes('Su'))
                        ? displayProperty.amenities.filter((item: any) => 
                            item.includes('Altyapı') || item.includes('Elektrik') || item.includes('Su') || 
                            item.includes('Doğalgaz') || item.includes('İnternet')).join(', ')
                        : 'Elektrik, Su, Doğalgaz Hazır'}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Emlak Tipi:</span>
                    <p className="font-medium">
                      {displayProperty.propertyType === 'arsa' ? 'Arsa' :
                       displayProperty.propertyType === 'arazi' ? 'Arazi' :
                       displayProperty.propertyType === 'ev' ? 'Ev' :
                       displayProperty.propertyType === 'daire' ? 'Daire' : 'Arsa'}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">İlan Türü:</span>
                    <p className="font-medium">
                      {displayProperty.listingType === 'satilik' ? 'Satılık' :
                       displayProperty.listingType === 'kiralik' ? 'Kiralık' : 'Satılık'}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Konum:</span>
                    <p className="font-medium">
                      {displayProperty.district ? `${displayProperty.district}, ${displayProperty.city}` : displayProperty.city}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Mail className="h-5 w-5 mr-2 text-green-600" />
                  İletişim Formu
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Ad Soyad *</label>
                    <Input 
                      placeholder="Adınız ve soyadınız"
                      value={contactForm.name}
                      onChange={(e) => setContactForm({...contactForm, name: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Telefon *</label>
                    <Input 
                      placeholder="0532 123 45 67"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({...contactForm, phone: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">E-posta *</label>
                    <Input 
                      type="email"
                      placeholder="ornek@email.com"
                      value={contactForm.email}
                      onChange={(e) => setContactForm({...contactForm, email: e.target.value})}
                      required
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium">Mesajınız</label>
                    <Textarea 
                      placeholder="Merkez'de İmarlı Arsa ile ilgili bilgi almak istiyorum."
                      value={contactForm.message}
                      onChange={(e) => setContactForm({...contactForm, message: e.target.value})}
                      rows={3}
                    />
                  </div>
                  <Button 
                    type="submit" 
                    className="w-full bg-green-600 hover:bg-green-700"
                    disabled={contactMutation.isPending}
                  >
                    {contactMutation.isPending ? "Gönderiliyor..." : "Gönder"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Quick Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Phone className="h-5 w-5 mr-2 text-green-600" />
                  Hızlı Bilgiler
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Fiyat:</span>
                  <span className="font-bold text-green-600">{formatPrice(parseInt(displayProperty.price))}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">m² Fiyatı:</span>
                  <span className="font-medium">₺{displayProperty.area && displayProperty.area !== "0" && displayProperty.area !== null ? Math.round(parseInt(displayProperty.price) / parseInt(displayProperty.area)) : 0}/m²</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Alan:</span>
                  <span className="font-medium">{displayProperty.area} m²</span>
                </div>
                <Separator />
                <p className="text-xs text-gray-500">
                  Detaylı bilgi ve yer görme randevusu için iletişime geçin.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      {showImageModal && displayProperty.images && displayProperty.images.length > 0 && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center"
          style={{ zIndex: 9999, position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}
        >
          {/* Close Button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-4 right-4 z-50 text-white hover:bg-white/20"
            onClick={() => setShowImageModal(false)}
          >
            <X className="h-6 w-6" />
          </Button>

          {/* Previous Button */}
          {displayProperty.images.length > 1 && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute left-4 top-1/2 -translate-y-1/2 z-50 text-white hover:bg-white/20"
              onClick={() => setSelectedImageIndex(prev => 
                prev === 0 ? displayProperty.images.length - 1 : prev - 1
              )}
            >
              <ChevronLeft className="h-8 w-8" />
            </Button>
          )}

          {/* Next Button */}
          {displayProperty.images.length > 1 && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-4 top-1/2 -translate-y-1/2 z-50 text-white hover:bg-white/20"
              onClick={() => setSelectedImageIndex(prev => 
                prev === displayProperty.images.length - 1 ? 0 : prev + 1
              )}
            >
              <ChevronRight className="h-8 w-8" />
            </Button>
          )}

          {/* Image */}
          <div className="w-full h-full flex items-center justify-center p-8">
            <img
              src={typeof displayProperty.images[selectedImageIndex] === 'string' 
                ? displayProperty.images[selectedImageIndex] 
                : displayProperty.images[selectedImageIndex]?.imageUrl}
              alt={`${displayProperty.title} - ${selectedImageIndex + 1}`}
              className="max-w-full max-h-full object-contain"
            />
          </div>

          {/* Image Counter */}
          {displayProperty.images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
              {selectedImageIndex + 1} / {displayProperty.images.length}
            </div>
          )}

          {/* Background click to close */}
          <div 
            className="absolute inset-0" 
            style={{ zIndex: -1 }}
            onClick={() => setShowImageModal(false)}
          />
        </div>
      )}
    </div>
  );
}