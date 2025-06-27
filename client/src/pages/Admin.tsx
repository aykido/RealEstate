import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Lock, Settings, LogOut } from "lucide-react";

export default function Admin() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading, user } = useAuth();

  // Show login form if not authenticated
  const showLoginForm = !isLoading && !isAuthenticated;

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  const handleDashboard = () => {
    window.location.href = "/dashboard";
  };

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

  if (showLoginForm) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="text-xl font-bold text-gray-800">AraziSat</span>
              <span className="text-sm text-gray-500">Admin Giriş</span>
            </div>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => window.location.href = '/'}
            >
              Ana Sayfa
            </Button>
          </div>
        </header>

        {/* Login Form */}
        <div className="flex items-center justify-center min-h-[calc(100vh-80px)]">
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <CardTitle className="text-2xl">Admin Paneli</CardTitle>
              <p className="text-gray-600">
                AraziSat yönetim paneline erişim için giriş yapın
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <div className="flex items-center space-x-3">
                  <Lock className="h-5 w-5 text-green-600" />
                  <div>
                    <h4 className="font-medium text-green-800">Güvenli Giriş</h4>
                    <p className="text-sm text-green-700">
                      Admin yetkileriniz Replit hesabınız ile doğrulanacak
                    </p>
                  </div>
                </div>
              </div>
              <Button 
                onClick={() => window.location.href = "/api/login"}
                className="w-full bg-green-600 hover:bg-green-700 text-white"
                size="lg"
              >
                <Shield className="h-4 w-4 mr-2" />
                Admin Olarak Giriş Yap
              </Button>
              <div className="text-center">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => window.location.href = '/'}
                >
                  Ana sayfaya dön
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="text-xl font-bold text-gray-800">AraziSat</span>
            <span className="text-sm text-gray-500">Admin Panel</span>
          </div>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">
              Hoş geldin, {(user as any)?.firstName || (user as any)?.email || 'Admin'}
            </span>
            <Button 
              variant="outline" 
              size="sm"
              onClick={handleLogout}
              className="flex items-center space-x-2"
            >
              <LogOut className="h-4 w-4" />
              <span>Çıkış</span>
            </Button>
          </div>
        </div>
      </header>

      {/* Admin Panel Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Admin Kontrol Paneli</h1>
          <p className="text-gray-600">AraziSat platformunu buradan yönetebilirsiniz.</p>
        </div>

        {/* Admin Navigation */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => window.location.href = '/admin/properties'}>
            <CardHeader className="text-center">
              <Settings className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <CardTitle>İlan Yönetimi</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-center text-sm">
                Arazi ilanlarını görüntüle, düzenle ve yönet
              </p>
              <Button className="w-full mt-4 bg-green-600 hover:bg-green-700">
                İlanları Yönet
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => window.location.href = '/admin/new-property'}>
            <CardHeader className="text-center">
              <Shield className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <CardTitle>Yeni İlan Ekle</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-center text-sm">
                Yeni arazi ilanı oluştur ve yayınla
              </p>
              <Button className="w-full mt-4 bg-blue-600 hover:bg-blue-700">
                İlan Ekle
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={handleDashboard}>
            <CardHeader className="text-center">
              <Lock className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <CardTitle>Genel Dashboard</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-center text-sm">
                Platform istatistikleri ve genel görünüm
              </p>
              <Button className="w-full mt-4 bg-purple-600 hover:bg-purple-700">
                Dashboard
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <Settings className="h-12 w-12 text-gray-600 mx-auto mb-4" />
              <CardTitle>Site Ayarları</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-center text-sm">
                AraziSat platform ayarları
              </p>
              <Button className="w-full mt-4" variant="outline">
                Yakında
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Info */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-6">
          <div className="flex items-center space-x-3">
            <Shield className="h-6 w-6 text-green-600" />
            <div>
              <h3 className="font-semibold text-green-800">Güvenli Admin Erişimi</h3>
              <p className="text-green-700 text-sm">
                Bu sayfa yalnızca yetkili admin kullanıcıları tarafından erişilebilir. 
                Tüm admin işlemleri güvenli şekilde kaydedilir.
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Help */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 text-sm mb-4">
            Admin paneline güvenli erişim için bu URL'yi bookmark'layabilirsiniz:
          </p>
          <code className="bg-gray-100 px-3 py-1 rounded text-sm text-gray-800">
            {window.location.origin}/admin
          </code>
        </div>
      </div>
    </div>
  );
}