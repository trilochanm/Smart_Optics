import type { CmsPage } from './types';

interface BrandPageDef {
  id: string;
  slug: string;
  brandName: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  subtitle: string;
  paragraph: string;
  bulletsHeading?: string;
  bullets: string[];
  heroImage: string;
  sortOrder: number;
}

const ALL_BRAND_NAMES = [
  'Armani',
  'Vogue',
  'Versace',
  'Tom Ford',
  'Skechers',
  'Ray-Ban',
  'Prada',
  'Polo',
  'Oakley',
  'Guess',
  'Coach',
  'Burberry',
  'Gucci',
  'Ray-Ban Meta',
];

const BRAND_PAGE_DEFS: BrandPageDef[] = [
  {
    id: 'pg-brand-armani',
    slug: 'designer-eyeglasses-mississauga/giorgio-armani-eyewear-mississauga',
    brandName: 'Giorgio Armani',
    title: 'Giorgio Armani Eyewear Mississauga',
    metaTitle: 'Giorgio Armani Eyewear Mississauga | Smart Opticals',
    metaDescription:
      'Looking for genuine Giorgio Armani eyewear in Mississauga? Visit Smart Opticals and get latest collections of glasses & sunglasses.',
    subtitle:
      'Experience refined Italian luxury, superior comfort, and timeless silhouettes at Smart Opticals in Mississauga.',
    paragraph:
      'Experience the next level of polished with Armani eyeglasses. Created for those who trust the look of luxury and the feel of effortless sophistication, each set of eyewear delivers superior comfort, high-end artistry, and stunning style. From desk to dinner, Armani eyewear keeps up with every occasion.',
    bullets: [
      'Armani Eye Glasses – Fashion Meets Vision Sense',
      'Timeless Elegance. Unmatched Clarity. Armani Eyewear.',
      'View the World through Armani: The essence of style, your view on life.',
      'Classic Design. Modern Edge. Only from Armani.',
    ],
    heroImage: '/images/gallery/gallery-02.jpg',
    sortOrder: 20,
  },
  {
    id: 'pg-brand-vogue',
    slug: 'designer-eyeglasses-mississauga/vogue-eyewear-mississauga',
    brandName: 'Vogue',
    title: 'Vogue Eyewear Mississauga',
    metaTitle: 'Vogue Eyewear Mississauga | Smart Opticals',
    metaDescription:
      'Get Vogue eyewear in Mississauga at Smart Opticals. Stop by today to find stylish, modern frames that match your look.',
    subtitle:
      'Contemporary fashion-forward shapes, vibrant colours, and lightweight everyday comfort in Mississauga.',
    paragraph:
      'Vogue Eyewear is contemporary fashion for the young, open-minded, and fashion-conscious, bringing the most exciting new trends to life with up-to-date style. With stylish designs and bright colours, it suits many tastes while providing dependable quality for both prescription glasses and sunglasses.',
    bullets: [
      'Stylish and trendy designs',
      'Lightweight and comfortable frames',
      'Variety of sizes and colours',
      'High-quality lenses with UV protection',
      'As suitable for everyday wear as it is for special occasions',
    ],
    heroImage: '/images/gallery/gallery-04.jpg',
    sortOrder: 21,
  },
  {
    id: 'pg-brand-versace',
    slug: 'designer-eyeglasses-mississauga/versace-eyewear-mississauga',
    brandName: 'Versace',
    title: 'Versace Eyewear Mississauga',
    metaTitle: 'Versace Eyewear Mississauga | Smart Opticals',
    metaDescription:
      'Shop Versace eyewear in Mississauga at Smart Opticals. Visit today to find statement frames that elevate your style.',
    subtitle:
      'Bold Italian luxury featuring iconic Medusa emblems and Greek key detailing at Smart Opticals Mississauga.',
    paragraph:
      'Versace eyewear showcases the bold luxury and unmistakable Italian style that have become iconic around the world. Featuring signature details such as the Medusa emblem and Greek key motifs, these frames blend maximal luxury with modern confidence and precision optical craftsmanship.',
    bullets: [
      'Iconic Medusa and Greek key elements',
      'Luxurious and fashion-forward designs',
      'Durable, high-quality materials',
      'UV-protective lenses',
      'Great for making a statement with any outfit',
    ],
    heroImage: '/images/gallery/gallery-05.jpg',
    sortOrder: 22,
  },
  {
    id: 'pg-brand-tom-ford',
    slug: 'designer-eyeglasses-mississauga/tom-ford-eyewear-mississauga',
    brandName: 'Tom Ford',
    title: 'Tom Ford Eyewear Mississauga',
    metaTitle: 'Tom Ford Eyewear Mississauga | Smart Opticals',
    metaDescription:
      'Get Tom Ford eyewear in Mississauga at Smart Opticals. Book your visit today and find bold, luxury frames with expert guidance.',
    subtitle:
      'Architectural silhouettes, signature T-bar detailing, and modern luxury fitted by our Mississauga opticians.',
    paragraph:
      'Tom Ford eyewear meets the cutting edge of modernity while retaining timeless luxury, with a subtle and confident style. With its signature T-shaped metal inserts and sleek silhouettes, every pair exudes sophistication. Designed with careful attention to detail, Tom Ford frames deliver unmatched comfort and bold presence.',
    bullets: [
      'Signature T-bar detailing',
      'Sleek, minimalist designs',
      'Premium quality materials',
      'Polarized and UV-protective lenses',
      'Great for a smart, suave look',
    ],
    heroImage: '/images/gallery/gallery-02.jpg',
    sortOrder: 23,
  },
  {
    id: 'pg-brand-skechers',
    slug: 'designer-eyeglasses-mississauga/skechers-eyewear-mississauga',
    brandName: 'Skechers',
    title: 'Skechers Eyewear Mississauga',
    metaTitle: 'Skechers Eyewear Mississauga | Smart Opticals',
    metaDescription:
      'Shop Skechers eyewear in Mississauga at Smart Opticals. Visit us to find lightweight, comfortable frames that suit your everyday style.',
    subtitle:
      'Lightweight, durable, and sporty-casual frames built for all-day comfort in Mississauga.',
    paragraph:
      'Skechers eyewear focuses on detail, design, and fit to offer stylish and comfortable eyewear for everyday wear. Lightweight and durable for daily routines, these glasses are designed with both practicality and longevity in mind—offering contemporary shapes and vibrant colours for active, fast-paced living.',
    bullets: [
      'Lightweight and durable frames',
      'Sporty and casual designs',
      'Comfortable fit for all-day wear',
      'Available in a variety of colours and styles',
      'Impact-resistant lenses with UV protection',
    ],
    heroImage: '/images/gallery/gallery-03.jpg',
    sortOrder: 24,
  },
  {
    id: 'pg-brand-ray-ban',
    slug: 'designer-eyeglasses-mississauga/ray-ban-eyewear-mississauga',
    brandName: 'Ray-Ban',
    title: 'Ray-Ban Eyewear Mississauga',
    metaTitle: 'Ray-Ban Eyewear Mississauga | Smart Opticals',
    metaDescription:
      'Shop Ray-Ban eyewear in Mississauga at Smart Opticals. Visit today to find classic styles with expert fitting and personalized service.',
    subtitle:
      'Iconic Aviator, Wayfarer, Clubmaster, and Round frames with authentic prescription and sun lenses.',
    paragraph:
      "Iconic style and classic design are the hallmarks of Ray-Ban eyewear. Renowned for timeless silhouettes such as Aviator, Wayfarer, Clubmaster, and Round, Ray-Ban crafts frames with premium materials to provide lasting comfort and unmistakable character for every face shape and lifestyle.",
    bullets: [
      'Classics such as Aviator, Wayfarer, and Clubmaster',
      'Durable, high-quality materials',
      'Crystal-clear, UV-protective lenses',
      'Versatile designs for any occasion',
      'An icon of individualism and timeless design',
    ],
    heroImage: '/images/gallery/gallery-06.jpg',
    sortOrder: 25,
  },
  {
    id: 'pg-brand-prada',
    slug: 'designer-eyeglasses-mississauga/prada-eyewear-mississauga',
    brandName: 'Prada',
    title: 'Prada Eyewear Mississauga',
    metaTitle: 'Prada Eyewear Mississauga | Smart Opticals',
    metaDescription:
      'Shop Prada eyewear in Mississauga at Smart Opticals. Get premium designer frames with expert fitting for comfort, style and everyday wear.',
    subtitle:
      'Sleek Italian minimalism, refined finishes, and distinctive fashion-forward frames at Smart Opticals.',
    paragraph:
      'Prada glasses offer elegance with refined architectural lines, featuring sophisticated details and a contemporary look. Approachable for everyday wear yet unmistakably high fashion, Prada combines classic Italian heritage with daring modern proportions for those who value quality and design.',
    bullets: [
      'Sleek, minimalist silhouettes',
      'Luxurious materials and finishes',
      'Distinctive, fashion-forward designs',
      'High-quality lenses with UV protection',
      'Ideal for elegant, contemporary style',
    ],
    heroImage: '/images/gallery/gallery-02.jpg',
    sortOrder: 26,
  },
  {
    id: 'pg-brand-polo',
    slug: 'designer-eyeglasses-mississauga/polo-eyewear-mississauga',
    brandName: 'POLO',
    title: 'POLO Eyewear Mississauga',
    metaTitle: 'POLO Eyewear Mississauga | Smart Opticals',
    metaDescription:
      'Buy POLO eyewear in Mississauga at Smart Opticals. We offer stylish Polo frames with comfortable designs and expert guidance to help you find the right fit.',
    subtitle:
      'Classic American heritage, refined profiles, and comfortable everyday sophistication.',
    paragraph:
      'POLO eyeglasses express the classic American look of tailored elegance and relaxed style. The clean, refined profile and signature detailing of each pair embody the iconic sensibility of Polo Ralph Lauren—engineered for effortless transition from casual weekends to business attire.',
    bullets: [
      'Classic and preppy designs',
      'Durable and lightweight materials',
      'Comfortable fit for daily wear',
      'Subtle logo detailing',
      'Versatile styles for any occasion',
    ],
    heroImage: '/images/gallery/gallery-03.jpg',
    sortOrder: 27,
  },
  {
    id: 'pg-brand-oakley',
    slug: 'designer-eyeglasses-mississauga/oakley-eyewear-mississauga',
    brandName: 'Oakley',
    title: 'Oakley Eyewear Mississauga',
    metaTitle: 'Oakley Eyewear Mississauga | Smart Opticals',
    metaDescription:
      'Looking for Oakley eyewear in Mississauga? Visit Smart Opticals for stylish Oakley frames, sunglasses, and expert eye care services.',
    subtitle:
      'High-contrast Prizm lens technology, impact resistance, and athletic precision in Mississauga.',
    paragraph:
      'Oakley eyewear is known for high-contrast styling and award-winning optical engineering built for performance. With bold athletic silhouettes and crystal-clear optics optimized for protection, every Oakley frame provides a secure, lightweight fit for sport, driving, and everyday wear.',
    bullets: [
      'High-performance Prizm lens technology',
      'Durable, impact-resistant materials',
      'Sporty, aerodynamic designs',
      'Secure and comfortable fit',
      'Optimal clarity and UV protection',
    ],
    heroImage: '/images/gallery/gallery-06.jpg',
    sortOrder: 28,
  },
  {
    id: 'pg-brand-guess',
    slug: 'designer-eyeglasses-mississauga/guess-eyewear-mississauga',
    brandName: 'GUESS',
    title: 'GUESS Eyewear Mississauga',
    metaTitle: 'GUESS Eyewear Mississauga | Latest Collection – Smart Opticals',
    metaDescription:
      'Shop premium GUESS eyewear in Mississauga at Smart Opticals. We have latest GUESS collections of glasses & sunglasses.',
    subtitle:
      'Glamorous silhouettes, metallic accents, and trend-setting eyewear for everyday confidence.',
    paragraph:
      'GUESS eyewear combines modern fashion with a polished look and feel that stays on trend. Renowned for sleek silhouettes and signature metallic trim, the collection offers everything from subtle everyday sophistication to bold statement frames.',
    bullets: [
      'Fashionable styles with signature logo and metallic trim',
      'Lightweight and comfortable frames',
      'Vibrant colour and pattern options',
      'Perfect for fashion-forward everyday wear',
    ],
    heroImage: '/images/gallery/gallery-04.jpg',
    sortOrder: 29,
  },
  {
    id: 'pg-brand-coach',
    slug: 'designer-eyeglasses-mississauga/coach-eyewear-mississauga',
    brandName: 'Coach',
    title: 'Coach Eyewear Mississauga',
    metaTitle: 'Buy Coach Eyewear in Mississauga | Smart Opticals',
    metaDescription:
      'Get 100% authentic Coach eyewear in Mississauga at Smart Opticals. Genuine frames, premium quality & unbeatable service.',
    subtitle:
      '100% authentic Coach optical frames and sunglasses with timeless New York craftsmanship.',
    paragraph:
      'Coach eyewear appeals to those who appreciate enduring product quality, feminine and classic detailing, and effortless wearability. Each pair reflects Coach’s signature New York heritage—blending timeless shapes with refined modern accents for comfortable all-day wear.',
    bullets: [
      'Elegant and timeless designs',
      'Signature logo and refined detailing',
      'High-quality, durable materials',
      'Comfortable fit for all-day wear',
      'Versatile styles for any occasion',
    ],
    heroImage: '/images/gallery/gallery-05.jpg',
    sortOrder: 30,
  },
  {
    id: 'pg-brand-burberry',
    slug: 'designer-eyeglasses-mississauga/burberry-eyewear-mississauga',
    brandName: 'Burberry',
    title: 'Burberry Eyewear Mississauga',
    metaTitle: 'Buy Burberry Eyewear in Mississauga | Smart Opticals',
    metaDescription:
      'Looking for genuine Burberry eyewear in Mississauga? Smart Opticals stocks the latest collections — glasses & sunglasses. Visit us today.',
    subtitle:
      'Classic British heritage, signature check detailing, and bespoke optical fitting in Mississauga.',
    paragraph:
      'Burberry eyewear represents refined British design with a modern edge. Every pair mirrors the house’s long heritage and skilled craftsmanship, featuring signature details including the iconic Burberry check and discreet logo temples paired with premium acetate and metal frames.',
    bullets: [
      'Iconic Burberry check detailing',
      'Sophisticated and classic designs',
      'Premium quality materials',
      'Comfortable and durable frames',
      'Perfect for elegant, everyday wear',
    ],
    heroImage: '/images/gallery/gallery-02.jpg',
    sortOrder: 31,
  },
  {
    id: 'pg-brand-gucci',
    slug: 'designer-eyeglasses-mississauga/gucci-eyewear-mississauga',
    brandName: 'Gucci',
    title: 'Gucci Eyewear Mississauga',
    metaTitle: 'Gucci Eyewear Mississauga | Smart Opticals',
    metaDescription:
      'Explore authentic Gucci eyeglasses and sunglasses in Mississauga at Smart Opticals with custom prescription lenses and expert fitting.',
    subtitle:
      'Eclectic Italian couture, bold silhouettes, and signature house detailing at Smart Opticals.',
    paragraph:
      'Gucci eyewear brings unmistakable Italian luxury and expressive contemporary style to everyday vision. From refined tortoise acetates to statement geometric frames with iconic house accents, our opticians help pair your Gucci frame with ultra-thin, anti-reflective, or sun prescription lenses.',
    bullets: [
      'Signature Italian couture aesthetics',
      'Premium acetate and lightweight metal frames',
      'Compatible with single-vision, progressive, and sun lenses',
      'Expert frame adjustment and styling in Mississauga',
    ],
    heroImage: '/images/gallery/gallery-02.jpg',
    sortOrder: 32,
  },
  {
    id: 'pg-brand-ray-ban-meta',
    slug: 'designer-eyeglasses-mississauga/ray-ban-meta-glasses-mississauga',
    brandName: 'Ray-Ban Meta',
    title: 'Ray-Ban Meta Glasses Mississauga',
    metaTitle: 'Ray-Ban Meta Glasses Mississauga | Smart Opticals',
    metaDescription:
      'Buy Ray-Ban Meta glasses in Mississauga at Smart Opticals. Visit today to explore smart features and get expert help choosing your pair.',
    subtitle:
      'Iconic Ray-Ban style meets Meta AI, 12 MP hands-free camera, open-ear audio, and prescription lens options.',
    paragraph:
      'Ray-Ban Meta Glasses combine iconic style with cutting-edge smart technology. Designed in collaboration with Meta, these glasses feature a built-in 12 MP camera, open-ear speakers, and voice control powered by Meta AI. Capture photos and 1080p videos hands-free, stream music, take calls, and get real-time information or translations—all with lightweight comfort and prescription, polarized, or Transitions® lens options.',
    bulletsHeading: 'Key Features of Ray-Ban Meta Glasses',
    bullets: [
      '12 MP Camera & 1080p Video – Capture high-quality photos and videos hands-free.',
      'Meta AI Integration – Get real-time answers, translations, and object recognition with voice commands.',
      'Open-Ear Audio – Listen to music, take calls, and hear notifications without blocking ambient sound.',
      'Touch & Voice Controls – Easily manage features with simple gestures or “Hey Meta” commands.',
      'All-Day Battery Life – Up to 4 hours on a single charge, with 32 extra hours via the charging case.',
      'Prescription & Lens Options – Customize with polarized, Transitions®, or prescription lenses.',
    ],
    heroImage: '/images/gallery/gallery-06.jpg',
    sortOrder: 33,
  },
];

