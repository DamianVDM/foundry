/**
 * Foundry: the single source of truth for site content.
 *
 * Edit this file to rebrand the template. Pages and components read
 * everything (name, contact details, navigation, products, gallery,
 * inquiry regions) from here. Colours live in `src/styles/theme.css`.
 *
 * Every business detail below is fictional placeholder data.
 */
import type { ImageMetadata } from 'astro';

import logo from './assets/logo.svg';

import product1 from './assets/product-1.svg';
import product2 from './assets/product-2.svg';
import product3 from './assets/product-3.svg';
import product4 from './assets/product-4.svg';
import product5 from './assets/product-5.svg';
import product6 from './assets/product-6.svg';

import hero1 from './assets/hero-1.svg';
import hero2 from './assets/hero-2.svg';
import hero3 from './assets/hero-3.svg';
import hero4 from './assets/hero-4.svg';

import gallery1 from './assets/gallery-1.svg';
import gallery2 from './assets/gallery-2.svg';
import gallery3 from './assets/gallery-3.svg';
import gallery4 from './assets/gallery-4.svg';
import gallery5 from './assets/gallery-5.svg';
import gallery6 from './assets/gallery-6.svg';

/** A labelled list inside a specification card. */
export interface SpecGroup {
  heading: string;
  items: string[];
}

/** One card on a product page. The first card of a product is highlighted. */
export interface ProductSection {
  title: string;
  groups: SpecGroup[];
}

export interface Product {
  /** URL segment: the product is served at /products/<slug>. */
  slug: string;
  name: string;
  /** Short blurb shown on the home page card and the product page header. */
  summary: string;
  /** Card image on the home page and header background on the product page. */
  image: ImageMetadata;
  sections: ProductSection[];
}

export interface NavLink {
  label: string;
  /** Site-relative path. The base path is added automatically. */
  href: string;
  /** Path prefix that marks this link as active (defaults to `href`). */
  match?: string;
  /** Also list this link in the footer (products are always listed there). */
  inFooter?: boolean;
}

export interface Region {
  /** Dialling code shown in the inquiry form. */
  code: string;
  /** Short label, e.g. "US". */
  label: string;
  flag: string;
}

export interface GalleryItem {
  title: string;
  subtitle: string;
  description: string;
  image: ImageMetadata;
  tag: string;
}

export interface Slide {
  image: ImageMetadata;
  title: string;
  description: string;
}

