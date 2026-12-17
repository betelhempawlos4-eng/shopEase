# ShopEase – Full Stack E-Commerce Website

ShopEase is a full-stack e-commerce web application developed as part of my CodeAlpha Full Stack Development Internship.

The project allows users to browse products, create accounts, add products to their shopping carts, and place orders through a simple online shopping experience.

## Features

- User registration and login
- Product listings and categories
- Shopping cart management
- Add and remove products from cart
- Increase and decrease product quantities
- Checkout and order placement
- Order confirmation page
- Personal order history
- Django administration panel for managing products and orders

## Technologies Used

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Python
- Django

### Database
- SQLite

## Project Structure

```text
shopEase/
│
├── backend/
│   ├── accounts/
│   ├── cart/
│   ├── config/
│   ├── orders/
│   ├── products/
│   ├── static/
│   ├── templates/
│   └── manage.py
│
├── css/
├── image/
├── js/
├── index.html
├── cart.html
├── checkout.html
├── login.html
├── register.html
├── README.md
└── .gitignore
```

## How to Run the Project

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_LINK
```

### 2. Open the project

```bash
cd shopEase/backend
```

### 3. Create a virtual environment

```bash
python -m venv .venv
```

### 4. Activate the virtual environment

Windows PowerShell:

```powershell
..\.venv\Scripts\Activate.ps1
```

### 5. Install dependencies

```bash
python -m pip install -r requirements.txt
```

### 6. Apply database migrations

```bash
python manage.py migrate
```

### 7. Create an administrator account

```bash
python manage.py createsuperuser
```

### 8. Start the development server

```bash
python manage.py runserver
```

Open your browser:

http://127.0.0.1:8000/

## Developer

**Betelhem Pawlos Kefyalew**

GitHub: https://github.com/betelhempawlos4-eng

## Project Purpose

This project was developed to practice full-stack web development, backend development with Django, database management, and the implementation of e-commerce functionality.