<template>
  <section class="featured-dishes">
    <h2>Featured Dishes</h2>
    <div class="carousel">
      <div 
        class="dish-card" 
        v-for="dish in dishes" 
        :key="dish.id"
      >
        <div class="badge" v-if="dish.badge">{{ dish.badge }}</div>
        <img :src="dish.image" :alt="dish.name" />
        <div class="dish-info">
          <h3>{{ dish.name }}</h3>
          <p>{{ dish.description }}</p>
          <div class="bottom">
            <span class="price">R {{ dish.price.toFixed(2) }}</span>
            <button class="add-btn" @click="$emit('add-to-cart', dish)">+</button>
          </div>
        </div>
      </div>
    </div>
    <!-- Carousel buttons -->
    <button class="prev" @click="scroll(-1)">‹</button>
    <button class="next" @click="scroll(1)">›</button>
  </section>
</template>

<script>
import Avocado from "../assets/avocado-toast.jpg";
import Salmon from "../assets/Salmon.jpg";
import Caesar from "../assets/Caesar.jpg";
import Burger from "../assets/BeefBurger.jpg";
import Pasta from "../assets/Pasta.jpg";
import ChocolateCake from "../assets/ChocolateCake.jpg";
export default {
  name: "FeaturedDishes",
  props: {},
  emits: ["add-to-cart"],
  data() {
    return {
      dishes: [
        {
          id: 1,
          name: "Avocado Toast",
          description: "Sourdough, avocado, poached egg",
          price: 99.99,
          image: Avocado,
          badge: "New"
        },
        {
          id: 2,
          name: "Grilled Salmon",
          description: "Salmon with lemon butter",
          price: 229.99,
          image: Salmon,
          badge: "Chef’s Choice"
        },
        {
          id: 3,
          name: "Caesar Salad",
          description: "Romaine, parmesan, croutons",
          price: 249.99,
          image: Caesar,
          badge: null
        },
        {
          id: 4,
          name: "Beef Burger",
          description: "100% beef, cheddar, lettuce, tomato",
          price: 149.99,
          image: Burger,
          badge: null
        },
        {
          id: 5,
          name: "Pasta Primavera",
          description: "Seasonal veggies, olive oil, parmesan",
          price: 299.99,
          image: Pasta,
          badge: "New"
        },
        {
          id: 6,
          name: "Chocolate Lava Cake",
          description: "Warm chocolate cake with molten center",
          price: 59.99,
          image: ChocolateCake,
          badge: "Chef’s Choice"
        }
      ]
    };
  },
  methods: {
    scroll(direction) {
      const carousel = this.$el.querySelector(".carousel");
      const scrollAmount = carousel.offsetWidth / 4; // 4 dishes visible
      carousel.scrollBy({
        left: scrollAmount * direction,
        behavior: "smooth",
      });
    },
  },
};
</script>

<style>
.featured-dishes {
  padding: 6rem 2rem;
  background: #fefefe;
  position: relative;
  overflow: hidden;
}

.featured-dishes h2 {
  text-align: center;
  font-size: 36px;
  margin-bottom: 2rem;
  font-weight: 600;
  letter-spacing: 1px;
  color: #222;
}

.carousel {
  display: flex;
  gap: 20px;
  overflow-x: auto;
  scroll-behavior: smooth;
  padding-bottom: 10px;
}

.dish-card {
  flex: 0 0 23%;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  position: relative;
  transition: transform 0.3s ease;
}

.dish-card:hover {
  transform: translateY(-6px);
}

.dish-card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background: #d87e2b;
  color: white;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 12px;
  font-weight: 600;
}

.dish-info {
  padding: 1rem;
}

.dish-info h3 {
  font-size: 18px;
  margin: 0 0 6px;
  color: #222;
}

.dish-info p {
  font-size: 14px;
  color: #555;
  margin: 0 0 12px;
}

.bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.price {
  font-weight: 600;
  font-size: 16px;
  color: #222;
}

.add-btn {
  background: #222;
  color: white;
  border: none;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  font-size: 20px;
  cursor: pointer;
  transition: 0.2s;
}

.add-btn:hover {
  background: #d87e2b;
}

/* Carousel arrows */
.prev,
.next {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(34,34,34,0.8);
  color: #fff;
  border: none;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  cursor: pointer;
  font-size: 22px;
  z-index: 10;
  transition: 0.3s;
}

.prev:hover,
.next:hover {
  background: #d87e2b;
}

.prev { left: 10px; }
.next { right: 10px; }

/* Hide scrollbar */
.carousel::-webkit-scrollbar {
  display: none;
}
.carousel {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

/* Mobile responsiveness */
@media (max-width: 1024px) {
  .dish-card { flex: 0 0 45%; }
}

@media (max-width: 768px) {
  .dish-card { flex: 0 0 70%; }
}
</style>
