<p align="right">
  <a href="./README.md">
    <img src="https://img.shields.io/badge/EN-English-64748B?style=for-the-badge" alt="English" />
  </a>
  <img src="https://img.shields.io/badge/TH-Thai-2563EB?style=for-the-badge" alt="ภาษาไทย" />
</p>

# IPPIN

API ดึงข้อมูลตำแหน่งและเครือข่ายของ IP Address ทำงานบน **Cloudflare Workers** ด้วย **Hono**

- **Live Demo:** `https://ippin.<your-subdomain>.workers.dev/api/get`

## Features

- ดึงข้อมูล IP และตำแหน่งของผู้เรียกเองจาก Cloudflare Edge (`request.cf`)
- รองรับการค้นหา IP อื่นผ่าน `/api/get/:ip` (ผ่าน `ipwho.is`)
- จำกัดอัตราการเรียกใช้งานด้วย Cloudflare Rate Limiting binding (`30 requests / 60s` ต่อ IP)

## API Usage

### 1. เช็ก IP ของตัวเอง
```bash
curl https://ippin.<your-subdomain>.workers.dev/api/get
```

### 2. เช็ก IP อื่น
```bash
curl https://ippin.<your-subdomain>.workers.dev/api/get/8.8.8.8
```

### ตัวอย่าง Response (`200 OK`)
```json
{
  "ip": "8.8.8.8",
  "country": "US",
  "city": "Mountain View",
  "continent": "NA",
  "region": "California",
  "regionCode": "CA",
  "timezone": "America/Los_Angeles",
  "longitude": -122.0838,
  "latitude": 37.386,
  "postalCode": "94035"
}
```

## Run Locally

```bash
git clone https://github.com/Boxzan594/ippin.git
cd ippin
npm install
npx wrangler dev
```

ทดสอบในเครื่องได้ที่:
- เช็ก IP ตัวเอง: `http://127.0.0.1:8787/api/get`
- เช็ก IP อื่น: `http://127.0.0.1:8787/api/get/8.8.8.8`

## Deploy

```bash
npx wrangler deploy
```
