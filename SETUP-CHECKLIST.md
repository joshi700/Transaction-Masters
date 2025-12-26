# 🚀 Quick Setup Checklist

## Before You Launch - Must Update!

### 1. Contact Information (5 minutes)

**File: `components/Navbar.js`**
- [ ] Line 18: Update phone number `(555) 123-4567`
- [ ] Line 21: Update email `info@transactionmasters.com`

**File: `components/Footer.js`**
- [ ] Line 69: Update phone number
- [ ] Line 76: Update email address
- [ ] Line 83: Update location (city, state)

### 2. Social Media Links (2 minutes)

**File: `components/Footer.js`** (Lines 21-36)
- [ ] Update Facebook URL
- [ ] Update YouTube URL  
- [ ] Update Instagram URL
- [ ] Update TikTok URL

### 3. Verify Service Prices (2 minutes)

Check each page to ensure pricing is correct:
- [ ] listing-coordinator.html → $250
- [ ] contract-to-closing.html → $350
- [ ] listing-to-closing.html → $500
- [ ] crm-setup.html → $400

### 4. Logo Check (1 minute)

Make sure these logo files exist in Images folder:
- [ ] Transparent_Logo_20250216-Photoroom.png (light version)
- [ ] Logo-BgDark.svg (dark version for footer)

If you have different logo files, update the file names in:
- `components/Navbar.js` (line 38)
- `components/Footer.js` (line 18)

### 5. Optional Customizations

#### Change Main Accent Color
**File: `style.css`** (Line 21-23)
```css
--cyan-400: #22d3ee;  /* Light cyan */
--cyan-500: #06b6d4;  /* Medium cyan */
--cyan-600: #0891b2;  /* Main accent - change this! */
```

#### Change Footer Background
**File: `style.css`** (Line 26-27)
```css
--navy-800: #1e3a8a;
--navy-900: #1e293b;  /* Footer color - change this! */
```

### 6. Test Before Launch (5 minutes)

- [ ] Open index.html in browser
- [ ] Click through all service pages
- [ ] Test all navigation links
- [ ] Check on mobile (resize browser)
- [ ] Verify contact info displays correctly
- [ ] Test "Get Started" buttons

### 7. Upload to Hosting

Choose your method:
- [ ] **FTP**: Upload entire folder
- [ ] **cPanel**: Zip and upload, then extract
- [ ] **Git**: Push to your repository

**Important**: Keep folder structure intact!

---

## 🎨 Color Reference

Your current color scheme:

| Color | Hex Code | Used For |
|-------|----------|----------|
| Cyan Accent | #06b6d4 | Buttons, links, icons |
| Navy Footer | #1e293b | Footer background |
| Light Cyan | #22d3ee | Hover states, highlights |
| Purple | #7c3aed | Available alternative accent |

---

## 📞 Support Checklist

If something doesn't look right:

1. **Navigation not showing?**
   - Check that Navbar.js is in the components folder
   - Make sure Bootstrap JS is loading

2. **Images not displaying?**
   - Verify Images folder is uploaded
   - Check file names match exactly (case-sensitive!)

3. **Styling looks broken?**
   - Ensure style.css is in the root folder
   - Check that Bootstrap CSS link is working

4. **Mobile menu not working?**
   - Make sure Bootstrap JavaScript is loading
   - Check browser console for errors

---

## ✅ Launch Day!

When everything is updated and tested:

1. [ ] Clear browser cache
2. [ ] Test on real mobile device
3. [ ] Send test email to contact form (if you add one)
4. [ ] Share with a friend for feedback
5. [ ] 🎉 Announce your new website!

---

**Estimated Total Setup Time: 15-20 minutes**

Good luck with your launch! 🚀
