# Dehy Crops – Image specs & prompts for DALL·E / Midjourney

Use these dimensions, filenames, and prompts to generate images. Save all outputs as **WebP** into `public/images/` (e.g. `public/images/hero/slide-1.webp`). Convert from PNG/JPG to WebP if your tool doesn’t export WebP.

---

## 1. Hero slider (homepage)

Full-bleed background; keep important content in the center 60%. Darker tones work well (text overlay).

| # | Filename    | Dimensions   | Aspect |
|---|-------------|-------------|--------|
| 1 | slide-1.webp | **1920 × 1080** | 16:9 |
| 2 | slide-2.webp | **1920 × 1080** | 16:9 |
| 3 | slide-3.webp | **1920 × 1080** | 16:9 |

**Prompt – slide-1 (Solar / preservation):**  
*“Wide landscape photo of solar-powered food dehydration units in an African farm setting, trays of drying tomatoes and vegetables, clear sky, green fields, professional, slightly desaturated, keep center clear for text overlay, 16:9.”*

**Prompt – slide-2 (Farm to market):**  
*“Wide photo of African farmers harvesting tomatoes and vegetables in a sunny field, baskets of produce, cooperative farming, Ghana or West Africa, warm light, professional, space in center for text overlay, 16:9.”*

**Prompt – slide-3 (Export / quality):**  
*“Wide photo of premium packaged dried food products for export, bags and containers of dried tomatoes and spices on a clean table, professional B2B food packaging, Ghana or African agribusiness, 16:9.”*

**Midjourney add:** `--ar 16:9` and optionally `--style raw` or `--v 6`.

---

## 2. About page & impact (reused hero + optional dedicated)

The About “Award-Winning” block and Mission section use the same image as slide-2. The Impact banner also uses slide-2 (blurred/dark). You can keep **slide-2.webp** for all, or add a dedicated impact image below.

| # | Filename       | Dimensions   | Aspect | Where used |
|---|----------------|-------------|--------|------------|
| - | slide-2.webp   | 1920 × 1080 | 16:9   | Hero, About, Impact |
| * | impact-bg.webp | **1920 × 1080** | 16:9 | Optional: Impact section only |

**Prompt – impact-bg (optional):**  
*“Aerial or wide view of sustainable farm or solar drying facility in Africa, green fields and orderly structures, soft daylight, slightly muted colors, room for dark overlay and text, 16:9.”*

---

## 3. Gallery

Square crop; used in a grid and lightbox. Clear, on-brand (solar, processing, packaging, events).

| # | Filename        | Dimensions | Aspect | Category     |
|---|-----------------|------------|--------|--------------|
| 1 | solar-1.webp     | **1024 × 1024** | 1:1 | Solar Systems  |
| 2 | solar-2.webp     | **1024 × 1024** | 1:1 | Solar Systems  |
| 3 | processing-1.webp | **1024 × 1024** | 1:1 | Processing     |
| 4 | processing-2.webp | **1024 × 1024** | 1:1 | Processing     |
| 5 | packaging-1.webp | **1024 × 1024** | 1:1 | Packaging      |
| 6 | packaging-2.webp | **1024 × 1024** | 1:1 | Packaging      |
| 7 | exhibition-1.webp | **1024 × 1024** | 1:1 | Exhibitions    |
| 8 | exhibition-2.webp | **1024 × 1024** | 1:1 | Exhibitions    |

**Prompt – solar-1:**  
*“Professional photo of a solar-powered food dehydration unit or solar dryer at an African farm, trays of produce, clean equipment, daylight, square crop, 1:1.”*

**Prompt – solar-2:**  
*“Solar panels installation at an agricultural or food processing site in West Africa, clean and modern, square composition, 1:1.”*

**Prompt – processing-1:**  
*“Indoor crop processing facility, workers or equipment handling dried vegetables, food-grade environment, Ghana or Africa, square photo, 1:1.”*

