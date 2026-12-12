begin;

insert into public.shop_products (
  slug,
  name,
  description,
  price_ngn,
  active,
  sort_order
)
values
  ('bme-hoodie', 'BME Hoodie', 'Premium fleece / pullover hoodie. Proposed 2027 retail price; confirm available colours and stock with BME.', 35000, true, 10),
  ('bme-shirt', 'BME Shirt', 'Round-neck T-shirt in regular or oversized fit. Proposed 2027 retail price; confirm available colours and stock with BME.', 12000, true, 20),
  ('bme-vest', 'BME Vest', 'Sleeveless gym vest / tank top. Proposed 2027 retail price; confirm available colours and stock with BME.', 10000, true, 30),
  ('bme-leggings', 'BME Leggings', 'Stretchable, high-waist fitness leggings. Proposed 2027 retail price; confirm available colours and stock with BME.', 18000, true, 40),
  ('bme-jersey', 'BME Jersey', 'Breathable sports performance jersey. Proposed 2027 retail price; confirm available colours and stock with BME.', 18000, true, 50),
  ('bme-socks', 'BME Socks', 'One branded pair of sports socks. Proposed 2027 retail price; confirm available colours and stock with BME.', 6000, true, 60),
  ('bme-standard-towel', 'BME Standard Towel', 'Standard gym towel. Proposed 2027 retail price; confirm availability with BME.', 8000, true, 70),
  ('bme-bath-towel', 'BME Bath Towel', 'Larger bath towel. Proposed 2027 retail price; confirm availability with BME.', 18000, true, 80),
  ('bme-joggers', 'BME Joggers', 'Tapered-fit training joggers. Proposed 2027 retail price; confirm available colours and stock with BME.', 22000, true, 90),
  ('bme-face-cap', 'BME Face Cap', 'BME branded face cap. Proposed 2027 retail price; confirm availability with BME.', 10000, true, 100),
  ('bme-beanie', 'BME Beanie', 'BME branded beanie. Proposed 2027 retail price; confirm availability with BME.', 8000, true, 110),
  ('bme-shorts', 'BME Shorts', 'Training / athletic shorts. Proposed 2027 retail price; confirm available colours and stock with BME.', 14000, true, 120),
  ('bme-sweater', 'BME Sweater', 'Crewneck sweatshirt. Proposed 2027 retail price; confirm available colours and stock with BME.', 28000, true, 130)
on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description,
  price_ngn = excluded.price_ngn,
  active = excluded.active,
  sort_order = excluded.sort_order,
  updated_at = now();

update public.shop_products
set sort_order = 140, updated_at = now()
where slug = 'bme-polo-shirt';

update public.shop_products
set sort_order = 150, updated_at = now()
where slug = 'creatine';

commit;
