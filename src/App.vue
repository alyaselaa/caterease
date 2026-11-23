
<script setup>
import Navbar from './components/Navbar.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import PackagesSection from './components/PackagesSection.vue'
import WhyChooseUs from './components/WhyChooseUs.vue'
import ContactSection from './components/ContactSection.vue'
import FooterSection from './components/FooterSection.vue'
</script>

<template>
  <Navbar />

  <main>
    <HeroSection />
    <AboutSection />
    <PackagesSection />
    <WhyChooseUs />
    <ContactSection />
  </main>

  <FooterSection />
</template>
