delete from auth.users where id in ('3728f5b2-b696-488f-a199-90518c76014e'::uuid, '2ff94a75-dcf6-4c60-a2a6-907d1e42f0a3'::uuid);

insert into public.profiles (id, username, display_name, created_at)
select '326de4ae-8a6c-4b86-8293-24b218d73af9'::uuid, 'nempoteam', 'Nempo Team', now()
where not exists (select 1 from public.profiles where id = '326de4ae-8a6c-4b86-8293-24b218d73af9'::uuid);

insert into public.team_members (user_id, active, created_at)
select '326de4ae-8a6c-4b86-8293-24b218d73af9'::uuid, true, now()
where not exists (select 1 from public.team_members where user_id = '326de4ae-8a6c-4b86-8293-24b218d73af9'::uuid);