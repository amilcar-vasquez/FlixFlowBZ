# StreamDesk — Netflix Account Manager
## Production SvelteKit Application

---

## 📁 Folder Structure

```
streamdesk/
├── src/
│   ├── app.html
│   ├── app.css
│   ├── lib/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Sidebar.svelte
│   │   │   │   ├── Topbar.svelte
│   │   │   │   └── Layout.svelte
│   │   │   ├── ui/
│   │   │   │   ├── Badge.svelte
│   │   │   │   ├── Card.svelte
│   │   │   │   ├── DataTable.svelte
│   │   │   │   ├── MetricCard.svelte
│   │   │   │   ├── Modal.svelte
│   │   │   │   ├── ProgressBar.svelte
│   │   │   │   └── Toast.svelte
│   │   │   ├── accounts/
│   │   │   │   ├── AccountCard.svelte
│   │   │   │   └── AccountForm.svelte
│   │   │   ├── customers/
│   │   │   │   ├── CustomerRow.svelte
│   │   │   │   └── CustomerForm.svelte
│   │   │   └── charts/
│   │   │       ├── RevenueChart.svelte
│   │   │       └── ProfitChart.svelte
│   │   ├── server/
│   │   │   ├── db.ts              ← Postgres client (pg / Supabase)
│   │   │   └── auth.ts            ← JWT / Supabase Auth
│   │   ├── notifications/
│   │   │   ├── whatsapp.ts        ← Provider abstraction
│   │   │   ├── twilio.ts          ← Twilio adapter
│   │   │   ├── cloudapi.ts        ← WhatsApp Cloud API adapter
│   │   │   └── templates.ts       ← Message templates
│   │   ├── optimization/
│   │   │   └── profitEngine.ts    ← Profit optimization algorithm
│   │   └── utils/
│   │       ├── currency.ts
│   │       ├── dates.ts
│   │       └── csv.ts
│   ├── routes/
│   │   ├── +layout.svelte         ← Root layout with sidebar
│   │   ├── +layout.server.ts      ← Auth guard
│   │   ├── login/
│   │   │   └── +page.svelte
│   │   ├── dashboard/
│   │   │   ├── +page.svelte
│   │   │   └── +page.server.ts
│   │   ├── accounts/
│   │   │   ├── +page.svelte
│   │   │   ├── +page.server.ts
│   │   │   └── [id]/
│   │   │       ├── +page.svelte
│   │   │       └── +page.server.ts
│   │   ├── customers/
│   │   │   ├── +page.svelte
│   │   │   └── +page.server.ts
│   │   ├── payments/
│   │   │   ├── +page.svelte
│   │   │   └── +page.server.ts
│   │   ├── profitability/
│   │   │   └── +page.svelte
│   │   ├── notifications/
│   │   │   └── +page.svelte
│   │   ├── optimization/
│   │   │   └── +page.svelte
│   │   └── api/
│   │       ├── accounts/
│   │       │   ├── +server.ts         GET, POST
│   │       │   └── [id]/
│   │       │       └── +server.ts     GET, PUT, DELETE
│   │       ├── customers/
│   │       │   ├── +server.ts
│   │       │   └── [id]/
│   │       │       └── +server.ts
│   │       ├── payments/
│   │       │   ├── +server.ts
│   │       │   ├── generate/
│   │       │   │   └── +server.ts     Auto-generate invoices
│   │       │   └── [id]/mark-paid/
│   │       │       └── +server.ts
│   │       ├── notifications/
│   │       │   ├── send/+server.ts    Send single WA message
│   │       │   ├── bulk/+server.ts    Bulk send
│   │       │   └── queue/+server.ts   Get pending queue
│   │       └── optimization/
│   │           └── +server.ts         Run profit optimizer
├── database/
│   ├── schema.sql                 ← Complete DB schema
│   ├── seed.sql                   ← Sample data
│   └── migrations/
│       ├── 001_initial.sql
│       └── 002_add_logs.sql
├── .env.example
├── package.json
├── svelte.config.js
└── vite.config.ts
```

