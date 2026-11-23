
<script setup>
const packages = [
  {
    id: 1,
    name: 'Daily Meals',
    price: 'Rp 25.000',
    description: 'Fresh and balanced meals for your everyday needs.',
    image: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=700'
  },
  {
    id: 2,
    name: 'Event Catering',
    price: 'Rp 35.000',
    description: 'Delicious dishes for meetings, parties, and special events.',
    image: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=700'
  },
  {
    id: 3,
    name: 'Snack Box',
    price: 'Rp 15.000',
    description: 'Tasty snacks for seminars, gatherings, and celebrations.',
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=700'
  }
]
</script>

<template>
  <section
    id="packages"
    class="bg-[#fff5ec] py-20 lg:py-28 scroll-mt-24"
  >
    <div class="max-w-7xl mx-auto px-6 lg:px-10">

      <div class="text-center max-w-2xl mx-auto mb-14">
        <span
          class="text-[#b17b57] text-xs font-bold
                 tracking-[0.25em]"
        >
          OUR PACKAGES
        </span>

        <h2
          class="text-4xl lg:text-5xl font-bold
                 text-[#38252c] mt-5 mb-5"
        >
          Catering for Every Occasion
        </h2>

        <p class="text-[#756a6c] leading-8">
          Discover our carefully prepared catering
          packages for your special moments.
        </p>
      </div>

      <div
        class="grid grid-cols-1 md:grid-cols-2
               lg:grid-cols-3 gap-8"
      >
        <article
          v-for="item in packages"
          :key="item.id"
          class="bg-white rounded-2xl overflow-hidden
                 shadow-lg hover:-translate-y-2
                 transition-transform duration-300"
        >
          <img
            :src="item.image"
            :alt="item.name"
            class="w-full h-60 object-cover"
          />

          <div class="p-7">
            <h3 class="text-2xl font-bold text-[#38252c] mb-3">
              {{ item.name }}
            </h3>

            <p class="text-[#756a6c] leading-7 min-h-20">
              {{ item.description }}
            </p>

            <div
              class="flex flex-wrap items-center
                     justify-between gap-4 mt-6"
            >
              <span class="text-[#8c304c] font-bold text-xl">
                {{ item.price }}
              </span>

              <a
                href="#contact"
                class="bg-[#74243d] text-white
                       px-5 py-3 rounded-full
                       text-sm font-semibold
                       hover:bg-[#55182d] transition"
              >
                Order Now
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
