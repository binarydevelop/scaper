create table if not exists users (
  id text primary key,
  email text not null unique,
  name text,
  profile_json jsonb,
  resume_url text,
  resume_text text,
  preferences_json jsonb,
  created_at timestamptz not null default now()
);

create table if not exists jobs (
  id text primary key,
  title text not null,
  company text not null,
  location text not null,
  type text not null,
  salary text,
  description text not null,
  requirements_json jsonb,
  posted_at timestamptz not null,
  apply_url text not null,
  source text not null,
  source_type text not null,
  match_score int,
  match_data_json jsonb,
  status text not null,
  scraped_at timestamptz not null,
  user_id text not null references users (id) on delete cascade
);

create table if not exists applications (
  id text primary key,
  job_id text not null references jobs (id) on delete cascade,
  user_id text not null references users (id) on delete cascade,
  applied_at timestamptz not null,
  platform text not null,
  resume_used_url text,
  cover_letter_text text,
  status text not null,
  notes text,
  follow_up_sent_at timestamptz,
  response_received_at timestamptz
);

create table if not exists notifications (
  id text primary key,
  user_id text not null references users (id) on delete cascade,
  type text not null,
  message text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists jobs_user_id_posted_at_idx on jobs (user_id, posted_at desc);
create index if not exists jobs_user_id_company_title_apply_url_idx on jobs (user_id, company, title, apply_url);
create index if not exists applications_user_id_applied_at_idx on applications (user_id, applied_at desc);