---

## 🗄️ Database Schema (PostgreSQL)

```sql
-- ================================================================
-- STREAMDESK — DATABASE SCHEMA
-- ================================================================

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ── ACCOUNTS ────────────────────────────────────────────────────
CREATE TABLE accounts (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email           VARCHAR(255) NOT NULL UNIQUE,
  password        VARCHAR(500) NOT NULL,  -- encrypted at app layer
  plan            VARCHAR(50)  NOT NULL DEFAULT 'Premium',
  max_profiles    SMALLINT     NOT NULL DEFAULT 4,
  extra_slots     SMALLINT     NOT NULL DEFAULT 0,
  monthly_cost    NUMERIC(8,2) NOT NULL,
  notes           TEXT,
  is_active       BOOLEAN      NOT NULL DEFAULT true,
  created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_accounts_email ON accounts(email);
CREATE INDEX idx_accounts_is_active ON accounts(is_active);

-- ── CUSTOMERS ───────────────────────────────────────────────────
CREATE TYPE customer_status AS ENUM ('active', 'overdue', 'inactive', 'pending');

CREATE TABLE customers (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name            VARCHAR(255) NOT NULL,
  phone           VARCHAR(30)  NOT NULL UNIQUE,
  account_id      UUID         REFERENCES accounts(id) ON DELETE SET NULL,
  profile_name    VARCHAR(100),
  billing_amount  NUMERIC(8,2) NOT NULL DEFAULT 12.00,
  status          customer_status NOT NULL DEFAULT 'active',
  notes           TEXT,
  created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_customers_account_id ON customers(account_id);
CREATE INDEX idx_customers_status ON customers(status);
CREATE INDEX idx_customers_phone ON customers(phone);

-- ── PAYMENTS ────────────────────────────────────────────────────
CREATE TYPE payment_status AS ENUM ('pending', 'paid', 'overdue', 'waived');

CREATE TABLE payments (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_id     UUID         NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  billing_period  DATE         NOT NULL,        -- first day of the month
  amount          NUMERIC(8,2) NOT NULL,
  status          payment_status NOT NULL DEFAULT 'pending',
  due_date        DATE         NOT NULL,
  paid_at         TIMESTAMPTZ,
  payment_method  VARCHAR(50),
  notes           TEXT,
  created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  UNIQUE(customer_id, billing_period)
);

CREATE INDEX idx_payments_customer_id ON payments(customer_id);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_payments_billing_period ON payments(billing_period);
CREATE INDEX idx_payments_due_date ON payments(due_date);

-- ── NOTIFICATIONS ───────────────────────────────────────────────
CREATE TYPE notif_type AS ENUM (
  'billing_reminder', 'overdue_alert', 'password_changed',
  'welcome', 'admin_summary', 'custom'
);
CREATE TYPE notif_status AS ENUM ('queued', 'sent', 'failed', 'delivered', 'read');
CREATE TYPE notif_provider AS ENUM ('twilio', 'whatsapp_cloud', 'mock');

CREATE TABLE notifications (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_id     UUID         REFERENCES customers(id) ON DELETE SET NULL,
  type            notif_type   NOT NULL,
  phone           VARCHAR(30)  NOT NULL,
  message         TEXT         NOT NULL,
  provider        notif_provider NOT NULL DEFAULT 'whatsapp_cloud',
  status          notif_status NOT NULL DEFAULT 'queued',
  provider_msg_id VARCHAR(255),
  sent_at         TIMESTAMPTZ,
  error_msg       TEXT,
  created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_notifications_customer_id ON notifications(customer_id);
CREATE INDEX idx_notifications_status ON notifications(status);
CREATE INDEX idx_notifications_created_at ON notifications(created_at DESC);

-- ── ACTIVITY LOGS ───────────────────────────────────────────────
CREATE TYPE log_type AS ENUM (
  'payment_received', 'payment_overdue', 'password_changed',
  'customer_added', 'customer_moved', 'account_created',
  'invoice_generated', 'notification_sent', 'system'
);

CREATE TABLE activity_logs (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  type        log_type     NOT NULL,
  entity_type VARCHAR(50),
  entity_id   UUID,
  message     TEXT         NOT NULL,
  metadata    JSONB,
  admin_id    UUID,
  created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_logs_type ON activity_logs(type);
CREATE INDEX idx_logs_created_at ON activity_logs(created_at DESC);
CREATE INDEX idx_logs_entity ON activity_logs(entity_type, entity_id);

-- ── ADMIN USERS ─────────────────────────────────────────────────
CREATE TABLE admin_users (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email           VARCHAR(255) NOT NULL UNIQUE,
  password_hash   VARCHAR(500) NOT NULL,
  name            VARCHAR(255) NOT NULL,
  role            VARCHAR(50)  NOT NULL DEFAULT 'admin',
  last_login_at   TIMESTAMPTZ,
  created_at      TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- ── NOTIFICATION TEMPLATES ──────────────────────────────────────
CREATE TABLE notification_templates (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name        VARCHAR(100) NOT NULL UNIQUE,
  type        notif_type   NOT NULL,
  template    TEXT         NOT NULL,  -- {name}, {amount}, {date} placeholders
  is_active   BOOLEAN      NOT NULL DEFAULT true,
  created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- ── TRIGGERS: auto-update updated_at ────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_accounts_updated
  BEFORE UPDATE ON accounts FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_customers_updated
  BEFORE UPDATE ON customers FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER trg_payments_updated
  BEFORE UPDATE ON payments FOR EACH ROW EXECUTE FUNCTION update_updated_at();
```

