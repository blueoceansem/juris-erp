CREATE TABLE public.leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  company text NOT NULL,
  role text NOT NULL,
  offerings text[] NOT NULL DEFAULT '{}',
  source text NOT NULL DEFAULT 'jungle-erp-lp',
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX leads_created_at_idx ON public.leads (created_at DESC);
GRANT ALL ON public.leads TO service_role;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
CREATE POLICY "No public access to leads" ON public.leads FOR ALL TO anon, authenticated USING (false) WITH CHECK (false);