import type { Pool } from "pg";

// Auto-create all tables on first use so a fresh/empty database
// (e.g. a new Neon Postgres) works without manual migration steps.
// DDL mirrors src/db/schema.ts (Drizzle) exactly; IF NOT EXISTS makes
// it idempotent and safe to run on every cold start.
const DDL = `
CREATE TABLE IF NOT EXISTS lawyers (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  bar_id VARCHAR(100) UNIQUE,
  tin CHAR(12) UNIQUE,
  email VARCHAR(100) UNIQUE NOT NULL,
  phone_number VARCHAR(15) NOT NULL,
  subscription_status VARCHAR(50) DEFAULT 'inactive',
  plan VARCHAR(20) DEFAULT 'free',
  billing_cycle VARCHAR(20),
  current_period_end TIMESTAMPTZ,
  payment_ref VARCHAR(100),
  created_at TIMESTAMPTZ DEFAULT now()
);
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'associate',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lawyer_id INTEGER REFERENCES lawyers(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  plan VARCHAR(20) NOT NULL DEFAULT 'pro',
  billing_cycle VARCHAR(20) NOT NULL DEFAULT 'monthly',
  status VARCHAR(20) NOT NULL DEFAULT 'active',
  amount_bdt INTEGER NOT NULL,
  currency VARCHAR(3) NOT NULL DEFAULT 'BDT',
  current_period_start TIMESTAMPTZ NOT NULL,
  current_period_end TIMESTAMPTZ NOT NULL,
  payment_method VARCHAR(50) NOT NULL,
  provider_trx_id VARCHAR(100),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subscription_id UUID REFERENCES subscriptions(id) ON DELETE SET NULL,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  lawyer_id INTEGER REFERENCES lawyers(id) ON DELETE SET NULL,
  amount_bdt INTEGER NOT NULL,
  method VARCHAR(50) NOT NULL,
  provider VARCHAR(50) NOT NULL,
  provider_payment_id VARCHAR(100),
  provider_trx_id VARCHAR(100),
  status VARCHAR(20) NOT NULL DEFAULT 'initiated',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS clients (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lawyer_id INTEGER REFERENCES lawyers(id) ON DELETE CASCADE,
  client_code TEXT NOT NULL UNIQUE,
  name VARCHAR(255) NOT NULL,
  taxpayer_type VARCHAR(50) NOT NULL DEFAULT 'individual',
  client_type TEXT NOT NULL DEFAULT 'individual',
  nid VARCHAR(17) UNIQUE,
  tin CHAR(12) UNIQUE,
  is_resident BOOLEAN DEFAULT true,
  gender_category VARCHAR(50) DEFAULT 'general',
  gender TEXT,
  taxpayer_category TEXT NOT NULL DEFAULT 'general',
  location TEXT NOT NULL DEFAULT 'other',
  bin TEXT,
  phone TEXT,
  email TEXT,
  address TEXT,
  business_type TEXT,
  vat_registered BOOLEAN NOT NULL DEFAULT false,
  status TEXT NOT NULL DEFAULT 'active',
  notes TEXT,
  created_by UUID REFERENCES users(id),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS client_bank_accounts (
  id SERIAL PRIMARY KEY,
  client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  bank_name VARCHAR(150) NOT NULL,
  branch_name VARCHAR(150),
  account_number VARCHAR(50) NOT NULL,
  total_deposit NUMERIC(15,2) DEFAULT '0.00',
  closing_balance NUMERIC(15,2) DEFAULT '0.00',
  interest_earned NUMERIC(15,2) DEFAULT '0.00',
  tds_deducted NUMERIC(15,2) DEFAULT '0.00',
  created_at TIMESTAMPTZ DEFAULT now()
);
CREATE TABLE IF NOT EXISTS documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  category TEXT NOT NULL,
  title TEXT NOT NULL,
  notes TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  expiry_date DATE,
  uploaded_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS tax_returns (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  assessment_year VARCHAR(9) NOT NULL,
  income_year VARCHAR(9) NOT NULL DEFAULT '2025-2026',
  total_income NUMERIC(15,2) NOT NULL DEFAULT '0.00',
  previous_year_income NUMERIC(15,2) DEFAULT '0.00',
  has_large_loan_no_bank BOOLEAN DEFAULT false,
  has_exempt_income BOOLEAN DEFAULT false,
  book_of_accounts_maintained BOOLEAN DEFAULT true,
  audit_risk_score NUMERIC(5,2) DEFAULT '0.00',
  is_risk_shielded BOOLEAN DEFAULT false,
  submission_date DATE,
  return_type TEXT NOT NULL DEFAULT 'IT-11',
  status TEXT NOT NULL DEFAULT 'draft',
  income_salary NUMERIC(14,2) NOT NULL DEFAULT '0',
  income_business NUMERIC(14,2) NOT NULL DEFAULT '0',
  income_property NUMERIC(14,2) NOT NULL DEFAULT '0',
  income_capital_gain NUMERIC(14,2) NOT NULL DEFAULT '0',
  income_agricultural NUMERIC(14,2) NOT NULL DEFAULT '0',
  income_other NUMERIC(14,2) NOT NULL DEFAULT '0',
  investment_amount NUMERIC(14,2) NOT NULL DEFAULT '0',
  loan_interest NUMERIC(14,2) NOT NULL DEFAULT '0',
  donations NUMERIC(14,2) NOT NULL DEFAULT '0',
  total_assets NUMERIC(14,2) NOT NULL DEFAULT '0',
  total_liabilities NUMERIC(14,2) NOT NULL DEFAULT '0',
  tds_amount NUMERIC(14,2) NOT NULL DEFAULT '0',
  advance_tax_paid NUMERIC(14,2) NOT NULL DEFAULT '0',
  has_business_audit BOOLEAN NOT NULL DEFAULT false,
  calculation JSONB,
  audit_risk_level TEXT NOT NULL DEFAULT 'low',
  audit_issues JSONB,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS gift_records (
  id SERIAL PRIMARY KEY,
  donor_client_id UUID NOT NULL REFERENCES clients(id) ON DELETE CASCADE,
  recipient_name VARCHAR(255) NOT NULL,
  relationship VARCHAR(100) NOT NULL,
  gift_description TEXT NOT NULL,
  fair_market_value NUMERIC(15,2) NOT NULL,
  gift_tax_payable NUMERIC(15,2) DEFAULT '0.00',
  created_at TIMESTAMPTZ DEFAULT now()
);
CREATE TABLE IF NOT EXISTS deadlines (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID REFERENCES clients(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'income_tax',
  due_date DATE NOT NULL,
  status TEXT NOT NULL DEFAULT 'upcoming',
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS activity_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  client_id UUID REFERENCES clients(id) ON DELETE CASCADE,
  actor_id UUID REFERENCES users(id),
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  slug VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  excerpt TEXT,
  author_name VARCHAR(150) NOT NULL,
  author_role VARCHAR(50) NOT NULL DEFAULT 'developer',
  author_title VARCHAR(150),
  category VARCHAR(100) NOT NULL DEFAULT 'tax_tech',
  tags TEXT,
  likes_count INTEGER DEFAULT 0,
  read_minutes INTEGER DEFAULT 3,
  is_featured BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) NOT NULL UNIQUE,
  phone VARCHAR(50),
  name VARCHAR(150),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
`;

let initPromise: Promise<void> | null = null;

export function ensureSchema(pool: Pool): Promise<void> {
  if (!initPromise) {
    initPromise = pool
      .query(DDL)
      .then(() => undefined)
      .catch((err) => {
        // Allow a later request to retry; never crash the caller.
        initPromise = null;
        console.error("[BTCP] Database schema init failed:", err);
      });
  }
  return initPromise;
}
