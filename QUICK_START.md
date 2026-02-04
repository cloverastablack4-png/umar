# K-Tech Website - Quick Start Guide

## ⚡ Get Started in 5 Minutes

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. View Your Website

✅ Home: [http://localhost:3000](http://localhost:3000)
✅ About: [http://localhost:3000/about](http://localhost:3000/about)
✅ Company: [http://localhost:3000/company](http://localhost:3000/company)
✅ Team: [http://localhost:3000/team](http://localhost:3000/team)
✅ Services: [http://localhost:3000/services](http://localhost:3000/services)
✅ Contact: [http://localhost:3000/contact](http://localhost:3000/contact)

---

## 🎨 Customization Tips

### Change Company Name
**File**: `app/layout.tsx`
```typescript
name: "K-Tech Digital Solutions", // Change this
```

**File**: `app/components/Navbar.tsx`
```typescript
<span>Your Company Name</span>
```

### Change Contact Info
**File**: `app/components/Footer.tsx`
```typescript
telephone: "+923117434547", // Change WhatsApp
email: "ktech1217@gmail.com", // Change email
```

### Change Colors
**File**: `app/globals.css`
```css
:root {
  --primary-blue: #2563eb; /* Change blue */
  --dark-blue: #1e40af;
}
```

### Change Hero Text
**File**: `app/page.tsx`
```typescript
<h1>Your Name Here</h1>
<p className="text-xl text-blue-600 font-semibold">
  Your Title Here
</p>
```

---

## 📦 Build for Production

```bash
npm run build
npm start
```

---

## 🌐 Deploy to Vercel

### Option 1: Simple (Recommended)
1. Push code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Click Deploy

### Option 2: CLI
```bash
npm install -g vercel
vercel
```

---

## 📧 Setup Contact Form

The contact form works but needs an email service to actually send emails.

**Quick Setup with Resend**:
1. Sign up at [resend.com](https://resend.com)
2. Get API key
3. Add to `.env.local`: `RESEND_API_KEY=your_key`
4. Follow [INTEGRATION_GUIDE.md](./INTEGRATION_GUIDE.md)

---

## 📱 Mobile Preview

Use DevTools in your browser:
- **Chrome/Edge**: Press `F12` → Click device icon
- **Firefox**: Press `Ctrl+Shift+M`

All pages are fully responsive ✓

---

## 📊 Check Performance

Run Lighthouse audit:
1. Open DevTools (`F12`)
2. Click "Lighthouse" tab
3. Click "Analyze page load"

Expect scores of 90+

---

## 🔍 SEO Check

- ✅ All pages have unique titles & descriptions
- ✅ Schema markup included (JSON-LD)
- ✅ Sitemap: `/sitemap.xml`
- ✅ Robots: `/robots.txt`
- ✅ Mobile responsive
- ✅ Fast Core Web Vitals

---

## 🆘 Common Issues

### Port 3000 Already in Use?
```bash
npm run dev -- -p 3001
```

### Tailwind Styles Not Loading?
```bash
rm -rf .next
npm run dev
```

### Types Error?
```bash
npm install --save-dev @types/react @types/react-dom
```

---

## 📚 File Structure Quick Reference

```
🏠 Home              → app/page.tsx
👤 About             → app/about/page.tsx
🏢 Company           → app/company/page.tsx
👥 Team              → app/team/page.tsx
🛠️  Services          → app/services/page.tsx
📧 Contact           → app/contact/page.tsx
📱 Navigation        → app/components/Navbar.tsx
🔗 Footer            → app/components/Footer.tsx
🎨 Styles            → app/globals.css
🏗️  Layout            → app/layout.tsx
```

---

## 🎯 Content You Can Update

1. **Hero Section** - Your name, title, bio
2. **About Page** - Your experience, vision, skills
3. **Company Page** - Your company story
4. **Team Page** - Team members and expertise
5. **Services Page** - Services you offer
6. **Contact Page** - Contact form, email, WhatsApp

---

## ⚙️ Next Steps

1. ✅ Clone/Download project
2. ✅ Run `npm install`
3. ✅ Run `npm run dev`
4. ✅ Update content (optional)
5. ✅ Setup email (INTEGRATION_GUIDE.md)
6. ✅ Deploy to Vercel

---

## 📞 Need Help?

**Contact K-Tech:**
- 📧 Email: ktech1217@gmail.com
- 💬 WhatsApp: +92 311 7434547

---

**Happy building! 🚀**
