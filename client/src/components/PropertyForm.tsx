import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

import { insertPropertySchema } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { MapPin, Upload, X, Plus } from "lucide-react";
import { PropertyTypes, ListingTypes, Cities } from "@/types";
import type { InsertProperty, PropertyWithDetails } from "@shared/schema";
import { z } from "zod";

const propertyFormSchema = z.object({
  title: z.string().min(1, "Başlık gerekli"),
  description: z.string().optional(),
  price: z.string().min(1, "Fiyat gerekli"),
  address: z.string().min(1, "Adres gerekli"),
  city: z.string().min(1, "Şehir gerekli"),
  district: z.string().optional(),
  area: z.string().optional(),
  propertyType: z.string().min(1, "Emlak tipi gerekli"),
  listingType: z.string().min(1, "İlan tipi gerekli"),
  bedrooms: z.number().optional(),
  bathrooms: z.number().optional(),
  categoryId: z.number().optional(),
  amenities: z.array(z.string()).optional(),
  images: z.array(z.string()).optional(),
  coordinates: z.object({
    lat: z.number(),
    lng: z.number(),
  }).optional(),
});

type PropertyFormData = z.infer<typeof propertyFormSchema>;

interface PropertyFormProps {
  property?: PropertyWithDetails;
  onSuccess?: () => void;
}

const commonAmenities = [
  // İmar ve Tapu Durumu
  "Konut İmarlı",
  "Ticari İmarlı", 
  "Sanayi İmarlı",
  "Tarımsal İmarlı",
  "Temiz Tapu",
  "Müstakil Tapu",
  "Hisseli Tapu",
  "Kat Mülkiyeti",
  
  // Altyapı
  "Elektrik Altyapısı",
  "Su Altyapısı",
  "Doğalgaz Altyapısı",
  "Kanalizasyon Altyapısı",
  "Telefon Altyapısı",
  "İnternet Altyapısı",
  "Yol Altyapısı",
  
  // Arazi Özellikleri
  "Düz Arazi",
  "Eğimli Arazi",
  "Meyilli Arazi",
  "Köşe Parselli",
  "Ana Cadde Üzeri",
  "Deniz Manzaralı",
  "Şehir Manzaralı",
  "Doğa Manzaralı",
  
  // Genel Özellikler
  "Güvenlik",
  "Otopark",
  "Bahçe",
  "Havuz",
  "Spor Salonu",
  "Klima",
  "Balkon",
  "Teras",
  "Şömine",
];

