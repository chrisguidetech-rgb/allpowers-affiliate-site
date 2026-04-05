# ALLPOWERS Affiliate Site (Astro 5 + Tailwind)

Αυτό είναι ένα πλήρες, υψηλών προδιαγραφών (premium) και ταχύτατο static website για τα προϊόντα **ALLPOWERS**, δομημένο πάνω σε **Astro 5** (Static First) και **Tailwind CSS**. 

Όλα τα προϊόντα φορτώνονται δυναμικά μέσω **Astro Content Collections** και περιλαμβάνουν αυτόματα το affiliate link και τον εκπτωτικό κωδικό στα CTA buttons.

## 🚀 Ανάπτυξη & Χρήση (Τοπικά)

Προκειμένου να δουλέψεις στο έργο τοπικά, εγκατέστησε τις εξαρτήσεις και τρέξε τον server:

```bash
# Εγκατάσταση εξαρτήσεων
npm install

# Εκκίνηση τοπικού server (http://localhost:4321)
npm run dev

# Παραγωγή static build
npm run build
```

## 📦 Προσθήκη / Επεξεργασία Προϊόντων
Για να δεις, να επεξεργαστείς ή να προσθέσεις ένα νέο προϊόν, πήγαινε στο φάκελο `src/content/products/` και δημιούργησε ένα νέο `.md` αρχείο με την εξής δομή (Frontmatter):

```md
---
name: "ALLPOWERS μοντέλο"
slug: "allpowers-μοντέλο"
image: "/images/product.jpg" # Ή κάποιο εξωτερικό link
affiliateUrl: "https://iallpowers.eu/?ref=Allpowers-compact-energy&utm_source=aff"
couponCode: "AFFCT10"
description: "Περιγραφή του προϊόντος."
capacity: "299Wh"
watts: "600W (Surge 1200W)"
weight: "5.8 kg"
price: "€299"
---
```

Το Astro θα κάνει αυτόματο Zod Validation (βάσει του `src/content.config.ts`) και έπειτα το `ProductCard` component θα αναλάβει να το μορφοποιήσει άψογα.

## 🌐 Deploy στο Cloudflare Pages (μέσω GitHub)

Το site είναι φτιαγμένο εξ'αρχής για "Static Site Generation" (SSG). Το ιδανικό είναι να το ανεβάσεις στο **Cloudflare Pages**, αφού είναι δωρεάν, ταχύτατο και συνδέεται κατευθείαν με το GitHub.

1. Δημιούργησε ένα Repository στο **GitHub** και ανέβασε όλο τον φάκελο του project (εκτός του `.astro/` και του `node_modules/`).
2. Πήγαινε στο **Cloudflare Dashboard** -> Pages -> Create a project -> Connect to Git.
3. Επίλεξε το repository σου.
4. Στις ρυθμίσεις του Build επέλεξε/όρισε τα εξής:
   - **Framework Preset**: `Astro`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
5. Πάτα **Save and Deploy**.

Σε ένα λεπτό, το Cloudflare θα χτίσει και θα σερβίρει το γρήγορο affiliate site σου!

## ✨ Highlights
- **100% Core Web Vitals:** Static Output με μηδαμινό JS.
- **Tailwind v4:** Μοντέρνα aesthetics με glass-pane και custom micro-animations (πχ sticky discount header / hover cards).
- **SEO Optimized:** Meta & title setup, καθώς και αυτόματο sitemap μέσω `@astrojs/sitemap`.
