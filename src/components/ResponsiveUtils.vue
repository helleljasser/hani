<template>
  <div class="hidden">
    <!-- This component provides responsive utilities -->
  </div>
</template>

<script>
import { defineComponent, ref, onMounted, onUnmounted } from 'vue'

export default defineComponent({
  name: 'ResponsiveUtils',
  setup() {
    const windowWidth = ref(0)
    const isMobile = ref(false)
    const isTablet = ref(false)
    const isDesktop = ref(false)

    const updateScreenSize = () => {
      windowWidth.value = window.innerWidth
      isMobile.value = windowWidth.value < 768
      isTablet.value = windowWidth.value >= 768 && windowWidth.value < 1024
      isDesktop.value = windowWidth.value >= 1024
    }

    onMounted(() => {
      updateScreenSize()
      window.addEventListener('resize', updateScreenSize)
    })

    onUnmounted(() => {
      window.removeEventListener('resize', updateScreenSize)
    })

    return {
      windowWidth,
      isMobile,
      isTablet,
      isDesktop
    }
  }
})
</script>
