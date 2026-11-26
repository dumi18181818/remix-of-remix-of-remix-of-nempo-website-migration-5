insert into public.team_members (user_id, active, created_at)
select '3728f5b2-b696-488f-a199-90518c76014e'::uuid, true, now()
where not exists (select 1 from public.team_members where user_id = '3728f5b2-b696-488f-a199-90518c76014e'::uuid);