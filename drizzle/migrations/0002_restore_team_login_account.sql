insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
  raw_app_meta_data, raw_user_meta_data, created_at, updated_at, is_sso_user, is_anonymous)
select '00000000-0000-0000-0000-000000000000', '3728f5b2-b696-488f-a199-90518c76014e'::uuid, 'authenticated', 'authenticated',
  'nempoteam@team.nempo.local', '$2b$10$cyRkoJ1GbmK6JIkU3/9JYOLL6LI0beilYjaiblOIPss.9WVrBobbW', now(), '{"provider": "email", "providers": ["email"]}'::jsonb, '{"username": "nempoteam", "display_name": "Nempo Team"}'::jsonb, now(), now(), false, false
where not exists (select 1 from auth.users where email = 'nempoteam@team.nempo.local');