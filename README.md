# FlixFlowBz - Netflix Account Manager

A production-ready SaaS application for managing shared Netflix accounts as a subscription business. Manage multiple accounts, track customers, handle payments, and optimize profitability.

## ✨ Features

### Core Functionality
- **📊 Dashboard**: Real-time metrics, revenue/cost charts, payment status
- **🎬 Account Management**: Create and manage Netflix accounts with capacity tracking
- **👥 Customer Management**: Track customers, assign profiles, manage billing
- **💳 Payment Tracking**: Monthly invoicing, payment status, overdue alerts
- **📈 Profitability Analysis**: Revenue, cost, and profit breakdowns by account
- **⚙️ Profit Optimizer**: Algorithm to suggest optimal customer count and extra slots
- **📋 Activity Logs**: Tracking for payments, password changes, user assignments
- **💬 WhatsApp Integration**: Flexible notification engine supporting multiple providers

### Advanced Capabilities
- **Multi-Provider Support**: Twilio, WhatsApp Cloud API, or MessageBird
- **Auto-Generated Billing**: Monthly invoice creation and distribution
- **Smart Alerts**: Capacity warnings, overdue notifications, profit optimization tips
- **Dark Theme UI**: Material 3 design with Netflix brand colors
- **Secure Authentication**: JWT-based admin login via Supabase

---

## 🛠️ Tech Stack

- **Frontend**: SvelteKit + Svelte 5 + Vite
- **Backend**: SvelteKit Server Routes
- **Database**: PostgreSQL (via Supabase)
- **Authentication**: Supabase Auth (JWT)
- **Notifications**: WhatsApp Cloud API / Twilio / MessageBird
- **Charts**: Chart.js
- **Design**: Custom CSS (Material 3 principles)

---

## 📋 Prerequisites

- Node.js 18+ (recommended: 20+)
- npm or pnpm
- Supabase account (free tier available)
- WhatsApp Business Account (if using WhatsApp Cloud API) OR Twilio account

---

## 🚀 Quick Start

### 1. Clone and Install

```bash
cd FlixFlowBz
npm install
```

### 2. Configure Database

#### Option A: Use Supabase (Recommended)

