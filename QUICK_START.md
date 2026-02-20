# Contact Form Quick Start

## What Was Added to Your Website

### ✅ Contact Form Features:
1. **Modal popup** that appears when clicking "Contact" in navbar
2. **Form validation** for all fields
3. **Email sending** via EmailJS (free service)
4. **Data storage** using browser localStorage
5. **User feedback** with success/error messages
6. **Responsive design** that works on all devices

---

## Files Modified:

### 1. `index.html`
- Added contact form modal HTML
- Added EmailJS script tag

### 2. `styles.css`
- Added modal styles
- Added form styling
- Added validation error styling

### 3. `script.js`
- Added contact form initialization
- Added form validation logic
- Added email sending functionality
- Added localStorage data persistence

---

## IMPORTANT - EmailJS Setup Required

To send actual emails, you MUST:

1. **Sign up at https://www.emailjs.com/** (free)
2. **Create an Email Service** (Gmail recommended)
3. **Create an Email Template**
4. **Update script.js with your credentials:**
   ```javascript
   const EMAILJS_SERVICE_ID = 'your_service_id';
   const EMAILJS_TEMPLATE_ID = 'template_contact';
   const EMAILJS_PUBLIC_KEY = 'your_public_key';
   ```

See **CONTACT_FORM_SETUP.md** for detailed instructions.

---

## Form Validation Rules

| Field | Rules | Error Message |
|-------|-------|---------------|
| Name | Required, 3+ chars | Shows error |
| Email | Required, valid email | Shows error |
| Phone | Optional, but valid if provided | Shows error |
| Subject | Must select from dropdown | Shows error |
| Message | Required, 10-5000 chars | Shows error |

---

## How Users Submit

1. Click **"Contact"** button in navbar
2. Fill out the form with their information
3. Click **"Send Message"** button
4. See success/error message
5. Modal closes automatically on success

---

## How to View Saved Submissions

Open your browser's Developer Tools (Press **F12**) and run:

```javascript
PAF_IAST_Contacts.getAll()
```

This returns an array of all submitted forms with:
- ID (timestamp)
- Name, Email, Phone
- Subject and Message
- Timestamp of submission

---

## Test Before Going Live

1. Open the website in browser
2. Click "Contact" button
3. Submit the form with test data
4. Verify you receive the email
5. Check browser console: `PAF_IAST_Contacts.getAll()`

---

## Common Issues & Solutions

| Problem | Solution |
|---------|----------|
| Modal won't open | Check browser console for errors |
| Form validation not working | Verify jquery/script loaded correctly |
| Email not sending | Complete EmailJS setup from guide |
| Email in spam | Check spam folder, adjust email settings |
| Data not saving | Check localStorage is enabled |

---

## Customization Ideas

- Change form fields and validation rules
- Update email template and styling  
- Add more subject options
- Change modal colors to match branding
- Add file upload capability
- Create admin dashboard to view submissions

---

## Free Resources

- **EmailJS**: 200 emails/month free
- **Bootstrap Icons**: Already integrated via FontAwesome
- **Responsive Design**: Mobile-friendly out of the box

---

## Next Steps

1. ✅ Complete EmailJS setup (CONTACT_FORM_SETUP.md)
2. ✅ Test the contact form (TEST_CONTACT_FORM.txt)
3. ✅ View saved submissions via console
4. ✅ Deploy website with working contact form
5. ✅ Monitor incoming submissions

---

**Your website is now ready to receive contact form submissions!** 🎉
