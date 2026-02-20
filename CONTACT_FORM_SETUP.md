# Contact Form Setup Guide

## Overview
Your website now includes a fully functional contact form with:
- ✅ Form validation (name, email, phone, subject, message)
- ✅ Email sending capability via EmailJS
- ✅ Local data storage (localStorage)
- ✅ User-friendly modal interface
- ✅ Error handling and user feedback

---

## Quick Setup (3 Steps)

### Step 1: Sign Up for EmailJS
1. Go to **https://www.emailjs.com/**
2. Click "Sign Up Free" (free tier includes 200 emails/month)
3. Complete the registration and verify your email

### Step 2: Create Email Service
1. Log in to EmailJS dashboard
2. Go to **"Email Services"** → Click **"Add Service"**
3. Choose **Gmail** or **SMTP** (Gmail is easiest)
4. For Gmail:
   - Enter your Gmail address
   - Click "Connect Account" and authorize
   - Name the service (e.g., "PAF_IAST_GMAIL")
   - Copy your **Service ID** (looks like: `service_abc123xyz`)

### Step 3: Create Email Template
1. Go to **"Email Templates"** → Click **"Create New Template"**
2. Set Template Name: `template_contact`
3. Use this template content:

```
Content Type: HTML

Subject: New Contact Form Submission from {{from_name}}

Body:
<h2>New Contact Form Submission</h2>
<p><strong>Name:</strong> {{from_name}}</p>
<p><strong>Email:</strong> {{from_email}}</p>
<p><strong>Phone:</strong> {{phone}}</p>
<p><strong>Subject:</strong> {{subject}}</p>
<p><strong>Message:</strong></p>
<p>{{message}}</p>
<hr>
<p><small>Received: {{timestamp}}</small></p>
```

4. In "To Email", use: `{{to_email}}`
5. Save the template

### Step 4: Update Your Code
Edit `script.js` and replace these values:

```javascript
const EMAILJS_SERVICE_ID = 'service_your_service_id_here'; // From Step 2
const EMAILJS_TEMPLATE_ID = 'template_contact';
const EMAILJS_PUBLIC_KEY = 'your_public_key_here'; // From EmailJS Account
```

To find your Public Key:
1. Go to **EmailJS Dashboard**
2. Click on your profile → **Account Settings**
3. Copy the **Public Key** from the "API" section

Also update the recipient email in `script.js`:
```javascript
to_email: 'your_email@paf-iast.edu.pk', // Change this line
```

---

## How It Works

### When User Submits the Form:

1. **Form opens** when user clicks "Contact" button in navbar
2. **Validation** checks all required fields
3. **Email sent** to you via EmailJS (async, doesn't block UI)
4. **Data saved** locally in browser (localStorage)
5. **Success message** shown to user
6. **Modal closes** automatically

### Form Fields:
- **Full Name** *(Required)* - Min 3 characters
- **Email** *(Required)* - Valid email format
- **Phone** *(Optional)* - Valid phone format if provided
- **Subject** *(Required)* - Dropdown with predefined options
- **Message** *(Required)* - 10-5000 characters

---

## Features

### ✅ Validation
- Real-time error messages
- Visual error indicators (red borders)
- Client-side validation before sending

### ✅ Email Sending
- Automatic email to website owner
- Async operation (non-blocking)
- Retry capability on failure
- Free tier: 200 emails/month (EmailJS)

### ✅ Data Storage
- All submissions saved in browser's localStorage
- No database needed
- Access saved contacts via console:
  ```javascript
  PAF_IAST_Contacts.getAll()  // View all saved contacts
  ```

### ✅ User Experience
- Professional modal design
- Loading states on submit button
- Success/Error feedback messages
- Keyboard accessible (Press ESC to close)
- Responsive on all devices

---

## Testing

### Test the Contact Form:
1. Click "Contact" button in navbar
2. Try submitting empty form (should show errors)
3. Try invalid email (should show validation error)
4. Fill form correctly and submit
5. Check for success message
6. Verify email received in your inbox

### View Saved Contacts:
Open browser console (F12) and run:
```javascript
PAF_IAST_Contacts.getAll()
```

---

## Customization

### Change Subject Options
Edit in `index.html`, look for the `<select id="subject">` element:
```html
<option value="admission">Admission Inquiry</option>
<option value="program">Program Information</option>
<!-- Add more options as needed -->
```

### Change Recipient Email
In `script.js`, find this line:
```javascript
to_email: 'info@paf-iast.edu.pk',
```
And replace with your actual email address.

### Change Form Colors
Edit `styles.css` and modify CSS variables in `:root`:
```css
--primary-blue: #004080;
--primary-green: #28a745;
--dark-blue: #002a55;
```

### Add More Form Fields
1. Add field in HTML (copy a `form-group` div)
2. Add validation in JavaScript `validateForm()` function
3. Add to template variables in your EmailJS template

---

## Troubleshooting

### Email not sending?
- ✓ Check Service ID and Template ID are correct
- ✓ Check Public Key is correct
- ✓ Verify Gmail account is connected (for Gmail service)
- ✓ Check email limit (200/month on free tier)
- ✓ Data still saves locally even if email fails

### "Service ID is invalid"?
- Go to EmailJS Dashboard → Email Services
- Copy the exact Service ID from the green button
- Paste without extra spaces

### Form not validating?
- Check browser console (F12) for errors
- Verify all form field IDs match the JavaScript
- Clear browser cache

### Emails going to spam?
- Check your spam folder first
- Add no-reply email to contacts
- In Gmail: Mark as "Not Spam" to train filter

---

## Email Limits & Pricing

| Tier | Emails/Month | Cost |
|------|-------------|------|
| Free | 200 | Free |
| Starter | 5,000 | $15/month |
| Professional | Unlimited | $99/month |

**For a college institution with multiple contact forms, consider upgrading to match your volume.**

---

## Security Notes

- ✅ Form validation prevents malicious input
- ✅ EmailJS handles SMTP securely (no passwords in code)
- ✅ Public Key is safe to expose (it's not a secret)
- ✅ Data saved locally (no server vulnerability)
- ⚠️ Do NOT expose Service ID or Private Key in frontend code

---

## Mobile Responsiveness

The contact form is fully responsive:
- Desktop: Modal appears centered
- Tablet: Form adjusts to screen width
- Mobile: Full-width responsive modal

---

## Future Enhancements

Consider adding:
1. **File attachment** support
2. **Admin dashboard** to view submissions
3. **Auto-reply** emails to users
4. **Database storage** (Firebase, MongoDB)
5. **Spam detection** (reCAPTCHA)
6. **Export to CSV** functionality
7. **Email notifications** for new submissions

---

## Support Links

- **EmailJS Docs:** https://www.emailjs.com/docs/
- **Gmail Integration:** https://www.emailjs.com/docs/tutorial/creating-email-template/
- **Template Variables:** https://www.emailjs.com/docs/tutorial/creating-email-template/

---

## Need Help?

If stuck on setup:
1. Check all IDs match exactly (copy-paste recommended)
2. Clear browser cache and reload
3. Check browser console (F12) for error messages
4. Verify EmailJS account has enough quota
5. Try a different email service (Outlook, Yahoo)

**Happy form submissions! 🎉**
