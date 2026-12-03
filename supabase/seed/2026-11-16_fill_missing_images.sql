-- Fill product images that were empty (founder, Nov 16 2026: "they all have pics?").
-- Only rows whose image is null or empty are touched. Each URL was copied from the
-- brand page in the comment, loaded in a browser and looked at on 2026-11-16.
update public.product_catalog set image = v.img
from (values
  ('p-intimina-lily-cup-compact', 'https://assets.intimina.com/files/static/product-images/2022-10/1600x1600_5_Lily%20Cup%20Compact%20A_0.jpg?VersionId=1.kQe2Gy0BJnVtd7xbvNSffAd70dn.Cq'), -- intimina.com/lily-cup-compact
  ('p-intimina-ziggy-cup-2', 'https://assets.intimina.com/files/static/product-images/2022-04/550x550_1_Ziggy%20Cup%202%20A_EN.jpg?VersionId=dxPJflJQAkdRouw5Vqa_Xvgq3ZXB1fuY'), -- intimina.com/ziggy-cup-2
  ('p-milli-vaginal-dilator', 'https://www.hellomilli.com/wp-content/uploads/2026/03/Milli-device-on-field-of-orange.webp') -- hellomilli.com (product page has only a placeholder)
) as v(id, img)
where product_catalog.id = v.id and coalesce(product_catalog.image, '') = '';
select id, image from public.product_catalog where id in ('p-intimina-lily-cup-compact','p-intimina-ziggy-cup-2','p-milli-vaginal-dilator');
