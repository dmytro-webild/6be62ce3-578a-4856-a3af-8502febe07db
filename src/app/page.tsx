"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactFaq from '@/components/sections/contact/ContactFaq';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroSplit from '@/components/sections/hero/HeroSplit';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { Phone } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="largeSmall"
        background="fluid"
        cardStyle="gradient-mesh"
        primaryButtonStyle="diagonal-gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Menu",
          id: "menu",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Indian Delights"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplit
      background={{
        variant: "radial-gradient",
      }}
      title="Authentic Indian Flavors Delivered to Your Table"
      description="Experience the rich heritage of India through our handcrafted dishes, prepared with traditional spices and fresh ingredients for a truly unforgettable meal."
      buttons={[
        {
          text: "View Menu",
          href: "#menu",
        },
        {
          text: "Book a Table",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/antique-ceiling-lamp_1203-804.jpg"
      imageAlt="Authentic Indian cuisine platter"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/adults-enjoying-mexican-food_23-2149663877.jpg",
          alt: "Customer 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/black-american-male-female-eating-vegan-food-restaurant_613910-7323.jpg",
          alt: "Customer 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/people-enjoying-mexican-food-dinner_52683-94472.jpg",
          alt: "Customer 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-using-looking-smartphone-with-feeling-happy_1150-4006.jpg",
          alt: "Customer 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-appetizing-ramadan-meal_23-2151182535.jpg",
          alt: "Customer 5",
        },
      ]}
      avatarText="Join 10,000+ happy diners"
      marqueeItems={[
        {
          type: "text",
          text: "100% Authentic Spices",
        },
        {
          type: "text",
          text: "Family Recipes",
        },
        {
          type: "text",
          text: "Fresh Ingredients",
        },
        {
          type: "text",
          text: "Traditional Cooking",
        },
        {
          type: "text",
          text: "Award Winning Chef",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <MetricSplitMediaAbout
      useInvertedBackground={false}
      title="A Legacy of Taste"
      description="Founded with a passion for bringing authentic Indian recipes to your home, we serve dishes that honor traditional culinary practices passed down through generations."
      metrics={[
        {
          value: "15+",
          title: "Years Experience",
        },
        {
          value: "50+",
          title: "Signature Dishes",
        },
        {
          value: "10k+",
          title: "Happy Diners",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/elderly-baker-adding-flour-metallic-sieve-sprinkling-dough-happy-elderly-chef-with-kitchen-uniform-mixing-sprinkling-adding-sifting-spreading-raw-ingredients-baking-traditional-bread_482257-5869.jpg"
      imageAlt="Chef preparing traditional Indian spices"
      mediaAnimation="blur-reveal"
      metricsAnimation="slide-up"
    />
  </div>

  <div id="menu" data-section="menu">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="split-description"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          brand: "Main Course",
          name: "Butter Chicken",
          price: "$18.99",
          rating: 5,
          reviewCount: "245",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-tasty-cooked-rice-with-meatballs-different-seasonings-dark_140725-104445.jpg",
        },
        {
          id: "p2",
          brand: "Rice Special",
          name: "Chicken Biryani",
          price: "$16.50",
          rating: 5,
          reviewCount: "190",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-fresh-delicious-vegan-salad-various-organic-vegetables-with-knife-fork_140725-135167.jpg",
        },
        {
          id: "p3",
          brand: "Appetizer",
          name: "Tandoori Chicken",
          price: "$15.99",
          rating: 4,
          reviewCount: "156",
          imageSrc: "http://img.b2bpic.net/free-photo/chicken-meat-with-herbs-vegetables-around_114579-19703.jpg",
        },
        {
          id: "p4",
          brand: "Vegetarian",
          name: "Palak Paneer",
          price: "$14.50",
          rating: 5,
          reviewCount: "210",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-composition-different-pakistan-goodies_23-2148821566.jpg",
        },
        {
          id: "p5",
          brand: "South Indian",
          name: "Masala Dosa",
          price: "$12.99",
          rating: 4,
          reviewCount: "130",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-indian-dosa-composition_23-2149086051.jpg",
        },
        {
          id: "p6",
          brand: "Dessert",
          name: "Gulab Jamun",
          price: "$7.50",
          rating: 5,
          reviewCount: "300",
          imageSrc: "http://img.b2bpic.net/free-photo/delicious-freshly-baked-lemon-muffins-with-almond-flakes-topped-with-icing-top-view_166373-1541.jpg",
        },
      ]}
      title="Our Signature Dishes"
      description="Explore our curated menu of traditional Indian delights, from aromatic curries to spicy tandoori specialties."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="split-description"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Alice Brown",
          handle: "@foodie_alice",
          testimonial: "The butter chicken is absolutely divine! Best in town.",
          imageSrc: "http://img.b2bpic.net/free-photo/adults-enjoying-mexican-food_23-2149663877.jpg",
        },
        {
          id: "2",
          name: "Mark Miller",
          handle: "@mark_eats",
          testimonial: "An authentic Indian experience. Great service and flavors.",
          imageSrc: "http://img.b2bpic.net/free-photo/black-american-male-female-eating-vegan-food-restaurant_613910-7323.jpg",
        },
        {
          id: "3",
          name: "Sarah Jenkins",
          handle: "@sarah_dines",
          testimonial: "Lovely ambiance and delicious biryani. Highly recommended.",
          imageSrc: "http://img.b2bpic.net/free-photo/people-enjoying-mexican-food-dinner_52683-94472.jpg",
        },
        {
          id: "4",
          name: "Tom Davis",
          handle: "@tdavis_writes",
          testimonial: "The spices are perfectly balanced. Very authentic.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-using-looking-smartphone-with-feeling-happy_1150-4006.jpg",
        },
        {
          id: "5",
          name: "Emily White",
          handle: "@ewhite_food",
          testimonial: "Amazing variety of vegetarian dishes. My favorite spot.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-appetizing-ramadan-meal_23-2151182535.jpg",
        },
      ]}
      title="Hear From Our Happy Diners"
      description="Authentic flavors that keep our customers coming back for more."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactFaq
      animationType="slide-up"
      useInvertedBackground={false}
      faqs={[
        {
          id: "1",
          title: "Do you offer vegan options?",
          content: "Yes, we have a wide selection of vegan and vegetarian dishes.",
        },
        {
          id: "2",
          title: "Can I book for large groups?",
          content: "Absolutely, we welcome group reservations and events.",
        },
        {
          id: "3",
          title: "Do you offer delivery?",
          content: "Yes, we offer delivery through our website and major food apps.",
        },
      ]}
      ctaTitle="Book Your Table Today"
      ctaDescription="Join us for an authentic dining experience. Reserve your table or order now."
      ctaButton={{
        text: "Contact Us",
        href: "tel:+15551234567",
      }}
      ctaIcon={Phone}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#about",
            },
            {
              label: "Our Menu",
              href: "#menu",
            },
            {
              label: "Careers",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "FAQ",
              href: "#contact",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Indian Delights Restaurant."
      bottomRightText="Built with love for authentic cuisine."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
