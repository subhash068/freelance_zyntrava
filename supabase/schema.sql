-- Create a table for public profiles
create table profiles (
  id uuid references auth.users on delete cascade not null primary key,
  updated_at timestamp with time zone,
  full_name text,
  avatar_url text,
  role text default 'client' check (role in ('admin', 'client')),
  email text unique not null
);

-- Set up Row Level Security for profiles
alter table profiles enable row level security;

create policy "Public profiles are viewable by everyone." on profiles
  for select using (true);

create policy "Users can insert their own profile." on profiles
  for insert with check (auth.uid() = id);

create policy "Users can update own profile." on profiles
  for update using (auth.uid() = id);

-- Create a table for leads
create table leads (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  email text not null,
  message text,
  service text,
  status text default 'new' check (status in ('new', 'contacted', 'converted', 'archived'))
);

alter table leads enable row level security;

create policy "Public can insert leads." on leads
  for insert with check (true);

create policy "Admins can view leads." on leads
  for select using (
    exists (
      select 1 from profiles
      where id = auth.uid() and role = 'admin'
    )
  );

create policy "Admins can update leads." on leads
  for update using (
    exists (
      select 1 from profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Create a table for services
create table services (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  description text,
  price decimal,
  features text[],
  icon text
);

alter table services enable row level security;

create policy "Services are viewable by everyone." on services
  for select using (true);

create policy "Admins can manage services." on services
  for all using (
    exists (
      select 1 from profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Create a table for projects
create table projects (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  title text not null,
  description text,
  tech_stack text[],
  image_url text,
  results text,
  client_id uuid references profiles(id),
  status text default 'ongoing' check (status in ('ongoing', 'completed', 'on_hold'))
);

alter table projects enable row level security;

create policy "Portfolio projects are viewable by everyone." on projects
  for select using (client_id is null or auth.uid() = client_id or exists (
    select 1 from profiles where id = auth.uid() and role = 'admin'
  ));

create policy "Admins can manage projects." on projects
  for all using (
    exists (
      select 1 from profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Create a table for audit reports
create table audit_reports (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  website_url text not null,
  issues_json jsonb default '[]'::jsonb,
  recommendations_json jsonb default '[]'::jsonb,
  status text default 'pending' check (status in ('pending', 'reviewed', 'completed')),
  client_id uuid references profiles(id)
);

alter table audit_reports enable row level security;

create policy "Clients can view their own audit reports." on audit_reports
  for select using (auth.uid() = client_id);

create policy "Admins can manage audit reports." on audit_reports
  for all using (
    exists (
      select 1 from profiles
      where id = auth.uid() and role = 'admin'
    )
  );

-- Trigger to create a profile only after email verification succeeds.
-- Uses EXCEPTION handling so a failed insert never breaks the auth flow.
create or replace function public.handle_new_user()
returns trigger as $$
begin
  if new.email_confirmed_at is null then
    return new;
  end if;

  insert into public.profiles (id, full_name, email, avatar_url, role)
  values (
    new.id,
    new.raw_user_meta_data->>'full_name',
    new.email,
    new.raw_user_meta_data->>'avatar_url',
    case
      when new.email = 'admin@agencypro.com' then 'admin'
      else 'client'
    end
  )
  on conflict (id) do nothing;  -- Prevent duplicate key errors on retries
  return new;
exception
  when others then
    -- Log the error but don't fail the signup
    raise warning 'handle_new_user: could not create profile for user %. Error: %', new.id, sqlerrm;
    return new;
end;
$$ language plpgsql security definer;

-- Drop and recreate trigger to ensure it's up to date
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

drop trigger if exists on_auth_user_confirmed on auth.users;
create trigger on_auth_user_confirmed
  after update of email_confirmed_at on auth.users
  for each row
  when (old.email_confirmed_at is null and new.email_confirmed_at is not null)
  execute procedure public.handle_new_user();
