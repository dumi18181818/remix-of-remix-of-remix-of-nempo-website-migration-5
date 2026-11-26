insert into public.profiles (id, username, display_name, created_at)
select '3728f5b2-b696-488f-a199-90518c76014e'::uuid, 'nempoteam', 'Nempo Team', now()
where not exists (select 1 from public.profiles where id = '3728f5b2-b696-488f-a199-90518c76014e'::uuid);