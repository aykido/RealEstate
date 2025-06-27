import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Shield, Phone } from "lucide-react";

export default function Landing() {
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
            <span className="text-sm text-gray-500">Ayser BOZALAN</span>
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
            Kaliteli Araziler İçin<br />
            Güvenilir Adres
          </h1>
          <p className="text-lg md:text-xl mb-8 text-green-100">
            Şahsımıza tapu sahibi olduğumuz araziler için ilanlarımız aşağıdadır.<br />
            İmarlı arsalardan tarım arazilerine, yatırım fırsatlarından dream<br />
            projelerinize uygun araziler burada.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <span>📍</span>
              <span>15+ Yıl Deneyim</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>🛡️</span>
              <span>Güvenilir İşlemler</span>
            </div>
            <div className="flex items-center space-x-2">
              <span>🏆</span>
              <span>Hızlı Hizmet</span>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Properties */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4 text-gray-800">Öne Çıkan Araziler</h2>
          <p className="text-gray-600">Farklı ihtiyaçlarınıza uygun kaliteli ve güvenilir arazi seçeneklerimize bakın:</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-12">
          <Card className="overflow-hidden">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=400&h=250&fit=crop" 
                alt="Merkez Arazi" 
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-4 left-4 bg-green-600 text-white px-2 py-1 rounded text-sm font-medium">
                Satılık
              </div>
            </div>
            <CardContent className="p-4">
              <h3 className="font-bold text-lg mb-2">Merkez Arazi İmarlı Arsa</h3>
              <div className="flex items-center text-gray-600 mb-2">
                <MapPin className="h-4 w-4 mr-1" />
                <span className="text-sm">Merkez Mahallesi, Cumhuriyet Caddesi No:45</span>
              </div>
              <div className="text-orange-600 font-bold text-xl mb-3">₺ 1.250.000</div>
              <Button 
                className="w-full bg-green-600 hover:bg-green-700"
                onClick={() => window.location.href = '/property/1'}
              >
                Detayları Gör
              </Button>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=250&fit=crop" 
                alt="Ticari Arsa" 
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-4 left-4 bg-green-600 text-white px-2 py-1 rounded text-sm font-medium">
                Yatırım Değerli
              </div>
            </div>
            <CardContent className="p-4">
              <h3 className="font-bold text-lg mb-2">Ticari İmarlı Köşe Parseli</h3>
              <div className="flex items-center text-gray-600 mb-2">
                <MapPin className="h-4 w-4 mr-1" />
                <span className="text-sm">Yenimahalle Mahallesi, Atatürk Bulvarı Üzeri</span>
              </div>
              <div className="text-orange-600 font-bold text-xl mb-3">₺ 1.200.000</div>
              <Button 
                className="w-full bg-green-600 hover:bg-green-700"
                onClick={() => window.location.href = '/property/2'}
              >
                Detayları Gör
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
          <Card className="overflow-hidden">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=250&fit=crop" 
                alt="Tarım Arazisi" 
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-4 left-4 bg-green-600 text-white px-2 py-1 rounded text-sm font-medium">
                Organik Üretim
              </div>
            </div>
            <CardContent className="p-4">
              <h3 className="font-bold text-lg mb-2">Tarım Arazisi - Organik Üretime Uygun</h3>
              <div className="flex items-center text-gray-600 mb-2">
                <MapPin className="h-4 w-4 mr-1" />
                <span className="text-sm">Küçük Mahalle, Tarım Bölgesi</span>
              </div>
              <div className="text-orange-600 font-bold text-xl mb-3">₺ 450.000</div>
              <Button 
                className="w-full bg-green-600 hover:bg-green-700"
                onClick={() => window.location.href = '/property/3'}
              >
                Detayları Gör
              </Button>
            </CardContent>
          </Card>

          <Card className="overflow-hidden">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400&h=250&fit=crop" 
                alt="Villa Arsası" 
                className="w-full h-48 object-cover"
              />
              <div className="absolute top-4 left-4 bg-green-600 text-white px-2 py-1 rounded text-sm font-medium">
                Villa İmarlı
              </div>
            </div>
            <CardContent className="p-4">
              <h3 className="font-bold text-lg mb-2">Panoramik Manzaralı Villa Arsası</h3>
              <div className="flex items-center text-gray-600 mb-2">
                <MapPin className="h-4 w-4 mr-1" />
                <span className="text-sm">Çamlıktepe Tepecik Mira. Sitesi</span>
              </div>
              <div className="text-orange-600 font-bold text-xl mb-3">₺ 850.000</div>
              <Button 
                className="w-full bg-green-600 hover:bg-green-700"
                onClick={() => window.location.href = '/property/4'}
              >
                Detayları Gör
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-gray-800">Neden AraziSat?</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Stratejik Konumlar</h3>
              <p className="text-gray-600 text-sm">
                Yatırım değeri yüksek, gelişmeye açık bölgelerdeki kaliteli arsalar
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Güvenilir İşlemler</h3>
              <p className="text-gray-600 text-sm">
                Tüm tapılar yasal güvence ile şeffaf süreçlerle güvenli alışveriş imkanı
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
          <h2 className="text-3xl font-bold mb-4">Hayalinizdeki Araziyi Bulun</h2>
          <p className="text-lg text-green-100 mb-8">
            Size özel arazi çözümleri için bizimle iletişime geçin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              variant="secondary"
              className="bg-white text-green-600 hover:bg-gray-100"
              onClick={() => window.location.href = 'tel:05321234567'}
            >
              Bizimle iletişime geçin
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-green-600"
              onClick={() => window.location.href = 'mailto:ayserbozalan@gmail.com'}
            >
              E-mail: ayserbozalan@gmail.com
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
          <p className="text-gray-400 text-sm mb-4">
            Hazırlayan Aykut BOZALAN
          </p>
        </div>
      </footer>
    </div>
  );
}
