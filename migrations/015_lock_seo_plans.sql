-- seo_plans / seo_plan_tasks had a policy named "Service role full access" that
-- actually applied to every role, so anyone holding the public anon key could
-- read, change or delete plans. The service role bypasses RLS and needs no policy.
drop policy if exists "Service role full access on seo_plans" on seo_plans;
drop policy if exists "Service role full access on seo_plan_tasks" on seo_plan_tasks;

alter table seo_plans enable row level security;
alter table seo_plan_tasks enable row level security;

revoke all on seo_plans, seo_plan_tasks from anon, authenticated;
