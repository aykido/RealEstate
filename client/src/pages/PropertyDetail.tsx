import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MapPin, Phone, Mail, Edit, ArrowLeft } from "lucide-react";
import type { PropertyWithDetails } from "@shared/schema";

interface PropertyDetailProps {
  propertyId: string;
  onBack: () => void;
  onEdit?: (property: PropertyWithDetails) => void;
}

export default function PropertyDetail({ propertyId, onBack, onEdit }: PropertyDetailProps) {
  const { isAuthenticated } = useAuth();
  const [contactForm, setContactForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: ""
  });

  const { data: property, isLoading } = useQuery({
    queryKey: ["/api/properties", propertyId],
    enabled: !!propertyId
  });

  // Mock data for demo - you can replace this with real property data from admin panel
  const mockProperty = {
    id: parseInt(propertyId),
    title: "Merkez'de İmarlı Arsa",
    description: "Şehir merkezinde konut imarlı arsa. Ana cadde üzerinde konumlanmış olan bu arsa, toplu taşıma araçlarına yakın mesafede bulunmaktadır. Elektrik, su, doğalgaz altyapısı hazır durumda. Yatırım için ideal bir fırsat.",
    price: "850000",
    address: "Merkez Mahallesi, Cumhuriyet Caddesi No:45",
    city: "Ankara",
    district: "Çankaya",
    area: "1250",
    status: "active",
    propertyType: "arsa",
    listingType: "satilik",
    createdAt: new Date(),
    images: [
      { url: "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=400&h=250&fit=crop" },
      { url: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=250&fit=crop" },
      { url: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=250&fit=crop" }
    ]
  };

  const displayProperty = property || mockProperty;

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

  if (!displayProperty) {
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
    // Contact form submission logic
    console.log("İletişim formu:", contactForm);
    // Reset form
    setContactForm({ name: "", phone: "", email: "", message: "" });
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
          {isAuthenticated && onEdit && (
            <Button onClick={() => onEdit(displayProperty)} variant="outline" size="sm">
              <Edit className="h-4 w-4 mr-2" />
              Düzenle
            </Button>
          )}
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
                {displayProperty.images && displayProperty.images.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {displayProperty.images.map((image: any, index: number) => (
                      <div key={index} className="relative">
                        <img 
                          src={image.url} 
                          alt={`${displayProperty.title} - ${index + 1}`}
                          className="w-full h-48 object-cover rounded-lg"
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <img 
                      src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=400&h=250&fit=crop" 
                      alt="Emlak Fotoğrafı"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <img 
                      src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=250&fit=crop" 
                      alt="Emlak Fotoğrafı"
                      className="w-full h-48 object-cover rounded-lg"
                    />
                    <img 
                      src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=250&fit=crop" 
                      alt="Emlak Fotoğrafı"
                      className="w-full h-48 object-cover rounded-lg"
                    />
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
                    <p className="font-medium">Konut İmarlı</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Tapu Durumu:</span>
                    <p className="font-medium">Temiz Tapu</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Alan:</span>
                    <p className="font-medium">{displayProperty.area} m²</p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Durum:</span>
                    <Badge variant="default" className="bg-green-600">Satışta</Badge>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">İlan Tarihi:</span>
                    <p className="font-medium">
                      {new Date(displayProperty.createdAt).toLocaleDateString('tr-TR')}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">Altyapı:</span>
                    <p className="font-medium">Elektrik, Su, Doğalgaz Hazır</p>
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
                  <Button type="submit" className="w-full bg-green-600 hover:bg-green-700">
                    Gönder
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
                  <span className="font-medium">₺{Math.round(parseInt(displayProperty.price) / parseInt(displayProperty.area))}/m²</span>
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
    </div>
  );
}