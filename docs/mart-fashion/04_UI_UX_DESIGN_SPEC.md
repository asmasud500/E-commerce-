# MART Fashion — UI/UX Design Specification

## Design principle
Editorial fashion presentation with practical commerce. Prioritize Android mobile usability while retaining a premium desktop layout.

## Proposed tokens
- Primary text: #111111
- Background: #FFFFFF
- Soft surface: #F7F7F5
- Accent: #FF6801
- Border: #E5E5E5
- Muted text: #777777
- Typeface: system/Helvetica/Arial baseline; custom font only when licensed asset is available.

## Global shell
Consistent header, category navigation, main content width, footer, search and bag entry. Preserve existing shared StoreHeader/StoreFooter behavior unless audit identifies a specific replacement need.

## Page patterns
- Home: editorial hero, collection/category discovery, featured looks, new arrivals, best sellers and campaign modules.
- Listing: breadcrumb, category title, filter/sort controls, responsive product grid, result count and empty state.
- Product detail: gallery, title, price, rating, size/colour options, stock, quantity, add/buy actions, delivery and details.
- Try the Look: white stage, dark text, thin grey dividers; desktop stage + 380px panel at >=1100px; 88px header; six full-body models; mobile classic diagonal lineup; 109vh frame as a source requirement.
- Product popup: numbered pins, product information, size selector and add action.
- In-this-look panel: thumbnails, item names/prices, plus/add controls and size pickers.
- Bag dialog: selected items/variants, remove/continue/checkout actions.

## Interaction
Autoplay every 5000ms, manual controls, 01–06 progress, pause/resume, pointer drag and touch swipe. Respect reduced motion. Do not block vertical scrolling on mobile. Dialogs need focus trap/restore, Escape close, aria labels and live status.

## Responsive behavior
Mobile-first; avoid horizontal overflow; tap targets at least 44px; stack product detail; hide/convert side panel appropriately on mobile; test Android Chrome with browser chrome and safe areas. Desktop runway breakpoint 1100px.

## Visual QA
Check 360px, 390px, 768px, 1024px, 1280px and 1440px widths. Check loading, empty, error, sold-out, selected, focus and disabled states. Do not use Nike marks or product content without authorization.
