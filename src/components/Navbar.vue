
<script setup>
import { ref } from 'vue'

const isMenuOpen = ref(false)

function closeMenu() {
  isMenuOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-50 bg-[#fffaf6] border-b border-[#eee3df]">
    <div class="max-w-7xl mx-auto px-6 lg:px-10">
      <div class="flex items-center justify-between h-20 gap-4">

        <!-- Logo Caterease -->
      <a
        href="#home"
        class="flex items-center"
        @click="closeMenu"
      >
      <img
        src="/logo.png"
        alt="Caterease Logo"
        class="h-16 w-auto object-contain"
          />
      </a>

        <!-- Desktop Navigation -->
        <nav class="hidden md:flex items-center gap-8 text-sm font-semibold">
          <a href="#home" class="hover:text-[#a84c68]">Home</a>
          <a href="#about" class="hover:text-[#a84c68]">About Us</a>
          <a href="#packages" class="hover:text-[#a84c68]">Packages</a>
          <a href="#why-us" class="hover:text-[#a84c68]">Why Us</a>
          <a href="#contact" class="hover:text-[#a84c68]">Contact</a>
        </nav>

        <!-- Desktop Button -->
        <a
          href="#packages"
          class="hidden md:inline-flex bg-[#74243d] text-white
                 px-6 py-3 rounded-full text-sm font-semibold
                 hover:bg-[#55182d] transition"
        >
          Order Now
        </a>

        <!-- Mobile Hamburger -->
        <button
          type="button"
          class="md:hidden text-3xl text-[#74243d]"
          :aria-expanded="isMenuOpen"
          aria-label="Toggle navigation menu"
          @click="isMenuOpen = !isMenuOpen"
        >
          {{ isMenuOpen ? '✕' : '☰' }}
        </button>
      </div>

      <!-- Mobile Navigation -->
      <nav
        v-if="isMenuOpen"
        class="md:hidden flex flex-col gap-5 pb-6
               text-sm font-semibold"
      >
        <a href="#home" @click="closeMenu">Home</a>
        <a href="#about" @click="closeMenu">About Us</a>
        <a href="#packages" @click="closeMenu">Packages</a>
        <a href="#why-us" @click="closeMenu">Why Us</a>
        <a href="#contact" @click="closeMenu">Contact</a>

        <a
          href="#packages"
          class="bg-[#74243d] text-white text-center
                 py-3 rounded-full"
          @click="closeMenu"
        >
          Order Now
        </a>
      </nav>
    </div>
  </header>
</template>
