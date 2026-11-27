# MART Fashion — Backend Schema & Data Model

## Current-state finding
Current runtime is Firestore, not Prisma/PostgreSQL. Prisma schema is a migration/source artifact. Product already has options and variants JSON arrays, plus stock/price fields. Existing helper functions normalize, generate and resolve variants. Do not add parallel tables or run schema migrations before auditing Firestore adapter and live data.

## Logical entities
- Product: id, slug, title/name, description, category, images, tags, published, featured, timestamps.
- Variant: stable id, SKU, options (e.g. size/colour), price, salePrice, compareAtPrice, stock, lowStockThreshold.
- Category/Collection: name, slug, description, image, status, ordering.
- RunwayLook: id, slug, title, sequence, model asset references, active state.
- RunwayLookItem: lookId, productId, variant policy, pin coordinates/order, required flag. Avoid duplicating authoritative price/stock.
- Cart item: productId, variantId/options snapshot, quantity. Recalculate price and stock server-side.
- Order item: immutable product/variant/name/SKU/size/colour/price snapshot.
- Inventory movement: variant/product reference, delta, reason, actor, timestamp.
- Audit event: actor, action, entity, entityId, metadata, timestamp.

## Variant rules
Size and colour are options, not separate product records by default. SKU should be unique per sellable variant. Stock/price must be checked server-side. Missing variant must block add-to-cart where options are required.

## Migration principles
Map current Firestore shape first; additive and backward-compatible changes only. Include backup, dry-run, validation and rollback. No production data mutation without explicit owner approval.
