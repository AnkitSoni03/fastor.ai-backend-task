# Ankit Soni - Fastor Backend Task

### Setup Instructions:

1. Extract the zip file
2. Navigate to project directory:
3. Install dependencies:
   npm install

4. Configure environment variables:
   - Open .env file
   - Replace MONGODB_URI with your MongoDB connection string
   - Update JWT_SECRET with a strong secret key

5. Start the server:
   npm start
   
   For development with auto-reload:
   npm run dev

### API Endpoints:

#### Authentication (Public):
- POST /api/auth/register - Register new employee/counselor
- POST /api/auth/login - Login

#### Authentication (Private - Requires Token):
- GET /api/auth/me - Get current user details
- POST /api/auth/logout - Logout

#### Enquiry Form (Public - No Auth):
- POST /api/enquiry/submit - Submit enquiry form

#### Lead Management (Private - Requires Token):
- GET /api/leads/unclaimed - Get all public/unclaimed leads
- GET /api/leads/my-leads - Get leads claimed by logged in user
- POST /api/leads/claim/:id - Claim a lead
- GET /api/leads/all - Get all leads (claimed + unclaimed)

### Testing Flow:

1. Register an employee:
   POST /api/auth/register
   {
     "name": "Ankit Soni",
     "email": "ankit@example.com",
     "password": "password123"
   }

2. Login:
   POST /api/auth/login
   {
     "email": "ankit@example.com",
     "password": "password123"
   }

   Save the token from response.

3. Submit enquiry (No auth needed):
   POST /api/enquiry/submit
   {
     "name": "Student Name",
     "email": "student@example.com",
     "phone": "9876543210",
     "courseInterest": "Web Development",
     "message": "I want to learn web development"
   }

4. Get unclaimed leads (Add token in header):
   GET /api/leads/unclaimed
   Header: Authorization: Bearer YOUR_TOKEN

5. Claim a lead:
   POST /api/leads/claim/:enquiryId
   Header: Authorization: Bearer YOUR_TOKEN

6. Get my claimed leads:
   GET /api/leads/my-leads
   Header: Authorization: Bearer YOUR_TOKEN

7. Logout:
   POST /api/auth/logout
   Header: Authorization: Bearer YOUR_TOKEN

### Features Implemented:
✅ Employee Registration & Login with JWT Authentication
✅ Public Enquiry Form (No authentication required)
✅ Claim leads functionality
✅ Fetch unclaimed leads
✅ Fetch claimed leads by logged in user
✅ MongoDB database with Mongoose
✅ Express Framework
✅ JWT Token based authentication
✅ Password hashing with bcrypt
✅ Proper folder structure
✅ ES6 Modules (import/export) - NO require() used
✅ Error handling
✅ Input validation

### Technologies Used:
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Bcrypt for password hashing
- dotenv for environment variables
- ES6 Import/Export syntax

### Important Note:
- This project uses ES6 modules (import/export)
- package.json has "type": "module" 
- All imports use .js extension
- No require() statements anywhere

Author: Ankit Soni

Thank You...