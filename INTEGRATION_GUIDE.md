# K-Tech Digital Solutions Website - Integration Guide

## 🔧 Post-Deployment Integrations

This guide covers essential integrations to make the website fully functional.

---

## 📧 Email Service Integration

The contact form needs an email service to send messages. Choose one:

### Option 1: Resend (Recommended - Easiest)

1. **Sign up** at [resend.com](https://resend.com)
2. **Get API key** from dashboard
3. **Install package**:
   ```bash
   npm install resend
   ```

4. **Update `.env.local`**:
   ```
   RESEND_API_KEY=your_api_key_here
   ```

5. **Update `app/api/contact/route.ts`**:
   ```typescript
   import { Resend } from "resend";

   const resend = new Resend(process.env.RESEND_API_KEY);

   export async function POST(request: NextRequest) {
     try {
       const { name, email, message } = await request.json();

       // Validation...
       if (!name || !email || !message) {
         return NextResponse.json(
           { error: "Missing required fields" },
           { status: 400 }
         );
       }

       // Send email
       await resend.emails.send({
         from: "contact@umaljaved.com", // Update domain
         to: "ktech1217@gmail.com",
         replyTo: email,
         subject: `New Contact from ${name}`,
         html: `
           <h2>New Contact Form Submission</h2>
           <p><strong>Name:</strong> ${name}</p>
           <p><strong>Email:</strong> ${email}</p>
           <p><strong>Message:</strong></p>
           <p>${message.replace(/\n/g, "<br>")}</p>
         `,
       });

       // Send confirmation to user
       await resend.emails.send({
         from: "contact@umaljaved.com",
         to: email,
         subject: "We received your message",
         html: `
           <h2>Hello ${name},</h2>
           <p>Thank you for reaching out to K-Tech Digital Solutions.</p>
           <p>We've received your message and will get back to you within 24 hours.</p>
           <p>In the meantime, feel free to reach us on WhatsApp: <strong>+92 311 7434547</strong></p>
           <p>Best regards,<br>K-Tech Team</p>
         `,
       });

       return NextResponse.json(
         { success: true, message: "Email sent successfully" },
         { status: 200 }
       );
     } catch (error) {
       console.error("Contact form error:", error);
       return NextResponse.json(
         { error: "Failed to send email" },
         { status: 500 }
       );
     }
   }
   ```

### Option 2: SendGrid

1. **Sign up** at [sendgrid.com](https://sendgrid.com)
2. **Create API key**
3. **Install package**:
   ```bash
   npm install @sendgrid/mail
   ```

4. **Update `.env.local`**:
   ```
   SENDGRID_API_KEY=your_api_key_here
   ```

### Option 3: Nodemailer (Self-hosted SMTP)

1. **Install package**:
   ```bash
   npm install nodemailer
   ```

2. **Update `.env.local`**:
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your_email@gmail.com
   SMTP_PASS=your_app_password
   ```

---

## 🗄️ Database Integration (Optional)

Store contact submissions in a database:

### Option 1: MongoDB + Mongoose

1. **Install packages**:
   ```bash
   npm install mongodb mongoose
   ```

2. **Update `.env.local`**:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ktech
   ```

3. **Create `lib/models/Contact.ts`**:
   ```typescript
   import mongoose from "mongoose";

   const contactSchema = new mongoose.Schema({
     name: { type: String, required: true },
     email: { type: String, required: true },
     message: { type: String, required: true },
     createdAt: { type: Date, default: Date.now },
   });

   export const Contact =
     mongoose.models.Contact ||
     mongoose.model("Contact", contactSchema);
   ```

4. **Update API route**:
   ```typescript
   import { Contact } from "@/lib/models/Contact";
   import mongoose from "mongoose";

   // In POST handler, before sending email:
   await mongoose.connect(process.env.MONGODB_URI!);
   await Contact.create({ name, email, message });
   ```

### Option 2: Supabase (PostgreSQL)

1. **Create project** at [supabase.com](https://supabase.com)
2. **Create table** "contacts"
3. **Install package**:
   ```bash
   npm install @supabase/supabase-js
   ```

4. **Update `.env.local`**:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_url
   SUPABASE_SERVICE_KEY=your_key
   ```

---

## 🔗 CRM Integration (HubSpot)

1. **Create HubSpot account**
2. **Get API key**
3. **Install package**:
   ```bash
   npm install @hubspot/api-client
   ```

4. **Update `.env.local`**:
   ```
   HUBSPOT_API_KEY=your_api_key
   ```

---

## 📊 Analytics Integration

### Google Analytics 4

1. **Setup at** [analytics.google.com](https://analytics.google.com)
2. **Get Measurement ID**
3. **Install package**:
   ```bash
   npm install @react-google-analytics/core
   ```

4. **Update `app/layout.tsx`**:
   ```typescript
   import Script from "next/script";

   export default function RootLayout({ children }) {
     return (
       <html lang="en">
         <head>
           {/* ... existing code ... */}
           <Script
             strategy="afterInteractive"
             src={`https://www.googletagmanager.com/gtag/js?id=G-YOUR_MEASUREMENT_ID`}
           />
           <Script
             id="google-analytics"
             strategy="afterInteractive"
             dangerouslySetInnerHTML={{
               __html: `
                 window.dataLayer = window.dataLayer || [];
                 function gtag(){dataLayer.push(arguments);}
                 gtag('js', new Date());
                 gtag('config', 'G-YOUR_MEASUREMENT_ID');
               `,
             }}
           />
         </head>
         <body>{children}</body>
       </html>
     );
   }
   ```

---

## 🌐 Domain Configuration

### Custom Domain

1. **Buy domain** (Namecheap, GoDaddy, etc.)
2. **Update DNS records**:
   - A Record: Points to Vercel IP
   - CNAME: www → your-project.vercel.app

3. **Configure in Vercel**:
   - Go to Project Settings > Domains
   - Add your custom domain
   - Verify DNS records

### SSL Certificate

- Automatically managed by Vercel
- Update metadata URLs to use https://yourdomain.com

---

## 📱 Social Media Integration

### WhatsApp Business API

For direct WhatsApp integration with chat widget:

```typescript
// Add to Footer or Contact page
<a
  href="https://wa.me/923117434547?text=Hello%20K-Tech!"
  target="_blank"
  rel="noopener noreferrer"
  className="..."
>
  Chat on WhatsApp
</a>
```

---

## 🔐 Environment Variables Checklist

Create `.env.local` file with:

```bash
# Email Service
RESEND_API_KEY=your_key
# OR
SENDGRID_API_KEY=your_key

# Database (Optional)
MONGODB_URI=your_uri
NEXT_PUBLIC_SUPABASE_URL=your_url
SUPABASE_SERVICE_KEY=your_key

# CRM (Optional)
HUBSPOT_API_KEY=your_key

# Analytics
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-YOUR_ID

# Custom Domain
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

---

## 🚀 Deployment Checklist

- [ ] Domain configured
- [ ] Email service integrated
- [ ] Environment variables set
- [ ] Contact form tested
- [ ] Analytics configured
- [ ] Meta tags updated
- [ ] OpenGraph images added
- [ ] Analytics data flowing
- [ ] SSL certificate active
- [ ] DNS propagated (24-48 hours)

---

## 📞 Support & Troubleshooting

### Contact Form Not Sending?

1. Check API keys in `.env.local`
2. Verify email service account
3. Check browser console for errors
4. Review server logs: `npm run dev` output

### Domain Not Resolving?

1. Wait for DNS propagation (24-48 hours)
2. Clear browser cache
3. Test with `nslookup yourdomain.com`

### Analytics Not Working?

1. Check Measurement ID in code
2. Verify domain in GA4 settings
3. Check browser console for errors

---

## 📝 Next Steps

1. **Integrate Email Service** (Priority)
2. **Setup Custom Domain**
3. **Configure Analytics**
4. **Add Database** (if needed)
5. **Setup CRM** (if needed)

---

**For questions, contact K-Tech at +92 311 7434547 or ktech1217@gmail.com**
