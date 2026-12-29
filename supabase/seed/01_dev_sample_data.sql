-- ============================================================
-- BabaAli CraftHub (BCH) — Development Seed Data
-- Clearly labelled SAMPLE data for local/dev testing ONLY.
-- ============================================================

-- Currencies
insert into public.currencies (code, name, symbol, minor_units) values
  ('NGN', 'Nigerian Naira', '₦', 2),
  ('USD', 'US Dollar', '$', 2),
  ('GBP', 'British Pound', '£', 2),
  ('EUR', 'Euro', '€', 2),
  ('SAR', 'Saudi Riyal', '﷼', 2)
on conflict (code) do nothing;

-- Countries (Nigeria enabled for primary launch; others disabled until legal/payment review)
insert into public.countries (iso2, iso3, name, phone_dial_code, default_currency, default_locale, tax_rate_bps, payments_enabled, marketplace_enabled, shipping_enabled) values
  ('NG', 'NGA', 'Nigeria', '+234', 'NGN', 'en', 750, true, true, true),
  ('GH', 'GHA', 'Ghana', '+233', 'USD', 'en', 0, false, false, false),
  ('KE', 'KEN', 'Kenya', '+254', 'USD', 'en', 0, false, false, false),
  ('GB', 'GBR', 'United Kingdom', '+44', 'GBP', 'en', 0, false, false, false),
  ('US', 'USA', 'United States', '+1', 'USD', 'en', 0, false, false, false),
  ('SA', 'SAU', 'Saudi Arabia', '+966', 'SAR', 'ar', 0, false, false, false),
  ('AE', 'ARE', 'United Arab Emirates', '+971', 'USD', 'ar', 0, false, false, false)
on conflict (iso2) do nothing;

-- Platform settings (configurable via Admin Dashboard)
insert into public.platform_settings (key, value, description) values
  ('default_commission_bps', '500'::jsonb, 'Initial BCH marketplace commission: 5% (500 bps) on eligible 3rd-party product sales, excluding delivery fees.'),
  ('supported_locales', '["en", "ha", "ar"]'::jsonb, 'Active interface languages (Arabic renders RTL).'),
  ('site_contact', '{"brand":"BabaAli CraftHub","short":"BCH","tagline":"Learn. Create. Showcase. Sell. Grow.","support_email":"support@babaalicrafthub.com"}'::jsonb, 'Public contact details configurable by Admin.')
on conflict (key) do nothing;

-- 13 Unified Roles
insert into public.roles (code, label, description, is_staff, requires_approval) values
  ('visitor', 'Visitor', 'Unauthenticated public explorer', false, false),
  ('student', 'Student', 'Academy learner with courses, assignments & certificates', false, false),
  ('parent', 'Parent / Guardian', 'Read-only access to linked minor learner records', false, true),
  ('instructor', 'Instructor', 'Creates and grades assigned Academy courses', false, true),
  ('buyer', 'Buyer', 'Purchases products, hires pros & orders custom print', false, false),
  ('seller', 'Seller', 'Operates an approved Market storefront', false, true),
  ('freelancer', 'Freelancer', 'Offers creative services & completes Pro projects', false, true),
  ('printing_partner', 'Printing Partner', 'Fulfills assigned CraftHub Print jobs', false, true),
  ('enterprise', 'Enterprise Account', 'Organization bulk orders, training & print', false, true),
  ('customer_support', 'Customer Support', 'Handles support tickets & basic order queries', true, true),
  ('moderator', 'Moderator', 'Moderates community posts, reviews & reports', true, true),
  ('admin', 'Administrator', 'Operational platform administration (scoped permissions)', true, true),
  ('super_admin', 'Super Administrator', 'Full platform, RBAC, finance & audit governance', true, true)
on conflict (code) do nothing;

-- Core Permissions
insert into public.permissions (code, module, description) values
  ('roles.manage', 'rbac', 'Approve, assign, or revoke user roles'),
  ('kyc.read', 'trust', 'View private KYC/identity verification documents'),
  ('finance.read', 'finance', 'View payments, commissions, ledger entries, payouts & refunds'),
  ('finance.write', 'finance', 'Approve payouts, refunds & reconciliation actions'),
  ('audit.read', 'security', 'View immutable audit logs')
on conflict (code) do nothing;

insert into public.role_permissions (role_code, permission_code) values
  ('super_admin', 'roles.manage'),
  ('super_admin', 'kyc.read'),
  ('super_admin', 'finance.read'),
  ('super_admin', 'finance.write'),
  ('super_admin', 'audit.read')
on conflict do nothing;

