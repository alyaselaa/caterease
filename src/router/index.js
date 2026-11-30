import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import AboutSection from '../components/AboutSection.vue'
import PackagesSection from '../components/PackagesSection.vue'
import WhyChooseUs from '../components/WhyChooseUs.vue'
import ContactSection from '../components/ContactSection.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/about',
      name: 'about',
      component: AboutSection
    },
    {
      path: '/packages',
      name: 'packages',
      component: PackagesSection
    },
    {
      path: '/why-us',
      name: 'why-us',
      component: WhyChooseUs
    },
    {
      path: '/contact',
      name: 'contact',
      component: ContactSection
    }
  ],

  scrollBehavior() {
    return { top: 0 }
  }
})

export default router