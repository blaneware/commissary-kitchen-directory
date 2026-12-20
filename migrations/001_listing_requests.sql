create table if not exists listing_requests (
  id bigserial primary key,
  request_type text not null,
  kitchen_name text not null,
  city text not null,
  state text not null,
  contact_name text not null,
  email text not null,
  phone text,
  website text,
  availability_note text,
  message text not null,
  created_at timestamptz not null default now()
);

create index if not exists listing_requests_created_at_idx
  on listing_requests (created_at desc);
