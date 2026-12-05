-- Grant schema and table privileges to Supabase API roles.
-- Row Level Security (RLS) policies in 20260412000001_initial_schema.sql
-- enforce row-level access control on top of these table-level grants.

grant usage on schema public to anon, authenticated, service_role;

-- Public (anon) read access on public portfolio tables
grant select on table
  public.profile,
  public.stats,
  public.services,
  public.testimonials,
  public.workstation,
  public.projects,
  public.site_settings
to anon;

-- Public (anon) can submit contact messages
grant insert on table public.messages to anon;

-- Authenticated admin & service_role full access on all portfolio tables
grant select, insert, update, delete on table
  public.profile,
  public.stats,
  public.services,
  public.testimonials,
  public.workstation,
  public.projects,
  public.messages,
  public.site_settings
to authenticated, service_role;

-- Sequences (if any)
grant usage, select on all sequences in schema public to anon, authenticated, service_role;
