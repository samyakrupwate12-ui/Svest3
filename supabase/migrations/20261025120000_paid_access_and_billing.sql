-- ============================================================
-- SVEST PAID ACCESS & BILLING SCHEMA (CAT & NISM)
-- Migration: 20261025120000_paid_access_and_billing.sql
-- ============================================================

BEGIN;

-- 1. SERVER-MANAGED PLANS
CREATE TABLE IF NOT EXISTS public.plans (
  id text PRIMARY KEY,
  name text NOT NULL,
  description text NOT NULL DEFAULT '',
  category text NOT NULL CHECK (category IN ('cat', 'nism')),
  price_paise integer NOT NULL CHECK (price_paise > 0),
  duration_days integer NOT NULL CHECK (duration_days > 0),
  target_scope text NOT NULL, -- 'cat' | 'nism-series-xv' | 'nism-series-va' | 'nism-series-xa' | 'nism-all-bundle'
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now()
);

-- Seed initial official plans
INSERT INTO public.plans (id, name, description, category, price_paise, duration_days, target_scope, is_active)
VALUES
  ('cat-30d', 'CAT 30-Day Plan', 'Unlock Daily Sprint, full practice questions, and all CAT PYQs for 30 days.', 'cat', 19900, 30, 'cat', true),
  ('cat-annual', 'CAT Annual Plan', 'Full preparation access for 365 days. Daily Sprint, practice bank, and all CAT PYQs.', 'cat', 79900, 365, 'cat', true),
  ('nism-series-xv-90d', 'NISM Series XV: Research Analyst', 'Unlock all 5 Research Analyst mock tests for 90 days.', 'nism', 14900, 90, 'nism-series-xv', true),
  ('nism-series-va-90d', 'NISM Series V-A: Mutual Fund Distributor', 'Unlock all 5 Mutual Fund Distributor mock tests for 90 days.', 'nism', 14900, 90, 'nism-series-va', true),
  ('nism-series-xa-90d', 'NISM Series X-A: Investment Adviser', 'Unlock all 5 Investment Adviser mock tests for 90 days.', 'nism', 14900, 90, 'nism-series-xa', true),
  ('nism-all-bundle-180d', 'NISM All-Certification Bundle', 'Unlock all 15 mock tests across all 3 NISM certifications for 180 days.', 'nism', 34900, 180, 'nism-all-bundle', true)
ON CONFLICT (id) DO UPDATE SET
  name = EXCLUDED.name,
  description = EXCLUDED.description,
  price_paise = EXCLUDED.price_paise,
  duration_days = EXCLUDED.duration_days,
  target_scope = EXCLUDED.target_scope,
  is_active = EXCLUDED.is_active;

