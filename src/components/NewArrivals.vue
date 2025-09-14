<template>
  <!-- Updated to match VERA two-column layout with neutral colors -->
  <section class="py-8 sm:py-12 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        <!-- New Arrivals Section -->
        <div>
          <h2 class="text-lg font-semibold text-gray-900 mb-6 uppercase tracking-wide">NEW ARRIVALS</h2>
          
          <!-- Updated to dark luxury jewelry video style -->
          <div class="relative bg-gray-900 rounded-lg overflow-hidden aspect-video">
            <div class="absolute inset-0 flex items-center justify-center">
              <div class="text-center text-white">
                <h3 class="text-2xl font-bold mb-2 uppercase tracking-wider">LUXURY IN MOTION</h3>
                <p class="text-sm opacity-80">Discover our latest collection</p>
              </div>
            </div>
            <!-- Decorative jewelry elements -->
            <div class="absolute top-4 right-4 w-8 h-8 border-2 border-white/30 rounded-full"></div>
            <div class="absolute bottom-4 left-4 w-6 h-6 border border-white/20 rounded-full"></div>
          </div>
        </div>

        <!-- Sale Section -->
        <div>
          <h2 class="text-lg font-semibold text-gray-900 mb-6 uppercase tracking-wide">SALE</h2>
          
          <!-- Updated sale items to match VERA layout -->
          <div class="space-y-4">
            <div 
              v-for="item in saleItems" 
              :key="item.id"
              class="flex items-center gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer"
            >
              <div class="w-16 h-16 bg-gray-200 rounded-lg overflow-hidden flex-shrink-0">
                <img 
                  :src="item.image"
                  :alt="item.name"
                  class="w-full h-full object-cover"
                />
              </div>
              
              <div class="flex-1">
                <h4 class="font-medium text-gray-900 text-sm">{{ item.name }}</h4>
                <div class="flex items-center gap-2 mt-1">
                  <span class="text-red-600 font-semibold text-sm">${{ item.salePrice }}</span>
                  <span class="text-gray-500 line-through text-xs">${{ item.originalPrice }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  </section>
</template>

<script>
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'NewArrivals',
  setup() {
    const saleItems = [
      {
        id: 1,
        name: 'Diamond Necklace',
        salePrice: 2500,
        originalPrice: 3500,
        image: '/placeholder.svg?height=64&width=64'
      },
      {
        id: 2,
        name: 'Pearl Earrings',
        salePrice: 850,
        originalPrice: 1200,
        image: '/placeholder.svg?height=64&width=64'
      },
      {
        id: 3,
        name: 'Gold Bracelet',
        salePrice: 1200,
        originalPrice: 1800,
        image: '/placeholder.svg?height=64&width=64'
      }
    ]

    return {
      saleItems
    }
  }
})
</script>
