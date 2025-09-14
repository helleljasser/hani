<template>
  <nav class="bg-white shadow-sm sticky top-0 z-50 transition-all duration-300" :class="{ 'shadow-md': isScrolled }">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <!-- Updated brand logo to match VERA design -->
        <div class="flex-shrink-0">
          <router-link to="/" class="text-2xl font-bold text-gray-900 hover:text-gray-700 transition-colors tracking-wider">
            VERA
          </router-link>
        </div>

        <!-- Updated navigation styling to match VERA layout -->
        <div class="hidden md:block">
          <div class="ml-10 flex items-baseline space-x-8">
            <router-link 
              v-for="item in navItems" 
              :key="item.name"
              :to="item.path"
              class="text-gray-700 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors duration-200 uppercase tracking-wide"
              :class="{ 'text-gray-900 border-b-2 border-gray-900': $route.path === item.path }"
            >
              {{ item.name }}
            </router-link>
          </div>
        </div>

        <!-- Updated cart styling to match VERA design -->
        <div class="flex items-center space-x-4">
          <button class="relative p-2 text-gray-700 hover:text-gray-900 transition-colors">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-1.5 6M7 13l-1.5 6m0 0h9"></path>
            </svg>
            <span v-if="cartCount > 0" class="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
              {{ cartCount }}
            </span>
          </button>

          <!-- Mobile Menu Button -->
          <button @click="toggleMobileMenu" class="md:hidden p-2 text-gray-700 hover:text-gray-900">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Navigation -->
      <div v-show="isMobileMenuOpen" class="md:hidden">
        <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
          <router-link 
            v-for="item in navItems" 
            :key="item.name"
            :to="item.path"
            @click="closeMobileMenu"
            class="text-gray-700 hover:text-gray-900 block px-3 py-2 text-base font-medium transition-colors uppercase tracking-wide"
          >
            {{ item.name }}
          </router-link>
        </div>
      </div>
    </div>
  </nav>
</template>

<script>
import { defineComponent, onMounted, onUnmounted, ref } from 'vue'

export default defineComponent({
  name: 'Navbar',
  setup() {
    const isScrolled = ref(false)
    const isMobileMenuOpen = ref(false)
    const cartCount = ref(3)

    const navItems = [
      { name: 'Women', path: '/women' },
      { name: 'Men', path: '/men' },
      { name: 'Accessories', path: '/accessories' },
      { name: 'Sale', path: '/sale' }
    ]

    const handleScroll = () => {
      isScrolled.value = window.scrollY > 10
    }

    const toggleMobileMenu = () => {
      isMobileMenuOpen.value = !isMobileMenuOpen.value
    }

    const closeMobileMenu = () => {
      isMobileMenuOpen.value = false
    }

    onMounted(() => {
      window.addEventListener('scroll', handleScroll)
    })

    onUnmounted(() => {
      window.removeEventListener('scroll', handleScroll)
    })

    return {
      isScrolled,
      isMobileMenuOpen,
      cartCount,
      navItems,
      toggleMobileMenu,
      closeMobileMenu
    }
  }
})
</script>
