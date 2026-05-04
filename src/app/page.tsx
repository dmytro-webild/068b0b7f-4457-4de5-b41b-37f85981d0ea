"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardMedia from '@/components/sections/feature/FeatureCardMedia';
import FooterLogoReveal from '@/components/sections/footer/FooterLogoReveal';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import MetricCardTwo from '@/components/sections/metrics/MetricCardTwo';
import NavbarStyleCentered from '@/components/navbar/NavbarStyleCentered/NavbarStyleCentered';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import TestimonialAboutCard from '@/components/sections/about/TestimonialAboutCard';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { Award } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-stagger"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="smallMedium"
        sizing="large"
        background="blurBottom"
        cardStyle="gradient-mesh"
        primaryButtonStyle="primary-glow"
        secondaryButtonStyle="layered"
        headingFontWeight="semibold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleCentered
      navItems={[
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Success Stories",
          id: "testimonials",
        },
        {
          name: "FAQ",
          id: "faq",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="FitFlow"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboard
      background={{
        variant: "radial-gradient",
      }}
      title="Your Fitness Journey, Perfectly Personalized"
      description="FitFlow adapts to your goals, schedule, and fitness level. Get expert-designed workouts, real-time tracking, and community support—all in one app."
      buttons={[
        {
          text: "Download FitFlow Free",
          href: "#",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/woman-typing-laptop-sitting-home-with-automation-lighting-system_482257-8729.jpg"
      imageAlt="FitFlow App Dashboard Mockup"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/high-angle-gym-outfit-dumbbells_23-2149872134.jpg",
          alt: "High angle gym outfit and dumbbells",
        },
        {
          src: "http://img.b2bpic.net/free-photo/closeup-woman-with-phone-armband-mock-up_23-2148235850.jpg",
          alt: "Closeup woman with phone armband mock-up",
        },
        {
          src: "http://img.b2bpic.net/free-photo/full-shot-athlete-holding-phone_23-2148876515.jpg",
          alt: "Full shot athlete holding phone",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-athletic-woman-holding-mobile-phone_23-2148591335.jpg",
          alt: "Close-up athletic woman holding mobile phone",
        },
        {
          src: "http://img.b2bpic.net/free-photo/view-athlete-using-cell-phone-health-club_637285-8290.jpg",
          alt: "Above view of athlete using cell phone in health club",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Personalized Workout Plans",
        },
        {
          type: "text",
          text: "Real-time Progress Tracking",
        },
        {
          type: "text",
          text: "Community Support",
        },
        {
          type: "text",
          text: "Goal Achievement Metrics",
        },
        {
          type: "text",
          text: "Data-Driven Results",
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TestimonialAboutCard
      useInvertedBackground={false}
      tag="About FitFlow"
      title="Built for Real Progress"
      description="We understand that fitness consistency is hard. FitFlow removes the friction by tracking your goals, sets, and progress in an intuitive platform."
      subdescription="Whether you are a beginner or a seasoned pro, our data-driven approach keeps you motivated every single day."
      icon={Award}
      imageSrc="http://img.b2bpic.net/free-photo/stretching_23-2148023653.jpg"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardMedia
      animationType="slide-up"
      textboxLayout="split-description"
      useInvertedBackground={true}
      features={[
        {
          id: "1",
          title: "Water & Goal Tracking",
          description: "Stay hydrated and hit your daily targets with built-in reminders.",
          tag: "Hydration",
          imageSrc: "http://img.b2bpic.net/free-photo/tablet-amidst-training-supplies_23-2147750793.jpg",
        },
        {
          id: "2",
          title: "Consistency Streaks",
          description: "Build lasting habits by maintaining your workout streak.",
          tag: "Motivation",
          imageSrc: "http://img.b2bpic.net/free-photo/empty-battery-icon-front-side-with-white-background_187299-40042.jpg",
        },
        {
          id: "3",
          title: "Personal Record Logs",
          description: "Track your sets, weights, and personal records with ease.",
          tag: "Performance",
          imageSrc: "http://img.b2bpic.net/free-photo/code-icon-front-side-with-white-background_187299-39824.jpg",
        },
      ]}
      title="Everything You Need to Succeed"
      description="Powerful tools designed to keep your routine on track and your goals in sight."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardTwo
      animationType="slide-up"
      textboxLayout="split-description"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "500k+",
          description: "Workouts Logged",
        },
        {
          id: "m2",
          value: "120k",
          description: "Active Users",
        },
        {
          id: "m3",
          value: "98%",
          description: "Goal Achievement Rate",
        },
      ]}
      title="The Numbers Speak for Themselves"
      description="Join thousands of users transforming their lives."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="split-description"
      useInvertedBackground={true}
      testimonials={[
        {
          id: "t1",
          name: "Sarah Johnson",
          handle: "@sarahj",
          testimonial: "FitFlow changed how I track my gym sessions completely.",
          imageSrc: "http://img.b2bpic.net/free-photo/cute-young-woman-gym_624325-3020.jpg",
        },
        {
          id: "t2",
          name: "Michael Chen",
          handle: "@mikefit",
          testimonial: "I never miss a workout thanks to the streak feature.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-fitness-girl-wearing-headband-looking-camera-with-smile-smart-face-pointing-with-index-finger-her-temple-standing-white-background_141793-118800.jpg",
        },
        {
          id: "t3",
          name: "Emily Rodriguez",
          handle: "@emilyfit",
          testimonial: "The community support in my locality keeps me driven.",
          imageSrc: "http://img.b2bpic.net/free-photo/side-view-people-chatting-gym_23-2149734675.jpg",
        },
        {
          id: "t4",
          name: "David Kim",
          handle: "@dkim",
          testimonial: "Tracking sets has never been this intuitive for me.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-fitness-woman-sportswear-with-headband-holding-screen-her-smartphone-smiling-clenching-fist-standing-pink-wall_141793-48825.jpg",
        },
        {
          id: "t5",
          name: "Jessica Lee",
          handle: "@jesslee",
          testimonial: "My progress tracking is finally consistent and data-driven.",
          imageSrc: "http://img.b2bpic.net/free-photo/friends-firing-range-shooting-zooming-check-points-scored-bullseyes_482257-125728.jpg",
        },
        {
          id: "t6",
          name: "Mark Wilson",
          handle: "@mwilson",
          testimonial: "Best fitness app for beginners, I recommend it to all.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-woman-sitting-skateboard_23-2148721087.jpg",
        },
      ]}
      title="Success Stories"
      description="Hear from our motivated community of fitness enthusiasts."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Is FitFlow free?",
          content: "Yes, basic tracking features are available to all users for free.",
        },
        {
          id: "f2",
          title: "Can I connect with friends?",
          content: "Absolutely, our community features allow you to connect with others in your locality.",
        },
        {
          id: "f3",
          title: "Does it work for beginners?",
          content: "Yes, we provide guided exercises specifically designed for newcomers.",
        },
      ]}
      sideTitle="Frequently Asked Questions"
      sideDescription="Get quick answers to common questions about FitFlow."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="split-description"
      useInvertedBackground={true}
      names={[
        "Health Today",
        "Tech Crunch",
        "Gym Daily",
        "Wellness Weekly",
        "Fit News",
        "Active Life",
        "Body Builders Monthly",
      ]}
      title="Trusted by Fitness Enthusiasts Worldwide"
      description="Featured in leading tech and health publications."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      tag="Contact Us"
      title="Ready to Transform Your Fitness?"
      description="Download FitFlow today and join a community that puts your goals first."
      buttons={[
        {
          text: "Get Started Now",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoReveal
      logoText="FitFlow"
      leftLink={{
        text: "Privacy Policy",
        href: "#",
      }}
      rightLink={{
        text: "Terms of Service",
        href: "#",
      }}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
