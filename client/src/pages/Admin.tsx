import { useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Lock, Settings, LogOut } from "lucide-react";

export default function Admin() {
  const { toast } = useToast();
  const { isAuthenticated, isLoading, user } = useAuth();

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      toast({
        title: "Yetkisiz Erişim",
        description: "Admin paneline erişmek için giriş yapmanız gerekiyor...",
        variant: "destructive",
      });
      setTimeout(() => {
        window.location.href = "/api/login";
      }, 1500);
      return;
    }
  }, [isAuthenticated, isLoading, toast]);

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

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Shield className="h-16 w-16 text-red-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-gray-800 mb-2">Yetkisiz Erişim</h1>
          <p className="text-gray-600 mb-4">Admin paneline erişim için giriş yapmanız gerekiyor.</p>
          <Button onClick={() => window.location.href = "/api/login"}>
            Giriş Yap
          </Button>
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

        {/* Admin Actions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={handleDashboard}>
            <CardHeader className="text-center">
              <Settings className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <CardTitle>Ana Dashboard</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-center text-sm">
                Emlak yönetimi ve genel kontrol paneli
              </p>
              <Button className="w-full mt-4 bg-green-600 hover:bg-green-700">
                Dashboard'a Git
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <Shield className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <CardTitle>Güvenlik Ayarları</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-center text-sm">
                Platform güvenliği ve erişim kontrolü
              </p>
              <Button className="w-full mt-4" variant="outline">
                Yakında
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader className="text-center">
              <Lock className="h-12 w-12 text-purple-600 mx-auto mb-4" />
              <CardTitle>Sistem Ayarları</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 text-center text-sm">
                Platform konfigürasyonu ve ayarlar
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