---

## ⚙️ Key Source Files

### `src/lib/notifications/whatsapp.ts`
```typescript
// Abstraction layer — swap providers via env var

export interface WhatsAppMessage {
  to: string;
  body: string;
}

export interface NotificationProvider {
  send(msg: WhatsAppMessage): Promise<{ success: boolean; messageId?: string; error?: string }>;
}

// --- Twilio Adapter ---
export class TwilioProvider implements NotificationProvider {
  constructor(
    private accountSid: string,
    private authToken: string,
    private fromNumber: string
  ) {}

  async send(msg: WhatsAppMessage) {
    const url = `https://api.twilio.com/2010-04-01/Accounts/${this.accountSid}/Messages.json`;
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: 'Basic ' + btoa(`${this.accountSid}:${this.authToken}`),
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        From: `whatsapp:${this.fromNumber}`,
        To: `whatsapp:${msg.to}`,
        Body: msg.body,
      }),
    });
    const data = await res.json();
    return { success: res.ok, messageId: data.sid, error: data.message };
  }
}

// --- WhatsApp Cloud API Adapter ---
export class WhatsAppCloudProvider implements NotificationProvider {
  constructor(
    private phoneNumberId: string,
    private accessToken: string
  ) {}

  async send(msg: WhatsAppMessage) {
    const res = await fetch(
      `https://graph.facebook.com/v18.0/${this.phoneNumberId}/messages`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.accessToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: msg.to.replace('+', ''),
          type: 'text',
          text: { body: msg.body },
        }),
      }
    );
    const data = await res.json();
    return {
      success: res.ok,
      messageId: data.messages?.[0]?.id,
      error: data.error?.message,
    };
  }
}

// --- Mock for Development ---
export class MockProvider implements NotificationProvider {
  async send(msg: WhatsAppMessage) {
    console.log(`[MOCK WA] To: ${msg.to} | ${msg.body.substring(0, 60)}...`);
    return { success: true, messageId: 'mock_' + Date.now() };
  }
}

