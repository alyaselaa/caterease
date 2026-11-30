<script setup>
import { ref } from 'vue'

const isMenuOpen = ref(false)

const menus = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about' },
  { name: 'Packages', path: '/packages' },
  { name: 'Why Us', path: '/why-us' },
  { name: 'Contact', path: '/contact' }
]

const closeMenu = () => {
  isMenuOpen.value = false
}
</script>

<template>
  <nav
    class="sticky top-0 z-50 w-full bg-[#fffaf6]
           shadow-sm"
  >
    <div
      class="max-w-7xl mx-auto px-6 lg:px-12
             h-20 flex items-center justify-between"
    >

      <!-- Logo -->
      <RouterLink
        to="/"
        @click="closeMenu"
        class="text-2xl font-bold text-[#a34e25]
               hover:text-orange-600 transition-colors
               duration-300"
      >
        CaterEase
      </RouterLink>

      <!-- Desktop Menu -->
      <div class="hidden md:flex items-center gap-8">

        <RouterLink
          v-for="menu in menus"
          :key="menu.path"
          :to="menu.path"
          exact-active-class="!text-[#a34e25] font-semibold"
          class="relative group py-2 text-gray-700
                 font-medium hover:text-[#a34e25]
                 transition-colors duration-300"
        >
          {{ menu.name }}

          <span
            class="absolute bottom-0 left-0 h-0.5
                   w-0 bg-[#a34e25]
                   group-hover:w-full
                   transition-all duration-300"
          ></span>

        </RouterLink>

      </div>

      <!-- Desktop CTA -->
      <RouterLink
        to="/packages"
        class="hidden md:inline-flex bg-[#a34e25]
               text-white px-6 py-3 rounded-full
               font-medium hover:bg-[#803b1b]
               hover:shadow-lg transition-all
               duration-300"
      >
        Explore Menu
      </RouterLink>

      <!-- Hamburger Button -->
      <button
        type="button"
        @click="isMenuOpen = !isMenuOpen"
        :aria-expanded="isMenuOpen"
        aria-controls="mobile-menu"
        aria-label="Toggle navigation menu"
        class="md:hidden p-2 text-[#a34e25]
               hover:bg-orange-100 rounded-lg
               transition-colors duration-300"
      >

        <svg
          v-if="!isMenuOpen"
          class="w-7 h-7"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>

        <svg
          v-else
          class="w-7 h-7"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>

      </button>

    </div>

    <!-- Mobile Menu -->
    <div
      v-if="isMenuOpen"
      id="mobile-menu"
      class="md:hidden bg-[#fffaf6]
             border-t border-orange-100
             px-6 py-5 space-y-2"
    >

      <RouterLink
        v-for="menu in menus"
        :key="menu.path"
        :to="menu.path"
        @click="closeMenu"
        exact-active-class="!bg-orange-100 !text-[#a34e25] font-semibold"
        class="block px-4 py-3 rounded-lg
               text-gray-700 hover:bg-orange-100
               hover:text-[#a34e25]
               transition-all duration-300"
      >
        {{ menu.name }}
      </RouterLink>

      <RouterLink
        to="/packages"
        @click="closeMenu"
        class="block text-center bg-[#a34e25]
               text-white px-5 py-3 rounded-full
               hover:bg-[#803b1b]
               transition-colors duration-300"
      >
        Explore Menu
      </RouterLink>

    </div>
  </nav>
</template>