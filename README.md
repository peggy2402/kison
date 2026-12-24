# KISON SOFTWARE — Corporate & Project Portfolio Website

Website doanh nghiệp và portfolio dự án chính thức của **KISON SOFTWARE (KS)**, được xây dựng với **Next.js (App Router)**, **TypeScript**, **Tailwind CSS** và **Framer Motion**.

---

## Tính năng chính

- **Song ngữ VI / EN (Mặc định Tiếng Việt):** Chuyển đổi ngôn ngữ tức thì trên thanh điều hướng (`LanguageProvider` + từ điển tập trung tại `src/data/i18n.ts`).
- **Hệ thống nhận diện thương hiệu:** Bảng màu chuẩn `#2934BC` (Royal Blue) & `#FE741F` (Orange), logo chính thức tại `public/assets/images/logo.png` và ảnh Open Graph tại `public/assets/images/og-image.png`.
- **Portfolio hướng dữ liệu (Data-Driven):** Quản lý 10 dự án trong `src/data/projects.ts` với bộ lọc danh mục, tìm kiếm realtime và trang Case Study chi tiết (`/projects/[slug]`).
- **Kết nối Discord Webhook (`/contact`):** Form liên hệ có kiểm tra dữ liệu và gửi thông báo trực tiếp qua `DISCORD_CONTACT_URL`.
- **Hiệu ứng cuộn & Chuyển động:** `ScrollProgressBar`, hiệu ứng lấy nét Blur-to-Sharp, Hero parallax, hoạt ảnh trên các khung UI Preview và Sticky Preview Anchor ở trang chi tiết dự án.
- **Tối ưu SEO:** `sitemap.ts`, `robots.ts`, Open Graph metadata và dữ liệu có cấu trúc JSON-LD (`Organization`).

---

## Các tuyến đường (Routes)

- `/` — Trang chủ (9 phân khu)
- `/projects` — Danh mục dự án (bộ lọc danh mục & tìm kiếm)
- `/projects/[slug]` — Trang chi tiết Case Study cho từng dự án
- `/services` — Năng lực & Dịch vụ kỹ thuật
- `/about` — Câu chuyện thương hiệu, tầm nhìn, sứ mệnh & giá trị cốt lõi
- `/contact` — Biểu mẫu liên hệ & thông tin kết nối trực tiếp
- `/api/contact` — API tiếp nhận liên hệ và đẩy về Discord Webhook

---

## Công nghệ sử dụng

- **Framework:** Next.js 15 (App Router)
- **Ngôn ngữ:** TypeScript
- **Styling:** Tailwind CSS v4
- **Icons & Motion:** `lucide-react`, `framer-motion`
- **Fonts:** `Plus Jakarta Sans` & `JetBrains Mono`

---

## Cài đặt & Chạy dự án

### 1. Cài đặt dependencies
```bash
npm install
```

### 2. Cấu hình biến môi trường
Sao chép file `.env.example` thành `.env.local` (hoặc `.env`) và điền URL Discord Webhook:
```bash
cp .env.example .env.local
```
```env
DISCORD_CONTACT_URL=https://discord.com/api/webhooks/...
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### 3. Chạy môi trường phát triển
```bash
npm run dev
```
Mở [http://localhost:3000](http://localhost:3000) trên trình duyệt.

### 4. Kiểm tra & Build production
```bash
npx tsc --noEmit
npm run lint
npm run build
npm run start
```

---

## Cấu trúc thư mục

```text
├── .agents/                 # Rules & Skills nội bộ (bao gồm UI/UX Pro Max)
├── public/assets/images/    # Logo (logo.png) & Open Graph (og-image.png)
├── src/
│   ├── app/                 # Next.js App Router pages, API, sitemap, robots
│   ├── components/          # Layout, UI primitives, Home, Projects, Contact
│   ├── config/              # Cấu hình thông tin liên hệ & điều hướng (site.ts)
│   └── data/                # Dữ liệu dự án, dịch vụ & từ điển song ngữ VI/EN
├── .env.example
└── package.json
```

---

## Thông tin liên hệ KISON SOFTWARE

- **Email:** contact@kison.vn / tranvanchien24022003@gmail.com
- **Điện thoại:** 0862587229
- **Địa chỉ:** 294 Lĩnh Nam, Hoàng Mai, Hà Nội
- **Facebook:** https://www.facebook.com/kison.vn
- **YouTube:** https://www.youtube.com/@kison.official
