<template>
  
    <Hero />
    <FeaturedDishes />
    <About />
    <Testimonials />
  
</template>

<script>
import Hero from '../Hero.vue'
import FeaturedDishes from '../FeaturedDishes.vue'
import About from '../About.vue'
import Testimonials from '../Testimonials.vue'

export default {
  name: "Home",
  components: {
    Hero,
    FeaturedDishes,
    About,
    Testimonials
  }
}
</script>
