<template>
  <!-- Updated background to match VERA beige color scheme -->
  <section class="py-8 sm:py-12 bg-stone-100">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Removed section header to match VERA layout -->
      <div class="mb-6 sm:mb-8">
        <h2 class="text-lg font-semibold text-gray-900 mb-4 uppercase tracking-wide">WOMENS</h2>
      </div>

      <!-- Updated grid to match VERA 4-column layout with white cards -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div 
          v-for="category in categories" 
          :key="category.id"
          @click="navigateToCategory(category.path)"
          class="group cursor-pointer"
        >
          <div class="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300">
            <div class="aspect-square overflow-hidden">
              <img 
                :src="category.image"
                :alt="category.name"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            
            <!-- Updated category label styling to match VERA -->
            <div class="p-4 text-center">
              <h3 class="font-semibold text-gray-900 text-sm uppercase tracking-wide">
                {{ category.name }}
              </h3>
            </div>
          </div>
        </div>
      </div>

      <!-- Removed featured banner to match VERA clean layout -->
    </div>
  </section>
</template>

<script>
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'CategorySection',
  setup() {
    const categories = [
      {
        id: 1,
        name: 'Women',
        path: '/women',
        image: '/placeholder.svg?height=300&width=300'
      },
      {
        id: 2,
        name: 'Men',
        path: '/men',
        image: '/placeholder.svg?height=300&width=300'
      },
      {
        id: 3,
        name: 'Bags',
        path: '/accessories',
        image: '/placeholder.svg?height=300&width=300'
      },
      {
        id: 4,
        name: 'Bags',
        path: '/accessories',
        image: '/placeholder.svg?height=300&width=300'
      }
    ]

    const navigateToCategory = (path) => {
      console.log(`Navigating to ${path}`)
    }

    return {
      categories,
      navigateToCategory
    }
  }
})
</script>
