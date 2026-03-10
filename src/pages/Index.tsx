import { Suspense, lazy, useEffect, useState } from "react";
import { motion } from "framer-motion";
import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Footer from "@/components/landing/Footer";
import FloatingWhatsAppCTA from "@/components/landing/FloatingWhatsAppCTA";
import PageLoader from "@/components/ui/PageLoader";
import WaveDivider from "@/components/ui/WaveDivider";

const loadProductOverview = () => import("@/components/landing/ProductOverview");
const loadProductModels = () => import("@/components/landing/ProductModels");
const loadLandingStats = () => import("@/components/landing/LandingStats");
const loadTrustAuthority = () => import("@/components/landing/TrustAuthority");
const loadFeatures = () => import("@/components/landing/Features");
const loadWhyConticare = () => import("@/components/landing/WhyConticare");
const loadApplications = () => import("@/components/landing/Applications");
const loadGallery = () => import("@/components/landing/Gallery");
const loadCustomisation = () => import("@/components/landing/Customisation");
const loadSampleKit = () => import("@/components/landing/SampleKit");
const loadIndustries = () => import("@/components/landing/Industries");
const loadClientLogos = () => import("@/components/landing/ClientLogos");
const loadInquiryForm = () => import("@/components/landing/InquiryForm");

const ProductOverview = lazy(loadProductOverview);
const ProductModels = lazy(loadProductModels);
const LandingStats = lazy(loadLandingStats);
const TrustAuthority = lazy(loadTrustAuthority);
const Features = lazy(loadFeatures);
const WhyConticare = lazy(loadWhyConticare);
const Applications = lazy(loadApplications);
const Gallery = lazy(loadGallery);
const Customisation = lazy(loadCustomisation);
const SampleKit = lazy(loadSampleKit);
const Industries = lazy(loadIndustries);
const ClientLogos = lazy(loadClientLogos);
const InquiryForm = lazy(loadInquiryForm);

const Index = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const preload = () => {
      void loadProductOverview();
      void loadProductModels();
      void loadLandingStats();
      void loadTrustAuthority();
      void loadFeatures();
      void loadWhyConticare();
      void loadApplications();
      void loadGallery();
      void loadCustomisation();
      void loadSampleKit();
      void loadIndustries();
      void loadClientLogos();
      void loadInquiryForm();
    };

    if ("requestIdleCallback" in window) {
      const idleId = window.requestIdleCallback(preload, { timeout: 1800 });
      return () => window.cancelIdleCallback(idleId);
    }

    const timeoutId = window.setTimeout(preload, 350);
    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1300);
    return () => window.clearTimeout(timer);
  }, []);

  const sectionReveal = {
    hidden: { opacity: 0, y: 32, scale: 0.985, filter: "blur(10px)" },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <div className="min-h-screen">
      <PageLoader active={loading} />
      <Header />
      <main className="relative overflow-hidden">
        <Hero />
        <Suspense fallback={null}>
          <motion.div variants={sectionReveal} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-120px" }}>
            <ProductOverview />
          </motion.div>
          <WaveDivider />
          <motion.div variants={sectionReveal} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-120px" }}>
            <ProductModels />
          </motion.div>
          <motion.div variants={sectionReveal} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-120px" }}>
            <LandingStats />
          </motion.div>
          <WaveDivider />
          <motion.div variants={sectionReveal} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-120px" }}>
            <TrustAuthority />
          </motion.div>
          <motion.div variants={sectionReveal} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-120px" }}>
            <Features />
          </motion.div>
          <motion.div variants={sectionReveal} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-120px" }}>
            <WhyConticare />
          </motion.div>
          <motion.div variants={sectionReveal} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-120px" }}>
            <Applications />
          </motion.div>
          <motion.div variants={sectionReveal} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-120px" }}>
            <Gallery />
          </motion.div>
          <WaveDivider />
          <motion.div variants={sectionReveal} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-120px" }}>
            <Customisation />
          </motion.div>
          <motion.div variants={sectionReveal} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-120px" }}>
            <SampleKit />
          </motion.div>
          <motion.div variants={sectionReveal} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-120px" }}>
            <Industries />
          </motion.div>
          <motion.div variants={sectionReveal} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-120px" }}>
            <ClientLogos />
          </motion.div>
          <motion.div variants={sectionReveal} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-120px" }}>
            <InquiryForm />
          </motion.div>
        </Suspense>
      </main>
      <FloatingWhatsAppCTA />
      <Footer />
    </div>
  );
};

export default Index;
