<script setup lang="ts">
import NavBar from './components/NavBar.vue'
import ThemePicker from './components/ThemePicker.vue'
import IntroSection from './components/IntroSection.vue'
import AboutSection from './components/AboutSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import BeanSection from './components/BeanSection.vue'
import PhotographySection from './components/PhotographySection.vue'
import GolfSection from './components/GolfSection.vue'
import ContactSection from './components/ContactSection.vue'
import FeudSection from './components/FeudSection.vue'
import { useHead } from '@unhead/vue'
import playfairLatin from '@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2?url'

// The name at the top is the first big thing on screen, so fetch its font file right away
// instead of waiting for the stylesheet to ask for it. (Same hashed file the stylesheet uses.)
useHead({
  link: [{ rel: 'preload', href: playfairLatin, as: 'font', type: 'font/woff2', crossorigin: '' }],
})
</script>

<template>
  <NavBar />
  <ThemePicker />
  <main>
    <IntroSection />
    <AboutSection />
    <ExperienceSection />
    <BeanSection />
    <PhotographySection />
    <GolfSection />
    <ContactSection />
  </main>
  <FeudSection />
</template>
