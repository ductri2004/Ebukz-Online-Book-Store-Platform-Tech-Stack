<template>
    <HomeHeader />
    <router-view></router-view>
    <HomeFooter />
</template>

<script setup>
import { onMounted, ref } from 'vue';
import HomeHeader from './home-header.vue';
import HomeFooter from './home-footer.vue';
// Import CSS files
import "@/assets/css/bootstrap.min.css"
import "@/assets/css/fontawesome.min.css"
import "@/assets/css/magnific-popup.min.css"
import "@/assets/css/slick.min.css"
import "@/assets/css/nice-select.min.css"
import "@/assets/css/animate.min.css"
import "@/assets/css/nouislider.css"
import "@/assets/css/style.css"
onMounted(() => {
// Dynamically load JS files
  const scripts = [
    './src/assets/js/vendor/jquery-3.7.1.min.js',
    './src/assets/js/bootstrap.min.js',
    './src/assets/js/slick.min.js',
    './src/assets/js/jquery.magnific-popup.min.js',
    './src/assets/js/imagesloaded.pkgd.min.js',
    './src/assets/js/isotope.pkgd.min.js',
    './src/assets/js/gsap.min.js',
    './src/assets/js/ScrollTrigger.min.js',
    './src/assets/js/gsap-scroll-to-plugin.js',
    './src/assets/js/SplitText.js',
    './src/assets/js/lenis.min.js',
    './src/assets/js/wow.min.js',
    './src/assets/js/jquery.nice-select.min.js',
    './src/assets/js/nouislider.min.js',
    './src/assets/js/main.js'
  ];

  scripts.forEach(src => {
    const script = document.createElement('script');
    script.src = src;
    script.async = false;
    document.body.appendChild(script);
  });
});
</script>