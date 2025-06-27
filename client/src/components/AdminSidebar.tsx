import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAuth } from "@/hooks/useAuth";
import { ChartLine, Building, Users, UserCheck, BarChart, Edit, Settings, User } from "lucide-react";
import { useLocation } from "wouter";

export default function AdminSidebar() {
  const { user } = useAuth();
  const [location] = useLocation();

  const menuItems = [
    {
      href: "/",
      label: "Dashboard",
      icon: ChartLine,
      active: location === "/",
    },
    {
      href: "/properties",
      label: "İlan Yönetimi",
      icon: Building,
      active: location === "/properties",
      badge: "24",
    },
    {
      href: "/users",
      label: "Kullanıcı Yönetimi",
      icon: Users,
      active: location === "/users",
    },
    {
      href: "/agents",
      label: "Emlakçı Profilleri",
      icon: UserCheck,
      active: location === "/agents",
    },
    {
      href: "/analytics",
      label: "Analitik",
      icon: BarChart,
      active: location === "/analytics",
    },
    {
      href: "/content",
      label: "İçerik Yönetimi",
      icon: Edit,
      active: location === "/content",
    },
    {
      href: "/settings",
      label: "Ayarlar",
      icon: Settings,
      active: location === "/settings",
    },
  ];

  if (!user || user.role !== 'admin') return null;

  return (
    <aside className="w-64 bg-white shadow-sm border-r hidden lg:block">
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
            <Settings className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Admin Panel</h3>
            <p className="text-sm text-gray-500">Yönetim Paneli</p>
          </div>
        </div>
        
        <nav className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`flex items-center space-x-3 px-3 py-2 rounded-lg font-medium transition-colors ${
                  item.active
                    ? "text-primary bg-primary/10"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <Badge className="bg-primary text-white text-xs">
                    {item.badge}
                  </Badge>
                )}
              </a>
            );
          })}
        </nav>

        <div className="mt-8 pt-8 border-t border-gray-200">
          <div className="flex items-center space-x-3 px-3 py-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={user.profileImageUrl || ''} alt={`${user.firstName} ${user.lastName}`} />
              <AvatarFallback>
                <User className="h-4 w-4" />
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium text-gray-900 text-sm">
                {user.firstName} {user.lastName}
              </p>
              <p className="text-xs text-gray-500">Sistem Yöneticisi</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