-- Initial Ledger Accounts (NGN)
insert into public.ledger_accounts (code, name, account_type, currency_code) values
  ('1000-PAYSTACK-CLEARING-NGN', 'Paystack Clearing Asset (NGN)', 'asset', 'NGN'),
  ('2000-SELLER-PAYABLE-NGN', 'Seller Payable Liability (NGN)', 'liability', 'NGN'),
  ('4000-MARKET-COMMISSION-NGN', 'Marketplace Commission Revenue (NGN)', 'revenue', 'NGN'),
  ('4100-ACADEMY-REVENUE-NGN', 'Academy Course Revenue (NGN)', 'revenue', 'NGN'),
  ('4200-PRINT-REVENUE-NGN', 'CraftHub Print Revenue (NGN)', 'revenue', 'NGN')
on conflict (code) do nothing;

-- Initial 10 CraftHub Academy Courses (SAMPLE pricing/records for dev)
insert into public.courses (slug, title, summary, description, price_minor, currency_code, is_free, is_published, is_sample_data, level, duration_hours) values
  ('graphics-design', 'Graphics Design', 'Master layout, branding, typography, and print-ready artwork.', 'Sample course listing covering visual identity, colour systems, social graphics, and CMYK print prep.', 2500000, 'NGN', false, true, true, 'beginner', 24),
  ('paper-bags-production', 'Paper Bags Production', 'Design, die-cut, fold, and finish branded paper bags.', 'Sample practical course from paper GSM selection to handle attachment and commercial pricing.', 1500000, 'NGN', false, true, true, 'beginner', 12),
  ('keyholders-production', 'Keyholders Production', 'Craft acrylic, metal, resin, and custom branded keyholders.', 'Sample workshop covering laser/cut workflows, branding inlays, and packaging for bulk sales.', 1200000, 'NGN', false, true, true, 'beginner', 10),
  ('frames-production', 'Frames Production', 'Build gallery-quality photo, canvas, and award frames.', 'Sample course on mitre cutting, glazing, mounting, backing, and finishing.', 1800000, 'NGN', false, true, true, 'intermediate', 16),
  ('custom-boxes-production', 'Custom Boxes Production', 'Engineer gift, product, and rigid branded packaging boxes.', 'Sample packaging course covering dielines, board thickness, lamination, and assembly.', 2200000, 'NGN', false, true, true, 'intermediate', 18),
  ('medals-production', 'Medals Production', 'Produce custom event, sports, and corporate commemorative medals.', 'Sample production guide for medal artwork, casting/engraving, ribbons, and presentation boxes.', 2000000, 'NGN', false, true, true, 'intermediate', 14),
  ('awards-production', 'Awards Production', 'Create crystal, plaque, acrylic, and wooden recognition awards.', 'Sample craft program covering engraving, UV print layering, and corporate gift quality control.', 2000000, 'NGN', false, true, true, 'intermediate', 14),
  ('screen-printing', 'Screen Printing', 'Pull sharp multi-colour prints on garments, bags, and flat stock.', 'Sample studio course covering mesh counts, emulsion coating, exposure, curing, and registration.', 1800000, 'NGN', false, true, true, 'beginner', 16),
  ('jotters-production', 'Jotters Production', 'Produce branded notebooks, event jotters, and spiral-bound pads.', 'Sample print-finishing course from cover design and imposition to binding and trimming.', 1500000, 'NGN', false, true, true, 'beginner', 12),
  ('typing-and-printing', 'Typing and Printing', 'Fast, accurate document formatting, typesetting, and print ops.', 'Sample foundational course for commercial business centres and digital publishing.', 0, 'NGN', true, true, true, 'beginner', 10)
on conflict (slug) do nothing;

-- Sample Market Categories
insert into public.categories (slug, name, division, sort_order) values
  ('graphics-and-designs', 'Graphics and Designs', 'market', 1),
  ('printed-materials', 'Printed Materials', 'market', 2),
  ('paper-bags', 'Paper Bags', 'market', 3),
  ('custom-packaging', 'Custom Packaging', 'market', 4),
  ('frames-and-artwork', 'Frames and Artwork', 'market', 5),
  ('keyholders', 'Keyholders', 'market', 6),
  ('awards-and-medals', 'Awards and Medals', 'market', 7),
  ('clothing', 'Clothing', 'market', 8),
  ('stationery', 'Stationery', 'market', 9),
  ('handmade-products', 'Handmade Products', 'market', 10),
  ('business-branding', 'Business Branding', 'market', 11),
  ('digital-products', 'Digital Products', 'market', 12),
  ('templates', 'Templates', 'market', 13),
  ('custom-products', 'Custom Products', 'market', 14),
  ('printing-services', 'Printing Services', 'market', 15)
on conflict (slug) do nothing;
