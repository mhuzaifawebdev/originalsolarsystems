-- Run once in the Supabase SQL editor.

-- 1. Make non-core product fields optional.
alter table public.products alter column sales_destination drop not null;
alter table public.products alter column importer_name drop not null;
alter table public.products alter column level drop not null;
alter table public.products alter column result drop not null;

-- 2. Per-brand rules: which optional fields are mandatory for that brand.
--    Edited from Admin > Brands > Edit.
alter table public.brands add column if not exists required_fields jsonb not null default '[]'::jsonb;

-- 3. Brand theme color (auto-picked from the logo, editable).
alter table public.brands add column if not exists theme_color text;
