# Marcelino Puente, MD — Portfolio

Diagnostic Radiologist & Neuroradiology Fellow portfolio.
Warm editorial magazine theme — cream/ivory with deep burgundy accents.

---

## 🚀 Quick Setup

```bash
npm install
npm run dev
```
Open **http://localhost:5173**

---

## 🖼️ Adding a Profile Photo (Optional)

1. Place `profile.jpg` in `public/images/` (lowercase filename!)
2. In `src/App.jsx`, find `{false ? (` and change `false` → `true`

---

## 🌐 Deploy to Vercel

```bash
git init
git add .
git commit -m "Marcelino portfolio initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/marcelino-portfolio.git
git push -u origin main
```
Import on **vercel.com** → live in ~60 seconds.

> ⚠️ Image not showing on Vercel? Run:
> `git rm -r --cached public/images && git add public/images && git push`

---

## ✏️ Edit Content

All editable content is at the top of `src/App.jsx`:

| Variable | What it controls |
|----------|-----------------|
| `EXPERIENCE` | Job roles, bullet points, dates |
| `SKILLS` | Clinical skill names and levels (0–100) |
| Hero pills | Search `hero-pills` to update the keyword chips |
| Contact | Search `marcelinopuente411` to update email/phone |