export function createBrandPages(now: string): CmsPage[] {
  const ourBrandsPage: CmsPage = {
    id: 'pg-our-brands',
    slug: 'our-brands',
    title: 'Our Brands',
    subtitle:
      'Explore authentic designer eyeglasses, sunglasses, and Ray-Ban Meta smart glasses—fitted with precision lenses in Mississauga.',
    category: 'eyewear',
    heroImage: '/images/gallery/gallery-02.jpg',
    metaTitle: 'Our Brands | Designer Eyewear & Sunglasses in Mississauga | Smart Opticals',
    metaDescription:
      'Discover authentic designer eyewear brands at Smart Opticals in Mississauga including Prada, Versace, Tom Ford, Gucci, Burberry, Armani, Ray-Ban, Oakley, Vogue, Coach, Polo, Guess, Skechers & Ray-Ban Meta.',
    status: 'published',
    sortOrder: 19,
    createdAt: now,
    updatedAt: now,
    htmlContent: `
      <h2>Curated Designer &amp; Performance Eyewear in Mississauga</h2>
      <p>At <strong>Smart Opticals</strong>, every frame on our wall is 100% authentic and backed by manufacturer warranty. Click any brand logo above to explore its collection, signature styles, and prescription lens options.</p>
      <h3>Custom Lenses for Every Frame</h3>
      <ul>
        <li><strong>Single-Vision &amp; Digital Progressives:</strong> Crisp clarity across distance, computer, and reading zones.</li>
        <li><strong>High-Index Ultra-Thin Lenses:</strong> Lightweight, slim profiles even for strong prescriptions.</li>
        <li><strong>Blue-Light, Transitions® &amp; Polarized Sun:</strong> Protection for screens, night driving, and bright Ontario sun.</li>
        <li><strong>Direct Insurance Billing:</strong> Seamless direct billing to major Canadian vision insurance providers.</li>
      </ul>
    `,
    sections: {
      sectionOrder: ['brands', 'features', 'editorial', 'practice', 'faqs', 'serving'],
      heroBadge: 'Brands We Carry',
      heroHeading: 'Authentic Designer Eyewear Brands in Mississauga',
      summaryBullets: [
        '100% Authentic Frames',
        'Custom Prescription Lenses',
        'Direct Insurance Billing',
      ],
      showBrandsGrid: true,
      brandsEyebrow: 'Click Any Brand To Explore',
      brandsHeading: 'Our Eyewear & Sunglasses Brands',
      brandItems: ALL_BRAND_NAMES,
      showFeatureGrid: true,
      featureEyebrow: 'Why Shop With Us',
      featureHeading: 'Expert optician styling & precision lenses',
      editorialEyebrow: 'Our Collection',
      faqs: [
        {
          question: 'Are all designer frames at Smart Opticals 100% authentic?',
          answer:
            'Yes. We are an authorized Mississauga retailer for every brand we carry, and all frames include original manufacturer warranty coverage.',
        },
        {
          question: 'Can I get prescription lenses in any brand frame or sunglasses?',
          answer:
            'Yes! Almost every optical frame and sunglass style can be fitted with single-vision, progressive, high-index, Transitions®, or polarized prescription lenses.',
        },
        {
          question: 'Do you offer direct billing for designer glasses?',
          answer:
            'Yes, we offer direct billing to Manulife, GreenShield, Desjardins, Canada Life, Blue Cross, Sun Life, RBC Insurance, and more.',
        },
      ],
    },
  };

  const individualBrandPages: CmsPage[] = BRAND_PAGE_DEFS.map((b) => ({
    id: b.id,
    slug: b.slug,
    title: b.title,
    subtitle: b.subtitle,
    category: 'eyewear',
    heroImage: b.heroImage,
    metaTitle: b.metaTitle,
    metaDescription: b.metaDescription,
    status: 'published',
    sortOrder: b.sortOrder,
    createdAt: now,
    updatedAt: now,
    htmlContent: `
      <h2>${b.title}</h2>
      <p>${b.paragraph}</p>
      <h3>${b.bulletsHeading ?? `Why Choose ${b.brandName} Eyewear`}</h3>
      <ul>
        ${b.bullets.map((item) => `<li>${item}</li>`).join('\n        ')}
      </ul>
      <p>Visit <strong>Smart Opticals</strong> at 2275 Britannia Road West, Unit #7 in Mississauga for authentic ${b.brandName} frames, custom prescription lenses, and direct insurance billing.</p>
    `,
    sections: {
      sectionOrder: [
        'features',
        'brands',
        'practice',
        'editorial',
        'checklist',
        'expect',
        'faqs',
        'serving',
      ],
      heroBadge: `${b.brandName} Eyewear`,
      heroHeading: b.title,
      summaryBullets: [
        '100% Authentic Frames',
        'Custom Rx Lenses',
        'Direct Insurance Billing',
      ],
      brandsEyebrow: 'Brands We Carry',
      brandsHeading: 'Explore All Designer Brands at Smart Opticals',
      brandItems: ALL_BRAND_NAMES,
      editorialEyebrow: 'Collection Overview',
      editorialHeading: `About ${b.brandName} Eyewear in Mississauga`,
      faqs: [
        {
          question: `Are your ${b.brandName} frames 100% authentic?`,
          answer: `Yes. Smart Opticals is an authorized retailer in Mississauga, and every ${b.brandName} frame includes manufacturer warranty coverage.`,
        },
        {
          question: `Can I put my prescription lenses into ${b.brandName} frames?`,
          answer: `Absolutely. We fit ${b.brandName} frames with single-vision, progressive, high-index ultra-thin, blue-light, Transitions®, and polarized sun lenses.`,
        },
        {
          question: `Do you offer direct insurance billing for ${b.brandName} glasses?`,
          answer: `Yes, we offer direct billing to most major Canadian vision insurance providers to make your visit quick and convenient.`,
        },
      ],
    },
  }));

  return [ourBrandsPage, ...individualBrandPages];
}
