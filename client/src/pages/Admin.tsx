import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Settings, LogOut, Users, Home, Mail } from "lucide-react";
import AdminLogin from "./AdminLogin";
import AdminMessages from "./AdminMessages";

export default function Admin() {
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [currentView, setCurrentView] = useState<'dashboard' | 'messages'>('dashboard');

  useEffect(() => {
    // Admin login kontrolü
    const adminLoggedIn = localStorage.getItem("adminLoggedIn");
    const loginTime = localStorage.getItem("adminLoginTime");
    
    if (adminLoggedIn === "true" && loginTime) {
      // 24 saat sonra oturum süresi dolsun
      const now = Date.now();
      const loginTimestamp = parseInt(loginTime);
      const sessionDuration = 24 * 60 * 60 * 1000; // 24 saat
      
      if (now - loginTimestamp < sessionDuration) {
        setIsAdminLoggedIn(true);
      } else {
        // Oturum süresi dolmuş, temizle
        localStorage.removeItem("adminLoggedIn");
        localStorage.removeItem("adminLoginTime");
      }
    }
    
    setIsLoading(false);
  }, []);

  const handleLogin = () => {
    setIsAdminLoggedIn(true);
  };

  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    localStorage.removeItem("adminLoginTime");
    setIsAdminLoggedIn(false);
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

  if (!isAdminLoggedIn) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  if (currentView === 'messages') {
    return <AdminMessages onBack={() => setCurrentView('dashboard')} />;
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
            <Button 
              variant="ghost" 
              onClick={() => window.location.href = "/"}
              className="text-green-600 hover:text-green-700"
            >
              <Home className="h-4 w-4 mr-2" />
              Ana Sayfa
            </Button>
            <Button 
              variant="outline" 
              onClick={handleLogout}
              className="text-red-600 border-red-600 hover:bg-red-50"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Çıkış Yap
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Admin Yönetim Paneli</h1>
          <p className="text-gray-600">AraziSat platformunu yönetin</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {/* İlan Yönetimi */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Settings className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle className="text-xl">İlan Yönetimi</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600 mb-6">
                Emlak ilanlarını ekleyin, düzenleyin ve yönetin
              </p>
              <Button 
                className="w-full bg-green-600 hover:bg-green-700"
                onClick={() => window.location.href = "/admin/properties"}
              >
                İlanları Yönet
              </Button>
            </CardContent>
          </Card>

          {/* Gelen Mesajlar */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="h-8 w-8 text-orange-600" />
              </div>
              <CardTitle className="text-xl">Gelen Mesajlar</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600 mb-6">
                İletişim formundan gelen müşteri mesajlarını görüntüleyin
              </p>
              <Button 
                className="w-full bg-orange-600 hover:bg-orange-700"
                onClick={() => setCurrentView('messages')}
              >
                Mesajları Görüntüle
              </Button>
            </CardContent>
          </Card>

          {/* Kullanıcı Yönetimi */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle className="text-xl">Kullanıcı Yönetimi</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600 mb-6">
                Kullanıcıları görüntüleyin ve yönetin
              </p>
              <Button 
                className="w-full bg-blue-600 hover:bg-blue-700"
                onClick={() => window.location.href = "/admin/users"}
              >
                Kullanıcıları Yönet
              </Button>
            </CardContent>
          </Card>

          {/* Dashboard */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-purple-600" />
              </div>
              <CardTitle className="text-xl">Dashboard</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-gray-600 mb-6">
                Platform istatistiklerini ve aktivitelerini görüntüleyin
              </p>
              <Button 
                className="w-full bg-purple-600 hover:bg-purple-700"
                onClick={() => window.location.href = "/dashboard"}
              >
                Dashboard'a Git
              </Button>
            </CardContent>
          </Card>

          {/* Sistem Bilgileri */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <CardTitle className="text-xl">Sistem Bilgileri</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex justify-between">
                  <span>Platform:</span>
                  <span className="font-medium">AraziSat</span>
                </div>
                <div className="flex justify-between">
                  <span>Versiyon:</span>
                  <span className="font-medium">1.0.0</span>
                </div>
                <div className="flex justify-between">
                  <span>Son Güncelleme:</span>
                  <span className="font-medium">27 Haziran 2025</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Güvenlik Uyarısı */}
        <div className="mt-8 max-w-2xl mx-auto">
          <Card className="border-yellow-200 bg-yellow-50">
            <CardContent className="pt-6">
              <div className="flex items-start space-x-3">
                <Shield className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div>
                  <h3 className="font-medium text-yellow-800">Güvenlik Bilgisi</h3>
                  <p className="text-sm text-yellow-700 mt-1">
                    Admin paneline erişiminiz 24 saat boyunca geçerlidir. 
                    Güvenlik için işlemlerinizi tamamladıktan sonra çıkış yapın.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}