-- 2. ORDERS (Linked to authenticated users and plan snapshots)
CREATE TABLE IF NOT EXISTS public.orders (
  id text PRIMARY KEY, -- Provider order ID (e.g. order_...) or unique internal order ID
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  plan_id text NOT NULL REFERENCES public.plans(id),
  plan_snapshot jsonb NOT NULL,
  amount_paise integer NOT NULL CHECK (amount_paise > 0),
  currency text NOT NULL DEFAULT 'INR',
  status text NOT NULL DEFAULT 'created' CHECK (status IN ('created', 'attempted', 'paid', 'failed')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON public.orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON public.orders(status);

-- 3. VERIFIED PAYMENTS
CREATE TABLE IF NOT EXISTS public.payments (
  id text PRIMARY KEY, -- Provider payment ID (e.g. pay_...)
  order_id text NOT NULL REFERENCES public.orders(id),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  amount_paise integer NOT NULL CHECK (amount_paise > 0),
  currency text NOT NULL DEFAULT 'INR',
  status text NOT NULL DEFAULT 'captured' CHECK (status IN ('captured', 'refunded', 'failed')),
  method text,
  razorpay_signature text,
  captured_at timestamptz NOT NULL DEFAULT now(),
  raw_payload jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_payments_user_id ON public.payments(user_id);
CREATE INDEX IF NOT EXISTS idx_payments_order_id ON public.payments(order_id);

-- 4. ACCESS GRANTS (Entitlements linked to funding payment)
CREATE TABLE IF NOT EXISTS public.access_grants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  scope text NOT NULL CHECK (scope IN ('cat', 'nism-series-xv', 'nism-series-va', 'nism-series-xa', 'nism-all-bundle')),
  payment_id text REFERENCES public.payments(id) ON DELETE SET NULL,
  starts_at timestamptz NOT NULL,
  expires_at timestamptz NOT NULL,
  is_revoked boolean NOT NULL DEFAULT false,
  revoked_reason text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_access_grants_user_scope ON public.access_grants(user_id, scope, expires_at);

-- 5. CAT DAILY SPRINT TRIAL (Single 120-hour trial per student)
CREATE TABLE IF NOT EXISTS public.cat_trial_status (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  trial_started_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now()
);

-- 6. CAT PRACTICE QUESTION USAGE (10 distinct questions per section)
CREATE TABLE IF NOT EXISTS public.cat_practice_usage (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  section text NOT NULL CHECK (section IN ('VARC', 'DILR', 'QA')),
  question_id text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT uq_cat_practice_user_sec_q UNIQUE (user_id, section, question_id)
);
CREATE INDEX IF NOT EXISTS idx_practice_usage_user_section ON public.cat_practice_usage(user_id, section);

-- 7. WEBHOOK EVENTS (Duplicate-safe event processing log)
CREATE TABLE IF NOT EXISTS public.webhook_events (
  id text PRIMARY KEY, -- Provider event id
  event_type text NOT NULL,
  payload jsonb NOT NULL,
  processed_at timestamptz NOT NULL DEFAULT now()
);

-- 8. AUDIT LOGS (Immutable transaction & access event trail)
CREATE TABLE IF NOT EXISTS public.audit_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  action text NOT NULL,
  details jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_audit_logs_user_id ON public.audit_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_action ON public.audit_logs(action);

-- 9. ROW LEVEL SECURITY (Least-privilege owner access, zero client writes)
ALTER TABLE public.plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.payments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.access_grants ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cat_trial_status ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.cat_practice_usage ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.webhook_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- Revoke all direct write privileges from client roles
REVOKE ALL ON public.plans, public.orders, public.payments, public.access_grants,
               public.cat_trial_status, public.cat_practice_usage,
               public.webhook_events, public.audit_logs FROM anon, authenticated;

-- Grant selective read privileges
GRANT SELECT ON public.plans TO anon, authenticated;
GRANT SELECT ON public.orders, public.payments, public.access_grants,
                public.cat_trial_status, public.cat_practice_usage TO authenticated;

-- RLS Policies
DROP POLICY IF EXISTS "Public can view active plans" ON public.plans;
CREATE POLICY "Public can view active plans"
  ON public.plans FOR SELECT
  USING (is_active = true);

DROP POLICY IF EXISTS "Users can read own orders" ON public.orders;
CREATE POLICY "Users can read own orders"
  ON public.orders FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can read own payments" ON public.payments;
CREATE POLICY "Users can read own payments"
  ON public.payments FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can read own access grants" ON public.access_grants;
CREATE POLICY "Users can read own access grants"
  ON public.access_grants FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can read own trial status" ON public.cat_trial_status;
CREATE POLICY "Users can read own trial status"
  ON public.cat_trial_status FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can read own practice usage" ON public.cat_practice_usage;
CREATE POLICY "Users can read own practice usage"
  ON public.cat_practice_usage FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

-- 10. ATOMIC FULFILLMENT FUNCTION
-- Called by backend checkout verification or webhook
CREATE OR REPLACE FUNCTION public.fulfill_access_grant(
  p_order_id text,
  p_payment_id text,
  p_user_id uuid,
  p_amount_paise integer,
  p_method text,
  p_signature text,
  p_raw_payload jsonb
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_order record;
  v_plan record;
  v_existing_payment record;
  v_current_grant record;
  v_starts_at timestamptz;
  v_expires_at timestamptz;
  v_grant_id uuid;
  v_now timestamptz := clock_timestamp();
BEGIN
  -- 1. Check if payment was already recorded
  SELECT * INTO v_existing_payment FROM public.payments WHERE id = p_payment_id;
  IF FOUND THEN
    -- Already fulfilled! Return existing grant info
    SELECT * INTO v_current_grant FROM public.access_grants WHERE payment_id = p_payment_id;
    RETURN jsonb_build_object(
      'status', 'already_processed',
      'payment_id', p_payment_id,
      'scope', v_current_grant.scope,
      'expires_at', v_current_grant.expires_at
    );
  END IF;

  -- 2. Verify order exists and belongs to user
  SELECT * INTO v_order FROM public.orders WHERE id = p_order_id FOR UPDATE;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Order not found: %', p_order_id;
  END IF;

  IF v_order.user_id <> p_user_id THEN
    RAISE EXCEPTION 'Order user mismatch';
  END IF;

  -- 3. Verify plan
  SELECT * INTO v_plan FROM public.plans WHERE id = v_order.plan_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'Plan not found: %', v_order.plan_id;
  END IF;

  IF v_order.amount_paise <> p_amount_paise THEN
    RAISE EXCEPTION 'Payment amount mismatch: expected %, got %', v_order.amount_paise, p_amount_paise;
  END IF;

  -- 4. Record payment
  INSERT INTO public.payments (
    id, order_id, user_id, amount_paise, currency, status, method,
    razorpay_signature, captured_at, raw_payload
  ) VALUES (
    p_payment_id, p_order_id, p_user_id, p_amount_paise, 'INR', 'captured', p_method,
    p_signature, v_now, p_raw_payload
  );

  -- 5. Mark order as paid
  UPDATE public.orders
  SET status = 'paid', updated_at = v_now
  WHERE id = p_order_id;

  -- 6. Calculate renewal extension: extend from GREATEST(now, current active expiry)
  SELECT * INTO v_current_grant
  FROM public.access_grants
  WHERE user_id = p_user_id
    AND scope = v_plan.target_scope
    AND is_revoked = false
    AND expires_at > v_now
  ORDER BY expires_at DESC
  LIMIT 1
  FOR UPDATE;

  IF FOUND THEN
    v_starts_at := v_current_grant.expires_at;
    v_expires_at := v_current_grant.expires_at + (v_plan.duration_days || ' days')::interval;
  ELSE
    v_starts_at := v_now;
    v_expires_at := v_now + (v_plan.duration_days || ' days')::interval;
  END IF;

  -- 7. Insert new grant tied to this payment
  INSERT INTO public.access_grants (
    user_id, scope, payment_id, starts_at, expires_at, is_revoked, created_at, updated_at
  ) VALUES (
    p_user_id, v_plan.target_scope, p_payment_id, v_starts_at, v_expires_at, false, v_now, v_now
  ) RETURNING id INTO v_grant_id;

  -- 8. Audit log
  INSERT INTO public.audit_logs (user_id, action, details)
  VALUES (
    p_user_id,
    'access_granted',
    jsonb_build_object(
      'order_id', p_order_id,
      'payment_id', p_payment_id,
      'plan_id', v_plan.id,
      'scope', v_plan.target_scope,
      'amount_paise', p_amount_paise,
      'starts_at', v_starts_at,
      'expires_at', v_expires_at,
      'grant_id', v_grant_id
    )
  );

  RETURN jsonb_build_object(
    'status', 'success',
    'grant_id', v_grant_id,
    'payment_id', p_payment_id,
    'scope', v_plan.target_scope,
    'starts_at', v_starts_at,
    'expires_at', v_expires_at
  );
END;
$$;

-- 11. TRANSACTIONAL PRACTICE QUESTION RECORDING
CREATE OR REPLACE FUNCTION public.record_practice_question_usage(
  p_user_id uuid,
  p_section text,
  p_question_id text,
  p_max_allowed integer DEFAULT 10
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_existing_count integer;
  v_already_used boolean;
BEGIN
  -- Check if already used by this student
  SELECT EXISTS(
    SELECT 1 FROM public.cat_practice_usage
    WHERE user_id = p_user_id AND section = p_section AND question_id = p_question_id
  ) INTO v_already_used;

  IF v_already_used THEN
    SELECT COUNT(*) INTO v_existing_count
    FROM public.cat_practice_usage
    WHERE user_id = p_user_id AND section = p_section;

    RETURN jsonb_build_object(
      'allowed', true,
      'already_used', true,
      'section', p_section,
      'used_count', v_existing_count,
      'max_allowed', p_max_allowed
    );
  END IF;

  -- Lock user-section rows to prevent concurrent race conditions
  PERFORM 1 FROM public.cat_practice_usage
  WHERE user_id = p_user_id AND section = p_section
  FOR UPDATE;

  SELECT COUNT(*) INTO v_existing_count
  FROM public.cat_practice_usage
  WHERE user_id = p_user_id AND section = p_section;

  IF v_existing_count >= p_max_allowed THEN
    RETURN jsonb_build_object(
      'allowed', false,
      'already_used', false,
      'section', p_section,
      'used_count', v_existing_count,
      'max_allowed', p_max_allowed
    );
  END IF;

  -- Insert new usage
  INSERT INTO public.cat_practice_usage (user_id, section, question_id)
  VALUES (p_user_id, p_section, p_question_id)
  ON CONFLICT (user_id, section, question_id) DO NOTHING;

  SELECT COUNT(*) INTO v_existing_count
  FROM public.cat_practice_usage
  WHERE user_id = p_user_id AND section = p_section;

  RETURN jsonb_build_object(
    'allowed', true,
    'already_used', false,
    'section', p_section,
    'used_count', v_existing_count,
    'max_allowed', p_max_allowed
  );
END;
$$;

COMMIT;
