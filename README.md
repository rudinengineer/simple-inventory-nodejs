# Simple Inventory

Simple Inventory adalah aplikasi manajemen stok sederhana yang digunakan untuk mencatat, mengupdate, dan memantau daftar produk. Aplikasi ini dirancang ringan, mudah digunakan, serta dapat diintegrasikan dengan berbagai frontend maupun layanan lain.

## ✨ Fitur Utama

- Manage Produk
- Pencarian produk berdasarkan keyword
- Pagination data
- API berbasis Node.js
- Struktur kode yang mudah dikembangkan

---

## 📘 Docs Route (API Documentation)

### **Products**

| Method | Route                  | Deskripsi                         |
| ------ | ---------------------- | --------------------------------- |
| GET    | `/products`            | Mendapatkan semua produk          |
| GET    | `/products/categories` | Mendapatkan semua kategori produk |
| GET    | `/products/:id`        | Mendapatkan detail produk         |
| POST   | `/products`            | Menambahkan produk baru           |
| PUT    | `/products/:id`        | Mengupdate produk                 |

### Body (JSON) untuk Create/Update

```json
{
  "name": "Nama Produk",
  "price": 10000,
  "stock": 5,
  "category": "Kategori"
}
```

### **Transactions**

| Method | Route               | Deskripsi                      |
| ------ | ------------------- | ------------------------------ |
| GET    | `/transactions`     | Mendapatkan semua transaction  |
| GET    | `/transactions/:id` | Mendapatkan detail transaction |
| POST   | `/transactions`     | Menambahkan transaction baru   |

### Body (JSON) untuk Create/Update

```json
{
  "product_id": "ID Produk",
  "customer_id": "ID Customer",
  "type": "Type Transaction (sale,purchase)",
  "qty": "Quantity"
}
```

### **Customer**

| Method | Route        | Deskripsi                  |
| ------ | ------------ | -------------------------- |
| GET    | `/customers` | Mendapatkan semua customer |

### **Report**

| Method | Route                | Deskripsi                                                      |
| ------ | -------------------- | -------------------------------------------------------------- |
| GET    | `/reports/inventory` | Mendapatkan report total inventory berdasarkan harga dan stock |
| GET    | `/reports/low-stock` | Mendapatkan list produk low stock                              |

## 🛠 Cara Install & Jalankan

### 1. Clone Repository

```bash
git clone https://github.com/rudinengineer/simple-inventory-nodejs.git
cd simple-inventory-nodejs
npm install
node server.js
```

### 2. Clone Repository

Ubah Konfigurasi Database di file config/db.js

```bash
export const db = await mysql.createPool({
  host: "localhost",
  user: "root",
  password: "",
  database: "simple_inventory",
  waitForConnections: true,
});
```
