<template>
  <section class="py-12 sm:py-16 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="text-center mb-8 sm:mb-12">
        <h2 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">Follow Us</h2>
        <p class="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto mb-4 sm:mb-6 px-4 sm:px-0">
          Get inspired by our community and discover how our pieces look in real life
        </p>
        <div class="flex justify-center gap-4 text-sm sm:text-base">
          <a href="#" class="text-blue-600 hover:text-blue-700 font-semibold">@luxe_official</a>
          <span class="text-gray-400">•</span>
          <span class="text-gray-600">#LuxeStyle</span>
        </div>
      </div>

      <!-- Instagram Grid -->
      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-4">
        <div 
          v-for="post in instagramPosts" 
          :key="post.id"
          @click="openModal(post)"
          class="group cursor-pointer relative overflow-hidden aspect-square rounded-lg"
        >
          <img 
            :src="post.image"
            :alt="post.caption"
            class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          
          <!-- Hover Overlay -->
          <div class="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300 flex items-center justify-center">
            <div class="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white text-center p-2 sm:p-4">
              <div class="flex items-center justify-center gap-1 sm:gap-2 mb-1 sm:mb-2">
                <svg class="w-3 h-3 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd"></path>
                </svg>
                <span class="font-semibold text-xs sm:text-base">{{ post.likes.toLocaleString() }}</span>
              </div>
              <p class="text-xs sm:text-sm line-clamp-2">{{ post.caption }}</p>
            </div>
          </div>

          <!-- Instagram Icon -->
          <div class="absolute top-1 sm:top-2 right-1 sm:right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <svg class="w-4 h-4 sm:w-6 sm:h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </div>
        </div>
      </div>

      <!-- Call to Action -->
      <div class="text-center mt-8 sm:mt-12">
        <p class="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base px-4 sm:px-0">Share your style with <span class="font-semibold text-blue-600">#LuxeStyle</span> for a chance to be featured</p>
        <div class="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0">
          <button class="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-semibold text-sm sm:text-base transition-all duration-300 transform hover:scale-105">
            Follow on Instagram
          </button>
          <button class="border-2 border-gray-300 hover:border-blue-600 text-gray-700 hover:text-blue-600 px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-semibold text-sm sm:text-base transition-colors duration-300">
            Upload Your Photo
          </button>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <div 
      v-if="selectedPost" 
      @click="closeModal"
      class="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
    >
      <div @click.stop class="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-hidden">
        <div class="relative">
          <img 
            :src="selectedPost.image"
            :alt="selectedPost.caption"
            class="w-full h-64 sm:h-96 object-cover"
          />
          <button 
            @click="closeModal"
            class="absolute top-2 sm:top-4 right-2 sm:right-4 bg-black/50 text-white p-1.5 sm:p-2 rounded-full hover:bg-black/70 transition-colors"
          >
            <svg class="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
        <div class="p-4 sm:p-6">
          <div class="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
            <div class="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm sm:text-base">
              L
            </div>
            <div>
              <p class="font-semibold text-sm sm:text-base">luxe_official</p>
              <p class="text-xs sm:text-sm text-gray-500">2 hours ago</p>
            </div>
          </div>
          <p class="text-gray-700 mb-3 sm:mb-4 text-sm sm:text-base">{{ selectedPost.caption }}</p>
          <div class="flex items-center gap-4 text-gray-500 text-sm sm:text-base">
            <div class="flex items-center gap-1 sm:gap-2">
              <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clip-rule="evenodd"></path>
              </svg>
              <span>{{ selectedPost.likes.toLocaleString() }} likes</span>
            </div>
            <div class="flex items-center gap-1 sm:gap-2">
              <svg class="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
              </svg>
              <span>View comments</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { defineComponent, ref } from 'vue'
import { instagramPosts } from '../data/products.js'

export default defineComponent({
  name: 'FollowUs',
  setup() {
    const selectedPost = ref(null)

    const openModal = (post) => {
      selectedPost.value = post
    }

    const closeModal = () => {
      selectedPost.value = null
    }

    return {
      instagramPosts,
      selectedPost,
      openModal,
      closeModal
    }
  }
})
</script>
