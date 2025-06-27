import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import Header from "@/components/Header";
import AdminSidebar from "@/components/AdminSidebar";
import DashboardStats from "@/components/DashboardStats";
import ActivityFeed from "@/components/ActivityFeed";
import PropertyCard from "@/components/PropertyCard";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Filter, Download, Users, Building, ChartLine, Clock, CheckCircle, UserPlus, BarChart, Settings } from "lucide-react";
import type { PropertyWithDetails } from "@shared/schema";

export default function Dashboard() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const { toast } = useToast();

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

  const { data: featuredProperties } = useQuery({
    queryKey: ["/api/properties", { featured: true, limit: 3 }],
    enabled: isAuthenticated,
  });

  if (isLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  const isAdmin = user?.role === 'admin';

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex">
        {isAdmin && <AdminSidebar />}
        
        <main className={`flex-1 overflow-auto ${isAdmin ? '' : 'ml-0'}`}>
          {/* Dashboard Stats Section */}
          {isAdmin && <DashboardStats />}
          
          <div className="p-6">
            <div className="max-w-7xl mx-auto">
              {/* Quick Actions */}
              <div className="mb-8">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Hızlı İşlemler</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  <Button
                    variant="outline"
                    className="h-auto p-4 flex flex-col items-center space-y-2 hover:shadow-md transition-shadow"
                  >
                    <Plus className="h-6 w-6 text-primary" />
                    <div className="text-center">
                      <p className="font-medium text-gray-900">Yeni İlan</p>
                      <p className="text-sm text-gray-500">İlan ekle</p>
                    </div>
                  </Button>
                  
                  {isAdmin && (
                    <>
                      <Button
                        variant="outline"
                        className="h-auto p-4 flex flex-col items-center space-y-2 hover:shadow-md transition-shadow"
                      >
                        <UserPlus className="h-6 w-6 text-secondary" />
                        <div className="text-center">
                          <p className="font-medium text-gray-900">Kullanıcı Ekle</p>
                          <p className="text-sm text-gray-500">Yeni hesap</p>
                        </div>
                      </Button>
                      
                      <Button
                        variant="outline"
                        className="h-auto p-4 flex flex-col items-center space-y-2 hover:shadow-md transition-shadow"
                      >
                        <CheckCircle className="h-6 w-6 text-green-500" />
                        <div className="text-center">
                          <p className="font-medium text-gray-900">İlan Onayla</p>
                          <p className="text-sm text-gray-500">Bekliyor</p>
                        </div>
                      </Button>
                      
                      <Button
                        variant="outline"
                        className="h-auto p-4 flex flex-col items-center space-y-2 hover:shadow-md transition-shadow"
                      >
                        <BarChart className="h-6 w-6 text-accent" />
                        <div className="text-center">
                          <p className="font-medium text-gray-900">Raporlar</p>
                          <p className="text-sm text-gray-500">Analiz görüntüle</p>
                        </div>
                      </Button>
                      
                      <Button
                        variant="outline"
                        className="h-auto p-4 flex flex-col items-center space-y-2 hover:shadow-md transition-shadow"
                      >
                        <Settings className="h-6 w-6 text-neutral" />
                        <div className="text-center">
                          <p className="font-medium text-gray-900">Ayarlar</p>
                          <p className="text-sm text-gray-500">Sistem yapılandır</p>
                        </div>
                      </Button>
                    </>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Recent Properties or User's Properties */}
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle>
                          {isAdmin ? 'Son İlanlar' : 'İlanlarım'}
                        </CardTitle>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">
                            <Filter className="h-4 w-4 mr-2" />
                            Filtrele
                          </Button>
                          <Button size="sm" variant="outline">
                            <Download className="h-4 w-4 mr-2" />
                            Dışa Aktar
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {featuredProperties?.properties?.length > 0 ? (
                        <div className="space-y-4">
                          {featuredProperties.properties.slice(0, 3).map((property: PropertyWithDetails) => (
                            <PropertyCard key={property.id} property={property} compact />
                          ))}
                        </div>
                      ) : (
                        <div className="text-center py-8">
                          <Building className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                          <p className="text-gray-500">Henüz ilan bulunmuyor</p>
                          <Button className="mt-4">
                            <Plus className="h-4 w-4 mr-2" />
                            İlk İlanınızı Ekleyin
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  {isAdmin && <ActivityFeed />}
                  
                  {/* User Stats or Personal Stats */}
                  <Card>
                    <CardHeader>
                      <CardTitle>
                        {isAdmin ? 'Sistem İstatistikleri' : 'İstatistiklerim'}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {isAdmin ? (
                        <>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Toplam Ziyaret</span>
                            <span className="font-semibold text-gray-900">24,567</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Aktif Oturum</span>
                            <span className="font-semibold text-gray-900">1,245</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Yeni Kayıt (Bu Ay)</span>
                            <span className="font-semibold text-gray-900">156</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Server Yükü</span>
                            <span className="font-semibold text-green-600">23%</span>
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Aktif İlanlar</span>
                            <span className="font-semibold text-gray-900">3</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Toplam Görüntüleme</span>
                            <span className="font-semibold text-gray-900">1,247</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Bu Ay Görüntüleme</span>
                            <span className="font-semibold text-gray-900">342</span>
                          </div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-600">Favori Sayısı</span>
                            <span className="font-semibold text-green-600">18</span>
                          </div>
                        </>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Featured Properties Section */}
              {featuredProperties?.properties?.length > 0 && (
                <div className="mt-12">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">Öne Çıkan İlanlar</h2>
                      <p className="text-gray-600">Ana sayfada görüntülenen özel seçilmiş ilanlar</p>
                    </div>
                    {isAdmin && (
                      <Button>
                        <Plus className="h-4 w-4 mr-2" />
                        Öne Çıkar
                      </Button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {featuredProperties.properties.map((property: PropertyWithDetails) => (
                      <PropertyCard key={property.id} property={property} featured />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
