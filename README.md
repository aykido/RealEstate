# RealEstatePro Emlak Platformu

Bu proje, modern teknolojiler kullanılarak geliştirilmiş bir emlak listeleme ve yönetim platformudur.

## Teknolojiler

- **Ön Yüz (Frontend):** React, Vite, TailwindCSS
- **Arka Yüz (Backend):** Node.js, Express.js
- **Veritabanı:** PostgreSQL
- **ORM:** Drizzle ORM

## Kurulum Adımları

Projeyi yerel veya bir sunucu ortamında çalıştırmak için aşağıdaki adımları izleyin.

1.  **Projeyi Klonlayın:**
    ```bash
    git clone https://github.com/aykido/RealEstate.git
    cd RealEstate
    ```

2.  **Bağımlılıkları Yükleyin:**
    ```bash
    npm install
    ```

3.  **Ortam Değişkenlerini Ayarlayın:**
    `.env.example` dosyasını kopyalayarak `.env` adında yeni bir dosya oluşturun. Veritabanı bağlantı bilgileriniz (`DATABASE_URL`) ile bu dosyayı güncelleyin.
    ```bash
    cp .env.example .env
    nano .env
    ```

4.  **Veritabanı Şemasını Uygulayın:**
    ```bash
    npm run db:push
    ```

5.  **Projeyi Derleyin:**
    ```bash
    npm run build
    ```

6.  **Uygulamayı Başlatın:**
    ```bash
    npm run start
    ```
    Uygulama varsayılan olarak 5555 portunda çalışmaya başlayacaktır.

## Mevcut Betikler (Scripts)

- `npm run dev`: Geliştirme modunda sunucuyu başlatır.
- `npm run build`: Projeyi production için derler.
- `npm run start`: Derlenmiş projeyi çalıştırır.
