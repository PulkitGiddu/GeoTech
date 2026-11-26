# Geotech International Analytical Lab Pvt Ltd - Modern Web Platform

A new-age, high-performance web platform designed and built for **Geotech International Analytical Lab Pvt Ltd** (Bari Brahmana, Jammu). Built with Next.js, React, Tailwind CSS, Lucide Icons, and modern geotechnical engineering aesthetic principles inspired by `taste-skill` and Anthropic's design patterns.

---

## 🌟 Key Highlights & Design Taste

- **Geotechnical Precision Aesthetics**: Crafted with deep obsidian slate (`#080D16`), lab technical amber (`#F59E0B`), and ecological emerald greens (`#10B981`), backed by subtle topographic grid patterns and glassmorphic depth.
- **Accredited Analytical Services Matrix**: Searchable and filterable catalog covering:
  - Safe Bearing Capacity (SBC) & Subsoil Stratification (IS: 1892 / IS: 6403)
  - Standard Penetration Test (SPT) & Borehole Logging (IS: 2131)
  - California Bearing Ratio (CBR) & Proctor Compaction (IS: 2720)
  - Agricultural Soil Health & NPK Nutrients (ICAR / AOAC)
  - Concrete Cube Compressive Strength (IS: 516) & TMT Steel Rebar Tensile (IS: 1786)
  - Construction & Drinking Water Quality (IS: 456 / IS: 10500)
- **Interactive Cost & Turnaround Estimator**: Real-time interactive calculator allowing contractors, engineers, and farmers to select tests, quantity of boreholes/samples, priority speed (Standard vs 48h Fast-Track), with instant calculation and direct WhatsApp dispatch.
- **Certified Specimen Report Modal**: Authentic digital preview of an official Geotech laboratory test certificate (Borehole log, shear parameters, Casagrande plasticity, and final Safe Bearing Capacity recommendations).
- **Verified Customer Reputation**: Spotlights the verified **5.0 out of 5.0 Star rating** (14 Ratings on Justdial) with real testimonials and client quotes.
- **Bari Brahmana Facility & Hours**: Dedicated section for the 6b, 2nd Rotary EPIP, SIDCO Complex address, operational schedule (Mon-Sat 9:00 AM - 5:30 PM), and sample courier dispatch guide.
- **100% Static HTML/CSS Export**: Configured with Next.js static export (`output: 'export'`), producing standalone production HTML/CSS/JS in `/out` ready for any CDN, GitHub Pages, Vercel, or Apache/Nginx server.

---

## 🚀 Getting Started

### 1. Development Mode
Run the local dev server with hot reload:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 2. Static Production Build & Export
Compile the project and generate the static HTML/CSS/JS export:
```bash
npm run build
```
The standalone static website is generated directly in the `out/` folder:
- `out/index.html` (Main interactive landing page)
- `out/404.html` (Error page)
- `out/_next/` (Optimized styles and scripts)

### 3. Deploying the Static Files
You can upload the contents of the `out/` directory directly to:
- **Vercel / Netlify / Cloudflare Pages**
- **GitHub Pages**
- **AWS S3 / Google Cloud Storage**
- Any standard web hosting provider (cPanel, Nginx, Apache)