// --- Factory ---
function createProvider(): NotificationProvider {
  const provider = process.env.WA_PROVIDER ?? 'mock';
  if (provider === 'twilio') {
    return new TwilioProvider(
      process.env.TWILIO_ACCOUNT_SID!,
      process.env.TWILIO_AUTH_TOKEN!,
      process.env.TWILIO_FROM_NUMBER!
    );
  }
  if (provider === 'whatsapp_cloud') {
    return new WhatsAppCloudProvider(
      process.env.WA_PHONE_NUMBER_ID!,
      process.env.WA_ACCESS_TOKEN!
    );
  }
  return new MockProvider();
}

export const whatsapp = createProvider();
```

### `src/lib/notifications/templates.ts`
```typescript
export interface TemplateVars {
  name: string;
  amount?: string;
  date?: string;
  days?: number;
  password?: string;
  profile?: string;
  account?: string;
}

const TEMPLATES = {
  billing_reminder: (v: TemplateVars) =>
    `Hi ${v.name}! 👋 Your Netflix subscription payment of $${v.amount} is due on ${v.date}. ` +
    `Please pay on time to avoid service interruption. Thank you! — StreamDesk`,

  overdue_alert: (v: TemplateVars) =>
    `Hi ${v.name} ⚠️ Your Netflix payment of $${v.amount} is now ${v.days} days overdue. ` +
    `Please settle this immediately to avoid account suspension. Reply PAID once done. — StreamDesk`,

  password_changed: (v: TemplateVars) =>
    `Hi ${v.name}! 🔑 Your Netflix account password has been updated. ` +
    `New password: ${v.password}. Keep this safe and do not share it. — StreamDesk`,

  welcome: (v: TemplateVars) =>
    `Welcome to StreamDesk, ${v.name}! 🎉 Your Netflix access is ready.\n` +
    `Profile: ${v.profile} | Account: ${v.account}\nMonthly billing: $${v.amount}/month.\n` +
    `Questions? Reply to this message. — StreamDesk`,
} as const;

export function renderTemplate(
  type: keyof typeof TEMPLATES,
  vars: TemplateVars
): string {
  return TEMPLATES[type](vars);
}
```

### `src/lib/optimization/profitEngine.ts`
```typescript
export interface AccountConfig {
  subscriptionCost: number;   // e.g. 22.99
  extraSlotCost: number;      // cost per extra member slot, e.g. 7.99
  pricePerCustomer: number;   // what you charge per customer
  maxProfiles: number;        // base profile limit (e.g. 4)
  maxExtraSlots: number;      // how many extra slots allowed (e.g. 2)
}

export interface OptimizationResult {
  users: number;
  extraSlots: number;
  capacity: number;
  revenue: number;
  cost: number;
  profit: number;
  margin: number;
}

export interface OptimizationReport {
  results: OptimizationResult[];
  optimal: OptimizationResult;
  breakEven: number;
  recommendation: string;
}

/**
 * Calculates profit for every possible user/slot combination.
 * Returns the full matrix and the optimal configuration.
 */
export function optimizeAccount(config: AccountConfig): OptimizationReport {
  const {
    subscriptionCost,
    extraSlotCost,
    pricePerCustomer,
    maxProfiles,
    maxExtraSlots,
  } = config;

  const results: OptimizationResult[] = [];

  for (let extra = 0; extra <= maxExtraSlots; extra++) {
    const capacity = maxProfiles + extra;
    const totalCost = subscriptionCost + extra * extraSlotCost;

    for (let users = 1; users <= capacity; users++) {
      const revenue = users * pricePerCustomer;
      const profit = revenue - totalCost;
      const margin = revenue > 0 ? profit / revenue : 0;
      results.push({ users, extraSlots: extra, capacity, revenue, cost: totalCost, profit, margin });
    }
  }

  // Find global optimum (max profit)
  const optimal = results.reduce(
    (best, r) => (r.profit > best.profit ? r : best),
    results[0]
  );

  // Break-even point (min users for profit > 0 with no extra slots)
  const baseResults = results.filter(r => r.extraSlots === 0);
  const breakEvenResult = baseResults.find(r => r.profit > 0);
  const breakEven = breakEvenResult?.users ?? -1;

  // Human-readable recommendation
  let recommendation = '';
  const fullCapacity = maxProfiles + maxExtraSlots;
  if (optimal.extraSlots > 0) {
    recommendation = `Add ${optimal.extraSlots} extra member slot(s) and fill to ${optimal.users} users for max profit of $${optimal.profit.toFixed(2)}/mo.`;
  } else if (optimal.users === maxProfiles) {
    recommendation = `Fill all ${maxProfiles} base profiles — no extra slots needed. Max profit: $${optimal.profit.toFixed(2)}/mo.`;
  } else {
    recommendation = `Optimal at ${optimal.users} users out of ${maxProfiles} base profiles. Adding more reduces margin.`;
  }

  return { results, optimal, breakEven, recommendation };
}