**Prompt – processing-2:**  
*“Close-up of solar dehydration process, trays of tomatoes or vegetables being dried, warm light, square, 1:1.”*

**Prompt – packaging-1:**  
*“Professional product photography of packaged dried food, bags or pouches of dried tomatoes or vegetables, export-quality packaging, square, 1:1.”*

**Prompt – packaging-2:**  
*“Export-ready dried food packaging, labeled bags or boxes on a clean surface, B2B quality, square, 1:1.”*

**Prompt – exhibition-1:**  
*“Trade show or exhibition booth featuring agricultural or food products, African agribusiness, professional stand, square, 1:1.”*

**Prompt – exhibition-2:**  
*“Industry event or conference, food or agriculture sector, professional atmosphere, square crop, 1:1.”*

**Midjourney:** use `--ar 1:1` for all gallery images.

---

## 4. Team (headshots)

Square, face-focused; used in circles (~128px display) and on team page. Neutral background or soft office/field.

| # | Filename              | Dimensions | Aspect | Note |
|---|-----------------------|------------|--------|------|
| 1 | francis-boampong.webp  | **512 × 512** | 1:1 | Headshot |
| 2 | francis-mensah.webp    | **512 × 512** | 1:1 | Headshot |
| 3 | gloria-amuasi.webp     | **512 × 512** | 1:1 | Headshot |
| 4 | serwaa-akoto.webp      | **512 × 512** | 1:1 | Headshot |
| 5 | patience-agbedor.webp  | **512 × 512** | 1:1 | Headshot |

**Generic prompt (replace NAME for each):**  
*“Professional headshot portrait of an African professional, NAME, neutral or soft background, business casual, friendly and confident, square crop, 1:1, photorealistic.”*

For real team photos, use actual photos and crop to 512×512 (or 400×400 min). For placeholders with AI, use diverse names and “African professional, agribusiness or sustainability” in the prompt.

---

## 5. Products (Services / Featured products)

Product cards use 4:3 or a short area (e.g. 800×600). Clean product-on-surface style.

| # | Filename           | Dimensions   | Aspect | Product        |
|---|--------------------|-------------|--------|----------------|
| 1 | dried-tomatoes.webp | **800 × 600** | 4:3  | Dried Tomatoes |
| 2 | dried-okra.webp     | **800 × 600** | 4:3  | Dried Okra     |
| 3 | chili-flakes.webp   | **800 × 600** | 4:3  | Chili Flakes   |
| 4 | onion-garlic.webp   | **800 × 600** | 4:3  | Onion & Garlic |

**Prompt – dried-tomatoes:**  
*“Premium sun-dried or solar-dried tomato pieces in a clear bag or bowl, red and deep red color, food photography, clean background, 4:3.”*

**Prompt – dried-okra:**  
*“Dehydrated dried okra slices in packaging or on a tray, green, food product photography, clean background, 4:3.”*

**Prompt – chili-flakes:**  
*“Premium red chili flakes in a jar or bag, food photography, clean background, 4:3.”*

**Prompt – onion-garlic:**  
*“Dried onion and garlic flakes in food-grade packaging, professional product shot, clean background, 4:3.”*

**Midjourney:** use `--ar 4:3` for product images.

---

## Folder structure (after you generate)

```
public/
  images/
    hero/
      slide-1.webp
      slide-2.webp
      slide-3.webp
      impact-bg.webp   (optional)
    gallery/
      solar-1.webp … exhibition-2.webp
    team/
      francis-boampong.webp … patience-agbedor.webp
    products/
      dried-tomatoes.webp … onion-garlic.webp
```

---

## Quick reference table

| Section     | Count | Size        | Ratio |
|------------|-------|-------------|-------|
| Hero       | 3     | 1920×1080   | 16:9  |
| Gallery    | 8     | 1024×1024   | 1:1   |
| Team       | 5     | 512×512     | 1:1   |
| Products   | 4     | 800×600     | 4:3   |

Total: **20 images** (or 21 with optional impact-bg).
