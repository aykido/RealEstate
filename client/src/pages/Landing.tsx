import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Shield, Phone } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { PropertyWithDetails } from "@shared/schema";
import PropertyCard from "@/components/PropertyCard";

export default function Landing() {
  const { data: properties, isLoading } = useQuery<{
    properties: PropertyWithDetails[];
    total: number;
  }>({
    queryKey: ["/api/properties"],
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="text-xl font-bold text-gray-800">AraziSat</span>
            <span className="text-sm font-bold text-gray-800">
              (Ayser BOZALAN)
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              Ana Sayfa
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Yatırım Getirisi Yüksek Araziler İçin
            <br />
            Bizimle İrtibata Geçin
          </h1>
          <p className="text-lg md:text-xl mb-8 text-green-100">
            Şahsımıza ait tapulu araziler için ilanlarımız aşağıdadır.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <span>📍</span>
              <span>15+ Yıl Bölgede Deneyim</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>🛡️</span>
              <span>Güvenilir ve şeffaf İşlemler</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>🏆</span>
              <span>Hızlı Çözümler</span>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Properties */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">
            Mevcut Arazilerimiz
          </h2>
          <p className="text-gray-600">
            Şahsımıza ait tapulu araziler için güncel ilanlarımız:
          </p>
        </div>

        {isLoading ? (
          <div className="text-center py-8">
            <p className="text-gray-500">İlanlar yükleniyor...</p>
          </div>
        ) : properties?.properties && properties.properties.length > 0 ? (
          <div className="properties-grid">
            {properties.properties.map((property: PropertyWithDetails) => (
              <PropertyCard
                key={property.id}
                property={property}
                compact={false}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">Henüz ilan bulunmamaktadır.</p>
            <p className="text-gray-400 text-sm mt-2">
              Yeni ilanlar için takipte kalın.
            </p>
          </div>
        )}
      </div>

      {/* Why Choose Us */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-gray-800">
              Neden AraziSat?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Stratejik Konumlar</h3>
              <p className="text-gray-600 text-sm">
                Yatırım değeri yüksek, gelişmeye açık bölgelerdeki kaliteli
                arsalar
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Güvenilir İşlemler</h3>
              <p className="text-gray-600 text-sm">
                Tüm tapılar yasal güvence ile şeffaf süreçlerle güvenli
                alışveriş imkanı
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Uzman Danışmanlık</h3>
              <p className="text-gray-600 text-sm">
                Her aşamada detaylı bilgilendirme
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <div className="bg-green-600 text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Hayalinizdeki Araziyi Bulun
          </h2>
          <p className="text-lg text-green-100 mb-8">
            Hissedarı olduğumuz özel arazi çözümleri için bizimle iletişime
            geçin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-green-600 hover:bg-gray-100"
              onClick={() => (window.location.href = "tel:05301185293")}
            >
              Bizimle İletişime Geçin: 0 530 118 5293
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white bg-transparent text-white hover:bg-white hover:text-green-600 font-medium"
              onClick={() =>
                (window.location.href = "mailto:ayserbozalan@gmail.com")
              }
            >
              📧 E-mail: ayserbozalan@gmail.com
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-xs">A</span>
            </div>
            <span className="text-lg font-bold">AraziSat</span>
          </div>
          <p className="text-gray-400 text-sm mb-4">Hazırlayan Aykut BOZALAN</p>
        </div>
      </footer>
    </div>
  );
}
