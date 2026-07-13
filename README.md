# MODYAND Premium Shopify Theme

**$10,000-Grade Professional Theme**

A luxury e-commerce theme engineered for premium tech and wellness brands. Features sophisticated animations, premium typography (Playfair Display + Inter), and high-converting sections.

## Features

✅ **Premium Design**
- Custom Playfair Display serif + Inter sans-serif typography
- Sophisticated color palette (warm taupes, cream, refined accents)
- Glass morphism effects and subtle gradients
- Professional micro-interactions

✅ **High-Converting Sections**
- Cinematic hero with dual-column layout
- Value pillars (trust signals)
- Featured product showcase
- Product grid (4+ items)
- Social proof (ratings, testimonials, guarantees)
- Email capture with benefits
- Professional footer

✅ **Smooth Animations**
- Staggered fade-in animations
- Parallax scroll effects
- Hover state interactions
- Button animations
- Header scroll behavior

✅ **Mobile Responsive**
- Fully responsive design (mobile, tablet, desktop)
- Touch-friendly interactions
- Optimized performance

✅ **Customizable**
- Shopify theme settings for colors, copy, and layout
- Easy to modify via Shopify admin
- No coding required for basic changes

## Installation

### Option 1: Deploy via Shopify CLI (Recommended)

```bash
cd /tmp/modyand-shopify-theme
npx @shopify/cli theme push --store modyand.myshopify.com
```

### Option 2: Manual Upload

1. Go to your Shopify admin
2. Online Store → Themes
3. Click "Add theme" → "Upload theme file"
4. Select the theme directory
5. Click "Upload theme"

## File Structure

```
modyand-shopify-theme/
├── assets/
│   ├── premium-styles.css      # Main stylesheet
│   └── premium-script.js        # JavaScript interactions
├── config/
│   └── settings_schema.json     # Theme customization options
├── sections/
│   ├── hero-section.liquid
│   ├── value-pillars.liquid
│   ├── featured-product.liquid
│   ├── products-grid.liquid
│   ├── social-proof.liquid
│   └── email-signup.liquid
├── templates/
│   ├── theme.liquid             # Master layout
│   └── index.json               # Home page configuration
├── locales/
│   └── en.default.json          # Translations
├── theme.toml                   # Theme metadata
└── README.md                    # This file
```

## Customization

### Colors
Edit `config/settings_schema.json` or use Shopify admin:
- Primary Color: `#2c2c2c`
- Accent Color: `#c8aa8c`
- Background Color: `#f9f7f4`

### Typography
- Headlines: Playfair Display (serif)
- Body: Inter (sans-serif)
- Modify in `assets/premium-styles.css`

### Copy
All text is editable through:
1. Shopify admin theme settings
2. Or directly in section files (`.liquid`)

## Product Setup

1. Add your products to Shopify
2. They'll automatically appear in the products grid
3. Create collections for organized browsing
4. Set featured image for each product

## Email Capture

The email signup section captures emails to:
- Build your mailing list
- Integrate with MailChimp, Klaviyo, etc.
- Or use Shopify's native email marketing

Edit the form action in `sections/email-signup.liquid`

## Performance Tips

1. **Optimize Images**: Compress product photos before uploading
2. **Use CDN**: Shopify serves images via CDN by default
3. **Enable Lazy Loading**: Already included in code
4. **Test Speed**: Use Google PageSpeed Insights

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Support & Updates

For questions or customizations:
1. Check Shopify theme documentation: `https://shopify.dev/themes`
2. Liquid documentation: `https://shopify.dev/api/liquid`
3. Contact support for custom modifications

## License

This theme is custom-built for MODYAND. All rights reserved.

---

**Built with:** Liquid, CSS3, JavaScript (Vanilla)  
**Design:** Premium $10K-grade professional  
**Created:** 2024
