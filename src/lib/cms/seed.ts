import crypto from 'crypto';
import type { CmsDatabase } from './types';

export function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(`smart-opticals-salt:${password}`).digest('hex');
}

const now = new Date().toISOString();

export function createSeedData(): CmsDatabase {
  return {
    settings: {
      siteName: 'Smart Opticals',
      tagline: 'Comprehensive Eye Care & Luxury Designer Eyewear in Mississauga',
      logoUrl: '/images/site/logo.png',
      phone: '(905) 821-2444',
      email: 'info@smartopticals.ca',
      address: '2275 Britannia Road West, Unit #7, Mississauga, ON L5M 2G6',
      footerAbout:
        'Smart Opticals is Mississauga’s trusted destination for comprehensive eye exams, luxury designer frames, high-definition prescription lenses, and direct insurance billing.',
      promoBannerText:
        'Direct Insurance Billing Available • Same-Day & Walk-In Eye Exams in Mississauga • Call (905) 821-2444',
      heroSlides: [
        {
          id: 'hero-1',
          badge: 'Mississauga’s Premier Optometry & Eyewear Studio',
          headline: 'Clear Vision Meets Luxury Eyewear',
          subheadline:
            'Experience thorough optometric eye exams, myopia control, dry eye therapy, and over 35 world-renowned designer frame collections under one roof.',
          imageUrl: '/images/site/hero-1.jpg',
          primaryCtaLabel: 'Book Appointment',
          primaryCtaHref: '/book-appointment',
          secondaryCtaLabel: 'Explore Eye Exams',
          secondaryCtaHref: '/eye-exams/adult-senior-eye-exams',
        },
        {
          id: 'hero-2',
          badge: 'From Trendy Frames to Advanced Lenses',
          headline: 'Handpicked Designer Frames & Precision Lenses',
          subheadline:
            'Discover Prada, Tom Ford, Gucci, Versace, Ray-Ban, Oakley, and more — paired with ultra-thin, anti-glare, blue-light filtering lenses.',
          imageUrl: '/images/site/hero-3.jpg',
          primaryCtaLabel: 'Explore Eyewear',
          primaryCtaHref: '/eyewear/frames-lenses',
          secondaryCtaLabel: 'View Gallery',
          secondaryCtaHref: '/gallery',
        },
      ],
      homeCustomHtml: '',
      seoHeadScripts: '',
      testimonials: [
        {
          id: 't1',
          author: 'Priya Sharma',
          rating: 5,
          date: '2 weeks ago',
          text: 'Amazing experience at Smart Opticals! The optometrist took so much time explaining my retinal scan, and the staff helped me pick out a gorgeous pair of Tom Ford frames with direct billing to Sun Life.',
        },
        {
          id: 't2',
          author: 'Michael Henderson',
          rating: 5,
          date: '1 month ago',
          text: 'Best optical store in Mississauga. Brought my two kids for their annual eye exams and got them durable Nano Vista frames. Super friendly team and spotless clinic.',
        },
        {
          id: 't3',
          author: 'Amina Al-Mansoor',
          rating: 5,
          date: '1 month ago',
          text: 'I suffered from dry eyes for years. After starting dry eye therapy here, my eyes feel completely refreshed. Their selection of Prada and Versace sunglasses is unmatched!',
        },
        {
          id: 't4',
          author: 'David Chen',
          rating: 5,
          date: '2 months ago',
          text: 'Fast, transparent, and professional. They handled my Manulife direct billing in minutes and my progressive lenses were crystal clear from day one.',
        },
      ],
      faqs: [
        {
          id: 'faq-1',
          question: 'Do you offer direct billing to insurance providers?',
          answer:
            'Yes! We provide seamless direct billing to major Canadian insurance providers including Manulife, Sun Life, Canada Life, Green Shield, Blue Cross, Desjardins, RBC Insurance, and many more.',
        },
        {
          id: 'faq-2',
          question: 'How often should I schedule a comprehensive eye exam?',
          answer:
            'Adults aged 20–64 should have an eye exam every 1–2 years, while children (under 19), seniors (65+), and patients with diabetes or existing eye conditions should be examined annually. OHIP covers annual exams for eligible children and seniors.',
        },
        {
          id: 'faq-3',
          question: 'Can I bring my own prescription to purchase frames and lenses?',
          answer:
            'Absolutely! You are welcome to bring a valid prescription from any optometrist, or book a comprehensive eye exam right here at our Mississauga clinic.',
        },
        {
          id: 'faq-4',
          question: 'Do you accept walk-ins and emergency eye care visits?',
          answer:
            'Yes, we welcome walk-ins for frame styling, adjustments, and urgent eye care such as red eyes, sudden vision changes, eye infections, or foreign object removal.',
        },
        {
          id: 'faq-5',
          question: 'What designer eyewear brands do you carry?',
          answer:
            'We carry over 35 luxury, designer, performance, and kids eyewear brands including Prada, Versace, Tom Ford, Gucci, Dior, Fendi, Burberry, Ray-Ban, Oakley, Cartier, DITA, Tiffany & Co., and Nano Vista.',
        },
      ],
      insurancePartners: [
        { name: 'Manulife', logoUrl: '/images/insurance/manulife.png' },
        { name: 'Sun Life', logoUrl: '/images/insurance/sunlife.png' },
        { name: 'Canada Life', logoUrl: '/images/insurance/canada-life.png' },
        { name: 'Green Shield', logoUrl: '/images/insurance/green-shield.jpg' },
        { name: 'Blue Cross', logoUrl: '/images/insurance/bluecross.png' },
        { name: 'Desjardins', logoUrl: '/images/insurance/desjardins.png' },
        { name: 'RBC Insurance', logoUrl: '/images/insurance/rbc.png' },
      ],
      socialLinks: {
        facebook: 'https://www.facebook.com/smartopticals',
        instagram: 'https://www.instagram.com/smartopticals',
        google: 'https://www.google.com/maps/place/Smart+Opticals/@43.5830807,-79.7289056,17z/data=!3m1!4b1!4m6!3m5!1s0x882b416abae2b19f:0x63d9c96e7e01ea49!8m2!3d43.5830807!4d-79.7289056!16s%2Fg%2F11t9pgm0lr?entry=ttu&g_ep=EgoyMDI2MTIxNS4wIKXMDSoASAFQAw%3D%3D',
      },
      adminEmail: 'admin@smartopticals.ca',
      adminPasswordHash: hashPassword('admin123'),
    },

    menus: [
      {
        id: 'menu-home',
        label: 'Home',
        href: '/',
        type: 'link',
        sortOrder: 1,
      },
      {
        id: 'menu-eye-exams',
        label: 'Eye Exams',
        href: '/eye-exams/adult-senior-eye-exams',
        type: 'mega',
        megaHeaderTitle: 'COMPREHENSIVE OPTOMETRY & EYE CARE SERVICES',
        megaHeaderSubtitle: 'Mississauga Clinic • OHIP & Direct Insurance Billing Accepted',
        megaFooterText:
          'Not sure which eye exam you need? Our licensed optometrists care for patients of all ages.',
        megaFooterCtaLabel: 'Book an Eye Exam',
        megaFooterCtaHref: '/book-appointment',
        columns: [
          {
            title: 'ROUTINE & FAMILY EXAMS',
            items: [
              { label: 'Adult & Senior Eye Exams', href: '/eye-exams/adult-senior-eye-exams' },
              { label: "Children's Eye Exams", href: '/eye-exams/childrens-eye-exams' },
              { label: 'Diabetic Eye Exams', href: '/eye-exams/diabetic-eye-exams' },
            ],
          },
          {
            title: 'SPECIALTY CLINICS',
            items: [
              { label: 'Dry Eye Therapy', href: '/eye-exams/dry-eye-therapy' },
              { label: 'Contact Lens Exams & Fittings', href: '/eye-exams/contact-lens-exams-fittings' },
              { label: 'Myopia Control', href: '/eye-exams/myopia-control' },
            ],
          },
          {
            title: 'MEDICAL & URGENT CARE',
            items: [
              { label: 'Eye Disease Diagnosis & Management', href: '/eye-exams/eye-disease-diagnosis-management' },
              { label: 'Emergency Eye Care', href: '/eye-exams/emergency-eye-care' },
            ],
          },
        ],
        sortOrder: 2,
      },
      {
        id: 'menu-eyewear',
        label: 'Eyewear',
        href: '/eyewear/frames-lenses',
        type: 'mega',
        megaHeaderTitle: 'LUXURY DESIGNER EYEWEAR & PRECISION LENSES',
        megaHeaderSubtitle: '35+ Global Designer Brands • Custom Lens Crafting',
        megaFooterText:
          'Need help choosing frames that flatter your face shape? Visit our Mississauga showroom for complimentary styling.',
        megaFooterCtaLabel: 'Explore All Collections',
        megaFooterCtaHref: '/eyewear/frames-lenses',
        columns: [
          {
            title: 'OPTICAL FRAMES & LENSES',
            items: [
              { label: 'Frames & Lenses', href: '/eyewear/frames-lenses' },
              { label: 'Prescription Eyewear', href: '/eyewear/prescription-eyewear' },
            ],
          },
          {
            title: 'SUN PROTECTION',
            items: [
              { label: 'Sunglasses', href: '/eyewear/sunglasses' },
              { label: 'Prescription Sunglasses', href: '/eyewear/prescription-sunglasses' },
            ],
          },
          {
            title: 'CONTACT LENSES',
            items: [
              { label: 'Contact Lenses', href: '/eyewear/contact-lenses' },
            ],
          },
        ],
        sortOrder: 3,
      },
      {
        id: 'menu-about',
        label: 'About Us',
        href: '/about/our-practice',
        type: 'mega',
        megaHeaderTitle: 'ABOUT SMART OPTICALS MISSISSAUGA',
        megaHeaderSubtitle: 'Trusted Family Eye Care • Britannia Rd West',
        megaFooterText:
          'Serving Meadowvale, Churchill Meadows, Streetsville, and Central Erin Mills with compassionate vision care.',
        megaFooterCtaLabel: 'Contact Our Team',
        megaFooterCtaHref: '/contact',
        columns: [
          {
            title: 'OUR CLINIC',
            items: [
              { label: 'Our Practice', href: '/about/our-practice' },
              { label: 'Meet Our Optometrists', href: '/about/meet-our-optometrists' },
              { label: 'Our Story', href: '/about/our-story' },
            ],
          },
        ],
        sortOrder: 4,
      },
      {
        id: 'menu-blog',
        label: 'Blog',
        href: '/blog',
        type: 'link',
        sortOrder: 5,
      },
      {
        id: 'menu-gallery',
        label: 'Gallery',
        href: '/gallery',
        type: 'link',
        sortOrder: 6,
      },
      {
        id: 'menu-contact',
        label: 'Contact Us',
        href: '/contact',
        type: 'link',
        sortOrder: 7,
      },
      {
        id: 'menu-book',
        label: 'Book Appointment',
        href: '/book-appointment',
        type: 'cta',
        sortOrder: 8,
      },
    ],

    pages: [
      {
        id: 'pg-adult-senior',
        slug: 'eye-exams/adult-senior-eye-exams',
        title: 'Adult & Senior Eye Exams',
        subtitle: 'Thorough vision assessments and early ocular disease screening for lifelong eye health.',
        category: 'eye-exams',
        heroImage: '/images/site/eye-clinic.jpg',
        metaTitle: 'Adult & Senior Eye Exams in Mississauga | Smart Opticals',
        metaDescription: 'Comprehensive adult and senior eye exams in Mississauga with OCT retinal imaging, glaucoma screening, and OHIP coverage for seniors 65+.',
        status: 'published',
        sortOrder: 1,
        createdAt: now,
        updatedAt: now,
        htmlContent: `
          <h2>Why Regular Adult &amp; Senior Eye Exams Matter</h2>
          <p>Your vision changes gradually over time, and many serious eye conditions—such as glaucoma, cataracts, and macular degeneration—develop without noticeable early symptoms. At <strong>Smart Opticals</strong>, our comprehensive eye exams go far beyond updating your glasses prescription.</p>
          <h3>What Is Included in Your Exam?</h3>
          <ul>
            <li><strong>Digital Retinal Imaging &amp; OCT Scanning:</strong> High-resolution imaging of your retina and optic nerve to detect subtle changes years before vision loss occurs.</li>
            <li><strong>Precision Refraction:</strong> Accurate prescription measurements for single-vision, bifocal, and progressive lenses.</li>
            <li><strong>Glaucoma &amp; Intraocular Pressure Testing:</strong> Gentle, comfortable eye pressure screening.</li>
            <li><strong>Cataract &amp; Macular Degeneration Evaluation:</strong> Detailed assessment of lens clarity and central retinal health.</li>
          </ul>
          <h3>OHIP Coverage for Seniors (65+)</h3>
          <p>Ontario residents aged 65 and older with a valid OHIP card are eligible for covered comprehensive eye exams. We also offer direct billing to all major private insurance providers.</p>
        `,
      },
      {
        id: 'pg-childrens',
        slug: 'eye-exams/childrens-eye-exams',
        title: "Children's Eye Exams",
        subtitle: 'Gentle, kid-friendly eye exams that support classroom learning, reading, and healthy visual development.',
        category: 'eye-exams',
        heroImage: '/images/site/why-choose-us.jpg',
        metaTitle: "Children's Eye Exams in Mississauga | Smart Opticals",
        metaDescription: "Annual OHIP-covered children's eye exams in Mississauga. Early detection of amblyopia, astigmatism, and myopia.",
        status: 'published',
        sortOrder: 2,
        createdAt: now,
        updatedAt: now,
        htmlContent: `
          <h2>Healthy Vision Fuels Learning &amp; Confidence</h2>
          <p>Up to 80% of classroom learning is visual. Because children rarely realize their vision isn’t clear, routine pediatric eye exams are essential starting as early as 6 months of age, again at age 3, and annually throughout school.</p>
          <h3>What We Check During a Pediatric Exam</h3>
          <ul>
            <li>Visual acuity at distance and near reading ranges</li>
            <li>Eye teaming, depth perception, and focusing stamina</li>
            <li>Early screening for lazy eye (amblyopia), eye turns (strabismus), and myopia</li>
            <li>Color vision and overall ocular health</li>
          </ul>
          <p><strong>OHIP Covers Annual Children's Exams:</strong> Children aged 19 and under with a valid Ontario Health Card receive one full comprehensive eye exam per year covered by OHIP.</p>
        `,
      },
      {
        id: 'pg-diabetic',
        slug: 'eye-exams/diabetic-eye-exams',
        title: 'Diabetic Eye Exams',
        subtitle: 'Specialized dilated and retinal imaging evaluations to protect your sight from diabetic retinopathy.',
        category: 'eye-exams',
        heroImage: '/images/site/eye-clinic.jpg',
        metaTitle: 'Diabetic Eye Exams in Mississauga | Smart Opticals',
        metaDescription: 'OHIP-covered diabetic eye exams in Mississauga with dilated retinal imaging and direct reporting to your family physician.',
        status: 'published',
        sortOrder: 3,
        createdAt: now,
        updatedAt: now,
        htmlContent: `
          <h2>Protecting Your Vision with Diabetes</h2>
          <p>Diabetes can affect the delicate blood vessels in the retina, leading to <strong>diabetic retinopathy</strong>, diabetic macular edema, and elevated risk of cataracts and glaucoma. Early detection prevents up to 95% of diabetes-related vision loss.</p>
          <h3>Our Diabetic Eye Care Protocol</h3>
          <ul>
            <li>Dilated fundus examination to inspect the entire retinal periphery</li>
            <li>Optical Coherence Tomography (OCT) to detect microscopic retinal swelling</li>
            <li>Direct communication and written exam reports sent to your family doctor or endocrinologist</li>
          </ul>
          <p>Annual diabetic eye exams are covered by OHIP for patients diagnosed with Type 1 or Type 2 diabetes.</p>
        `,
      },
      {
        id: 'pg-dry-eye',
        slug: 'eye-exams/dry-eye-therapy',
        title: 'Dry Eye Therapy',
        subtitle: 'Targeted diagnostics and personalized relief for burning, gritty, watery, or fatigued eyes.',
        category: 'eye-exams',
        heroImage: '/images/site/hero-1.jpg',
        metaTitle: 'Dry Eye Therapy & Treatment in Mississauga | Smart Opticals',
        metaDescription: 'Find lasting relief from chronic dry eyes at Smart Opticals Mississauga. Tear film analysis, meibomian gland care, and customized therapies.',
        status: 'published',
        sortOrder: 4,
        createdAt: now,
        updatedAt: now,
        htmlContent: `
          <h2>Lasting Relief from Dry, Irritated Eyes</h2>
          <p>Digital screen use, contact lenses, seasonal allergies, and meibomian gland dysfunction (MGD) are leading causes of dry eye syndrome. Over-the-counter drops often mask symptoms without addressing the root cause.</p>
          <h3>Our Personalized Dry Eye Solutions</h3>
          <ul>
            <li><strong>Tear Film &amp; Gland Assessment:</strong> Identifying whether your dry eye is aqueous-deficient or evaporative.</li>
            <li><strong>Thermal Expression &amp; Lid Hygiene:</strong> Restoring healthy oil flow from blocked meibomian glands.</li>
            <li><strong>Preservative-Free Lubricants &amp; Prescription Drops:</strong> Tailored medical regimens and omega-3 nutritional protocols.</li>
          </ul>
        `,
      },
      {
        id: 'pg-contact-exam',
        slug: 'eye-exams/contact-lens-exams-fittings',
        title: 'Contact Lens Exams & Fittings',
        subtitle: 'Precision corneal measurements and custom trials for all-day comfort and crisp vision.',
        category: 'eye-exams',
        heroImage: '/images/site/contact-lens.jpg',
        metaTitle: 'Contact Lens Exams & Fittings in Mississauga | Smart Opticals',
        metaDescription: 'Professional contact lens fittings in Mississauga for daily disposables, astigmatism (toric), and multifocal lenses.',
        status: 'published',
        sortOrder: 5,
        createdAt: now,
        updatedAt: now,
        htmlContent: `
          <h2>Custom Contact Lens Fittings for Every Lifestyle</h2>
          <p>A contact lens sits directly on the surface of your eye, requiring specialized measurements beyond a standard glasses exam. We evaluate corneal curvature, tear film stability, and oxygen permeability to match you with the healthiest lens.</p>
          <h3>Specialty &amp; Everyday Options</h3>
          <ul>
            <li>Breathable silicone hydrogel daily disposables</li>
            <li>Toric contact lenses for sharp astigmatism correction</li>
            <li>Multifocal contact lenses for clear near and distance vision without reading glasses</li>
            <li>One-on-one insertion, removal, and hygiene coaching for first-time wearers</li>
          </ul>
        `,
      },
      {
        id: 'pg-disease',
        slug: 'eye-exams/eye-disease-diagnosis-management',
        title: 'Eye Disease Diagnosis & Management',
        subtitle: 'Proactive detection, monitoring, and co-management of glaucoma, cataracts, and macular degeneration.',
        category: 'eye-exams',
        heroImage: '/images/site/eye-clinic.jpg',
        metaTitle: 'Eye Disease Diagnosis & Management | Smart Opticals Mississauga',
        metaDescription: 'Advanced diagnostic technology for glaucoma, cataracts, AMD, and retinal conditions in Mississauga.',
        status: 'published',
        sortOrder: 6,
        createdAt: now,
        updatedAt: now,
        htmlContent: `
          <h2>Advanced Ocular Disease Management</h2>
          <p>Our optometrists utilize state-of-the-art diagnostic imaging to detect, track, and treat ocular diseases early—preserving your vision for decades to come.</p>
          <h3>Conditions We Diagnose &amp; Manage</h3>
          <ul>
            <li><strong>Glaucoma:</strong> Ongoing intraocular pressure monitoring, visual field testing, and optic nerve imaging.</li>
            <li><strong>Cataracts:</strong> Monitoring progression and seamless surgical co-management with leading ophthalmologists.</li>
            <li><strong>Age-Related Macular Degeneration (AMD):</strong> Early macular screening and AREDS2 nutritional guidance.</li>
            <li><strong>Keratoconus &amp; Corneal Conditions:</strong> Specialized topography monitoring and visual rehabilitation.</li>
          </ul>
        `,
      },
      {
        id: 'pg-emergency',
        slug: 'eye-exams/emergency-eye-care',
        title: 'Emergency Eye Care',
        subtitle: 'Prompt same-day attention for eye injuries, sudden flashes or floaters, infections, and red eyes.',
        category: 'eye-exams',
        heroImage: '/images/site/hero-2.jpg',
        metaTitle: 'Emergency Eye Care in Mississauga | Smart Opticals',
        metaDescription: 'Urgent same-day emergency eye care in Mississauga for eye infections, foreign objects, sudden vision changes, and red eyes.',
        status: 'published',
        sortOrder: 7,
        createdAt: now,
        updatedAt: now,
        htmlContent: `
          <h2>When to Seek Immediate Emergency Eye Care</h2>
          <p>Eye emergencies require specialized equipment that hospital emergency rooms often lack. Call us immediately at <strong>(905) 821-2444</strong> if you experience:</p>
          <ul>
            <li>Sudden onset of flashes of light, new floaters, or a shadow/curtain in your vision</li>
            <li>Painful red eyes, swelling, or discharge (pink eye / conjunctivitis)</li>
            <li>Foreign object, metal shaving, or chemical splash in the eye</li>
            <li>Sudden blurred, double, or lost vision</li>
            <li>Scratched cornea or blunt trauma to the eye</li>
          </ul>
          <p>We prioritize urgent ocular cases with same-day appointments whenever possible.</p>
        `,
      },
      {
        id: 'pg-myopia',
        slug: 'eye-exams/myopia-control',
        title: 'Myopia Control',
        subtitle: 'Clinically proven programs to slow nearsightedness progression in children and teens.',
        category: 'eye-exams',
        heroImage: '/images/site/why-choose-us.jpg',
        metaTitle: 'Myopia Control Clinic in Mississauga | Smart Opticals',
        metaDescription: 'Evidence-based myopia control for kids and teens in Mississauga using specialized myopia-control lenses and clinical monitoring.',
        status: 'published',
        sortOrder: 8,
        createdAt: now,
        updatedAt: now,
        htmlContent: `
          <h2>Slowing Childhood Nearsightedness for a Healthier Future</h2>
          <p>Myopia (nearsightedness) is increasing rapidly in children due to extended near work and reduced outdoor time. High myopia doesn’t just mean thicker glasses—it significantly increases lifetime risks of retinal detachment, glaucoma, and myopic maculopathy.</p>
          <h3>Evidence-Based Myopia Control Options</h3>
          <ul>
            <li><strong>Myopia Control Spectacle Lenses:</strong> Innovative optical designs (such as MiyoSmart / Stellest) that slow eye elongation while providing clear daily vision.</li>
            <li><strong>Soft Dual-Focus Contact Lenses:</strong> Comfortable daily disposable lenses clinically shown to reduce myopia progression.</li>
            <li><strong>Ongoing Axial &amp; Prescription Tracking:</strong> Regular 6-month check-ins to ensure optimal results.</li>
          </ul>
        `,
      },
      {
        id: 'pg-frames-lenses',
        slug: 'eyewear/frames-lenses',
        title: 'Frames & Lenses',
        subtitle: 'Curated designer frames paired with high-definition digital lenses tailored to your visual lifestyle.',
        category: 'eyewear',
        heroImage: '/images/site/hero-3.jpg',
        metaTitle: 'Designer Frames & Prescription Lenses in Mississauga | Smart Opticals',
        metaDescription: 'Shop over 35 luxury eyewear brands and custom anti-glare, blue-light, and high-index lenses at Smart Opticals Mississauga.',
        status: 'published',
        sortOrder: 9,
        createdAt: now,
        updatedAt: now,
        htmlContent: `
          <h2>Crafted for Style, Engineered for Clarity</h2>
          <p>At Smart Opticals, our licensed opticians take the time to understand your prescription, facial proportions, and daily habits—helping you select frames that feel weightless and look effortless.</p>
          <h3>Advanced Lens Technologies</h3>
          <ul>
            <li><strong>High-Index Ultra-Thin Lenses:</strong> Eliminate heavy, thick edges even for strong prescriptions.</li>
            <li><strong>Premium Anti-Reflective &amp; Blue-Light Coatings:</strong> Reduce night-driving glare and digital eye strain.</li>
            <li><strong>Digital Freeform Progressives:</strong> Smooth, natural transitions from distance to computer to reading with wide viewing corridors.</li>
            <li><strong>Photochromic (Transitions) Lenses:</strong> Seamlessly darken outdoors and stay crystal clear indoors.</li>
          </ul>
        `,
      },
      {
        id: 'pg-sunglasses',
        slug: 'eyewear/sunglasses',
        title: 'Sunglasses',
        subtitle: '100% UVA/UVB protection wrapped in iconic luxury and athletic sunglass silhouettes.',
        category: 'eyewear',
        heroImage: '/images/site/sunglasses.png',
        metaTitle: 'Designer Sunglasses in Mississauga | Smart Opticals',
        metaDescription: 'Explore authentic Ray-Ban, Oakley, Prada, Gucci, Versace, Dior, and Tom Ford sunglasses in Mississauga.',
        status: 'published',
        sortOrder: 10,
        createdAt: now,
        updatedAt: now,
        htmlContent: `
          <h2>Elevate Your Look While Shielding Your Eyes</h2>
          <p>Prolonged UV exposure accelerates cataracts and retinal damage. Our curated collection of authentic designer sunglasses delivers full-spectrum UV400 protection alongside polarized glare-cutting clarity.</p>
          <h3>Featured Sunglass Styles</h3>
          <ul>
            <li>Polarized driving and water-sport sunglasses from <strong>Ray-Ban</strong> and <strong>Oakley</strong></li>
            <li>Runway-inspired luxury frames from <strong>Prada, Gucci, Dior, Versace, Tom Ford, and YSL</strong></li>
            <li>Lightweight titanium and Italian acetate frames with complimentary lifetime adjustments</li>
          </ul>
        `,
      },
      {
        id: 'pg-contact-lenses',
        slug: 'eyewear/contact-lenses',
        title: 'Contact Lenses',
        subtitle: 'Leading breathable daily, bi-weekly, monthly, toric, and multifocal contact lens brands.',
        category: 'eyewear',
        heroImage: '/images/site/contact-lens.jpg',
        metaTitle: 'Contact Lenses in Mississauga | Smart Opticals',
        metaDescription: 'Order authentic daily, monthly, astigmatism, and multifocal contact lenses with direct insurance billing in Mississauga.',
        status: 'published',
        sortOrder: 11,
        createdAt: now,
        updatedAt: now,
        htmlContent: `
          <h2>Effortless Freedom Without Frames</h2>
          <p>Whether you wear contact lenses every day or exclusively for sports and special occasions, we stock the most trusted, oxygen-rich lenses from Alcon, CooperVision, Johnson &amp; Johnson (Acuvue), and Bausch + Lomb.</p>
          <ul>
            <li>Daily Disposable Lenses for ultimate convenience and hygiene</li>
            <li>Astigmatism (Toric) &amp; Multifocal Lenses for crystal-clear focus</li>
            <li>Convenient annual supply rebates &amp; direct insurance billing</li>
          </ul>
        `,
      },
      {
        id: 'pg-rx-eyewear',
        slug: 'eyewear/prescription-eyewear',
        title: 'Prescription Eyewear',
        subtitle: 'Precision-crafted prescription glasses for men, women, students, and children.',
        category: 'eyewear',
        heroImage: '/images/site/hero-3.jpg',
        metaTitle: 'Prescription Eyewear in Mississauga | Smart Opticals',
        metaDescription: 'Custom prescription eyeglasses in Mississauga with direct billing, designer frames, and expert optician fittings.',
        status: 'published',
        sortOrder: 12,
        createdAt: now,
        updatedAt: now,
        htmlContent: `
          <h2>Prescription Eyewear Tailored to Your Exact Vision</h2>
          <p>Every pair of prescription glasses at Smart Opticals is measured with digital precision—capturing pupillary distance, optical center height, and vertex distance for distortion-free clarity.</p>
          <h3>Why Buy Your Prescription Glasses With Us?</h3>
          <ul>
            <li>100% authentic designer frames backed by manufacturer warranties</li>
            <li>Scratch-resistant, smudge-repellent hydrophobic lens coatings</li>
            <li>Complimentary ultrasonic cleanings, nose-pad replacements, and frame adjustments</li>
          </ul>
        `,
      },
      {
        id: 'pg-rx-sunglasses',
        slug: 'eyewear/prescription-sunglasses',
        title: 'Prescription Sunglasses',
        subtitle: 'Never compromise between sharp vision and effortless sun protection.',
        category: 'eyewear',
        heroImage: '/images/site/sunglasses.png',
        metaTitle: 'Prescription Sunglasses in Mississauga | Smart Opticals',
        metaDescription: 'Custom polarized and tinted prescription sunglasses in designer frames at Smart Opticals Mississauga.',
        status: 'published',
        sortOrder: 13,
        createdAt: now,
        updatedAt: now,
        htmlContent: `
          <h2>Crisp Vision Under Bright Skies</h2>
          <p>Enjoy driving, beach vacations, and outdoor sports without squinting or layering clip-ons. Nearly any designer optical or sunglass frame in our boutique can be fitted with custom prescription sun lenses.</p>
          <ul>
            <li><strong>Polarized Rx Lenses:</strong> Eliminate blinding glare off wet roads, snow, and water.</li>
            <li><strong>Custom Tints &amp; Mirrors:</strong> Classic G-15 green, warm amber, gradient brown, or bold flash mirrors.</li>
            <li><strong>Single-Vision &amp; Progressive Rx:</strong> Full UV400 protection built directly into the lens material.</li>
          </ul>
        `,
      },
      {
        id: 'pg-our-practice',
        slug: 'about/our-practice',
        title: 'Our Practice',
        subtitle: 'Modern optometric technology meets warm, personalized neighborhood care in Mississauga.',
        category: 'about',
        heroImage: '/images/gallery/gallery-01.jpg',
        metaTitle: 'Our Practice | Smart Opticals Mississauga',
        metaDescription: 'Learn about Smart Opticals in Mississauga—our diagnostic technology, curated showroom, and patient-first philosophy.',
        status: 'published',
        sortOrder: 14,
        createdAt: now,
        updatedAt: now,
        htmlContent: `
          <h2>Patient-First Vision Care in the Heart of Mississauga</h2>
          <p>Conveniently located at <strong>2275 Britannia Road West, Unit #7</strong>, Smart Opticals combines clinical excellence with a boutique optical shopping experience. We proudly serve families across Meadowvale, Churchill Meadows, Streetsville, and Central Erin Mills.</p>
          <h3>What Sets Our Practice Apart</h3>
          <ul>
            <li><strong>Advanced Diagnostics:</strong> Digital retinal photography, OCT scanning, and thorough ocular health exams.</li>
            <li><strong>Curated Boutique Showroom:</strong> Over 35 iconic designer and kids eyewear collections handpicked for quality and comfort.</li>
            <li><strong>Stress-Free Direct Billing:</strong> We submit claims directly to most major Canadian insurance providers on your behalf.</li>
          </ul>
        `,
      },
      {
        id: 'pg-optometrists',
        slug: 'about/meet-our-optometrists',
        title: 'Meet Our Optometrists',
        subtitle: 'Experienced, compassionate licensed eye care professionals dedicated to your family’s sight.',
        category: 'about',
        heroImage: '/images/site/eye-clinic.jpg',
        metaTitle: 'Meet Our Optometrists | Smart Opticals Mississauga',
        metaDescription: 'Meet the licensed optometrists and optical styling specialists at Smart Opticals in Mississauga.',
        status: 'published',
        sortOrder: 15,
        createdAt: now,
        updatedAt: now,
        htmlContent: `
          <h2>Dedicated Optometrists &amp; Licensed Opticians</h2>
          <p>Our clinical team brings together years of experience in family optometry, pediatric vision care, dry eye management, contact lens fitting, and luxury eyewear styling.</p>
          <h3>Our Clinical Commitment</h3>
          <p>Every appointment at Smart Opticals is unhurried. Our optometrists take time to walk you through your retinal images, answer every question in plain language, and collaborate closely with our opticians so your finished eyewear matches your exact prescription and lifestyle.</p>
          <ul>
            <li>Licensed Doctors of Optometry (Ontario College of Optometrists)</li>
            <li>Certified Opticians &amp; Frame Stylists</li>
            <li>Multilingual, welcoming clinic staff serving our diverse Mississauga community</li>
          </ul>
        `,
      },
      {
        id: 'pg-our-story',
        slug: 'about/our-story',
        title: 'Our Story',
        subtitle: 'Built on a simple promise: exceptional eye care, honest guidance, and eyewear you love wearing.',
        category: 'about',
        heroImage: '/images/gallery/gallery-02.jpg',
        metaTitle: 'Our Story | Smart Opticals Mississauga',
        metaDescription: 'Discover the story behind Smart Opticals—how we built Mississauga’s trusted family optical boutique and eye clinic.',
        status: 'published',
        sortOrder: 16,
        createdAt: now,
        updatedAt: now,
        htmlContent: `
          <h2>Vision Care Designed Around Real People</h2>
          <p>Smart Opticals was founded in Mississauga with a clear mission: to bridge the gap between clinical optometry and contemporary fashion eyewear—without rushed appointments or confusing pricing.</p>
          <p>Over the years, we have grown through word-of-mouth from thousands of happy families, students, professionals, and seniors who trust us with their most precious sense. Whether it’s a child’s very first pair of glasses or a luxury progressive sunglass upgrade, we treat every patient like family.</p>
        `,
      },
    ],

    brands: [
      // Luxury & Designer (from Westpoint Optical Mississauga Rodeo Drive + Smart Opticals)
      { id: 'b-1', name: 'Prada', category: 'Luxury & Designer', tagline: 'Avant-garde Italian elegance', featured: true, sortOrder: 1 },
      { id: 'b-2', name: 'Versace', category: 'Luxury & Designer', tagline: 'Bold Mediterranean glamour', featured: true, sortOrder: 2 },
      { id: 'b-3', name: 'Tom Ford', category: 'Luxury & Designer', tagline: 'Iconic architectural luxury', featured: true, sortOrder: 3 },
      { id: 'b-4', name: 'Gucci', category: 'Luxury & Designer', tagline: 'Eclectic contemporary couture', featured: true, sortOrder: 4 },
      { id: 'b-5', name: 'Dior', category: 'Luxury & Designer', tagline: 'Parisian haute fashion', featured: true, sortOrder: 5 },
      { id: 'b-6', name: 'Fendi', category: 'Luxury & Designer', tagline: 'Roman craftsmanship & flair', featured: true, sortOrder: 6 },
      { id: 'b-7', name: 'Balenciaga', category: 'Luxury & Designer', tagline: 'Sculptural modern silhouettes', featured: true, sortOrder: 7 },
      { id: 'b-8', name: 'Burberry', category: 'Luxury & Designer', tagline: 'Timeless British heritage', featured: true, sortOrder: 8 },
      { id: 'b-9', name: 'Dolce & Gabbana', category: 'Luxury & Designer', tagline: 'Expressive Sicilian luxury', featured: true, sortOrder: 9 },
      { id: 'b-10', name: 'Giorgio Armani', category: 'Luxury & Designer', tagline: 'Understated Italian refinement', featured: true, sortOrder: 10 },
      { id: 'b-11', name: 'Emporio Armani', category: 'Luxury & Designer', tagline: 'Sleek urban sophistication', featured: false, sortOrder: 11 },
      { id: 'b-12', name: 'Bvlgari', category: 'Luxury & Designer', tagline: 'Jewel-inspired statement frames', featured: true, sortOrder: 12 },
      { id: 'b-13', name: 'Cartier', category: 'Luxury & Designer', tagline: 'Maison of precious eyewear', featured: true, sortOrder: 13 },
      { id: 'b-14', name: 'Fred', category: 'Luxury & Designer', tagline: 'French Riviera luxury craftsmanship', featured: false, sortOrder: 14 },
      { id: 'b-15', name: 'Givenchy', category: 'Luxury & Designer', tagline: 'Sharp Parisian minimalism', featured: false, sortOrder: 15 },
      { id: 'b-16', name: 'Jimmy Choo', category: 'Luxury & Designer', tagline: 'Red-carpet glamour & sparkle', featured: false, sortOrder: 16 },
      { id: 'b-17', name: 'Kate Spade', category: 'Luxury & Designer', tagline: 'Playful New York chic', featured: false, sortOrder: 17 },
      { id: 'b-18', name: 'Michael Kors', category: 'Luxury & Designer', tagline: 'Jet-set effortless polish', featured: false, sortOrder: 18 },
      { id: 'b-19', name: 'Montblanc', category: 'Luxury & Designer', tagline: 'Precision European luxury', featured: true, sortOrder: 19 },
      { id: 'b-20', name: 'Polo Ralph Lauren', category: 'Luxury & Designer', tagline: 'Classic American tailoring', featured: false, sortOrder: 20 },
      { id: 'b-21', name: 'Salvatore Ferragamo', category: 'Luxury & Designer', tagline: 'Florentine artisanal beauty', featured: false, sortOrder: 21 },
      { id: 'b-22', name: 'Tiffany & Co.', category: 'Luxury & Designer', tagline: 'Signature elegance & detail', featured: true, sortOrder: 22 },
      { id: 'b-23', name: 'Yves Saint Laurent', category: 'Luxury & Designer', tagline: 'Iconic YSL Parisian edge', featured: true, sortOrder: 23 },
      { id: 'b-24', name: 'DITA', category: 'Luxury & Designer', tagline: 'Handcrafted Japanese ultra-luxury', featured: true, sortOrder: 24 },
      { id: 'b-25', name: 'Masunaga', category: 'Luxury & Designer', tagline: 'Heritage Fukui titanium artistry', featured: false, sortOrder: 25 },
      { id: 'b-26', name: 'Cazal', category: 'Luxury & Designer', tagline: 'Legendary bold German design', featured: false, sortOrder: 26 },
      { id: 'b-27', name: 'Kazuo Kawasaki', category: 'Luxury & Designer', tagline: 'Featherlight rimless innovation', featured: false, sortOrder: 27 },
      // Performance & Lifestyle
      { id: 'b-28', name: 'Ray-Ban', category: 'Performance & Lifestyle', tagline: 'Timeless Aviators & Wayfarers', featured: true, sortOrder: 28 },
      { id: 'b-29', name: 'Oakley', category: 'Performance & Lifestyle', tagline: 'Prizm sport optics & durability', featured: true, sortOrder: 29 },
      { id: 'b-30', name: 'Vogue Eyewear', category: 'Performance & Lifestyle', tagline: 'Trend-forward everyday styles', featured: false, sortOrder: 30 },
      { id: 'b-31', name: 'Coach', category: 'Performance & Lifestyle', tagline: 'Modern American heritage', featured: false, sortOrder: 31 },
      { id: 'b-32', name: 'Guess', category: 'Performance & Lifestyle', tagline: 'Youthful fashion-forward frames', featured: false, sortOrder: 32 },
      { id: 'b-33', name: 'Skechers', category: 'Performance & Lifestyle', tagline: 'Lightweight comfort eyewear', featured: false, sortOrder: 33 },
      // Kids & Youth
      { id: 'b-34', name: 'Nano Vista', category: 'Kids & Youth', tagline: 'Indestructible flexible kids frames', featured: true, sortOrder: 34 },
      { id: 'b-35', name: 'Ray-Ban Junior', category: 'Kids & Youth', tagline: 'Iconic styles sized for kids', featured: true, sortOrder: 35 },
      { id: 'b-36', name: 'Armani Junior', category: 'Kids & Youth', tagline: 'Refined designer youth frames', featured: false, sortOrder: 36 },
      { id: 'b-37', name: 'Disney', category: 'Kids & Youth', tagline: 'Fun magical styles kids love', featured: false, sortOrder: 37 },
      { id: 'b-38', name: 'Marvel', category: 'Kids & Youth', tagline: 'Superhero-inspired durable frames', featured: false, sortOrder: 38 },
      { id: 'b-39', name: 'Puma Kids', category: 'Kids & Youth', tagline: 'Active sporty frames for youth', featured: false, sortOrder: 39 },
    ],

    gallery: [
      { id: 'g-01', title: 'Smart Opticals Showroom', caption: 'Our bright, welcoming Mississauga eyewear boutique', category: 'Store Interior', imageUrl: '/images/gallery/gallery-01.jpg', sortOrder: 1, createdAt: now },
      { id: 'g-02', title: 'Designer Frame Wall', caption: 'Curated luxury collections displayed for easy browsing', category: 'Designer Frames', imageUrl: '/images/gallery/gallery-02.jpg', sortOrder: 2, createdAt: now },
      { id: 'g-03', title: 'Optical Styling Lounge', caption: 'Personalized frame consultation & fitting area', category: 'Store Interior', imageUrl: '/images/gallery/gallery-03.jpg', sortOrder: 3, createdAt: now },
      { id: 'g-04', title: 'Luxury Eyewear Showcase', caption: 'Handpicked frames from world-class fashion houses', category: 'Designer Frames', imageUrl: '/images/gallery/gallery-04.jpg', sortOrder: 4, createdAt: now },
      { id: 'g-05', title: 'Boutique Interior View', caption: 'Modern lighting and spacious optical displays', category: 'Store Interior', imageUrl: '/images/gallery/gallery-05.jpg', sortOrder: 5, createdAt: now },
      { id: 'g-06', title: 'Premium Eyewear Display', caption: 'Explore optical and sun collections side by side', category: 'Designer Frames', imageUrl: '/images/gallery/gallery-06.jpg', sortOrder: 6, createdAt: now },
      { id: 'g-07', title: 'Signature Frames Collection', caption: 'Classic acetates and ultra-light titanium frames', category: 'Designer Frames', imageUrl: '/images/gallery/gallery-07.jpg', sortOrder: 7, createdAt: now },
      { id: 'g-08', title: 'Sunglass Gallery', caption: 'Polarized and designer UV400 sunglasses', category: 'Sunglasses', imageUrl: '/images/gallery/gallery-08.jpg', sortOrder: 8, createdAt: now },
      { id: 'g-09', title: 'Fashion Eyewear Section', caption: 'Latest seasonal releases in Mississauga', category: 'Designer Frames', imageUrl: '/images/gallery/gallery-09.jpg', sortOrder: 9, createdAt: now },
      { id: 'g-10', title: 'Contemporary Optical Wall', caption: 'Frames for men, women, students, and kids', category: 'Store Interior', imageUrl: '/images/gallery/gallery-10.jpg', sortOrder: 10, createdAt: now },
      { id: 'g-11', title: 'Luxury Brand Showcase', caption: 'Authentic designer eyewear with full warranty', category: 'Designer Frames', imageUrl: '/images/gallery/gallery-11.jpg', sortOrder: 11, createdAt: now },
      { id: 'g-12', title: 'Precision Dispensing Counter', caption: 'Expert opticians crafting your perfect fit', category: 'Store Interior', imageUrl: '/images/gallery/gallery-12.jpg', sortOrder: 12, createdAt: now },
      { id: 'g-13', title: 'Sun & Sport Eyewear', caption: 'Performance sunglasses for driving and outdoors', category: 'Sunglasses', imageUrl: '/images/gallery/gallery-13.jpg', sortOrder: 13, createdAt: now },
      { id: 'g-14', title: 'Modern Clinic Suite', caption: 'Equipped for comprehensive optometric exams', category: 'Eye Exam Suite', imageUrl: '/images/gallery/gallery-14.jpg', sortOrder: 14, createdAt: now },
      { id: 'g-15', title: 'Diagnostic Equipment', caption: 'Advanced eye health and retinal imaging technology', category: 'Eye Exam Suite', imageUrl: '/images/gallery/gallery-15.jpg', sortOrder: 15, createdAt: now },
      { id: 'g-16', title: 'Frame Fitting Mirrors', caption: 'Try on luxury styles in natural studio lighting', category: 'Store Interior', imageUrl: '/images/gallery/gallery-16.jpg', sortOrder: 16, createdAt: now },
      { id: 'g-17', title: 'Eyewear Boutique Detail', caption: 'Clean, organized shelves across 35+ brands', category: 'Designer Frames', imageUrl: '/images/gallery/gallery-17.jpg', sortOrder: 17, createdAt: now },
      { id: 'g-18', title: 'Kids & Youth Frames', caption: 'Flexible, colorful, durable eyewear for kids', category: 'Designer Frames', imageUrl: '/images/gallery/gallery-18.jpg', sortOrder: 18, createdAt: now },
      { id: 'g-19', title: 'Showroom Perspective', caption: 'Conveniently located on Britannia Rd West', category: 'Store Interior', imageUrl: '/images/gallery/gallery-19.jpg', sortOrder: 19, createdAt: now },
      { id: 'g-20', title: 'Featured Sunglasses', caption: 'Prescription-ready luxury sunglass styles', category: 'Sunglasses', imageUrl: '/images/gallery/gallery-20.jpg', sortOrder: 20, createdAt: now },
      { id: 'g-21', title: 'Welcome to Smart Opticals', caption: 'Your neighborhood vision care destination', category: 'Store Interior', imageUrl: '/images/gallery/gallery-21.jpg', sortOrder: 21, createdAt: now },
    ],

    blogPosts: [
      {
        id: 'post-1',
        slug: 'why-annual-eye-exams-matter-more-than-you-think',
        title: 'Why Annual Comprehensive Eye Exams Matter More Than You Think',
        excerpt: 'Many sight-threatening eye diseases develop silently. Discover how digital retinal imaging protects both your vision and overall health.',
        coverImage: '/images/site/eye-clinic.jpg',
        author: 'Smart Opticals Clinical Team',
        category: 'Eye Health',
        status: 'published',
        publishedAt: '2026-11-18',
        updatedAt: now,
        htmlContent: `
          <p>Even if your vision feels crisp and your glasses still seem fine, a comprehensive annual eye exam is one of the most important preventive health appointments you can schedule.</p>
          <h3>The Eyes Are a Window to Systemic Health</h3>
          <p>During a retinal examination, your optometrist gets a direct, non-invasive view of your blood vessels and optic nerve. Early signs of diabetes, high blood pressure, high cholesterol, and autoimmune conditions are often detected during routine eye exams before any physical symptoms arise.</p>
          <h3>Silent Eye Conditions</h3>
          <p>Glaucoma is often called the “silent thief of sight” because peripheral vision loss occurs gradually without pain. Regular OCT scanning and eye pressure checks ensure early intervention.</p>
          <p>Ready for your check-up? <a href="/book-appointment">Book your eye exam in Mississauga today.</a></p>
        `,
      },
      {
        id: 'post-2',
        slug: 'myopia-control-guide-for-mississauga-parents',
        title: 'Myopia Control: A Parent’s Guide to Slowing Childhood Nearsightedness',
        excerpt: 'Is your child’s prescription getting stronger every year? Learn about clinically proven myopia control lenses and everyday vision habits.',
        coverImage: '/images/site/why-choose-us.jpg',
        author: 'Smart Opticals Optometry',
        category: 'Pediatric Care',
        status: 'published',
        publishedAt: '2026-10-29',
        updatedAt: now,
        htmlContent: `
          <p>If your child squints at the whiteboard or needs stronger glasses every school year, they may be experiencing progressive myopia. Modern optometry offers safe, effective ways to slow this progression.</p>
          <h3>Three Proven Steps Parents Can Take</h3>
          <ul>
            <li><strong>Schedule an annual pediatric eye exam:</strong> Covered by OHIP for children 19 and under.</li>
            <li><strong>Ask about Myopia Control Lenses:</strong> Specialized spectacle and soft contact lenses can slow myopia progression by up to 50–60%.</li>
            <li><strong>Encourage 90+ minutes of outdoor daylight daily:</strong> Natural light helps regulate healthy eye growth.</li>
          </ul>
        `,
      },
      {
        id: 'post-3',
        slug: 'choosing-the-right-designer-frames-for-your-face-shape',
        title: 'How to Choose the Right Designer Frames for Your Face Shape',
        excerpt: 'From Prada and Tom Ford to Ray-Ban and Cartier, our licensed opticians share insider tips for finding frames that flatter your features.',
        coverImage: '/images/site/hero-3.jpg',
        author: 'Smart Opticals Styling Team',
        category: 'Eyewear Style',
        status: 'published',
        publishedAt: '2026-10-12',
        updatedAt: now,
        htmlContent: `
          <p>The best pair of glasses balances your natural facial proportions while reflecting your personal style. Here is a quick guide our stylists use in our Mississauga boutique:</p>
          <ul>
            <li><strong>Round Faces:</strong> Angular rectangular or geometric frames add definition and structure.</li>
            <li><strong>Square Faces:</strong> Soft round, oval, or cat-eye silhouettes balance strong jawlines.</li>
            <li><strong>Heart-Shaped Faces:</strong> Rimless, aviator, or bottom-heavy frames draw balance downward.</li>
            <li><strong>Oval Faces:</strong> Almost every silhouette shines—experiment with bold oversized acetates or sleek titanium!</li>
          </ul>
        `,
      },
    ],

    locations: [
      {
        id: 'loc-britannia',
        name: 'Smart Opticals Britannia Road West',
        phone: '905-821-2444',
        fax: '905-821-2445',
        email: 'info@smartopticals.ca',
        address: '2275 Britannia Road West, Unit #7, Mississauga, ON L5M 2G6',
        weekdayHours: 'Mon to Fri - 12:00 pm to 7:00 pm',
        weekendHours: 'Sat to Sun - 10:00 am to 5:00 pm',
        mapEmbedUrl:
          'https://www.google.com/maps?q=Smart+Opticals,+43.5830807,-79.7289056&ll=43.5830807,-79.7289056&z=17&output=embed',
        mapLinkUrl:
          'https://www.google.com/maps/place/Smart+Opticals/@43.5830807,-79.7289056,17z/data=!3m1!4b1!4m6!3m5!1s0x882b416abae2b19f:0x63d9c96e7e01ea49!8m2!3d43.5830807!4d-79.7289056!16s%2Fg%2F11t9pgm0lr?entry=ttu&g_ep=EgoyMDI2MTIxNS4wIKXMDSoASAFQAw%3D%3D',
        rating: '5.0',
        reviewCount: '320+',
        ctaLabel: 'Book an Appointment',
        ctaHref: '/book-appointment',
        sortOrder: 1,
      },
    ],

    appointments: [
      {
        id: 'apt-demo-1',
        fullName: 'Sarah Jenkins',
        email: 'sarah.jenkins@example.com',
        phone: '(905) 555-0192',
        location: 'Smart Opticals Britannia Road West',
        service: 'Adult & Senior Eye Exams',
        preferredDate: '2026-12-18',
        preferredTime: '2:00 PM',
        insuranceProvider: 'Sun Life',
        notes: 'Annual checkup and interested in Prada prescription frames.',
        status: 'pending',
        createdAt: now,
      },
    ],

    inquiries: [
      {
        id: 'inq-demo-1',
        name: 'Raj Patel',
        email: 'raj.patel@example.com',
        phone: '(416) 555-0148',
        subject: 'Direct Billing Question',
        message: 'Hi, do you direct bill Green Shield for both eye exams and prescription sunglasses?',
        status: 'new',
        createdAt: now,
      },
    ],
  };
}
