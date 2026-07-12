import type { AboutContent, AboutImage } from "@/features/about/types";

const PLACEHOLDER_IMAGE = "/products/placeholder.svg";

function createImage(alt: string): AboutImage {
  return {
    url: PLACEHOLDER_IMAGE,
    alt,
    width: 800,
    height: 600,
  };
}

export function createMockAboutContent(): AboutContent {
  return {
    hero: {
      eyebrow: "About Us",
      title: "Building the future of online shopping",
      description:
        "We are a customer-first ecommerce platform dedicated to delivering quality products, transparent service, and a seamless shopping experience for everyone.",
      image: createImage("Our team collaborating in a modern workspace"),
    },
    story: {
      title: "Our Story",
      paragraphs: [
        "Founded with a simple belief that online shopping should be effortless and trustworthy, we started as a small team of engineers and retail experts passionate about bridging the gap between great products and great experiences.",
        "Over the years, we have grown into a platform serving customers across multiple countries, partnering with hundreds of brands while staying true to our founding values of quality, transparency, and accessibility.",
        "Today, we continue to invest in technology, logistics, and customer support to make every purchase feel personal, reliable, and worth returning for.",
      ],
      image: createImage("Company founders reviewing product catalog strategy"),
    },
    mission: {
      title: "Our Mission",
      description:
        "To empower people everywhere to discover and purchase products they love through a platform that is fast, accessible, and built on trust.",
    },
    vision: {
      title: "Our Vision",
      description:
        "To become the most customer-centric ecommerce destination, setting the standard for quality, sustainability, and inclusive shopping experiences worldwide.",
    },
    coreValues: {
      title: "Core Values",
      description:
        "The principles that guide every decision we make, from product curation to customer support.",
      items: [
        {
          id: "value-quality",
          title: "Quality First",
          description:
            "We partner only with trusted brands and rigorously vet every product in our catalog.",
          icon: "award",
        },
        {
          id: "value-transparency",
          title: "Transparency",
          description:
            "Clear pricing, honest reviews, and open communication at every step of your journey.",
          icon: "eye",
        },
        {
          id: "value-accessibility",
          title: "Accessibility",
          description:
            "Shopping experiences designed for everyone, with inclusive design and global reach.",
          icon: "globe",
        },
        {
          id: "value-innovation",
          title: "Innovation",
          description:
            "Continuous improvement in technology, logistics, and service to exceed expectations.",
          icon: "lightbulb",
        },
      ],
    },
    whyChooseUs: {
      title: "Why Choose Us",
      description:
        "What sets us apart in a crowded marketplace and why customers keep coming back.",
      items: [
        {
          id: "why-curated",
          title: "Curated Selection",
          description:
            "Every category is thoughtfully curated so you spend less time searching and more time finding.",
        },
        {
          id: "why-shipping",
          title: "Fast & Reliable Shipping",
          description:
            "Optimized fulfillment networks ensure your orders arrive quickly and in perfect condition.",
        },
        {
          id: "why-support",
          title: "Dedicated Support",
          description:
            "Our support team is available to help with orders, returns, and any questions you have.",
        },
        {
          id: "why-secure",
          title: "Secure Checkout",
          description:
            "Industry-standard encryption and fraud protection keep your personal data safe.",
        },
      ],
    },
    statistics: {
      title: "By the Numbers",
      description: "A snapshot of our growth and the trust our customers place in us.",
      items: [
        {
          id: "stat-customers",
          label: "Happy Customers",
          value: "50K+",
          description: "Satisfied shoppers worldwide",
        },
        {
          id: "stat-products",
          label: "Products",
          value: "10K+",
          description: "Curated items across all categories",
        },
        {
          id: "stat-brands",
          label: "Brands",
          value: "200+",
          description: "Trusted partner brands",
        },
        {
          id: "stat-countries",
          label: "Countries Served",
          value: "35+",
          description: "Global shipping coverage",
        },
      ],
    },
    team: {
      title: "Meet the Team",
      description:
        "The people behind the platform. Team profiles are architected for future CMS integration.",
      members: [
        {
          id: "team-ceo",
          name: "Alex Rivera",
          role: "Chief Executive Officer",
          photo: createImage("Alex Rivera, Chief Executive Officer"),
          socialLinks: [
            {
              platform: "linkedin",
              label: "Alex Rivera on LinkedIn",
              href: "#",
            },
            {
              platform: "twitter",
              label: "Alex Rivera on Twitter",
              href: "#",
            },
          ],
        },
        {
          id: "team-cto",
          name: "Jordan Kim",
          role: "Chief Technology Officer",
          photo: createImage("Jordan Kim, Chief Technology Officer"),
          socialLinks: [
            {
              platform: "linkedin",
              label: "Jordan Kim on LinkedIn",
              href: "#",
            },
            {
              platform: "github",
              label: "Jordan Kim on GitHub",
              href: "#",
            },
          ],
        },
        {
          id: "team-cmo",
          name: "Sam Patel",
          role: "Chief Marketing Officer",
          photo: createImage("Sam Patel, Chief Marketing Officer"),
          socialLinks: [
            {
              platform: "linkedin",
              label: "Sam Patel on LinkedIn",
              href: "#",
            },
          ],
        },
        {
          id: "team-cxo",
          name: "Taylor Brooks",
          role: "Chief Experience Officer",
          photo: createImage("Taylor Brooks, Chief Experience Officer"),
          socialLinks: [
            {
              platform: "linkedin",
              label: "Taylor Brooks on LinkedIn",
              href: "#",
            },
          ],
        },
      ],
    },
    timeline: {
      title: "Our Journey",
      description: "Key milestones that shaped who we are today.",
      items: [
        {
          id: "timeline-founded",
          year: "2018",
          title: "Company Founded",
          description:
            "Started as a small online marketplace with a focus on electronics and home goods.",
        },
        {
          id: "timeline-expansion",
          year: "2020",
          title: "Category Expansion",
          description:
            "Expanded into fashion, beauty, and sports, reaching 5,000 products.",
        },
        {
          id: "timeline-global",
          year: "2022",
          title: "Global Shipping",
          description:
            "Launched international shipping to 20+ countries with localized support.",
        },
        {
          id: "timeline-milestone",
          year: "2025",
          title: "50K Customers",
          description:
            "Celebrated 50,000 happy customers and 200+ brand partnerships.",
        },
      ],
    },
    faq: {
      title: "Frequently Asked Questions",
      description: "Quick answers to common questions about our company and services.",
      items: [
        {
          id: "faq-shipping",
          question: "Do you ship internationally?",
          answer:
            "Yes, we ship to over 35 countries worldwide. Shipping costs and delivery times vary by destination and are calculated at checkout.",
        },
        {
          id: "faq-returns",
          question: "What is your return policy?",
          answer:
            "We offer a 30-day return policy on most items. Products must be unused and in original packaging. Contact our support team to initiate a return.",
        },
        {
          id: "faq-authentic",
          question: "Are all products authentic?",
          answer:
            "Absolutely. We partner directly with authorized brands and distributors. Every product in our catalog is verified for authenticity.",
        },
        {
          id: "faq-support",
          question: "How can I contact customer support?",
          answer:
            "You can reach our support team via email at support@example.com or through the contact form on our website. We typically respond within 24 hours.",
        },
        {
          id: "faq-payment",
          question: "What payment methods do you accept?",
          answer:
            "We accept major credit cards, debit cards, PayPal, and select digital wallets. All transactions are secured with industry-standard encryption.",
        },
      ],
    },
    contactCta: {
      title: "Get in Touch",
      description:
        "Have a question, partnership inquiry, or feedback? We would love to hear from you.",
      primaryActionLabel: "Contact Us",
      primaryActionHref: "mailto:support@example.com",
      secondaryActionLabel: "Browse Products",
      secondaryActionHref: "/products",
    },
  };
}
