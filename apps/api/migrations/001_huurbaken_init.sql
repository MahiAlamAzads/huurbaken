-- Huurbaken Immobilien GmbH — Production PostgreSQL Schema
-- Follows Postgres best practices: timestamptz, numeric for money, check constraints,
-- targeted indexes, and Row-Level Security enabled on all tables.

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE IF NOT EXISTS public.huurbaken_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  reference_code text NOT NULL UNIQUE,
  locale text NOT NULL CHECK (locale IN ('nl', 'en')),
  property_type text NOT NULL CHECK (property_type IN ('apartment', 'single_family', 'multi_family', 'mixed_use', 'portfolio')),
  city text NOT NULL,
  postal_code text,
  units_count text NOT NULL CHECK (units_count IN ('1', '2-5', '6-15', '16-40', '40+')),
  estimated_annual_rent text NOT NULL DEFAULT 'unknown',
  timeframe text NOT NULL DEFAULT 'exploring',
  owner_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  preferred_contact_time text NOT NULL DEFAULT 'anytime',
  notes text,
  status text NOT NULL DEFAULT 'received' CHECK (status IN ('received', 'under_review', 'indicative_offer_ready', 'inspection_scheduled', 'notary_closing', 'archived')),
  priority text NOT NULL DEFAULT 'normal' CHECK (priority IN ('high', 'normal', 'low')),
  advisor_desk text NOT NULL,
  indicative_offer_low_eur numeric(14, 2),
  indicative_offer_high_eur numeric(14, 2),
  internal_notes text,
  activity_log jsonb NOT NULL DEFAULT '[]'::jsonb,
  submitted_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_huurbaken_inquiries_status_submitted
  ON public.huurbaken_inquiries (status, submitted_at DESC);

CREATE INDEX IF NOT EXISTS idx_huurbaken_inquiries_desk
  ON public.huurbaken_inquiries (advisor_desk);

CREATE INDEX IF NOT EXISTS idx_huurbaken_inquiries_submitted
  ON public.huurbaken_inquiries (submitted_at DESC);

ALTER TABLE public.huurbaken_inquiries ENABLE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS public.huurbaken_properties (
  id text PRIMARY KEY,
  title_nl text NOT NULL,
  title_en text NOT NULL,
  city text NOT NULL,
  district text NOT NULL,
  state text NOT NULL,
  property_type text NOT NULL CHECK (property_type IN ('apartment', 'single_family', 'multi_family', 'mixed_use')),
  units integer NOT NULL CHECK (units >= 1),
  living_area_sqm integer NOT NULL CHECK (living_area_sqm >= 10),
  price_eur numeric(14, 2) NOT NULL CHECK (price_eur > 0),
  annual_net_rent_eur numeric(14, 2) NOT NULL CHECK (annual_net_rent_eur > 0),
  gross_yield_percent numeric(5, 2) NOT NULL,
  year_built integer NOT NULL CHECK (year_built >= 1800 AND year_built <= 2100),
  energy_class text NOT NULL CHECK (energy_class IN ('A', 'B', 'C', 'D', 'E', 'F')),
  occupancy text NOT NULL DEFAULT '100% rented',
  image text NOT NULL,
  highlights_nl text[] NOT NULL DEFAULT '{}'::text[],
  highlights_en text[] NOT NULL DEFAULT '{}'::text[],
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_huurbaken_properties_city
  ON public.huurbaken_properties (lower(city));

CREATE INDEX IF NOT EXISTS idx_huurbaken_properties_type_yield
  ON public.huurbaken_properties (property_type, gross_yield_percent DESC);

ALTER TABLE public.huurbaken_properties ENABLE ROW LEVEL SECURITY;
