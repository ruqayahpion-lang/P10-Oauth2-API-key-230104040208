# Praktikum 10  
## Implementasi API Key & OAuth 2.0 (JWT) pada REST API  
**Mata Kuliah:** Web Service Engineering  
**Nama:** Ruqayah  
**NIM:** 230104040208  
**Semester:** 5  

---

## 📌 Deskripsi Praktikum
Praktikum ini bertujuan untuk mengimplementasikan mekanisme **keamanan REST API** menggunakan dua pendekatan utama, yaitu:

1. **API Key** untuk akses **publik (read-only)**
2. **OAuth 2.0 (simulasi) menggunakan JWT** untuk akses **privat (CRUD)**

Sistem ini mensimulasikan skenario dunia nyata di mana:
- Aplikasi publik hanya boleh membaca data menggunakan API Key
- Pengguna terotentikasi (Admin/User) dapat mengakses endpoint privat menggunakan Bearer Token (JWT)

---

## 🧩 Teknologi yang Digunakan
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- dotenv
- Postman (pengujian API)

---

## 📂 Struktur Proyek
```

P10-Oauth2-API-key
├── controllers
│   ├── authController.js
│   └── productController.js
├── middleware
│   ├── validateApiKey.js
│   └── validateToken.js
├── models
│   ├── User.js
│   ├── Product.js
│   └── ApiKey.js
├── routes
│   ├── authRoutes.js
│   └── productRoutes.js
├── seeders
│   └── seed.js
├── utils
│   └── generateToken.js
├── server.js
├── .env
└── README.md

```

---

## 🔐 Skema Keamanan API

### 1️⃣ Akses Publik (API Key)
Digunakan untuk membaca data produk.

- Header yang digunakan:
```

x-api-key: PRACTICUM_API_KEY_A_1234567890

```

### 2️⃣ Akses Privat (JWT Bearer Token)
Digunakan untuk membuat, mengubah, dan menghapus produk.

- Header yang digunakan:
```

Authorization: Bearer <access_token>

```

---

## 🚀 Daftar Endpoint API

### 🔓 Endpoint Publik (API Key)

| Method | Endpoint | Deskripsi |
|------|--------|----------|
| GET | `/api/v1/products/public` | Menampilkan daftar produk (read-only) |

---

### 🔐 Endpoint Privat (JWT + RBAC)

| Method | Endpoint | Role |
|------|--------|------|
| POST | `/api/v1/products/private` | Admin |
| PUT | `/api/v1/products/private/:id` | Admin |
| DELETE | `/api/v1/products/private/:id` | Admin |

---

### 🔑 Endpoint Autentikasi

| Method | Endpoint | Deskripsi |
|------|--------|----------|
| POST | `/api/v1/auth/token` | Login & generate JWT |

---

## 🧪 Langkah Pengujian (Postman)

### ✅ 1. Pengujian API Key (Public)
- Method: `GET`
- URL:
```

[http://localhost:5000/api/v1/products/public](http://localhost:5000/api/v1/products/public)

```
- Header:
```

x-api-key: PRACTICUM_API_KEY_A_1234567890

```
- Expected Response:
```

200 OK

```

---

### ❌ 2. API Key Tidak Ada / Salah
- Expected Response:
```

401 Unauthorized

```

---

### ✅ 3. Login & Ambil Token
- Method: `POST`
- URL:
```

[http://localhost:5000/api/v1/auth/token](http://localhost:5000/api/v1/auth/token)

````
- Body (JSON):
```json
{
  "username": "admin",
  "password": "password123"
}
````

---

### ✅ 4. Akses Endpoint Privat (Admin)

* Header:

```
Authorization: Bearer <access_token>
```

* Expected Response:

```
201 Created / 200 OK
```

---

## 📊 Hasil Pengujian

* Endpoint publik berhasil diakses menggunakan API Key
* Endpoint privat hanya dapat diakses menggunakan JWT
* Role-based access control (RBAC) berjalan dengan baik
* Endpoint tanpa autentikasi menghasilkan error sesuai standar HTTP

---

## 📝 Kesimpulan

Melalui praktikum ini, telah berhasil diimplementasikan:

* Autentikasi API menggunakan API Key dan JWT
* Simulasi OAuth 2.0 Token Grant
* Middleware keamanan untuk akses publik dan privat
* Role-Based Access Control (RBAC)

Implementasi ini merepresentasikan praktik keamanan API yang umum digunakan pada sistem backend modern.

---
## Author

**Ruqayah**
Web Service Engineering – Praktikum 10
