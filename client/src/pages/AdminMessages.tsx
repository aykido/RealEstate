import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Mail, Phone, User, Calendar, MapPin } from "lucide-react";

interface ContactMessage {
  id: number;
  action: string;
  entityType: string;
  entityId: string;
  details: {
    name: string;
    phone: string;
    email: string;
    message: string;
    propertyTitle: string;
    ip: string;
  };
  createdAt: string;
}

interface AdminMessagesProps {
  onBack: () => void;
}

export default function AdminMessages({ onBack }: AdminMessagesProps) {
  const [selectedMessage, setSelectedMessage] = useState<ContactMessage | null>(null);

  const { data: activities, isLoading } = useQuery({
    queryKey: ['/api/activities'],
    queryFn: async () => {
      const response = await fetch('/api/activities', {
        headers: {
          'x-admin-auth': 'admin-session-active',
          'Content-Type': 'application/json'
        }
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch activities');
      }
      
      return response.json();
    },
    select: (data: any[]) => {
      console.log('All activities:', data);
      
      // Filter only contact form submissions
      const contactActivities = data.filter((activity: any) => {
        console.log('Activity:', activity);
        return activity.entityType === 'contact' && 
               activity.action === 'İletişim formu gönderildi';
      }).map((activity: any) => {
        let parsedDetails;
        try {
          parsedDetails = typeof activity.details === 'string' 
            ? JSON.parse(activity.details) 
            : activity.details;
        } catch (e) {
          console.error('Failed to parse details:', activity.details);
          parsedDetails = activity.details;
        }
        
        return {
          ...activity,
          details: parsedDetails
        };
      });
      
      console.log('Filtered contact activities:', contactActivities);
      return contactActivities;
    }
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('tr-TR');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Mesajlar yükleniyor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Admin Panel
            </Button>
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
                <Mail className="h-3 w-3 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-800">Gelen Mesajlar</span>
            </div>
          </div>
          <Badge variant="secondary">
            {activities?.length || 0} Mesaj
          </Badge>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {!activities || activities.length === 0 ? (
          <div className="text-center py-12">
            <Mail className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">Henüz mesaj yok</h3>
            <p className="text-gray-500">İletişim formundan gelen mesajlar burada görünecek.</p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-2 gap-6">
            {/* Messages List */}
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">
                Gelen Mesajlar ({activities.length})
              </h2>
              
              {activities.map((message: ContactMessage) => (
                <Card 
                  key={message.id} 
                  className={`cursor-pointer transition-all hover:shadow-md ${
                    selectedMessage?.id === message.id ? 'ring-2 ring-green-600' : ''
                  }`}
                  onClick={() => setSelectedMessage(message)}
                >
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4 text-green-600" />
                        <span className="font-medium text-gray-900">
                          {message.details.name}
                        </span>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {formatDate(message.createdAt)}
                      </Badge>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-sm text-gray-600 mb-2">
                      <Phone className="h-3 w-3" />
                      <span>{message.details.phone}</span>
                    </div>
                    
                    <div className="flex items-center space-x-2 text-sm text-gray-600 mb-3">
                      <Mail className="h-3 w-3" />
                      <span>{message.details.email}</span>
                    </div>

                    <p className="text-sm text-gray-800 line-clamp-2">
                      {message.details.message}
                    </p>
                    
                    {message.details.propertyTitle && (
                      <div className="mt-2 flex items-center space-x-1">
                        <MapPin className="h-3 w-3 text-gray-400" />
                        <span className="text-xs text-gray-500">
                          {message.details.propertyTitle}
                        </span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Message Detail */}
            <div className="lg:sticky lg:top-4">
              {selectedMessage ? (
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center space-x-2">
                      <User className="h-5 w-5 text-green-600" />
                      <span>Mesaj Detayı</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-700">Ad Soyad</label>
                      <p className="text-gray-900">{selectedMessage.details.name}</p>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-700">Telefon</label>
                      <p className="text-gray-900">{selectedMessage.details.phone}</p>
                    </div>

                    <div>
                      <label className="text-sm font-medium text-gray-700">E-posta</label>
                      <p className="text-gray-900">{selectedMessage.details.email}</p>
                    </div>

                    {selectedMessage.details.propertyTitle && (
                      <div>
                        <label className="text-sm font-medium text-gray-700">İlan</label>
                        <p className="text-gray-900">{selectedMessage.details.propertyTitle}</p>
                      </div>
                    )}

                    <Separator />

                    <div>
                      <label className="text-sm font-medium text-gray-700">Mesaj</label>
                      <div className="mt-1 p-3 bg-gray-50 rounded-lg">
                        <p className="text-gray-900 whitespace-pre-wrap">
                          {selectedMessage.details.message}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      <Calendar className="h-3 w-3" />
                      <span>Gönderim: {formatDate(selectedMessage.createdAt)}</span>
                    </div>

                    <div className="flex space-x-2 pt-4">
                      <Button 
                        className="flex-1 bg-green-600 hover:bg-green-700"
                        onClick={() => window.open(`tel:${selectedMessage.details.phone}`)}
                      >
                        <Phone className="h-4 w-4 mr-2" />
                        Ara
                      </Button>
                      <Button 
                        variant="outline" 
                        className="flex-1"
                        onClick={() => window.open(`mailto:${selectedMessage.details.email}`)}
                      >
                        <Mail className="h-4 w-4 mr-2" />
                        E-posta
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Card>
                  <CardContent className="p-8 text-center">
                    <Mail className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">
                      Detayları görmek için bir mesaj seçin
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}