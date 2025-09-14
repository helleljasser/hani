<template>
  <section class="bg-stone-100 py-8 sm:py-12 lg:py-20">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
        <!-- Hero Image -->
        <div class="order-2 lg:order-1">
          <div class="relative overflow-hidden rounded-lg shadow-lg">
            <img 
              src="C:\Users\jasse\OneDrive\Bureau\vuefront-main\vuefront-main\src\public\elegant-woman-wearing-luxury-diamond-necklace-and-.jpg"
              alt="Luxury jewelry model"
              class="w-full h-[400px] sm:h-[500px] lg:h-[600px] object-cover"
            />
          </div>
        </div>

        <!-- Hero Content -->
        <div class="order-1 lg:order-2 text-left px-4 sm:px-0">
          <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-4 sm:mb-6 uppercase tracking-wide">
            Timeless Style for the 
            <span class="block">Modern You</span>
          </h1>
          
          <p class="text-base sm:text-lg text-gray-600 mb-6 sm:mb-8 leading-relaxed">
            Explore curated collections & timeless and versatile
          </p>

          <!-- CTA Buttons -->
          <div class="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8 sm:mb-0">
            <button class="bg-slate-800 hover:bg-slate-900 text-white px-8 py-3 font-semibold text-sm transition-all duration-300 uppercase tracking-wide">
              Shop Now
            </button>
            
            <button class="border border-gray-400 hover:border-gray-600 text-gray-700 hover:text-gray-900 px-8 py-3 font-semibold text-sm transition-all duration-300 flex items-center gap-2 group uppercase tracking-wide">
              <svg class="w-4 h-4 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 20 20">
                <path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"/>
              </svg>
              Watch Video
            </button>
          </div>

          <!-- Trust Indicators -->
          <div class="mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-gray-200">
            <div class="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start items-center gap-4 sm:gap-8 text-sm text-gray-500">
              <div class="flex items-center gap-2">
                <svg class="w-4 h-4 sm:w-5 sm:h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                </svg>
                Free Shipping
              </div>
              <div class="flex items-center gap-2">
                <svg class="w-4 h-4 sm:w-5 sm:h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                </svg>
                30-Day Returns
              </div>
              <div class="flex items-center gap-2">
                <svg class="w-4 h-4 sm:w-5 sm:h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                </svg>
                Lifetime Warranty
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { defineComponent } from 'vue';

export default defineComponent({
  name: 'HeroSection'
})
</script>
