import { Helmet } from "react-helmet-async";
import Header from "@/components/Header";

import HeroSection from "@/components/HeroSection";
import BeforeAfterSection from "@/components/BeforeAfterSection";
import QuizSection from "@/components/quiz-direcao/QuizSection";
import ServicesSection from "@/components/ServicesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import WhatsAppButton from "@/components/WhatsAppButton";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>DAJU Hair Design · Hair Designer em Vila Velha/ES</title>
        <meta name="description" content="Salão artístico em Vila Velha, ES. Corte autoral, cor natural e visagismo com Juju Henriquez — 20 anos de experiência." />
        <link rel="canonical" href="https://dajuhair.com.br/" />
        <meta property="og:title" content="DAJU Hair Design · Hair Designer em Vila Velha/ES" />
        <meta property="og:description" content="Corte autoral, cor natural e visagismo com Juju Henriquez. 20 anos transformando cabelos com identidade." />
        <meta property="og:url" content="https://dajuhair.com.br/" />
      </Helmet>
      <Header />

      <HeroSection />
      <QuizSection />
      <ServicesSection />
      <AboutSection />
      <BeforeAfterSection />
      <TestimonialsSection />
      <ContactSection />
      <WhatsAppButton />
    </>
  );
};

export default Index;
