<template>
  <section class="py-12 sm:py-16 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="text-center mb-8 sm:mb-12">
        <div class="inline-flex items-center gap-2 bg-red-100 text-red-600 px-3 sm:px-4 py-2 rounded-full font-semibold mb-3 sm:mb-4 text-sm sm:text-base">
          <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clip-rule="evenodd"></path>
          </svg>
          Limited Time Sale
        </div>
        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">Exclusive Deals</h2>
        <p class="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto px-4 sm:px-0">
          Don't miss out on these incredible savings on our most coveted pieces
        </p>
      </div>

      <!-- Sale Products Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        <div 
          v-for="product in saleProducts" 
          :key="product.id"
          class="group cursor-pointer bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
        >
          <!-- Product Image -->
          <div class="relative overflow-hidden aspect-square">
            <img 
              :src="product.image"
              :alt="product.name"
              class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            
            <!-- Discount Badge -->
            <div class="absolute top-3 sm:top-4 left-3 sm:left-4 bg-red-500 text-white px-2 sm:px-3 py-1 rounded-full font-bold text-xs sm:text-sm">
              -{{ product.discount }}%
            </div>

            <!-- Quick Actions -->
            <div class="absolute top-3 sm:top-4 right-3 sm:right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button class="bg-white/90 hover:bg-white text-gray-700 p-1.5 sm:p-2 rounded-full shadow-lg mb-2 block">
                <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path>
                </svg>
              </button>
              <button class="bg-white/90 hover:bg-white text-gray-700 p-1.5 sm:p-2 rounded-full shadow-lg block">
                <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                </svg>
              </button>
            </div>

            <!-- Add to Cart Overlay -->
            <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3 sm:p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button class="w-full bg-amber-600 hover:bg-amber-700 text-white py-2 rounded-lg font-semibold text-sm sm:text-base transition-colors">
                Add to Cart
              </button>
            </div>
          </div>

          <!-- Product Info -->
          <div class="p-4 sm:p-6">
            <h3 class="font-semibold text-base sm:text-lg text-gray-900 mb-2 group-hover:text-amber-600 transition-colors line-clamp-2">
              {{ product.name }}
            </h3>
            
            <div class="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
              <span class="text-lg sm:text-2xl font-bold text-amber-600">${{ product.salePrice.toLocaleString() }}</span>
              <span class="text-sm sm:text-lg text-gray-500 line-through">${{ product.originalPrice.toLocaleString() }}</span>
            </div>

            <div class="flex items-center justify-between">
              <div class="text-xs sm:text-sm text-gray-500">
                Save ${{ (product.originalPrice - product.salePrice).toLocaleString() }}
              </div>
              <div class="flex items-center gap-1">
                <div class="flex text-yellow-400">
                  <svg v-for="i in 5" :key="i" class="w-3 h-3 sm:w-4 sm:h-4 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                  </svg>
                </div>
                <span class="text-xs sm:text-sm text-gray-500 ml-1">(4.8)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Sale Banner -->
      <div class="mt-12 sm:mt-16 bg-gradient-to-r from-red-500 to-pink-600 rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-12 text-center text-white">
        <h3 class="text-xl sm:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4">Flash Sale Ends Soon!</h3>
        <p class="text-red-100 text-sm sm:text-base lg:text-lg mb-4 sm:mb-6 max-w-2xl mx-auto px-4 sm:px-0">
          Hurry up! These exclusive deals won't last long. Shop now and save up to 50% on selected items.
        </p>
        
        <!-- Countdown Timer -->
        <div class="flex justify-center gap-2 sm:gap-4 mb-4 sm:mb-6">
          <div class="bg-white/20 backdrop-blur-sm rounded-lg p-2 sm:p-4 min-w-[60px] sm:min-w-[80px]">
            <div class="text-lg sm:text-2xl font-bold">23</div>
            <div class="text-xs sm:text-sm text-red-100">Hours</div>
          </div>
          <div class="bg-white/20 backdrop-blur-sm rounded-lg p-2 sm:p-4 min-w-[60px] sm:min-w-[80px]">
            <div class="text-lg sm:text-2xl font-bold">45</div>
            <div class="text-xs sm:text-sm text-red-100">Minutes</div>
          </div>
          <div class="bg-white/20 backdrop-blur-sm rounded-lg p-2 sm:p-4 min-w-[60px] sm:min-w-[80px]">
            <div class="text-lg sm:text-2xl font-bold">12</div>
            <div class="text-xs sm:text-sm text-red-100">Seconds</div>
          </div>
        </div>

        <button class="bg-white text-red-600 hover:bg-gray-100 px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-semibold text-sm sm:text-base transition-colors duration-300">
          Shop Sale Now
        </button>
      </div>
    </div>
  </section>
</template>

<script>
import { defineComponent } from 'vue'
import { saleProducts } from '../data/products.js'

export default defineComponent({
  name: 'SaleSection',
  setup() {
    return {
      saleProducts
    }
  }
})
</script>