export const site = {
  name: 'Acme Supply Co.',
  tagline: 'Quality products for growing businesses',
  description:
    'Acme Supply Co. is a fictional supplier used to demonstrate Foundry, an Astro template for small-business product-catalogue sites.',
  locale: 'en',
  logo,

  contact: {
    phone: '+1 (555) 010-0100',
    email: 'hello@example.com',
    address: ['Acme Supply Co.', '100 Example Street', 'Sampletown, ST 00000'],
    hours: 'Monday to Friday, 8:00 AM to 5:00 PM',
  },

  nav: [
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/#products', match: '/products' },
    { label: 'Gallery', href: '/gallery', inFooter: true },
    { label: 'Contact', href: '/contact' },
  ] satisfies NavLink[],

  /** Rendered in the footer. Remove an entry (or the whole array) to hide it. */
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/example' },
    { label: 'Facebook', href: 'https://www.facebook.com/example' },
    { label: 'Instagram', href: 'https://www.instagram.com/example' },
  ],

  /** Dialling-code options in the inquiry form. The first one is the default. */
  regions: [
    { code: '+1', label: 'US', flag: '🇺🇸' },
    { code: '+1', label: 'CA', flag: '🇨🇦' },
    { code: '+44', label: 'UK', flag: '🇬🇧' },
    { code: '+61', label: 'AU', flag: '🇦🇺' },
    { code: '+49', label: 'DE', flag: '🇩🇪' },
    { code: '+33', label: 'FR', flag: '🇫🇷' },
    { code: '+81', label: 'JP', flag: '🇯🇵' },
    { code: '+55', label: 'BR', flag: '🇧🇷' },
  ] satisfies Region[],

  footer: {
    productsHeading: 'Products',
    contactHeading: 'Contact Us',
    emailLabel: 'Email:',
    phoneLabel: 'Phone:',
    rights: 'All rights reserved.',
    /**
     * "Built with Foundry" credit in the footer. Foundry is MIT licensed and
     * free to use; keeping this link is a kind way to credit it. Set to
     * false to hide it.
     */
    showCredit: true,
    /** Text before the "Foundry" link in the credit. */
    creditLabel: 'Built with',
  },

  home: {
    badge: 'Trusted Supplier',
    headline: 'Everything Your Business Needs, Delivered',
    subheadline:
      'A clear, browsable catalogue of products with fast quotes and dependable delivery, built for small businesses.',
    heroSlides: [hero1, hero2, hero3, hero4] as ImageMetadata[],
    primaryCta: 'View Catalogue',
    secondaryCta: 'Request Quote',
    productsHeading: 'Our Product Lines',
    productsIntro:
      'Carefully sourced, quality checked, and ready for rapid delivery from our local facility.',
    cardLinkLabel: 'View Specifications',
    cta: {
      heading: 'Need Something Custom?',
      text: 'Our team can help with bespoke sizing, special processing, and tailored packaging options.',
      button: 'Contact Our Team',
    },
  },

  products: [
    {
      slug: 'product-line-one',
      name: 'Product Line One',
      summary:
        'Our flagship range, available in multiple variants and sizes for a wide variety of everyday applications.',
      image: product1,
      sections: [
        {
          title: 'Standard Range',
          groups: [
            { heading: 'Variants', items: ['Variant A', 'Variant B', 'Variant C'] },
            { heading: 'Sizes', items: ['Small', 'Medium', 'Large', 'Extra large'] },
          ],
        },
        {
          title: 'Premium Range',
          groups: [
            { heading: 'Finish', items: ['Matte', 'Satin', 'Gloss'] },
            {
              heading: 'Specifications',
              items: [
                'Grade: Premium',
                'Warranty: 24 months',
              ],
            },
          ],
        },
        {
          title: 'Bulk Orders',
          groups: [
            { heading: 'Availability', items: ['Pallet quantities', 'Made to order on request'] },
          ],
        },
      ],
    },
    {
      slug: 'product-line-two',
      name: 'Product Line Two',
      summary:
        'A versatile range with configurable options, ideal for projects that need flexibility and consistent quality.',
      image: product2,
      sections: [
        {
          title: 'Core Range',
          groups: [
            { heading: 'Options', items: ['Option 1', 'Option 2', 'Option 3'] },
            { heading: 'Materials', items: ['Material X', 'Material Y'] },
          ],
        },
        {
          title: 'Accessories',
          groups: [{ heading: 'Included', items: ['Mounting kit', 'Care guide'] }],
        },
      ],
    },
    {
      slug: 'product-line-three',
      name: 'Product Line Three',
      summary:
        'Durable, dependable products supplied in standard and custom configurations to suit your specification.',
      image: product3,
      sections: [
        {
          title: 'Standard Configurations',
          groups: [
            { heading: 'Models', items: ['Model 100', 'Model 200', 'Model 300'] },
            { heading: 'Colours', items: ['Slate', 'Sand', 'Forest'] },
          ],
        },
        {
          title: 'Custom Configurations',
          groups: [
            {
              heading: 'On Request',
              items: ['Custom sizes and tolerances', 'Branded packaging'],
            },
          ],
        },
      ],
    },
    {
      slug: 'product-line-four',
      name: 'Product Line Four',
      summary:
        'Compact and efficient, this range is designed for smaller spaces without compromising on performance.',
      image: product4,
      sections: [
        {
          title: 'Compact Series',
          groups: [
            { heading: 'Types', items: ['Type I', 'Type II', 'Type III'] },
            { heading: 'Capacity', items: ['10 units', '25 units', '50 units'] },
          ],
        },
      ],
    },
    {
      slug: 'product-line-five',
      name: 'Product Line Five',
      summary:
        'Specialist products manufactured to strict standards for demanding and sensitive applications.',
      image: product5,
      sections: [
        {
          title: 'Specialist Series',
          groups: [
            {
              heading: 'Standards',
              items: ['Standard: ISO 0000 (placeholder)', 'Batch tested'],
            },
            { heading: 'Finishes', items: ['Polished', 'Brushed'] },
          ],
        },
        {
          title: 'Certification',
          groups: [{ heading: 'Documents', items: ['Certificate of conformity', 'Test report'] }],
        },
      ],
    },
    {
      slug: 'product-line-six',
      name: 'Product Line Six',
      summary:
        'Everything else we stock: complementary products, spare parts, and made-to-order items.',
      image: product6,
      sections: [
        {
          title: 'Additional Products',
          groups: [
            {
              heading: 'Also Available',
              items: ['Spare parts', 'Replacement kits', 'Made-to-order items', 'Gift sets'],
            },
          ],
        },
      ],
    },
  ] satisfies Product[],

  productPage: {
    backLabel: 'Back to Products',
    /** Label on the ribbon of the highlighted (first) card. */
    highlightLabel: 'Info',
    cta: {
      heading: 'Ready to place an order?',
      /** `{name}` is replaced with the product name. */
      text: 'Contact our sales team to check current stock, pricing, and specifications for {name}.',
      button: 'Contact Sales Team',
    },
  },

  contactPage: {
    title: 'Contact Us',
    /** `{name}` is replaced with the site name. */
    metaDescription: 'Request a quote or get in touch with {name}.',
    headerTitle: 'Contact Sales',
    headerSubtitle: 'Request a custom quote, check availability, or ask our team a question',
    infoHeading: 'Get in Touch',
    /** `{hours}` is replaced with `contact.hours`. */
    infoIntro:
      'Our sales and support teams are available {hours} to assist with your requirements.',
    directSalesHeading: 'Direct Sales',
    emailLabel: 'Email:',
    phoneLabel: 'Phone:',
    addressHeading: 'Address',
    form: {
      heading: 'Request a Quote',
      highlightLabel: 'Quote',
      nameLabel: 'Full Name *',
      namePlaceholder: 'e.g., Jane Doe',
      emailLabel: 'Email Address *',
      emailPlaceholder: 'jane@company.com',
      phoneLabel: 'Contact Number *',
      phonePlaceholder: '555 010 0100',
      selectorTitle: 'Select Products to Add to Quote Inquiry',
      categoryLabel: 'Product Category',
      categoryPlaceholder: '-- Select a Category --',
      subProductLabel: 'Specific Product / Form',
      subProductPlaceholder: '-- Select a Specific Product --',
      otherChoice: 'Other Product or Specification',
      addButton: 'Add Product',
      itemsLabel: 'Items Added to Inquiry *',
      noItems: 'No products added yet. Select a category and product above to build your inquiry.',
      itemsError: 'You must add at least one product to submit your quote request.',
      removeLabel: 'Remove Product',
      queryLabel: 'What are you looking for? / Additional Questions *',
      queryPlaceholder:
        'Please provide specific dimensions, specifications, quantities, or ask us any questions...',
      submitButton: 'Submit Inquiry',
    },
    modal: {
      heading: 'Inquiry Sent!',
      text: 'Thank you. Your request was successfully submitted. Our sales team will evaluate the following items and contact you shortly:',
      button: 'Return to Home',
    },
  },

  gallery: {
    title: 'Gallery',
    enlargeLabel: 'Enlarge View',
    closeLabel: 'Close Lightbox',
    headerTitle: 'Our Gallery',
    headerSubtitle: 'A look inside our facility, workshop, and daily operations',
    headerImage: hero1,
    slidesBadge: 'Spotlight Showcase',
    slidesHeading: 'Operations in Action',
    slides: [
      {
        image: hero2,
        title: 'Made With Care',
        description: 'Quality checks at every stage of preparation.',
      },
      {
        image: hero3,
        title: 'Well Stocked',
        description: 'A broad inventory ready for quick dispatch.',
      },
      {
        image: hero4,
        title: 'Reliable Delivery',
        description: 'Dependable transport straight to your door.',
      },
    ] satisfies Slide[],
    itemsBadge: 'Facility Details',
    itemsHeading: 'Our Facility',
    itemsIntro:
      'Take a virtual tour of our site. Click any panel to enlarge the image and read more about each part of the operation.',
    items: [
      {
        title: 'Workshop',
        subtitle: 'Precision Preparation',
        description:
          'Our workshop is set up for accurate, repeatable preparation of single items or large batches to your specification.',
        image: gallery1,
        tag: 'Processing',
      },
      {
        title: 'Warehouse',
        subtitle: 'Organised Storage',
        description:
          'A clean, organised warehouse keeps stock protected and easy to find, so orders leave quickly.',
        image: gallery2,
        tag: 'Facility',
      },
      {
        title: 'Finishing',
        subtitle: 'Custom Finishes',
        description:
          'From standard finishes to custom options, we prepare products so they are ready to use on arrival.',
        image: gallery3,
        tag: 'Processing',
      },
      {
        title: 'Delivery',
        subtitle: 'Dependable Logistics',
        description:
          'Items are securely packed and dispatched on reliable routes so they arrive safe and on time.',
        image: gallery4,
        tag: 'Logistics',
      },
      {
        title: 'Quality Control',
        subtitle: 'Inspected Stock',
        description:
          'Every batch is inspected before it reaches the shelf, giving you consistent quality order after order.',
        image: gallery5,
        tag: 'Inventory',
      },
      {
        title: 'Packaging',
        subtitle: 'Protective Packing',
        description:
          'Purpose-built packaging protects products in transit and keeps them in perfect condition.',
        image: gallery6,
        tag: 'Inventory',
      },
    ] satisfies GalleryItem[],
    cta: {
      heading: 'Have a Specific Requirement?',
      text: 'Talk to our team about custom preparation, special packaging, or anything else your project needs.',
      button: 'Discuss Your Project',
    },
  },
};

