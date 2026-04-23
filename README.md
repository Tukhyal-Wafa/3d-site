# NeoShop Future

A futuristic 3D e-commerce experience built with PHP, JavaScript, HTML, CSS, jQuery, and MySQL.

## Features

- Immersive hero section with 3D motion and parallax
- Interactive product showcase with hover effects
- Live shopping cart and user authentication
- Admin dashboard with user and order management
- MySQL database integration
- Responsive design

## Setup with XAMPP

1. **Install XAMPP**: Download and install XAMPP from [apachefriends.org](https://www.apachefriends.org/). Start Apache and MySQL modules.

2. **Create Database**:
   - Open phpMyAdmin at `http://localhost/phpmyadmin`.
   - Create a new database named `neo_shop`.
   - Import the `database.sql` file (found in the project root) into the `neo_shop` database.

3. **Place Project Files**:
   - Copy all project files to `c:\xampp\htdocs\new\`.

4. **Access the Website**:
   - Open `http://localhost/new/` in your browser.

## Database Notes

The schema includes:

- `users`
- `products`
- `product_images`
- `categories`
- `cart`
- `orders`
- `order_items`
- `wishlist`
- `reviews`

To enable admin access, set a user record in `users` to `role = 'admin'`. A default admin user is included: email `admin@neoshop.com`, password `admin`.

## File Structure

- `index.php` - Main entry point
- `css/style.css` - Stylesheets
- `js/app.js` - Frontend JavaScript with jQuery
- `api/` - PHP API endpoints
- `database.sql` - Database schema

## API Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/profile`
- `GET /api/products`
- `GET /api/products/:id`
- `POST /api/products` (admin)
- `PUT /api/products/:id` (admin)
- `DELETE /api/products/:id` (admin)
- `GET /api/cart`
- `POST /api/cart/add`
- `PUT /api/cart/update`
- `DELETE /api/cart/remove`
- `POST /api/orders/create`
- `GET /api/orders/user`
- `GET /api/orders/all` (admin)
- `PUT /api/orders/status` (admin)
- `GET /api/wishlist`
- `POST /api/wishlist/add`
- `DELETE /api/wishlist/remove`
- `GET /api/reviews/:product_id`
- `POST /api/reviews/add`
- `GET /api/categories`
- `GET /api/admin/metrics` (admin)
- `GET /api/admin/users` (admin)
