<template>
  <section class="menu-page">
    <h2>Our Menu</h2>

    <!-- Menu Grid -->
    <div class="menu-grid">
      <div v-for="item in menuItems" :key="item.id" class="menu-card">
        <div class="badge" v-if="item.badge">{{ item.badge }}</div>
        <img :src="item.image" :alt="item.name" />
        <div class="menu-info">
          <h3>{{ item.name }}</h3>
          <p>{{ item.description }}</p>
          <div class="bottom">
            <span class="price">{{ formatPrice(item.price) }}</span>
            <button class="add-btn" @click="$emit('add-to-cart', item)">+</button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import Avocado from "../../assets/avocado-toast.jpg";
import Salmon from "../../assets/Salmon.jpg";
import Caesar from "../../assets/Caesar.jpg";
import Burger from "../../assets/BeefBurger.jpg";
import Pasta from "../../assets/Pasta.jpg";
import ChocolateCake from "../../assets/ChocolateCake.jpg";

export default {
  name: "MenuPage",
  emits: ["add-to-cart"],
  data() {
    return {
      menuItems: [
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
    formatPrice(price) {
      return new Intl.NumberFormat('en-ZA', {
        style: 'currency',
        currency: 'ZAR'
      }).format(price);
    }
  }
};
</script>

<style>
.menu-page {
  padding: 6rem 2rem;
  background: #fefefe;
}

.menu-page h2 {
  text-align: center;
  font-size: 36px;
  font-weight: 600;
  margin-bottom: 2.5rem;
  color: #222;
}

.menu-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
}

.menu-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 6px 18px rgba(0,0,0,0.08);
  transition: transform 0.3s ease;
}

.menu-card:hover {
  transform: translateY(-6px);
}

.menu-card img {
  width: 100%;
  height: 180px;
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

.menu-info {
  padding: 1rem;
}

.menu-info h3 {
  font-size: 18px;
  margin: 0 0 6px;
  color: #222;
}

.menu-info p {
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
</style>