/**
 * Portfolio-level analysis across multiple accounts.
 * Suggests when to create a new account vs expand existing ones.
 */
export function analyzePortfolio(accounts: Array<{
  id: string;
  currentUsers: number;
  config: AccountConfig;
}>) {
  return accounts.map(acc => {
    const report = optimizeAccount(acc.config);
    const hasCapacity = acc.currentUsers < acc.config.maxProfiles + acc.config.maxExtraSlots;
    const gapToOptimal = report.optimal.users - acc.currentUsers;
    return {
      accountId: acc.id,
      currentUsers: acc.currentUsers,
      optimalUsers: report.optimal.users,
      maxProfit: report.optimal.profit,
      hasCapacity,
      gapToOptimal,
      shouldCreateNew: !hasCapacity && gapToOptimal <= 0,
      action: !hasCapacity
        ? 'CREATE_NEW_ACCOUNT'
        : gapToOptimal > 0
        ? `ADD_${gapToOptimal}_USERS`
        : 'OPTIMAL',
    };
  });
}
```

### `src/routes/api/payments/generate/+server.ts`
```typescript
import type { RequestHandler } from './$types';
import { db } from '$lib/server/db';
import { json, error } from '@sveltejs/kit';

export const POST: RequestHandler = async ({ request, locals }) => {
  if (!locals.admin) throw error(401, 'Unauthorized');

  const { billingPeriod } = await request.json(); // e.g. "2026-04-01"
  if (!billingPeriod) throw error(400, 'billingPeriod required');

  const customers = await db.query<{
    id: string; billing_amount: number; phone: string;
  }>(
    `SELECT id, billing_amount, phone FROM customers WHERE status != 'inactive'`
  );

  const dueDate = new Date(billingPeriod);
  dueDate.setDate(dueDate.getDate() + 7); // due 7 days after period start

  let created = 0, skipped = 0;

  for (const c of customers.rows) {
    const exists = await db.query(
      `SELECT id FROM payments WHERE customer_id = $1 AND billing_period = $2`,
      [c.id, billingPeriod]
    );
    if (exists.rowCount! > 0) { skipped++; continue; }

    await db.query(
      `INSERT INTO payments (customer_id, billing_period, amount, due_date, status)
       VALUES ($1, $2, $3, $4, 'pending')`,
      [c.id, billingPeriod, c.billing_amount, dueDate.toISOString().split('T')[0]]
    );
    created++;
  }

  await db.query(
    `INSERT INTO activity_logs (type, message, metadata)
     VALUES ('invoice_generated', $1, $2)`,
    [
      `Auto-generated ${created} invoices for ${billingPeriod}`,
      JSON.stringify({ billingPeriod, created, skipped }),
    ]
  );

  return json({ created, skipped });
};
```

### `src/routes/api/notifications/bulk/+server.ts`
```typescript
import type { RequestHandler } from './$types';
import { db } from '$lib/server/db';
import { whatsapp } from '$lib/notifications/whatsapp';
import { renderTemplate } from '$lib/notifications/templates';
import { json, error } from '@sveltejs/kit';

