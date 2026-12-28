# BornCode — ชุดโลโก้และแนวทางการใช้

ตรา A1 / BornCode สามชั้นจับคู่กับ Comfortaa 600 แบบ A
ใช้ [DESIGN.md กลาง](https://borncode.app/DESIGN.md) จาก `public/DESIGN.md` ใน borncode-web
สร้างชุดนี้จาก repo เว็บด้วย `python scripts/brand.py --kit <path-to-borncode-logo>` แล้วตรวจไฟล์ตัวอย่างใน `skills/` ให้ตรงกัน

## โครงสร้างไฟล์

```
borncode-logo/
├── borncode-logo.svg          แบบซ้อน (เหมือน svg/borncode-stacked-color.svg)
├── DESIGN.md                  ลิงก์ไปสเปกกลาง
├── svg/                       ไฟล์เวกเตอร์ ใช้ทำเว็บ สไลด์ งานดิจิทัล ส่งดีไซเนอร์
├── png/512 | 1024 | 2048/     PNG พื้นโปร่งใส กว้าง 512 / 1024 / 2048 px
├── web/                       favicon, ไอคอนแอป, site.webmanifest, favicon-1080/1920 สำหรับรูปโปรไฟล์เพจ
└── social/                    รูปแชร์ลิงก์ (OG) และรูปโปรไฟล์
```

## รูปแบบโลโก้

| ชื่อไฟล์ | ลักษณะ | ใช้เมื่อ |
|---|---|---|
| `borncode-stacked-*` | สามเหลี่ยมบน ตัวอักษรล่าง | โลโก้หลัก หน้าปก โปสเตอร์ นามบัตร |
| `borncode-horizontal-*` | สามเหลี่ยมซ้าย ตัวอักษรขวา | แถบเมนูเว็บไซต์ หัวกระดาษ อีเมล |
| `borncode-mark-*` | สามเหลี่ยมอย่างเดียว | ไอคอน รูปโปรไฟล์ ลายน้ำ |
| `borncode-wordmark-*` | ตัวอักษรอย่างเดียว | พื้นที่แคบ หรือมีสามเหลี่ยมอยู่แล้วในหน้า |

| สี | ใช้เมื่อ |
|---|---|
| `color` | ตราสี ตัวอักษรน้ำเงิน บนพื้นอ่อน |
| `color-dark` | ตราสี ตัวอักษรขาว บนพื้นเข้ม (แบบแนวนอนและแบบซ้อน) |
| `mono` | สีน้ำเงินล้วน |
| `white` | ขาวล้วนบนพื้นเข้ม |
| `black` | ดำล้วนบนพื้นอ่อน |

## สี

| ส่วน | HEX | RGB |
|---|---|---|
| ตัวอักษร / สีหลักของแบรนด์ | `#2D4799` | 45, 71, 153 |
| สามเหลี่ยม ชั้น 1 (บนสุด) | `#62A5DF` | 98, 165, 223 |
| สามเหลี่ยม ชั้น 2 | `#4F87CE` | 79, 135, 206 |
| สามเหลี่ยม ชั้น 3 | `#314BA3` | 49, 75, 163 |
| พื้นหลังสว่าง (ไอคอน, รูปแชร์ลิงก์) | `#F5F8FC` → `#D9E2EE` | 245, 248, 252 → 217, 226, 238 |
| พื้นหลังน้ำเงิน (รูปโปรไฟล์ `*-blue`) | `#4F87CE` → `#314BA3` | 79, 135, 206 → 49, 75, 163 |

## ฟอนต์

**Comfortaa SemiBold (600)** — [Google Fonts](https://fonts.google.com/specimen/Comfortaa) ใช้ฟรีเชิงพาณิชย์ (SIL Open Font License)

ตัวอักษรในไฟล์โลโก้แปลงเป็นเส้นแล้ว ไม่ต้องติดตั้งฟอนต์ ถ้าจะใช้ Comfortaa กับข้อความบนเว็บ:

```html
<link href="https://fonts.googleapis.com/css2?family=Comfortaa:wght@300..700&display=swap" rel="stylesheet">
```

## ระยะปลอดภัยและขนาดเล็กสุด

- **ระยะปลอดภัย:** เว้นที่ว่างรอบโลโก้อย่างน้อยเท่าความสูงตัว **B** ห้ามมีข้อความหรือภาพอื่นเข้ามาในระยะนี้
- **ขนาดเล็กสุด (จอ):** stacked กว้าง 120 px · horizontal กว้าง 96 px · mark กว้าง 16 px
- **ขนาดเล็กสุด (พิมพ์):** stacked กว้าง 25 มม. · horizontal กว้าง 30 มม.

## ห้ามทำ

- ยืด บีบ หรือหมุนโลโก้
- เปลี่ยนสีชั้นของสามเหลี่ยม หรือเปลี่ยนฟอนต์
- ใส่เงา ขอบ หรือเอฟเฟกต์เพิ่มจากที่มีในไฟล์
- วางตัวอักษรน้ำเงินบนพื้นเข้ม (ใช้ `color-dark` หรือ `white`)

## ติดตั้งบนเว็บไซต์

คัดลอกไฟล์ใน `web/` (ยกเว้น `favicon-1080.png` / `favicon-1920.png` ที่มีไว้ทำรูปโปรไฟล์เพจ) และ `social/og-image-1200x630.png` ไปไว้ที่ root ของเว็บ แล้วใส่ใน `<head>` (เปลี่ยน `YOUR-DOMAIN` เป็นโดเมนจริง):

```html
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#314BA3">
<meta property="og:image" content="https://YOUR-DOMAIN/og-image-1200x630.png">
```

โลโก้บนแถบเมนู (คัดลอก `svg/borncode-horizontal-color.svg` ไปไว้ที่ root ของเว็บ):

```html
<img src="/borncode-horizontal-color.svg" alt="BornCode" height="40">
```

## โซเชียล

- `social/og-image-1200x630.png` — รูปที่ขึ้นตอนแชร์ลิงก์ (Facebook, LINE, X, LinkedIn) พื้นฟ้าขาวอ่อน
- `social/profile-stacked-transparent-1024.png` — รูปโปรไฟล์พื้นโปร่งใส สามเหลี่ยม + ชื่อ BornCode (ใช้บนพื้นสว่าง)
- `social/profile-stacked-blue-1024.png` — ตราสีกับชื่อ BornCode สีขาวบนพื้นน้ำเงิน
- `social/profile-transparent-1024.png` — รูปโปรไฟล์พื้นโปร่งใส สามเหลี่ยมอย่างเดียว (ใช้บนพื้นสว่าง)
- `social/profile-blue-1024.png` — ตราสีบนพื้นน้ำเงิน

รูปโปรไฟล์เว้นขอบไว้แล้ว ตัดเป็นวงกลมได้โดยสามเหลี่ยมไม่โดนตัด

## สำหรับ dev: ใช้เป็นแบบอ้างอิง (design reference)

- **ที่ต้องอ่าน:** [DESIGN.md กลาง](https://borncode.app/DESIGN.md) มีพิกัดตรา สี และวิธีนำไปใช้
- **ภาพอ้างอิงสไตล์ (แผงแก้วบนพื้นเทาฟ้า):** ไม่ได้แปะไว้ใน repo เพราะเป็นภาพจากภายนอก (เหมือนภาพสต็อก) ยังไม่ทราบสิทธิ์การใช้ซ้ำและเผยแพร่ ถ้า dev อยากเห็นภาพ ให้เก็บแยกไว้ในเอกสารภายในของทีม หรือใช้ภาพที่ทีมสร้างเอง
- **หน้าแดชบอร์ด:** ตัวอย่าง `skills/borncode-rebrand/assets/examples/dashboard-formal.html` และ CSS ใน `skills/borncode-rebrand/assets/css/borncode-dashboard.css`
- **ถ้า dev ต้องการตัวอย่างหน้าตา:** ใช้ไฟล์ในโฟลเดอร์ `png/` กับ `social/` ที่สร้างเองอยู่แล้ว เป็นภาพอ้างอิงที่ใช้ซ้ำได้
