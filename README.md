# 🍽️ Restaurant Management System API

A RESTful API built with **Node.js** and **Express.js** for managing restaurant operations. This project was completed as part of the Backend Development Internship at **Apexcify Technologys**.

---

## 📋 **Features**

### ✅ Menu Management
- View all menu items
- Get item by ID
- Filter items by category
- Add new items (admin)

### ✅ Order Processing
- Place new orders with multiple items
- Automatic total calculation
- Order status tracking (preparing → ready → delivered)
- View order details

### ✅ Table Reservation
- View all tables
- Check available tables
- Reserve tables
- Cancel reservations

### ✅ Inventory Management
- View inventory items
- Track low stock alerts
- Update inventory quantities
- Auto-update inventory when orders placed

---

## 🛠️ **Tech Stack**

- **Runtime:** Node.js
- **Framework:** Express.js
- **Testing:** Thunder Client / Postman
- **Version Control:** Git & GitHub

---


---

## 🚀 **API Endpoints**

### 📌 Menu Routes
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/menu` | Get all menu items |
| GET | `/menu/:id` | Get specific item |
| GET | `/menu/category/:category` | Get items by category |
| POST | `/menu` | Add new item |

### 📌 Order Routes
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/orders` | Place new order |
| GET | `/orders` | Get all orders |
| GET | `/orders/:id` | Get order details |
| PATCH | `/orders/:id/status` | Update order status |

### 📌 Table Routes
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tables` | Get all tables |
| GET | `/tables/available` | Get available tables |
| POST | `/tables/reserve` | Reserve a table |
| POST | `/tables/cancel/:id` | Cancel reservation |

### 📌 Inventory Routes
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/inventory` | Get inventory |
| GET | `/inventory/low-stock` | Get low stock items |
| PUT | `/inventory/update/:id` | Update quantity |
| POST | `/inventory/use/:id` | Use inventory items |

---

## 🧪 **How to Test Locally**

1. **Clone the repository**
```bash
git clone https://github.com/inzajuttsandhu-ctrl/ApexcifyTechnologys_RestaurantManagement.git
cd ApexcifyTechnologys_RestaurantManagement

