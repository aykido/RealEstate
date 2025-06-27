import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Building, Users, ChartLine, Clock, Download, Plus } from "lucide-react";
import type { DashboardStats as DashboardStatsType } from "@/types";

export default function DashboardStats() {
  const { data: stats, isLoading } = useQuery<DashboardStatsType>({
    queryKey: ["/api/dashboard/stats"],
  });

  if (isLoading) {
    return (
      <div className="p-6 gradient-primary text-white">
        <div className="max-w-7xl mx-auto">
          <div className="animate-pulse">
            <div className="h-8 bg-white/20 rounded w-48 mb-2"></div>
            <div className="h-4 bg-white/20 rounded w-64 mb-6"></div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                  <div className="h-4 bg-white/20 rounded w-24 mb-2"></div>
                  <div className="h-8 bg-white/20 rounded w-16 mb-2"></div>
                  <div className="h-3 bg-white/20 rounded w-20"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const statCards = [
    {
      title: "Toplam İlan",
      value: stats?.totalProperties || 0,
      change: "+12% bu ay",
      icon: Building,
    },
    {
      title: "Aktif Kullanıcı",
      value: stats?.activeUsers || 0,
      change: "+8% bu ay",
      icon: Users,
    },
    {
      title: "Aylık Gelir",
      value: `₺${(stats?.monthlyRevenue || 0).toLocaleString('tr-TR')}`,
      change: "+18% bu ay",
      icon: ChartLine,
    },
    {
      title: "Bekleyen Onay",
      value: stats?.pendingProperties || 0,
      change: "İnceleme bekliyor",
      icon: Clock,
    },
  ];

  return (
    <div className="p-6 gradient-primary text-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-primary-light">Realify Yönetim Paneli - Hoş Geldiniz</p>
          </div>
          <div className="flex space-x-3">
            <Button variant="ghost" className="bg-white/20 hover:bg-white/30 text-white">
              <Download className="h-4 w-4 mr-2" />
              Rapor İndir
            </Button>
            <Button className="bg-white text-primary hover:bg-gray-100">
              <Plus className="h-4 w-4 mr-2" />
              Yeni İlan
            </Button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="bg-white/10 backdrop-blur-sm border-white/20">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white/80 text-sm font-medium">{stat.title}</p>
                      <p className="text-3xl font-bold text-white">{stat.value}</p>
                      <p className="text-white/80 text-sm">{stat.change}</p>
                    </div>
                    <Icon className="h-8 w-8 text-white/80" />
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
