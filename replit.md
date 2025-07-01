# Türkiye Arazi Emlak Platformu - Realify

## Genel Bakış

Realify, React, Express.js ve PostgreSQL ile inşa edilmiş modern bir Türk emlak platformudur. Uygulama, kullanıcı kimlik doğrulaması, emlak ilanları ve yönetim yetenekleri ile mülk yönetimini sağlar. Özellikle arazi ve arsa satışları için optimize edilmiştir. React frontend, Express backend ve Drizzle ORM veritabanı işlemleri ile tam yığın mimariye sahiptir.

## Sistem Mimarisi

### Frontend Mimarisi
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for client-side routing
- **UI Components**: Radix UI with shadcn/ui component library
- **Styling**: Tailwind CSS with Turkish design system (Teal/Green primary colors)
- **State Management**: TanStack React Query for server state
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite with custom configuration

### Backend Mimarisi
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript with ES modules
- **Database ORM**: Drizzle ORM with PostgreSQL
- **Authentication**: Replit Auth with OpenID Connect
- **Session Management**: Express sessions with PostgreSQL store
- **API Routes**: RESTful API with Turkish localization

### Veritabanı Mimarisi
- **Database**: PostgreSQL with Neon serverless
- **Schema Management**: Drizzle migrations
- **Connection**: Connection pooling with @neondatabase/serverless
- **Tables**: Users, properties, categories, images, favorites, activity logs, sessions

## Ana Bileşenler

### Kimlik Doğrulama Sistemi
- Replit Auth integration with OpenID Connect
- Session-based authentication with PostgreSQL storage
- Role-based access control (user, seller, admin)
- Turkish interface for login/logout flows

### Emlak Yönetimi
- CRUD operations for property listings
- Turkish property types (arsa, arazi, ev, daire) - **Land prioritized**
- Listing types (satılık, kiralık)
- Status management (pending, active, inactive, sold, rented)
- Featured property system for highlighting land properties
- Turkish cities integration

### Kullanıcı Yönetimi
- User profile management with Turkish localization
- Role assignment (user, seller, admin)
- Activity logging in Turkish
- Admin dashboard for complete platform oversight

### UI/UX Bileşenleri
- Turkish language interface throughout
- Responsive design optimized for Turkish market
- Teal/Green color scheme (primary: hsl(158, 64%, 52%))
- Turkish form validation and error messages
- Land/terrain focused property display

## Veri Akışı

1. **Authentication Flow**:
   - Turkish login interface via Replit Auth
   - User data stored with Turkish field names
   - Session management in Turkish

2. **Property Management Flow**:
   - Turkish property forms with land focus
   - Turkish city/district selection
   - Turkish validation messages
   - Real-time updates in Turkish

3. **Admin Operations Flow**:
   - Turkish admin interface
   - Complete control over users and properties
   - Turkish activity logging

## Platform Özellikleri

### Arazi/Arsa Odaklı
- Land properties prioritized in UI
- Specialized fields for land area, zoning
- Turkish land terminology
- Featured land listings on homepage

### Tam Kontrol Paneli
- User profile management (add/remove sections)
- Property advertisement control
- Admin controls for all profiles
- Turkish admin interface

### Türkçe Arayüz
- Complete Turkish localization
- Turkish property types and statuses
- Turkish cities and districts
- Turkish error messages and validations

## Son Değişiklikler

- June 27, 2025: Initial Turkish platform setup
- Database schema with Turkish property types implemented
- Turkish UI with teal/green theme applied
- Land-focused property management system created
- Admin panel with full control implemented
- Replit Auth integration completed
- Admin login ekranı oluşturuldu (/admin rotası)
- İlan yönetimi sayfası tamamlandı (/admin/properties)
- Veritabanına test ilanları eklendi
- PropertyDetail sayfasında düzenle butonu kaldırıldı
- Tam özellikli emlak düzenleme sistemi hazırlandı
- PropertyForm schema validation sorunları çözüldü
- Form submit işlemi tamamen çalışır durumda
- Landing sayfası Ayser BOZALAN branding ile güncellendi
- İletişim bilgileri ayserbozalan@gmail.com olarak değiştirildi
- Footer'da "Hazırlayan Aykut BOZALAN" eklendi
- Ana sayfa metni "Şahsımıza ait tapu araziler" olarak düzeltildi
- Admin paneli için güvenlik ekranı eklendi (kullanıcı: admin, şifre: 23142314)
- localStorage tabanlı admin oturum yönetimi (24 saat geçerli)
- AdminLogin bileşeni ile güvenli admin erişimi sağlandı
- June 29, 2025: Görsel yükleme sistemi tamamlandı
- Base64 ve URL tabanlı görsel ekleme özellikleri eklendi
- Express body parser limiti 50MB'a artırıldı
- Landing sayfası demo ilanları kaldırıldı, admin panelindeki gerçek ilanları gösteriyor
- Admin middleware sistemi ile API güvenliği sağlandı
- Görsel lightbox özelliği tamamen çalışır durumda
- Modal overlay sistemi ile görseller büyük gösteriliyor
- Ok tuşları ile görsel arası geçiş ve sayaç eklendi
- PropertyDetail sayfasında görsel tıklama sorunu çözüldü
- İletişim formu backend API'si eklendi
- Spam koruması ile 5 dakikada 3 istek limiti
- Admin panelinde "Gelen Mesajlar" yönetim sistemi tamamen çalışır durumda
- Müşteri mesajları activity log'da saklanıyor ve admin tarafından görüntülenebiliyor
- İletişim formu ile gelen mesajlar ayserbozalan@gmail.com adresine yönlendiriliyor
- Admin auth header sistemi ile güvenli mesaj yönetimi
- Müşteri iletişim bilgileri ve mesaj içerikleri admin panelinden görüntülenebiliyor
- Telefon ve email ile direkt iletişim butonları eklendi
- July 01, 2025: Arazi Detayları statik bölümü kaldırıldı
- Admin panelindeki özellikler dinamik olarak PropertyDetail sayfasında gösteriliyor
- PropertyForm'da arazi özelliklerine özel amenities seçenekleri eklendi (İmar durumu, tapu durumu, altyapı)
- PropertyDetail sayfasında İletişim Formu en alta taşındı
- Hızlı Bilgiler bölümü üstte konumlandırıldı
- Landing sayfasında telefon numarası "0 530 118 5293" olarak güncellendi
- Email butonuna emoji ve bg-transparent eklenerek görünürlük artırıldı
- Ana sayfa başlığı "Yatırım Getirisi Yüksek Araziler İçin Bizimle İrtibata Geçin" olarak değiştirildi
- Ana sayfa açıklaması "Şahsımıza ait tapulu araziler için ilanlarımız aşağıdadır" olarak sadeleştirildi

## Kullanıcı Tercihleri

- **Language**: Turkish interface preferred
- **Focus**: Land estate (arazi/arsa) prioritized over houses
- **Control**: Full admin control over users and advertisements
- **Communication**: Simple, everyday language