export const POST: RequestHandler = async ({ request, locals }) => {
  if (!locals.admin) throw error(401, 'Unauthorized');

  const { type } = await request.json(); // 'billing_reminder' | 'overdue_alert'

  let query = '';
  if (type === 'overdue_alert') {
    query = `
      SELECT c.id, c.name, c.phone, p.amount,
             EXTRACT(DAY FROM NOW() - p.due_date)::int AS days_overdue
      FROM customers c
      JOIN payments p ON p.customer_id = c.id
      WHERE p.status = 'overdue' AND c.status = 'overdue'
    `;
  } else {
    // billing_reminder: due in next 5 days and not yet paid
    query = `
      SELECT c.id, c.name, c.phone, p.amount, p.due_date
      FROM customers c
      JOIN payments p ON p.customer_id = c.id
      WHERE p.status = 'pending'
        AND p.due_date BETWEEN NOW() AND NOW() + INTERVAL '5 days'
    `;
  }

  const { rows } = await db.query(query);
  const results = [];

  for (const row of rows) {
    const message = renderTemplate(type as any, {
      name: row.name.split(' ')[0],
      amount: Number(row.amount).toFixed(2),
      date: row.due_date?.toLocaleDateString('en-US', { month: 'long', day: 'numeric' }),
      days: row.days_overdue,
    });

    const result = await whatsapp.send({ to: row.phone, body: message });

    await db.query(
      `INSERT INTO notifications (customer_id, type, phone, message, status, provider_msg_id, sent_at)
       VALUES ($1, $2, $3, $4, $5, $6, NOW())`,
      [
        row.id, type, row.phone, message,
        result.success ? 'sent' : 'failed',
        result.messageId ?? null,
      ]
    );

    results.push({ customerId: row.id, name: row.name, success: result.success });
  }

  return json({ sent: results.filter(r => r.success).length, total: results.length, results });
};
```

### `src/routes/api/optimization/+server.ts`
```typescript
import type { RequestHandler } from './$types';
import { db } from '$lib/server/db';
import { optimizeAccount, analyzePortfolio } from '$lib/optimization/profitEngine';
import { json, error } from '@sveltejs/kit';

export const GET: RequestHandler = async ({ locals }) => {
  if (!locals.admin) throw error(401, 'Unauthorized');

  const { rows: accounts } = await db.query(`
    SELECT a.id, a.email, a.monthly_cost, a.max_profiles, a.extra_slots,
           COUNT(c.id)::int AS current_users,
           COALESCE(AVG(c.billing_amount), 12)::numeric AS avg_billing
    FROM accounts a
    LEFT JOIN customers c ON c.account_id = a.id AND c.status = 'active'
    WHERE a.is_active = true
    GROUP BY a.id
  `);

  const portfolio = analyzePortfolio(
    accounts.map(a => ({
      id: a.id,
      currentUsers: a.current_users,
      config: {
        subscriptionCost: Number(a.monthly_cost),
        extraSlotCost: 7.99,
        pricePerCustomer: Number(a.avg_billing),
        maxProfiles: a.max_profiles,
        maxExtraSlots: a.extra_slots,
      },
    }))
  );

  const detailed = accounts.map(a => {
    const report = optimizeAccount({
      subscriptionCost: Number(a.monthly_cost),
      extraSlotCost: 7.99,
      pricePerCustomer: Number(a.avg_billing),
      maxProfiles: a.max_profiles,
      maxExtraSlots: a.extra_slots,
    });
    return { accountId: a.id, email: a.email, ...report };
  });

  return json({ portfolio, detailed });
};
```

### `src/lib/server/db.ts`
```typescript
import pg from 'pg';
import { POSTGRES_URL } from '$env/static/private';

const pool = new pg.Pool({ connectionString: POSTGRES_URL, ssl: { rejectUnauthorized: false } });

