-- ============================================================
-- BabaAli CraftHub (BCH) — Migration 002
-- Five Business Divisions: Academy, Market, Pro, Print, Community
-- ============================================================

-- ---------- ENUMS ----------
create type public.enrolment_status as enum ('pending_approval', 'active', 'completed', 'dropped', 'suspended');
create type public.order_status as enum ('pending_payment', 'paid', 'processing', 'shipped', 'delivered', 'cancelled', 'refunded');
create type public.project_status as enum ('open', 'in_progress', 'completed', 'cancelled', 'disputed');
create type public.print_status as enum (
  'pending',
  'quotation_pending',
  'quotation_sent',
  'awaiting_approval',
  'awaiting_payment',
  'design_in_progress',
  'proof_submitted',
  'revision_requested',
  'production_started',
  'quality_control',
  'ready_for_pickup',
  'shipped',
  'delivered',
  'cancelled'
);

-- ============================================================
-- 4.1 CRAFTHUB ACADEMY
-- ============================================================
create table public.courses (
  id              uuid primary key default gen_random_uuid(),
  slug            text not null unique,
  title           text not null,
  summary         text not null default '',
  description     text not null default '',
  thumbnail_url   text,
  instructor_id   uuid references public.profiles(id),
  price_minor     bigint not null default 0 check (price_minor >= 0),
  currency_code   char(3) not null default 'NGN' references public.currencies(code),
  is_free         boolean not null default false,
  is_published    boolean not null default false,
  is_sample_data  boolean not null default false,
  level           text not null default 'beginner' check (level in ('beginner', 'intermediate', 'advanced')),
  duration_hours  integer not null default 0,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  archived_at     timestamptz
);

create index idx_courses_instructor on public.courses(instructor_id);
create index idx_courses_published on public.courses(is_published) where archived_at is null;

create table public.lessons (
  id            uuid primary key default gen_random_uuid(),
  course_id     uuid not null references public.courses(id) on delete cascade,
  position      integer not null default 0,
  title         text not null,
  lesson_type   text not null default 'video' check (lesson_type in ('video', 'live', 'recorded', 'pdf', 'text')),
  content_url   text, -- private storage path for paid lessons
  body          text,
  duration_mins integer not null default 0,
  is_preview    boolean not null default false,
  created_at    timestamptz not null default now()
);

create index idx_lessons_course on public.lessons(course_id, position);

create table public.course_enrolments (
  id               uuid primary key default gen_random_uuid(),
  course_id        uuid not null references public.courses(id) on delete restrict,
  student_id       uuid not null references public.profiles(id) on delete cascade,
  status           public.enrolment_status not null default 'pending_approval',
  progress_percent smallint not null default 0 check (progress_percent between 0 and 100),
  enrolled_at      timestamptz not null default now(),
  completed_at     timestamptz,
  unique (course_id, student_id)
);

create index idx_enrolments_student on public.course_enrolments(student_id);
create index idx_enrolments_course on public.course_enrolments(course_id);

create table public.assignments (
  id           uuid primary key default gen_random_uuid(),
  course_id    uuid not null references public.courses(id) on delete cascade,
  title        text not null,
  instructions text not null default '',
  max_score    integer not null default 100 check (max_score > 0),
  due_at       timestamptz,
  created_at   timestamptz not null default now()
);

create index idx_assignments_course on public.assignments(course_id);

create table public.assignment_submissions (
  id             uuid primary key default gen_random_uuid(),
  assignment_id  uuid not null references public.assignments(id) on delete cascade,
  student_id     uuid not null references public.profiles(id) on delete cascade,
  file_path      text, -- private bucket
  notes          text,
  score          integer check (score >= 0),
  feedback       text,
  graded_by      uuid references public.profiles(id),
  submitted_at   timestamptz not null default now(),
  graded_at      timestamptz,
  unique (assignment_id, student_id)
);

create index idx_submissions_student on public.assignment_submissions(student_id);

create table public.certificates (
  id                uuid primary key default gen_random_uuid(),
  enrolment_id      uuid not null unique references public.course_enrolments(id) on delete restrict,
  student_id        uuid not null references public.profiles(id) on delete cascade,
  course_id         uuid not null references public.courses(id) on delete restrict,
  verification_code text not null unique, -- QR target code
  issued_at         timestamptz not null default now(),
  revoked_at        timestamptz
);

create index idx_certificates_student on public.certificates(student_id);

