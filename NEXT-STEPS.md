# Next Steps

Tasks that still need to be completed before and after launch.

## Critical (Must Do Before Launch)

### 1. Replace Wix Bookings with WhatsApp ✅
- All services now use WhatsApp Business for bookings (wa.me/447496959998)
- Each service has a pre-filled WhatsApp message for easy booking
- Sidebar shows "Message on WhatsApp" button with call/text fallback
- eGift Card link in footer now points to WhatsApp
- Wix Bookings no longer used for scheduling

### 2. Wire Contact Form to Email Service ✅
- Contact form now sends emails via Resend API at `src/app/api/contact/route.ts`
- Requires `RESEND_API_KEY` environment variable in `.env.local` or Vercel dashboard
- Update `src/components/ContactForm.tsx` to POST to the API route
- Add environment variables for the API key

### 3. Wire Newsletter Signup ✅
- Newsletter signup now sends emails via Resend API at `src/app/api/newsletter/route.ts`
- `NewsletterSignup.tsx` POSTs to `/api/newsletter`
- Added error feedback UI for failed submissions
- Uses same Resend API key as contact and retreat inquiry forms

### 4. Replace Email Addresses ✅
- Email addresses across the codebase have been verified and updated
- `masami@luminousrebirth.com` is used consistently

### 5. Verify Domain and DNS ✅
- `www.luminousrebirth.com` points to Vercel via CNAME → `cname.vercel-dns.com`
- `luminousrebirth.com` (root) points to Vercel via A record → `216.198.79.1`
- `book.luminousrebirth.com` points to Wix via CNAME → `cdn1.wixdns.net`
- See [DEPLOYMENT.md](./DEPLOYMENT.md) for DNS configuration

### 6. Update Business Address ✅
- Updated Glastonbury address to: No 10 High Street, Glastonbury BA6 9DU
- Updated in `src/app/services/craniosacral-glastonbury/page.tsx`
- Updated in `src/app/contact/page.tsx` (with "and home visits")
- Changes committed and pushed to GitHub
- Vercel auto-deployed the updates

## Important (Do Soon After Launch)

### 6. Replace Remaining Images with High-Resolution Originals
- Log into the Wix dashboard for luminousrebirth.com
- Go to Media > My Uploads
- Download all original photos (not the compressed versions)
- Place them in `public/images/`
- Update image paths in `src/data/site-data.ts` and page files
- Delete the Wix CDN references once local images are in place
- **Done:** Retreat images (Mary Magdalene flyer + Masami Isis walking photo) already added to `public/images/retreats/`

### 7. Wire Gift Card Purchase ✅
- Footer eGift Card link now points to WhatsApp with pre-filled message
- Clients can inquire about gift cards directly via WhatsApp

### 8. Remove Mother & Baby and Emergency Assistance Listings ✅
- Removed the `/services/mother-baby` page, its data, all navigation/footer links, and its sitemap entry
- Removed the Mother & Baby and Emergency Assistance cards from the home page and Services index
- Removed Emergency Assistance from the header Services dropdown and footer Services menu
- Removed the Mother & Baby Low-Cost Clinic section from the home page
- Emergency Assistance detail page remains accessible by direct URL only

### 9. Update MM Pilgrimage Itinerary ✅
- Replaced old itinerary with updated version from PDF (Oct 10-17)
- Added detailed daily descriptions with sacred sites, rituals, and historical context
- Updated introduction text to match new itinerary

### 10. Add Real Blog Content
- The journal has 3 placeholder articles
- Write or commission real content based on Masami Isis's expertise
- Consider migrating to MDX for richer content (embedded components, images)

## Enhancements (Nice to Have)

### 10. SSH & Automated Deployment ✅
- SSH keys configured for passwordless GitHub access
- Git remote changed from HTTPS to SSH
- SSH configured to use port 443 (port 22 blocked on network)
- Created `push.sh` script for automated deployments
- See [MIGRATION.md](./MIGRATION.md) for SSH configuration details

### 11. Integrate Analytics
- Add Vercel Analytics (built-in, free): `npm install @vercel/analytics`
- Optionally add Google Analytics 4 via environment variable

### 11. Add Cookie Consent Banner
- Required for GDPR compliance if using analytics/tracking
- Use a lightweight solution like `cookieconsent` or build a simple one

### 12. Add a Video Introduction
- If Masami Isis has or creates a short video introduction
- Embed on the About page and/or homepage hero

### 13. Multi-Language Support
- Some testimonials are in French (Caroline)
- Consider adding French language support if targeting French-speaking clients
- Use Next.js i18n or a simple locale switcher

### 14. Add Google Maps Embed
- On the Contact page, embed a Google Map showing the Glastonbury location
- Requires a Google Maps API key

### 15. Performance Audit
- Run Lighthouse after launch and target 95+ across all metrics
- Images will be the biggest improvement once originals are swapped in

### 16. Social Proof Enhancements
- Add Google Reviews integration if available
- Display session count or years of experience dynamically

---

## Environment Variables Needed

The following are configured in the Vercel dashboard under Settings > Environment Variables:

```env
# Email service (Resend) - used by contact, newsletter, and retreat inquiry forms
RESEND_API_KEY=re_...
```

**Note:** The Resend domain (`luminousrebirth.com`) must be verified with DNS records before emails will be delivered. See the Resend dashboard for required DNS configuration.
