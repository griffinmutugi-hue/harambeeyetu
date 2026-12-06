CREATE OR REPLACE VIEW public.donor_leaderboard
WITH (security_invoker = false)
AS
WITH grouped_donations AS (
  SELECT
    CASE
      WHEN d.is_anonymous THEN 'anonymous:' || d.id::text
      WHEN d.donor_id IS NOT NULL THEN 'user:' || d.donor_id::text
      WHEN NULLIF(lower(btrim(d.donor_name)), '') IS NOT NULL THEN 'name:' || lower(btrim(d.donor_name))
      ELSE 'anonymous:' || d.id::text
    END AS donor_key,
    CASE
      WHEN d.is_anonymous OR NULLIF(btrim(d.donor_name), '') IS NULL THEN 'Anonymous'
      ELSE btrim(d.donor_name)
    END AS display_name,
    d.amount
  FROM public.donations AS d
)
SELECT
  display_name AS donor_name,
  SUM(amount)::numeric AS total_amount
FROM grouped_donations
GROUP BY donor_key, display_name;

CREATE OR REPLACE VIEW public.campaign_donor_leaderboard
WITH (security_invoker = false)
AS
WITH grouped_donations AS (
  SELECT
    d.campaign_id,
    CASE
      WHEN d.is_anonymous THEN 'anonymous:' || d.id::text
      WHEN d.donor_id IS NOT NULL THEN 'user:' || d.donor_id::text
      WHEN NULLIF(lower(btrim(d.donor_name)), '') IS NOT NULL THEN 'name:' || lower(btrim(d.donor_name))
      ELSE 'anonymous:' || d.id::text
    END AS donor_key,
    CASE
      WHEN d.is_anonymous OR NULLIF(btrim(d.donor_name), '') IS NULL THEN 'Anonymous'
      ELSE btrim(d.donor_name)
    END AS display_name,
    d.amount
  FROM public.donations AS d
)
SELECT
  campaign_id,
  display_name AS donor_name,
  SUM(amount)::numeric AS total_amount
FROM grouped_donations
GROUP BY campaign_id, donor_key, display_name;

REVOKE ALL ON public.donor_leaderboard FROM PUBLIC, anon, authenticated, service_role;
REVOKE ALL ON public.campaign_donor_leaderboard FROM PUBLIC, anon, authenticated, service_role;
GRANT SELECT ON public.donor_leaderboard TO anon, authenticated, service_role;
GRANT SELECT ON public.campaign_donor_leaderboard TO anon, authenticated, service_role;

COMMENT ON VIEW public.donor_leaderboard IS 'Public aggregate donor totals; donor identity keys are used only for grouping and are never returned.';
COMMENT ON VIEW public.campaign_donor_leaderboard IS 'Public per-campaign aggregate donor totals; donor identity keys are used only for grouping and are never returned.';