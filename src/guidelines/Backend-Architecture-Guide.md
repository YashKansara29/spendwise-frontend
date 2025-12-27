# SpendWise Backend Architecture Guide

## Table of Contents

1. [Recommended Tech Stack](#recommended-tech-stack)
2. [Database Schema Design](#database-schema-design)
3. [API Endpoints Structure](#api-endpoints-structure)
4. [Authentication Flow](#authentication-flow)
5. [Key Business Logic](#key-business-logic)
6. [Data Relationships](#data-relationships)
7. [Security Best Practices](#security-best-practices)
8. [Project Structure](#project-structure)
9. [Example API Request/Response](#example-api-requestresponse)
10. [Database Queries](#database-queries)
11. [Quick Start Recommendations](#quick-start-recommendations)

---

## Recommended Tech Stack

### Option 1: Node.js + Express (Most Popular)

```
- Runtime: Node.js
- Framework: Express.js
- Database: PostgreSQL or MongoDB
- ORM: Prisma (PostgreSQL) or Mongoose (MongoDB)
- Authentication: JWT + bcrypt
- Validation: Zod or Joi
```

### Option 2: Python + FastAPI

```
- Framework: FastAPI
- Database: PostgreSQL
- ORM: SQLAlchemy
- Authentication: JWT + passlib
- Validation: Pydantic (built-in)
```

### Option 3: Supabase (Fastest for MVP)

```
- Backend-as-a-Service
- Built-in Auth, Database, Storage
- PostgreSQL with REST & GraphQL APIs
- Real-time subscriptions
```

---

## Database Schema Design

### 1. Users Table

```
users
├── id (UUID, Primary Key)
├── email (String, Unique)
├── password_hash (String)
├── full_name (String)
├── avatar_url (String, Nullable)
├── currency (String, Default: 'USD')
├── theme (String, Default: 'light')
├── language (String, Default: 'en')
├── created_at (Timestamp)
└── updated_at (Timestamp)
```

### 2. Transactions Table

```
transactions
├── id (UUID, Primary Key)
├── user_id (UUID, Foreign Key → users.id)
├── amount (Decimal)
├── type (Enum: 'expense', 'income')
├── category (String)
├── description (String)
├── payment_method (String)
├── date (Date)
├── notes (Text, Nullable)
├── created_at (Timestamp)
└── updated_at (Timestamp)

Indexes:
- user_id + date (for queries by user and date range)
- user_id + category
- user_id + type
```

### 3. Budgets Table

```
budgets
├── id (UUID, Primary Key)
├── user_id (UUID, Foreign Key → users.id)
├── category (String)
├── limit_amount (Decimal)
├── period (Enum: 'monthly', 'weekly', 'yearly')
├── start_date (Date)
├── end_date (Date, Nullable)
├── is_active (Boolean, Default: true)
├── created_at (Timestamp)
└── updated_at (Timestamp)

Indexes:
- user_id + category + is_active
```

### 4. Goals Table

```
goals
├── id (UUID, Primary Key)
├── user_id (UUID, Foreign Key → users.id)
├── title (String)
├── description (Text, Nullable)
├── target_amount (Decimal)
├── saved_amount (Decimal, Default: 0)
├── deadline (Date)
├── icon (String, Default: 'target')
├── color (String, Default: 'blue')
├── is_completed (Boolean, Default: false)
├── completed_at (Timestamp, Nullable)
├── created_at (Timestamp)
└── updated_at (Timestamp)

Indexes:
- user_id + is_completed
```

### 5. Notifications Settings Table

```
notification_settings
├── id (UUID, Primary Key)
├── user_id (UUID, Foreign Key → users.id, Unique)
├── email_notifications (Boolean, Default: true)
├── budget_alerts (Boolean, Default: true)
├── goal_reminders (Boolean, Default: true)
├── weekly_reports (Boolean, Default: false)
├── transaction_alerts (Boolean, Default: true)
├── created_at (Timestamp)
└── updated_at (Timestamp)
```

### 6. Categories Table (Optional)

```
categories
├── id (UUID, Primary Key)
├── name (String, Unique)
├── icon (String)
├── color (String)
├── type (Enum: 'expense', 'income', 'both')
└── is_default (Boolean)
```

---

## API Endpoints Structure

### Authentication (`/api/auth`)

```
POST   /api/auth/register          # User registration
POST   /api/auth/login             # User login (returns JWT)
POST   /api/auth/logout            # Logout (invalidate token)
POST   /api/auth/refresh           # Refresh JWT token
POST   /api/auth/forgot-password   # Send password reset email
POST   /api/auth/reset-password    # Reset password with token
GET    /api/auth/me                # Get current user info
```

### Users (`/api/users`)

```
GET    /api/users/profile          # Get user profile
PUT    /api/users/profile          # Update profile (name, email)
PUT    /api/users/password         # Change password
PUT    /api/users/preferences      # Update preferences (currency, theme, language)
PUT    /api/users/avatar           # Upload/update avatar
DELETE /api/users/account          # Delete account
```

### Transactions (`/api/transactions`)

```
GET    /api/transactions           # Get all transactions (with filters)
                                   # Query params: ?page=1&limit=10&type=expense
                                   # &category=Food&startDate=2025-01-01
                                   # &endDate=2025-12-31&search=grocery

GET    /api/transactions/:id       # Get single transaction
POST   /api/transactions           # Create new transaction
PUT    /api/transactions/:id       # Update transaction
DELETE /api/transactions/:id       # Delete transaction
GET    /api/transactions/export    # Export transactions as CSV
GET    /api/transactions/summary   # Get summary stats (total income, expense)
```

### Budgets (`/api/budgets`)

```
GET    /api/budgets                # Get all budgets for user
GET    /api/budgets/:id            # Get single budget
POST   /api/budgets                # Create new budget
PUT    /api/budgets/:id            # Update budget
DELETE /api/budgets/:id            # Delete budget
GET    /api/budgets/status         # Get budget status (spent vs limit)
GET    /api/budgets/alerts         # Get budget alerts (over-budget categories)
```

### Goals (`/api/goals`)

```
GET    /api/goals                  # Get all goals
GET    /api/goals/:id              # Get single goal
POST   /api/goals                  # Create new goal
PUT    /api/goals/:id              # Update goal
DELETE /api/goals/:id              # Delete goal
PUT    /api/goals/:id/progress     # Update saved amount
GET    /api/goals/stats            # Get overall progress stats
```

### Analytics (`/api/analytics`)

```
GET    /api/analytics/spending-trend      # Get spending trend data
                                          # Query: ?period=monthly&months=6

GET    /api/analytics/category-breakdown  # Get expense by category
GET    /api/analytics/income-expense      # Get income vs expense comparison
GET    /api/analytics/insights            # Get AI-generated insights
GET    /api/analytics/monthly-comparison  # Compare this month vs last month
```

### Reports (`/api/reports`)

```
GET    /api/reports/comprehensive  # Get comprehensive report data
                                   # Query: ?startDate=2025-01-01
                                   # &endDate=2025-12-31&category=all

POST   /api/reports/generate-pdf   # Generate and return PDF report
POST   /api/reports/generate-csv   # Generate and return CSV report
GET    /api/reports/summary        # Get text summary with recommendations
```

### Notifications (`/api/notifications`)

```
GET    /api/notifications/settings # Get notification settings
PUT    /api/notifications/settings # Update notification settings
GET    /api/notifications          # Get user notifications (unread)
PUT    /api/notifications/:id/read # Mark notification as read
```

### Categories (`/api/categories`)

```
GET    /api/categories             # Get all categories
POST   /api/categories             # Create custom category (optional)
```

---

## Authentication Flow

### JWT Token Strategy

1. User registers/logs in
2. Server generates JWT with payload: `{ userId, email }`
3. Token expires in 24 hours (access token)
4. Refresh token expires in 30 days
5. Frontend stores token in localStorage or httpOnly cookie
6. Every request includes: `Authorization: Bearer <token>`
7. Middleware validates token on protected routes

### Password Security

- Hash passwords with bcrypt (salt rounds: 10)
- Never store plain text passwords
- Validate password strength on registration
- Use secure password reset flow with time-limited tokens

---

## Key Business Logic

### Budget Calculation

```javascript
// Pseudo-code for budget status
function getBudgetStatus(userId, budgetId) {
  const budget = getBudgetById(budgetId);
  const transactions = getTransactions({
    userId,
    category: budget.category,
    type: 'expense',
    startDate: budget.start_date,
    endDate: budget.end_date || now()
  });
  
  const totalSpent = sum(transactions.map(t => t.amount));
  const percentage = (totalSpent / budget.limit_amount) * 100;
  const remaining = budget.limit_amount - totalSpent;
  
  return {
    budget,
    totalSpent,
    percentage,
    remaining,
    isOverBudget: totalSpent > budget.limit_amount,
    status: percentage >= 100 ? 'exceeded' 
          : percentage >= 80 ? 'warning' 
          : 'good'
  };
}
```

### Goal Progress Tracking

```javascript
function updateGoalProgress(goalId, amount) {
  const goal = getGoalById(goalId);
  goal.saved_amount += amount;
  
  if (goal.saved_amount >= goal.target_amount && !goal.is_completed) {
    goal.is_completed = true;
    goal.completed_at = now();
    // Trigger celebration notification
    sendNotification(goal.user_id, 'Goal achieved!');
  }
  
  return updateGoal(goal);
}
```

### Analytics Calculations

```javascript
function calculateMonthlyTrend(userId, months = 6) {
  const data = [];
  for (let i = months - 1; i >= 0; i--) {
    const month = subtractMonths(now(), i);
    const income = sumTransactions(userId, 'income', month);
    const expense = sumTransactions(userId, 'expense', month);
    data.push({
      month: formatMonth(month),
      income,
      expense,
      savings: income - expense
    });
  }
  return data;
}
```

---

## Data Relationships

```
users (1) -----> (many) transactions
users (1) -----> (many) budgets
users (1) -----> (many) goals
users (1) -----> (1) notification_settings

transactions (many) -----> (1) users
budgets (many) -----> (1) users
goals (many) -----> (1) users
```

**Cascade Delete Rules:**
- When a user is deleted, all their transactions, budgets, and goals should be deleted
- Implement ON DELETE CASCADE in database or handle in application logic

---

## Security Best Practices

1. **Input Validation**: Validate all inputs on the backend
2. **SQL Injection Prevention**: Use parameterized queries (ORM handles this)
3. **Rate Limiting**: Limit API requests (e.g., 100 requests/15 minutes)
4. **CORS**: Configure proper CORS headers
5. **HTTPS Only**: Force HTTPS in production
6. **Environment Variables**: Store secrets in .env file
7. **Error Handling**: Don't expose sensitive error details to frontend
8. **XSS Protection**: Sanitize user inputs
9. **CSRF Protection**: Use CSRF tokens for state-changing operations
10. **Audit Logging**: Log all critical operations for security audit

---

## Project Structure

### Example: Node.js + Express

```
backend/
├── src/
│   ├── config/
│   │   ├── database.js          # Database connection
│   │   └── jwt.js               # JWT configuration
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── transactions.controller.js
│   │   ├── budgets.controller.js
│   │   ├── goals.controller.js
│   │   ├── analytics.controller.js
│   │   └── users.controller.js
│   ├── middleware/
│   │   ├── auth.middleware.js   # JWT verification
│   │   ├── validation.middleware.js
│   │   └── error.middleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Transaction.js
│   │   ├── Budget.js
│   │   └── Goal.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── transactions.routes.js
│   │   ├── budgets.routes.js
│   │   ├── goals.routes.js
│   │   └── analytics.routes.js
│   ├── services/
│   │   ├── email.service.js     # Send emails
│   │   ├── report.service.js    # Generate reports
│   │   └── analytics.service.js
│   ├── utils/
│   │   ├── helpers.js
│   │   └── validators.js
│   ├── app.js                   # Express app setup
│   └── server.js                # Server entry point
├── .env                         # Environment variables
├── .gitignore
├── package.json
└── README.md
```

---

## Example API Request/Response

### Create Transaction

**Request:**
```http
POST /api/transactions
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "amount": 125.50,
  "type": "expense",
  "category": "Food & Dining",
  "description": "Grocery Shopping",
  "payment_method": "Credit Card",
  "date": "2025-10-18",
  "notes": "Weekly groceries"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Transaction created successfully",
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "user_id": "123e4567-e89b-12d3-a456-426614174000",
    "amount": 125.50,
    "type": "expense",
    "category": "Food & Dining",
    "description": "Grocery Shopping",
    "payment_method": "Credit Card",
    "date": "2025-10-18",
    "notes": "Weekly groceries",
    "created_at": "2025-10-18T10:30:00Z"
  }
}
```

### Get Budget Status

**Request:**
```http
GET /api/budgets/status
Authorization: Bearer <jwt_token>
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "budget-uuid-1",
      "category": "Food & Dining",
      "limit_amount": 800,
      "spent_amount": 850,
      "percentage": 106.25,
      "remaining": -50,
      "is_over_budget": true,
      "status": "exceeded"
    },
    {
      "id": "budget-uuid-2",
      "category": "Transportation",
      "limit_amount": 300,
      "spent_amount": 220,
      "percentage": 73.33,
      "remaining": 80,
      "is_over_budget": false,
      "status": "good"
    }
  ]
}
```

---

## Database Queries

### Get Monthly Spending by Category

```sql
SELECT 
  category,
  SUM(amount) as total_spent,
  COUNT(*) as transaction_count
FROM transactions
WHERE user_id = ? 
  AND type = 'expense'
  AND date >= DATE_TRUNC('month', CURRENT_DATE)
  AND date < DATE_TRUNC('month', CURRENT_DATE) + INTERVAL '1 month'
GROUP BY category
ORDER BY total_spent DESC;
```

### Get Budget Status

```sql
SELECT 
  b.id,
  b.category,
  b.limit_amount,
  COALESCE(SUM(t.amount), 0) as spent_amount,
  (COALESCE(SUM(t.amount), 0) / b.limit_amount * 100) as percentage
FROM budgets b
LEFT JOIN transactions t 
  ON t.user_id = b.user_id 
  AND t.category = b.category 
  AND t.type = 'expense'
  AND t.date >= b.start_date
WHERE b.user_id = ?
  AND b.is_active = true
GROUP BY b.id;
```

### Get Income vs Expense Trend (Last 6 Months)

```sql
WITH months AS (
  SELECT 
    DATE_TRUNC('month', CURRENT_DATE - INTERVAL '1 month' * n) as month
  FROM generate_series(0, 5) n
)
SELECT 
  TO_CHAR(m.month, 'Mon') as month_name,
  COALESCE(SUM(CASE WHEN t.type = 'income' THEN t.amount ELSE 0 END), 0) as income,
  COALESCE(SUM(CASE WHEN t.type = 'expense' THEN t.amount ELSE 0 END), 0) as expense
FROM months m
LEFT JOIN transactions t 
  ON DATE_TRUNC('month', t.date) = m.month
  AND t.user_id = ?
GROUP BY m.month
ORDER BY m.month;
```

### Get Goal Progress

```sql
SELECT 
  id,
  title,
  target_amount,
  saved_amount,
  deadline,
  (saved_amount / target_amount * 100) as progress_percentage,
  CASE 
    WHEN saved_amount >= target_amount THEN 'completed'
    WHEN deadline < CURRENT_DATE THEN 'expired'
    WHEN saved_amount / target_amount >= 0.75 THEN 'almost_there'
    ELSE 'in_progress'
  END as status
FROM goals
WHERE user_id = ?
ORDER BY is_completed ASC, deadline ASC;
```

---

## Quick Start Recommendations

### For MVP (Fastest)

1. Use **Supabase** - handles auth, database, and APIs automatically
2. Just define your schema and use the auto-generated REST API
3. Frontend can directly call Supabase client
4. Deploy in minutes

### For Full Control

1. Start with **Node.js + Express + PostgreSQL + Prisma**
2. Set up authentication first (JWT)
3. Build CRUD for transactions (most important)
4. Add budgets and goals
5. Finally add analytics and reports

### Development Workflow

```
Step 1: Set up database (PostgreSQL)
Step 2: Define Prisma schema or SQL migrations
Step 3: Create auth routes (register, login)
Step 4: Create protected routes (transactions, budgets, goals)
Step 5: Add business logic (calculations, analytics)
Step 6: Test with Postman/Insomnia
Step 7: Connect frontend to backend
Step 8: Deploy backend (Heroku, Railway, Render, Vercel)
```

### Environment Variables (.env)

```env
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/spendwise

# JWT
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRES_IN=24h
JWT_REFRESH_SECRET=your-refresh-token-secret
JWT_REFRESH_EXPIRES_IN=30d

# Server
PORT=5000
NODE_ENV=development

# CORS
FRONTEND_URL=http://localhost:3000

# Email (for notifications)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password

# File Upload (optional)
MAX_FILE_SIZE=5mb
UPLOAD_PATH=./uploads
```

### Prisma Schema Example

```prisma
// schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id            String    @id @default(uuid())
  email         String    @unique
  passwordHash  String    @map("password_hash")
  fullName      String    @map("full_name")
  avatarUrl     String?   @map("avatar_url")
  currency      String    @default("USD")
  theme         String    @default("light")
  language      String    @default("en")
  createdAt     DateTime  @default(now()) @map("created_at")
  updatedAt     DateTime  @updatedAt @map("updated_at")
  
  transactions  Transaction[]
  budgets       Budget[]
  goals         Goal[]
  notificationSettings NotificationSettings?
  
  @@map("users")
}

model Transaction {
  id            String    @id @default(uuid())
  userId        String    @map("user_id")
  amount        Decimal   @db.Decimal(10, 2)
  type          TransactionType
  category      String
  description   String
  paymentMethod String    @map("payment_method")
  date          DateTime
  notes         String?
  createdAt     DateTime  @default(now()) @map("created_at")
  updatedAt     DateTime  @updatedAt @map("updated_at")
  
  user          User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@index([userId, date])
  @@index([userId, category])
  @@map("transactions")
}

enum TransactionType {
  expense
  income
}

model Budget {
  id            String    @id @default(uuid())
  userId        String    @map("user_id")
  category      String
  limitAmount   Decimal   @map("limit_amount") @db.Decimal(10, 2)
  period        BudgetPeriod @default(monthly)
  startDate     DateTime  @map("start_date")
  endDate       DateTime? @map("end_date")
  isActive      Boolean   @default(true) @map("is_active")
  createdAt     DateTime  @default(now()) @map("created_at")
  updatedAt     DateTime  @updatedAt @map("updated_at")
  
  user          User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@index([userId, category, isActive])
  @@map("budgets")
}

enum BudgetPeriod {
  monthly
  weekly
  yearly
}

model Goal {
  id            String    @id @default(uuid())
  userId        String    @map("user_id")
  title         String
  description   String?
  targetAmount  Decimal   @map("target_amount") @db.Decimal(10, 2)
  savedAmount   Decimal   @map("saved_amount") @db.Decimal(10, 2) @default(0)
  deadline      DateTime
  icon          String    @default("target")
  color         String    @default("blue")
  isCompleted   Boolean   @default(false) @map("is_completed")
  completedAt   DateTime? @map("completed_at")
  createdAt     DateTime  @default(now()) @map("created_at")
  updatedAt     DateTime  @updatedAt @map("updated_at")
  
  user          User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@index([userId, isCompleted])
  @@map("goals")
}

model NotificationSettings {
  id                  String    @id @default(uuid())
  userId              String    @unique @map("user_id")
  emailNotifications  Boolean   @default(true) @map("email_notifications")
  budgetAlerts        Boolean   @default(true) @map("budget_alerts")
  goalReminders       Boolean   @default(true) @map("goal_reminders")
  weeklyReports       Boolean   @default(false) @map("weekly_reports")
  transactionAlerts   Boolean   @default(true) @map("transaction_alerts")
  createdAt           DateTime  @default(now()) @map("created_at")
  updatedAt           DateTime  @updatedAt @map("updated_at")
  
  user                User      @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  @@map("notification_settings")
}
```

---

## Deployment Checklist

### Before Deployment

- [ ] All environment variables set on production server
- [ ] Database migrations run successfully
- [ ] CORS configured for production frontend URL
- [ ] HTTPS enforced (SSL certificate)
- [ ] Rate limiting enabled
- [ ] Error logging configured (e.g., Sentry)
- [ ] Database backups scheduled
- [ ] API documentation created (Swagger/Postman)

### Recommended Hosting Platforms

**Backend:**
- Railway (easiest, auto-deploy from GitHub)
- Render (free tier available)
- Vercel (for serverless)
- Heroku (classic choice)
- AWS EC2 (full control)

**Database:**
- Supabase (PostgreSQL with extras)
- Railway PostgreSQL
- Render PostgreSQL
- AWS RDS
- DigitalOcean Managed Database

### Performance Optimization

1. **Database Indexing**: Add indexes on frequently queried columns
2. **Query Optimization**: Use EXPLAIN to analyze slow queries
3. **Caching**: Implement Redis for frequently accessed data
4. **Pagination**: Always paginate large result sets
5. **Compression**: Enable gzip compression for API responses
6. **CDN**: Use CDN for static assets
7. **Connection Pooling**: Use database connection pooling

---

## Testing Strategy

### Unit Tests
- Test individual functions (calculations, validators)
- Mock database calls
- Test edge cases

### Integration Tests
- Test API endpoints
- Test database interactions
- Test authentication flow

### Example Test (Jest + Supertest)

```javascript
describe('POST /api/transactions', () => {
  it('should create a new transaction', async () => {
    const response = await request(app)
      .post('/api/transactions')
      .set('Authorization', `Bearer ${validToken}`)
      .send({
        amount: 100,
        type: 'expense',
        category: 'Food',
        description: 'Lunch',
        payment_method: 'Cash',
        date: '2025-10-18'
      });
    
    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.amount).toBe(100);
  });
});
```

---

## Additional Features to Consider

### Advanced Features
1. **Recurring Transactions**: Auto-create monthly bills
2. **Multi-Currency Support**: Handle multiple currencies
3. **Data Export**: Export to Excel, PDF, CSV
4. **Notifications**: Email/Push notifications
5. **Data Visualization**: More chart types
6. **AI Insights**: ML-based spending predictions
7. **Receipt OCR**: Extract data from receipt images
8. **Bank Integration**: Connect to bank APIs (Plaid)
9. **Shared Budgets**: Family/group budget sharing
10. **Investment Tracking**: Track stocks, crypto

### Nice-to-Have APIs
- **GET /api/dashboard/summary** - All dashboard data in one call
- **POST /api/import/csv** - Import transactions from CSV
- **GET /api/insights/predictions** - Spending predictions
- **POST /api/receipts/scan** - OCR receipt scanning

---

## Conclusion

This architecture provides a solid foundation for building SpendWise's backend. Key points:

✅ **Scalable**: Can handle thousands of users
✅ **Secure**: JWT auth, input validation, encryption
✅ **Maintainable**: Clean code structure, separation of concerns
✅ **Flexible**: Easy to add new features
✅ **Production-Ready**: Follows industry best practices

Start with the MVP features (auth + transactions + budgets) and gradually add more complex features like analytics and reports.

---

**Document Version:** 1.0  
**Last Updated:** October 18, 2025  
**Author:** SpendWise Development Team
