# Backend E-commerce API

This is the backend part of the e-commerce website project built with Node.js and Express.

## Setup Instructions

1. **Clone the repository:**
   ```
   git clone <repository-url>
   cd ecommerce-website/backend
   ```

2. **Install dependencies:**
   ```
   npm install
   ```

3. **Environment Variables:**
   Create a `.env` file in the root of the backend directory and add your environment variables (e.g., database connection string).

4. **Run the application:**
   ```
   npm start
   ```

## API Endpoints

### Products
- `GET /api/products` - Retrieve all products
- `GET /api/products/:id` - Retrieve a product by ID

### Users
- `POST /api/users` - Create a new user

### Orders
- `POST /api/orders` - Create a new order

## Technologies Used
- Node.js
- Express
- Mongoose (for MongoDB interaction)

## License
This project is licensed under the MIT License.