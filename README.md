# 🛍️ ShopEase — Online Shopping Platform

ShopEase is a Django-based e-commerce web application designed to provide users with a simple and convenient online shopping experience.

The platform allows customers to explore products, manage their shopping carts, create wishlists, and place orders through an organized interface.

## ✨ Features

- **Product Browsing:** Explore available products.
- **Product Details:** View individual product information.
- **User Authentication:** Register, log in, and manage user access.
- **Shopping Cart:** Add and manage products before checkout.
- **Wishlist:** Keep track of products you are interested in.
- **Checkout:** Proceed through the order checkout process.
- **Order Management:** View your orders and their status.
- **Admin Management:** Manage products and orders through Django administration.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| Django | Web framework |
| HTML5 | Page structure |
| CSS3 | Styling and responsive design |
| JavaScript | Interactive features |
| SQLite | Database |
| Git & GitHub | Version control |

## 📁 Project Structure

```text
ShopEase/
│
├── backend/
│   ├── accounts/
│   ├── cart/
│   ├── config/
│   ├── orders/
│   ├── products/
│   │   └── templates/
│   ├── media/
│   ├── static/
│   │   ├── css/
│   │   └── js/
│   └── manage.py
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/betelhempawlos4-eng/shopEase.git
```

### 2. Navigate to the project folder

```bash
cd shopEase
```

### 3. Create a virtual environment

```bash
python -m venv .venv
```

### 4. Activate the virtual environment

**Windows PowerShell:**

```powershell
.\.venv\Scripts\Activate.ps1
```

### 5. Install dependencies

```bash
pip install -r requirements.txt
```

### 6. Navigate to the Django backend

```bash
cd backend
```

### 7. Apply database migrations

```bash
python manage.py migrate
```

### 8. Start the development server

```bash
python manage.py runserver
```

Open your browser and visit:

http://127.0.0.1:8000/

## 🔐 Environment Configuration

For deployment, configure these environment variables:

- `DJANGO_SECRET_KEY`
- `DJANGO_DEBUG`
- `DJANGO_ALLOWED_HOSTS`

Do not publish production secret keys in your repository.

## 👩‍💻 Developer

**Betelhem Pawlos Kefyalew**

- GitHub: https://github.com/betelhempawlos4-eng

## 📌 Project Information

Developed as a Full Stack Development project for the CodeAlpha Internship.

---

⭐ Thank you for checking out ShopEase!