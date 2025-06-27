import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, Building, Users, Shield } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-light/10 to-secondary-light/10">
      {/* Header */}
      <header className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Home className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-gray-900">Realify</span>
            </div>
            <Button 
              onClick={() => window.location.href = '/api/login'}
              className="btn-primary"
            >
              Giriş Yap
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Türkiye'nin Modern
            <span className="text-primary block">Emlak Platformu</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Realify ile emlak dünyasında profesyonel bir deneyim yaşayın. 
            Arsa, arazi, ev ve daire ilanlarınızı kolayca yönetin.
          </p>
          <Button 
            size="lg"
            onClick={() => window.location.href = '/api/login'}
            className="btn-primary text-lg px-8 py-3"
          >
            Hemen Başlayın
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Neden Realify?
            </h2>
            <p className="text-lg text-gray-600">
              Modern teknoloji ile emlak yönetimini kolaylaştırıyoruz
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="card-hover">
              <CardHeader className="text-center">
                <Building className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>İlan Yönetimi</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Arsa, arazi, ev ve daire ilanlarınızı kolayca ekleyin, düzenleyin ve yönetin.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader className="text-center">
                <Users className="h-12 w-12 text-secondary mx-auto mb-4" />
                <CardTitle>Kullanıcı Profilleri</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Emlakçı ve kullanıcı profillerini detaylı şekilde yönetin ve takip edin.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader className="text-center">
                <Shield className="h-12 w-12 text-accent mx-auto mb-4" />
                <CardTitle>Admin Kontrolü</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Güçlü admin paneli ile tüm platformu merkezi olarak kontrol edin.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader className="text-center">
                <Home className="h-12 w-12 text-primary mx-auto mb-4" />
                <CardTitle>Modern Arayüz</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center">
                  Kullanıcı dostu, modern ve mobil uyumlu arayüz ile kolay kullanım.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 gradient-primary">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-6">
            Emlak Yönetiminizi Dijitalleştirin
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Realify ile modern emlak yönetiminin avantajlarını keşfedin.
            Hemen ücretsiz hesabınızı oluşturun.
          </p>
          <Button 
            size="lg"
            variant="secondary"
            onClick={() => window.location.href = '/api/login'}
            className="text-lg px-8 py-3"
          >
            Ücretsiz Başlayın
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <Home className="h-6 w-6" />
              <span className="text-xl font-bold">Realify</span>
            </div>
            <p className="text-gray-400">
              Türkiye'nin modern emlak platformu
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