export const db = {
  query: <T = any>(text: string, params?: any[]) =>
    pool.query<T>(text, params),
  transaction: async <T>(fn: (client: pg.PoolClient) => Promise<T>): Promise<T> => {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');
      const result = await fn(client);
      await client.query('COMMIT');
      return result;
    } catch (e) {
      await client.query('ROLLBACK');
      throw e;
    } finally {
      client.release();
    }
  },
};
```

---

## 🔐 Environment Variables (`.env.example`)

```bash
# Database
POSTGRES_URL=postgresql://user:pass@host:5432/streamdesk

# Authentication (JWT)
JWT_SECRET=your-256-bit-secret-here

# WhatsApp Provider: twilio | whatsapp_cloud | mock
WA_PROVIDER=mock

# Twilio (if WA_PROVIDER=twilio)
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=your_auth_token
TWILIO_FROM_NUMBER=+14155238886

# WhatsApp Cloud API (if WA_PROVIDER=whatsapp_cloud)
WA_PHONE_NUMBER_ID=123456789012345
WA_ACCESS_TOKEN=EAAxxxxxxxxx...

# App
PUBLIC_APP_URL=https://your-domain.com
ADMIN_EMAIL=admin@yourdomain.com
ADMIN_PASSWORD_HASH=bcrypt_hash_here
```

---

## 🚀 Setup Instructions

### Prerequisites
- Node.js 20+
- PostgreSQL 15+
- pnpm (recommended)

### 1. Clone & Install
```bash
git clone https://github.com/your-org/streamdesk.git
cd streamdesk
pnpm install
```

### 2. Database Setup
```bash
# Create database
createdb streamdesk

# Run schema
psql -d streamdesk -f database/schema.sql

# Optional: seed sample data
psql -d streamdesk -f database/seed.sql
```

### 3. Configure Environment
```bash
cp .env.example .env
# Edit .env with your values
```

### 4. Dev Server
```bash
pnpm dev
# Open http://localhost:5173
```

### 5. Production Build
```bash
pnpm build
pnpm preview
```

### Deploy to Fly.io / Railway / Render
```bash
# Fly.io example
fly launch
fly secrets set POSTGRES_URL="..." JWT_SECRET="..."
fly deploy
```

---

## 📦 `package.json`
```json
{
  "name": "streamdesk",
  "version": "1.0.0",
  "scripts": {
    "dev": "vite dev",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@sveltejs/kit": "^2.0.0",
    "svelte": "^4.0.0",
    "pg": "^8.11.0",
    "bcryptjs": "^2.4.3",
    "jsonwebtoken": "^9.0.0",
    "chart.js": "^4.4.1"
  },
  "devDependencies": {
    "@sveltejs/adapter-node": "^3.0.0",
    "vite": "^5.0.0",
    "typescript": "^5.0.0"
  }
}
```

---

## 🔄 Scheduled Jobs (cron)

```typescript
// Run via node-cron or external scheduler (e.g., pg_cron, Fly.io cron machines)

// Every 1st of month at 8am: generate invoices
// 0 8 1 * * → POST /api/payments/generate { billingPeriod: "YYYY-MM-01" }

// Every day at 9am: send overdue reminders to customers overdue > 3 days
// 0 9 * * * → POST /api/notifications/bulk { type: "overdue_alert" }

// Every Monday at 9am: send admin summary
// 0 9 * * 1 → POST /api/notifications/admin-summary

// Every 5th of month: send billing reminders (due on 1st)
// 0 9 5 * * → POST /api/notifications/bulk { type: "billing_reminder" }
```

---

## Architecture Notes

- **Auth**: JWT stored in httpOnly cookie. `+layout.server.ts` guards all routes except `/login`.
- **Encryption**: Netflix account passwords are AES-256 encrypted before storing (never plain text).
- **WA Abstraction**: Swap providers by changing `WA_PROVIDER` env — zero code changes needed.
- **Optimization engine**: Pure functions with no DB dependencies — fully testable in isolation.
- **CSV export**: All table views have an export button using a simple `csv.ts` utility that converts row data to downloadable CSV blobs.
