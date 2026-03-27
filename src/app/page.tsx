"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroBillboardScroll from '@/components/sections/hero/HeroBillboardScroll';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TeamCardOne from '@/components/sections/team/TeamCardOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="icon-arrow"
        defaultTextAnimation="entrance-slide"
        borderRadius="rounded"
        contentWidth="mediumLarge"
        sizing="largeSizeMediumTitles"
        background="aurora"
        cardStyle="gradient-radial"
        primaryButtonStyle="flat"
        secondaryButtonStyle="solid"
        headingFontWeight="normal"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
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
          name: "Classes",
          id: "classes",
        },
        {
          name: "Team",
          id: "team",
        },
        {
          name: "Testimonials",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Monica Dance School"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardScroll
      background={{
        variant: "sparkles-gradient",
      }}
      title="Grace in Every Step"
      description="Unlock your artistic potential at Monica Dance School. From ballet to contemporary, we nurture talent with passion, discipline, and joy."
      tag="Welcome to Monica"
      buttons={[
        {
          text: "Book a Trial Class",
          href: "#contact",
        },
      ]}
      imageSrc="https://pixabay.com/get/g5b4235cbe7a72530370dbb7c5157b70aa8131f87c6fc41e02c113eab76e1bb8e81285f9141ccc6125c92cf05413f36e9776c04baf7af396bcd7450f5c6465f99_1280.jpg"
      imageAlt="Dancer performing"
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="split"
      useInvertedBackground={false}
      title="Dedicated to Excellence"
      description="For over 20 years, Monica Dance School has been a sanctuary for dancers of all ages. We believe in building confidence through movement and community."
      bulletPoints={[
        {
          title: "Expert Instructors",
          description: "Professional dancers guiding your growth.",
        },
        {
          title: "Inclusive Community",
          description: "A place for every skill level.",
        },
        {
          title: "Performance Focused",
          description: "Showcase your work on our grand stage.",
        },
      ]}
      imageSrc="https://pixabay.com/get/g00532eff1fb1e1cf3804a8be89aeddfd880786e17fa72667330b2eef256ff5d6dc78b7434c18af5340718e6967a1f3019769a24ded586763ea920a2c298891eb_1280.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="classes" data-section="classes">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={true}
      products={[
        {
          id: "p1",
          brand: "Classical",
          name: "Ballet Foundations",
          price: "$120/mo",
          rating: 5,
          reviewCount: "120+",
          imageSrc: "https://pixabay.com/get/gc07fcefa698b2775932d1cff3fe49f2cd08cf008cf0b3dd873ae04ffe6007806a5acec8a4c46596d4c3c41f9a198a85735cf0891664eb25e62bbc8a0c85ccf04_1280.jpg",
        },
        {
          id: "p2",
          brand: "Modern",
          name: "Contemporary Flow",
          price: "$135/mo",
          rating: 5,
          reviewCount: "95+",
          imageSrc: "https://pixabay.com/get/g73bf912bc418763ce792b470d71a670b8237465945f13dcd7cc89857da0e818b3ccf3d563474947ccddfa3da79c2ad02b4cca4170e56f015e51aeba876f6ba02_1280.jpg",
        },
        {
          id: "p3",
          brand: "Urban",
          name: "Hip Hop Groove",
          price: "$110/mo",
          rating: 4,
          reviewCount: "80+",
          imageSrc: "https://pixabay.com/get/gf73a97b43ad0401431ee532212b0aa29fee67a8fadbdf3db589d0cbdcb57e82e42fec783a32fbd4a1ed1751fa67efb910f67788d13787e91cda11a30f330365e_1280.jpg",
        },
      ]}
      title="Our Dance Classes"
      description="Discover a variety of styles tailored to your goals."
    />
  </div>

  <div id="team" data-section="team">
      <TeamCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      members={[
        {
          id: "t1",
          name: "Monica Rossi",
          role: "Founder & Artistic Director",
          imageSrc: "https://pixabay.com/get/g3de6bb68a8e2cd4b9cc4d52dc55262b190af7d4ef39da7b0c4b33307d04998be628f4267ddc12c878c3a6b98aedb043344c6c530d5c157e02a1b000d82ca76e1_1280.jpg",
        },
        {
          id: "t2",
          name: "Elena Dumont",
          role: "Contemporary Lead",
          imageSrc: "https://pixabay.com/get/g96650b5d45d1e12169c251319f90befe0944e561853811f69dfdd8d7cb8e1c3ed422aab39f33d0892433b0efcb2a749bf030950094c593b0f2365b9a973c11c6_1280.jpg",
        },
        {
          id: "t3",
          name: "Marcus Chen",
          role: "Urban Dance Specialist",
          imageSrc: "https://pixabay.com/get/gc79dd7851844707e43eb63ec56c2d2095f0f6b538a949a5b2ea35e3fd1780c8e0e1fb047f8284478fa921f8c5c7d96f597e85d246d714c6971a46f168ae24227_1280.jpg",
        },
      ]}
      title="Meet Your Instructors"
      description="Led by professional dancers with a shared passion for education."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "1",
          name: "Sarah Miller",
          role: "Parent",
          company: "Monica Dance School",
          rating: 5,
          imageSrc: "https://pixabay.com/get/g6a0867b043ae322480154f4386fba5faf5fdef540a5ab432af810c845ca325e5281f8e8de4be91159ef052905d24611374e154bcbd7ab98a085e1ba8daa8e082_1280.jpg",
        },
        {
          id: "2",
          name: "James Bond",
          role: "Student",
          company: "Monica Dance School",
          rating: 5,
          imageSrc: "https://pixabay.com/get/g6a9e368ab5fcb2fcdc8109a84458aa479a54145634cb209c606d6da6267c7f8bc955b6834921b33da3362207f08784ef0e030f21f35d645d09b40f36db123028_1280.jpg",
        },
        {
          id: "3",
          name: "Lucy Chen",
          role: "Student",
          company: "Monica Dance School",
          rating: 5,
          imageSrc: "https://pixabay.com/get/g55cd4813f13d0e613d1d4fda985280737620725a48bab7ddffcb8985fe71ff42b5df91b61f9728b583e25a55c5bdbf168ddcf0f0859b2ecaaf5d91fdcb734349_1280.jpg",
        },
        {
          id: "4",
          name: "David Rossi",
          role: "Parent",
          company: "Monica Dance School",
          rating: 5,
          imageSrc: "https://pixabay.com/get/g98406b8f4d886b190a6858fa0d71319f1a36982fb20c0fe030b95ced3c4403f890900355c29135e8d6b6b145c37b86c13e7d14974f8aae389d19c7231b531770_1280.jpg",
        },
      ]}
      title="Stories of Growth"
      description="What our students and families say about their experience."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "rotated-rays-static",
      }}
      tag="Get In Touch"
      title="Join Our Next Session"
      description="Ready to start dancing? Drop us your email and we'll send over the current class schedule and trial information."
      imageSrc="https://pixabay.com/get/g452484d8c3ebf537e076a966a190fc7b159e6ec9ed5d6883bf559e19b0335aa7b2411fd48a07964154b78e9ac11a09c61e38ac6c8ec13e02b0449443bf736af7_1280.jpg"
      mediaAnimation="slide-up"
      inputPlaceholder="Enter your email"
      buttonText="Sign Up Now"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="Monica Dance School"
      copyrightText="© 2025 Monica Dance School. All Rights Reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