export default function PropertyForm({ property, onSuccess }: PropertyFormProps) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  console.log("PropertyForm rendering with property:", property);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>(
    property?.amenities as string[] || []
  );
  const [imageUrls, setImageUrls] = useState<string[]>(
    Array.isArray(property?.images) 
      ? property.images.map(img => typeof img === 'string' ? img : img.imageUrl || '') 
      : []
  );
  const [newImageUrl, setNewImageUrl] = useState("");
  const [uploadingImage, setUploadingImage] = useState(false);

  // Dosya yükleme fonksiyonu
  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Dosya tipi kontrolü
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Hata",
        description: "Lütfen sadece resim dosyası seçin.",
        variant: "destructive",
      });
      return;
    }

    // Dosya boyutu kontrolü (5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast({
        title: "Hata",
        description: "Dosya boyutu 5MB'dan küçük olmalıdır.",
        variant: "destructive",
      });
      return;
    }

    setUploadingImage(true);

    try {
      // Base64'e çevir
      const reader = new FileReader();
      reader.onload = () => {
        const base64String = reader.result as string;
        setImageUrls(prev => [...prev, base64String]);
        setUploadingImage(false);
        toast({
          title: "Başarılı",
          description: "Resim başarıyla yüklendi.",
        });
      };
      reader.readAsDataURL(file);
    } catch (error) {
      setUploadingImage(false);
      toast({
        title: "Hata",
        description: "Resim yüklenirken bir hata oluştu.",
        variant: "destructive",
      });
    }
  };

  // URL ile resim ekleme
  const addImageUrl = () => {
    if (!newImageUrl.trim()) return;
    
    // Basit URL validasyonu
    try {
      new URL(newImageUrl);
      setImageUrls(prev => [...prev, newImageUrl]);
      setNewImageUrl("");
      toast({
        title: "Başarılı",
        description: "Resim URL'si eklendi.",
      });
    } catch {
      toast({
        title: "Hata",
        description: "Geçerli bir URL girin.",
        variant: "destructive",
      });
    }
  };

  // Resim silme
  const removeImage = (index: number) => {
    setImageUrls(prev => prev.filter((_, i) => i !== index));
  };

  const { data: categories } = useQuery({
    queryKey: ["/api/categories"],
  });

  const form = useForm<PropertyFormData>({
    resolver: zodResolver(propertyFormSchema),
    defaultValues: {
      title: property?.title || "",
      description: property?.description || "",
      price: property?.price ? parseFloat(property.price).toString() : "",
      address: property?.address || "",
      city: property?.city || "",
      district: property?.district || "",
      bedrooms: property?.bedrooms || undefined,
      bathrooms: property?.bathrooms || undefined,
      area: property?.area ? parseFloat(property.area).toString() : "",
      propertyType: property?.propertyType || "",
      listingType: property?.listingType || "",
      categoryId: property?.categoryId || undefined,
      amenities: (property?.amenities as string[]) || [],
      images: property?.images?.map(img => img.imageUrl) || [],
      coordinates: property?.coordinates ? {
        lat: (property.coordinates as any).lat,
        lng: (property.coordinates as any).lng
      } : undefined,
    },
  });

  const createMutation = useMutation({
    mutationFn: async (data: PropertyFormData) => {
      const propertyData = {
        title: data.title,
        description: data.description || "",
        price: data.price,
        address: data.address,
        city: data.city,
        district: data.district || "",
        area: data.area || "0",
        propertyType: data.propertyType,
        listingType: data.listingType,
        bedrooms: data.bedrooms || null,
        bathrooms: data.bathrooms || null,
        amenities: selectedAmenities,
        coordinates: data.coordinates || null,
        featured: false,
        status: "active",
      };
      await apiRequest('POST', '/api/properties', propertyData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/properties"] });
      toast({
        title: "Başarılı",
        description: "İlan başarıyla oluşturuldu.",
      });
      onSuccess?.();
    },
    onError: (error) => {
      console.error("Create property error:", error);
      toast({
        title: "Hata",
        description: "İlan oluşturulurken bir hata oluştu.",
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (data: PropertyFormData) => {
      const propertyData = {
        ...data,
        amenities: selectedAmenities,
        images: imageUrls,
      };
      await apiRequest('PUT', `/api/properties/${property?.id}`, propertyData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/properties"] });
      toast({
        title: "Başarılı",
        description: "İlan başarıyla güncellendi.",
      });
      onSuccess?.();
    },
    onError: (error) => {
      console.error("Update property error:", error);
      toast({
        title: "Hata",
        description: "İlan güncellenirken bir hata oluştu.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: PropertyFormData) => {
    console.log("Form submitted with data:", data);
    console.log("Form errors:", form.formState.errors);
    
    if (property) {
      updateMutation.mutate(data);
    } else {
      createMutation.mutate(data);
    }
  };

  const addAmenity = (amenity: string) => {
    if (!selectedAmenities.includes(amenity)) {
      setSelectedAmenities([...selectedAmenities, amenity]);
    }
  };

  const removeAmenity = (amenity: string) => {
    setSelectedAmenities(selectedAmenities.filter(a => a !== amenity));
  };

  // Add image from URL function
  const addImage = () => {
    addImageUrl();
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <Tabs defaultValue="basic" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="basic">Temel Bilgiler</TabsTrigger>
            <TabsTrigger value="details">Detaylar</TabsTrigger>
            <TabsTrigger value="amenities">Özellikler</TabsTrigger>
            <TabsTrigger value="images">Görseller</TabsTrigger>
          </TabsList>

          <TabsContent value="basic" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Temel Bilgiler</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>İlan Başlığı *</FormLabel>
                      <FormControl>
                        <Input placeholder="Örn: Deniz Manzaralı Lüks Villa" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Açıklama</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="İlan hakkında detaylı açıklama yazın..."
                          rows={4}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="propertyType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Emlak Tipi *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Emlak tipini seçin" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {Object.entries(PropertyTypes).map(([key, label]) => (
                              <SelectItem key={key} value={key}>{label}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="listingType"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>İlan Tipi *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="İlan tipini seçin" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {Object.entries(ListingTypes).map(([key, label]) => (
                              <SelectItem key={key} value={key}>{label}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={form.control}
                  name="price"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Fiyat (₺) *</FormLabel>
                      <FormControl>
                        <Input 
                          type="number" 
                          placeholder="Örn: 2500000" 
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />


              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="details" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Konum ve Detaylar</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <FormField
                  control={form.control}
                  name="address"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Adres *</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tam adres bilgisini girin..."
                          rows={2}
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="city"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Şehir *</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Şehir seçin" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            {Cities.map((city) => (
                              <SelectItem key={city} value={city}>{city}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="district"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>İlçe</FormLabel>
                        <FormControl>
                          <Input placeholder="Örn: Beşiktaş" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <Separator />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <FormField
                    control={form.control}
                    name="bedrooms"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Yatak Odası</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="Oda sayısı"
                            {...field}
                            onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="bathrooms"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Banyo</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="Banyo sayısı"
                            {...field}
                            onChange={(e) => field.onChange(e.target.value ? parseInt(e.target.value) : undefined)}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="area"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Alan (m²)</FormLabel>
                        <FormControl>
                          <Input 
                            type="number" 
                            placeholder="Metrekare"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="amenities" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Özellikler</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-medium">Seçilen Özellikler</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedAmenities.map((amenity) => (
                      <Badge key={amenity} variant="default" className="flex items-center space-x-1">
                        <span>{amenity}</span>
                        <button
                          type="button"
                          onClick={() => removeAmenity(amenity)}
                          className="ml-1 hover:text-red-300"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <h4 className="font-medium">Mevcut Özellikler</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
                    {commonAmenities.map((amenity) => (
                      <Button
                        key={amenity}
                        type="button"
                        variant={selectedAmenities.includes(amenity) ? "default" : "outline"}
                        size="sm"
                        onClick={() => addAmenity(amenity)}
                        disabled={selectedAmenities.includes(amenity)}
                        className="justify-start"
                      >
                        {selectedAmenities.includes(amenity) ? (
                          <X className="h-3 w-3 mr-1" />
                        ) : (
                          <Plus className="h-3 w-3 mr-1" />
                        )}
                        {amenity}
                      </Button>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="images" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Görseller</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <h4 className="font-medium">Dosya Yükle</h4>
                  <div className="flex items-center space-x-2">
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-violet-50 file:text-violet-700 hover:file:bg-violet-100"
                      disabled={uploadingImage}
                    />
                    {uploadingImage && (
                      <div className="text-sm text-gray-600">Yükleniyor...</div>
                    )}
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <h4 className="font-medium">Görsel URL'si Ekle</h4>
                  <div className="flex space-x-2">
                    <Input
                      placeholder="https://example.com/image.jpg"
                      value={newImageUrl}
                      onChange={(e) => setNewImageUrl(e.target.value)}
                    />
                    <Button type="button" onClick={addImage}>
                      <Plus className="h-4 w-4 mr-2" />
                      Ekle
                    </Button>
                  </div>
                </div>

                <Separator />

                <div className="space-y-2">
                  <h4 className="font-medium">Eklenen Görseller ({imageUrls.length})</h4>
                  {imageUrls.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {imageUrls.map((url, index) => (
                        <div key={index} className="relative group">
                          <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                            <img
                              src={url}
                              alt={`Görsel ${index + 1}`}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                target.style.display = 'none';
                              }}
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => removeImage(index)}
                            className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="h-3 w-3" />
                          </button>
                          {index === 0 && (
                            <Badge className="absolute bottom-2 left-2 bg-primary">
                              Ana Görsel
                            </Badge>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <Upload className="h-12 w-12 mx-auto mb-2 text-gray-400" />
                      <p>Henüz görsel eklenmedi</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end space-x-4 pt-6 border-t">
          <Button type="button" variant="outline" onClick={onSuccess}>
            İptal
          </Button>
          <Button 
            type="submit" 
            disabled={isPending}
            onClick={() => {
              console.log("Submit button clicked");
              console.log("Form state:", form.formState);
              console.log("Form values:", form.getValues());
            }}
          >
            {isPending ? (
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                <span>Kaydediliyor...</span>
              </div>
            ) : (
              <span>{property ? 'Güncelle' : 'Oluştur'}</span>
            )}
          </Button>
        </div>
      </form>
    </Form>
  );
}