create table public.attendance_records (
  id          uuid primary key default gen_random_uuid(),
  course_id   uuid not null references public.courses(id) on delete cascade,
  student_id  uuid not null references public.profiles(id) on delete cascade,
  session_day date not null,
  status      text not null check (status in ('present', 'absent', 'late', 'excused')),
  recorded_by uuid references public.profiles(id),
  unique (course_id, student_id, session_day)
);

-- ============================================================
-- 4.2 CRAFTHUB MARKET
-- ============================================================
create table public.sellers (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null unique references public.profiles(id) on delete cascade,
  store_name     text not null,
  store_slug     text not null unique,
  bio            text,
  logo_url       text,
  country_code   char(2) not null default 'NG' references public.countries(iso2),
  approval       public.approval_status not null default 'pending',
  is_verified    boolean not null default false,
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create table public.categories (
  id          uuid primary key default gen_random_uuid(),
  parent_id   uuid references public.categories(id) on delete set null,
  slug        text not null unique,
  name        text not null,
  division    text not null default 'market' check (division in ('market', 'pro', 'print')),
  sort_order  integer not null default 0,
  is_active   boolean not null default true
);

create table public.products (
  id              uuid primary key default gen_random_uuid(),
  seller_id       uuid not null references public.sellers(id) on delete restrict,
  category_id     uuid references public.categories(id) on delete set null,
  slug            text not null unique,
  title           text not null,
  description     text not null default '',
  price_minor     bigint not null check (price_minor >= 0),
  currency_code   char(3) not null default 'NGN' references public.currencies(code),
  is_digital      boolean not null default false,
  is_published    boolean not null default false,
  is_featured     boolean not null default false,
  is_sample_data  boolean not null default false,
  stock_qty       integer not null default 0 check (stock_qty >= 0),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now(),
  archived_at     timestamptz
);

create index idx_products_seller on public.products(seller_id);
create index idx_products_category on public.products(category_id);
create index idx_products_published on public.products(is_published) where archived_at is null;

create table public.product_media (
  id          uuid primary key default gen_random_uuid(),
  product_id  uuid not null references public.products(id) on delete cascade,
  media_type  text not null default 'image' check (media_type in ('image', 'video')),
  url         text not null,
  sort_order  integer not null default 0
);

create table public.product_variations (
  id             uuid primary key default gen_random_uuid(),
  product_id     uuid not null references public.products(id) on delete cascade,
  sku            text,
  name           text not null, -- e.g. "A4 / Royal Blue"
  attributes     jsonb not null default '{}'::jsonb,
  price_minor    bigint not null check (price_minor >= 0),
  stock_qty      integer not null default 0 check (stock_qty >= 0)
);

create index idx_product_variations_product on public.product_variations(product_id);

create table public.wishlists (
  user_id    uuid not null references public.profiles(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, product_id)
);

create table public.coupons (
  id               uuid primary key default gen_random_uuid(),
  code             citext not null unique,
  discount_type    text not null check (discount_type in ('percent', 'fixed_minor')),
  discount_value   bigint not null check (discount_value > 0),
  currency_code    char(3) references public.currencies(code),
  max_uses         integer,
  used_count       integer not null default 0,
  expires_at       timestamptz,
  is_active        boolean not null default true
);

create table public.orders (
  id                 uuid primary key default gen_random_uuid(),
  order_number       text not null unique,
  buyer_id           uuid not null references public.profiles(id) on delete restrict,
  status             public.order_status not null default 'pending_payment',
  subtotal_minor     bigint not null check (subtotal_minor >= 0),
  delivery_fee_minor bigint not null default 0 check (delivery_fee_minor >= 0),
  discount_minor     bigint not null default 0 check (discount_minor >= 0),
  tax_minor          bigint not null default 0 check (tax_minor >= 0),
  total_minor        bigint not null check (total_minor >= 0),
  currency_code      char(3) not null default 'NGN' references public.currencies(code),
  shipping_address   jsonb,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

create index idx_orders_buyer on public.orders(buyer_id);
create index idx_orders_status on public.orders(status);

create table public.order_items (
  id                  uuid primary key default gen_random_uuid(),
  order_id            uuid not null references public.orders(id) on delete cascade,
  product_id          uuid not null references public.products(id) on delete restrict,
  variation_id        uuid references public.product_variations(id) on delete set null,
  seller_id           uuid not null references public.sellers(id) on delete restrict,
  title_snapshot      text not null,
  unit_price_minor    bigint not null check (unit_price_minor >= 0),
  quantity            integer not null check (quantity > 0),
  line_total_minor    bigint not null check (line_total_minor >= 0),
  commission_bps_snap integer not null default 500 check (commission_bps_snap between 0 and 10000),
  currency_code       char(3) not null default 'NGN' references public.currencies(code)
);

create index idx_order_items_order on public.order_items(order_id);
create index idx_order_items_seller on public.order_items(seller_id);

create table public.shipments (
  id              uuid primary key default gen_random_uuid(),
  order_id        uuid not null references public.orders(id) on delete cascade,
  carrier         text,
  tracking_number text,
  status          text not null default 'preparing',
  shipped_at      timestamptz,
  delivered_at    timestamptz
);

create table public.reviews (
  id            uuid primary key default gen_random_uuid(),
  reviewer_id   uuid not null references public.profiles(id) on delete cascade,
  product_id    uuid not null references public.products(id) on delete cascade,
  order_item_id uuid references public.order_items(id) on delete set null, -- non-null = verified purchase
  rating        smallint not null check (rating between 1 and 5),
  comment       text,
  is_verified   boolean not null default false,
  created_at    timestamptz not null default now(),
  unique (reviewer_id, product_id)
);

-- ============================================================
-- 4.3 CRAFTHUB PRO (FREELANCING)
-- ============================================================
create table public.freelancer_profiles (
  id             uuid primary key default gen_random_uuid(),
  user_id        uuid not null unique references public.profiles(id) on delete cascade,
  headline       text not null,
  bio            text not null default '',
  skills         text[] not null default '{}',
  is_available   boolean not null default true,
  approval       public.approval_status not null default 'pending',
  is_verified    boolean not null default false,
  created_at     timestamptz not null default now()
);

create table public.services (
  id               uuid primary key default gen_random_uuid(),
  freelancer_id    uuid not null references public.freelancer_profiles(id) on delete cascade,
  category_id      uuid references public.categories(id) on delete set null,
  slug             text not null unique,
  title            text not null,
  description      text not null default '',
  base_price_minor bigint not null check (base_price_minor >= 0),
  currency_code    char(3) not null default 'NGN' references public.currencies(code),
  delivery_days    integer not null default 3 check (delivery_days > 0),
  is_published     boolean not null default false,
  created_at       timestamptz not null default now()
);

create table public.project_requests (
  id            uuid primary key default gen_random_uuid(),
  client_id     uuid not null references public.profiles(id) on delete cascade,
  title         text not null,
  brief         text not null,
  budget_minor  bigint check (budget_minor >= 0),
  currency_code char(3) not null default 'NGN' references public.currencies(code),
  status        public.project_status not null default 'open',
  created_at    timestamptz not null default now()
);

create table public.project_proposals (
  id                 uuid primary key default gen_random_uuid(),
  project_request_id uuid not null references public.project_requests(id) on delete cascade,
  freelancer_id      uuid not null references public.freelancer_profiles(id) on delete cascade,
  amount_minor       bigint not null check (amount_minor >= 0),
  currency_code      char(3) not null default 'NGN' references public.currencies(code),
  delivery_days      integer not null check (delivery_days > 0),
  cover_letter       text not null,
  status             text not null default 'submitted' check (status in ('submitted', 'accepted', 'rejected', 'withdrawn')),
  created_at         timestamptz not null default now(),
  unique (project_request_id, freelancer_id)
);

-- ============================================================
-- 4.4 CRAFTHUB PRINT (14-STATE MANUFACTURING WORKFLOW)
-- ============================================================
create table public.print_suppliers (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  contact    text,
  is_active  boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.print_requests (
  id             uuid primary key default gen_random_uuid(),
  request_number text not null unique,
  customer_id    uuid not null references public.profiles(id) on delete restrict,
  partner_id     uuid references public.profiles(id),
  product_type   text not null, -- paper_bags, frames, medals, awards, boxes, keyholders, screen_print, etc.
  quantity       integer not null check (quantity > 0),
  specs          jsonb not null default '{}'::jsonb,
  artwork_path   text, -- private bucket path
  notes          text,
  status         public.print_status not null default 'pending',
  created_at     timestamptz not null default now(),
  updated_at     timestamptz not null default now()
);

create index idx_print_requests_customer on public.print_requests(customer_id);
create index idx_print_requests_status on public.print_requests(status);

create table public.print_quotations (
  id               uuid primary key default gen_random_uuid(),
  print_request_id uuid not null references public.print_requests(id) on delete cascade,
  amount_minor     bigint not null check (amount_minor > 0),
  currency_code    char(3) not null default 'NGN' references public.currencies(code),
  breakdown        jsonb not null default '{}'::jsonb,
  valid_until      timestamptz,
  status           text not null default 'sent' check (status in ('sent', 'accepted', 'rejected', 'expired')),
  created_by       uuid references public.profiles(id),
  created_at       timestamptz not null default now()
);

create table public.design_proofs (
  id               uuid primary key default gen_random_uuid(),
  print_request_id uuid not null references public.print_requests(id) on delete cascade,
  version          integer not null default 1,
  proof_path       text not null, -- private bucket path
  customer_note    text,
  status           text not null default 'submitted' check (status in ('submitted', 'revision_requested', 'approved')),
  created_at       timestamptz not null default now()
);

create table public.print_status_history (
  id               uuid primary key default gen_random_uuid(),
  print_request_id uuid not null references public.print_requests(id) on delete cascade,
  from_status      public.print_status,
  to_status        public.print_status not null,
  note             text,
  changed_by       uuid references public.profiles(id),
  created_at       timestamptz not null default now()
);

-- ============================================================
-- 4.5 CRAFTHUB COMMUNITY, ADS & SUPPORT
-- ============================================================
create table public.community_posts (
  id          uuid primary key default gen_random_uuid(),
  author_id   uuid not null references public.profiles(id) on delete cascade,
  post_type   text not null default 'showcase' check (post_type in ('showcase', 'educational', 'question', 'event', 'announcement', 'story')),
  title       text,
  body        text not null,
  media_urls  text[] not null default '{}',
  is_hidden   boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create index idx_community_posts_author on public.community_posts(author_id);
create index idx_community_posts_created on public.community_posts(created_at desc);

create table public.advertisements (
  id            uuid primary key default gen_random_uuid(),
  sponsor_id    uuid references public.profiles(id),
  title         text not null,
  target_url    text not null,
  image_url     text,
  placement     text not null default 'home_feed',
  is_sponsored  boolean not null default true check (is_sponsored = true), -- mandatory disclosure
  status        public.approval_status not null default 'pending',
  starts_at     timestamptz,
  ends_at       timestamptz,
  created_at    timestamptz not null default now()
);

create table public.notifications (
  id         uuid primary key default gen_random_uuid(),
  user_id    uuid not null references public.profiles(id) on delete cascade,
  channel    text not null default 'in_app' check (channel in ('in_app', 'email', 'push', 'sms', 'whatsapp')),
  title      text not null,
  body       text not null,
  link_url   text,
  read_at    timestamptz,
  created_at timestamptz not null default now()
);

create index idx_notifications_user on public.notifications(user_id, created_at desc);

create table public.support_tickets (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references public.profiles(id) on delete cascade,
  subject     text not null,
  category    text not null default 'general',
  status      text not null default 'open' check (status in ('open', 'in_progress', 'resolved', 'closed')),
  priority    text not null default 'normal' check (priority in ('low', 'normal', 'high', 'urgent')),
  assigned_to uuid references public.profiles(id),
  created_at  timestamptz not null default now()
);

create table public.reports (
  id           uuid primary key default gen_random_uuid(),
  reporter_id  uuid not null references public.profiles(id) on delete cascade,
  target_type  text not null check (target_type in ('product', 'user', 'post', 'review', 'copyright')),
  target_id    uuid not null,
  reason       text not null,
  details      text,
  status       text not null default 'open' check (status in ('open', 'reviewing', 'resolved', 'dismissed')),
  created_at   timestamptz not null default now()
);

-- Trigger updated_at on mutable tables
create trigger trg_courses_updated_at before update on public.courses for each row execute function public.set_updated_at();
create trigger trg_sellers_updated_at before update on public.sellers for each row execute function public.set_updated_at();
create trigger trg_products_updated_at before update on public.products for each row execute function public.set_updated_at();
create trigger trg_orders_updated_at before update on public.orders for each row execute function public.set_updated_at();
create trigger trg_print_requests_updated_at before update on public.print_requests for each row execute function public.set_updated_at();
create trigger trg_community_posts_updated_at before update on public.community_posts for each row execute function public.set_updated_at();