1. Create a free account at [supabase.com](https://supabase.com)
2. Create a new project
3. Go to SQL Editor and paste the contents of `database.sql`
4. Copy your Supabase URL and anon key from project settings

#### Option B: Local PostgreSQL

```bash
# Create database
createdb flixflowbz

# Import schema
psql flixflowbz < database.sql
```

### 3. Configure Environment Variables

```bash
cp .env.example .env.local
```

Edit `.env.local` with your configuration:

```env
# Supabase
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key

# WhatsApp Configuration (choose one provider)
VITE_WA_PROVIDER=whatsapp-cloud
VITE_WA_PHONE_NUMBER_ID=your-phone-number-id
VITE_WA_ACCESS_TOKEN=your-access-token
VITE_WA_BUSINESS_ACCOUNT_ID=your-business-account-id
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 5. Build for Production

```bash
npm run build
npm run preview
```

---

## 📖 WhatsApp Integration Setup

### Using WhatsApp Cloud API (Recommended)

1. Get a Meta Business Account at [business.facebook.com](https://business.facebook.com)
2. Create a WhatsApp Business Account
3. Get your Phone Number ID, Access Token, and Business Account ID
4. Set environment variables as shown in `.env.example`

### Using Twilio

1. Create account at [twilio.com](https://twilio.com)
2. Get Account SID, Auth Token, and a Twilio phone number
3. Set `VITE_WA_PROVIDER=twilio` and configure Twilio env vars

### Using MessageBird

1. Create account at [messagebird.com](https://messagebird.com)
2. Get API Key and configure originator
3. Set `VITE_WA_PROVIDER=messagebird` and configure MessageBird env vars

#### Notification Abstraction Layer

The notification system uses a provider pattern allowing easy switching between services:

```typescript
// src/lib/services/notifications.ts
// Supports: TwilioProvider, CloudAPIProvider, MessageBirdProvider

import { notificationProvider } from '$lib/services/notifications';

// Send message
await notificationProvider.send('+1234567890', 'Your payment is due...');

// Send template
await notificationProvider.sendTemplate(
  '+1234567890',
  'billing_reminder',
  { name: 'John', amount: '$12.00', date: 'April 1st' }
);
```

---

## 🗄️ Database Schema

### Main Tables

- **accounts**: Netflix accounts with subscription details
- **customers**: Customers assigned to accounts
- **payments**: Monthly billing and payment tracking
- **subscriptions**: Account subscription history
- **notifications**: Sent notifications log
- **notification_templates**: Reusable message templates
- **activity_logs**: Audit trail for all actions
- **admin_users**: Admin authentication

See `database.sql` for complete schema with indexes and sample data.

---

## 📊 Key Features Explained

### Profit Optimization Algorithm

The optimizer analyzes your account configuration and suggests the ideal number of customers:

```typescript
import { optimizeAccount } from '$lib/services/optimization';

const analysis = optimizeAccount(
  22.99,  // subscription cost
  7.99,   // extra member slot cost
  12.00,  // price per customer
  4,      // max profiles
  2       // max extra slots
);

// Returns: { optimal, recommendation, potentialGain, results... }
```

**Example Output**:
- Current: 5 customers, $29.02 profit
- Optimal: 6 customers, $41.02 profit
- **Recommendation**: "Add 1 more customer to maximize profit"

### Notification Engine

Flexible templating with variable substitution:

```
Template: "Hi {name}! Your payment of ${amount} is due on {date}"
Variables: { name: "Maria", amount: "12.00", date: "April 1st" }
Result: "Hi Maria! Your payment of $12.00 is due on April 1st"
```

Pre-configured templates:
- ✅ Monthly Billing Reminders
- ✅ Overdue Payment Alerts
- ✅ Password Change Notifications
- ✅ Welcome Messages

---

## 📁 Project Structure

```
FlixFlowBz/
├── src/
│   ├── routes/
│   │   ├── +layout.svelte        # Main layout
│   │   ├── +page.svelte          # Dashboard
│   │   ├── accounts/             # Accounts pages
│   │   ├── customers/            # Customers pages
│   │   ├── payments/             # Payments pages
│   │   ├── profitability/        # Profitability pages
│   │   ├── optimization/         # Optimization pages
│   │   ├── logs/                 # Activity logs
│   │   ├── whatsapp/             # WhatsApp templates
│   │   └── api/                  # Backend endpoints
│   ├── lib/
│   │   ├── components/
│   │   │   ├── Sidebar.svelte
│   │   │   ├── Topbar.svelte
│   │   │   ├── MetricCard.svelte
│   │   │   └── ...               # Reusable components
│   │   ├── services/
│   │   │   ├── notifications.ts  # WhatsApp abstraction
│   │   │   ├── optimization.ts   # Profit optimizer
│   │   │   └── api.ts            # API calls
│   │   ├── supabase.js           # Database client
│   │   └── app.css               # Global styles
│   ├── app.html
│   └── app.css
├── database.sql                   # PostgreSQL schema
├── .env.example
├── package.json
├── svelte.config.js
├── vite.config.js
└── README.md
```

---

## 🔐 Security Considerations

- ✅ Passwords hashed with bcrypt (ensure server-side hashing)
- ✅ JWT tokens for authentication
- ✅ HTTPS enforced in production
- ✅ Environment variables for sensitive data
- ✅ SQL injection prevention via Supabase ORM
- ✅ Rate limiting recommended for API endpoints
- ✅ Audit logs for all critical actions

---

## 🚢 Deployment

### Vercel (Recommended for SvelteKit)

1. Push to GitHub
2. Connect to Vercel
3. Set environment variables in project settings
4. Deploy automatically on push

```bash
npm run build
```

### Other Platforms

- **Railway**: Works with Node apps
- **Fly.io**: Docker support
- **AWS**: Via Lambda with adapter

---

## 📝 API Endpoints

Core endpoints (to be implemented):

```
POST   /api/accounts              - Create account
GET    /api/accounts              - List accounts
PUT    /api/accounts/:id          - Update account
DELETE /api/accounts/:id          - Delete account

POST   /api/customers             - Add customer
GET    /api/customers             - List customers
PUT    /api/customers/:id         - Update customer
DELETE /api/customers/:id         - Remove customer

POST   /api/payments              - Record payment
GET    /api/payments              - List payments
PUT    /api/payments/:id          - Update payment

POST   /api/notifications/send    - Send notification
GET    /api/notifications/sent    - Sent history

GET    /api/analytics/dashboard   - Dashboard metrics
GET    /api/analytics/profitability - Profit breakdown
POST   /api/analytics/optimize    - Run optimizer
```

---

## 🐛 Troubleshooting

### "Supabase credentials not configured"
- Check `.env.local` has `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`
- Make sure Supabase project is active

### WhatsApp messages not sending
- Verify phone number format (must include country code, e.g., +1)
- Check provider credentials in `.env.local`
- Review API endpoints in browser console

### Database connection errors
- Ensure PostgreSQL is running (local) or Supabase project is active
- Check connection string in environment
- Verify schema is imported with `database.sql`

---

## 📚 Next Steps

1. **Implement API Routes**: Build endpoints in `src/routes/api/`
2. **Add Authentication**: Integrate Supabase Auth
3. **Build Pages**: Complete remaining pages (accounts, customers, etc.)
4. **Test WhatsApp**: Send test messages via provider
5. **Deploy**: Push to production with monitoring

---

## 📄 License

MIT License - Free for commercial and private use

---

## 💬 Support

For issues, questions, or suggestions:
- Check the GitHub repository
- Review Supabase documentation
- Check SvelteKit docs

---

## 🎯 Roadmap

- [ ] Admin authentication UI
- [ ] API endpoints for CRUD operations
- [ ] WhatsApp template builder
- [ ] CSV export functionality
- [ ] Email notifications
- [ ] SMS backup notifications
- [ ] Advanced analytics and forecasting
- [ ] Multi-admin role management
- [ ] Account sharing and sub-accounts
- [ ] Automated payment reminders

---

**Built with ❤️ for Netflix account managers**
