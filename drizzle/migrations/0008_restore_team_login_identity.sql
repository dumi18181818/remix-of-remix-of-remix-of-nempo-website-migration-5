insert into auth.identities (id, provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
select gen_random_uuid(), 'nempoteam@team.nempo.local', '3728f5b2-b696-488f-a199-90518c76014e'::uuid,
  '{"email": "nempoteam@team.nempo.local", "email_verified": true, "sub": "3728f5b2-b696-488f-a199-90518c76014e"}'::jsonb,
  'email', now(), now(), now()
where not exists (select 1 from auth.identities where provider_id = 'nempoteam@team.nempo.local' and provider = 'email');