<template>
  <nav class="navbar">
    <div class="nav-content">

      <!-- Logo -->
      <div class="logo">Nue</div>

      <!-- Desktop Links -->
      <ul class="nav-links">
        <li><router-link to="/">Home</router-link></li>
        <li><router-link to="/about">About</router-link></li>
        <li><router-link to="/menu">Menu</router-link></li>
        <li><router-link to="/contact">Contact</router-link></li>
      </ul>

      <!-- Desktop Icons -->
      <div class="icons desktop-only">
        <!-- icons stay exactly as you had them -->
        <slot name="icons" />
      </div>

      <!-- Hamburger -->
      <div class="hamburger" @click="toggleMenu">
        <span :class="{ open: menuOpen }"></span>
        <span :class="{ open: menuOpen }"></span>
        <span :class="{ open: menuOpen }"></span>
      </div>
    </div>

    <!-- Mobile Menu -->
    <transition name="slide">
      <div class="mobile-menu" v-if="menuOpen">
        <router-link to="/" @click="closeMenu">Home</router-link>
        <router-link to="/about" @click="closeMenu">About</router-link>
        <router-link to="/menu" @click="closeMenu">Menu</router-link>
        <router-link to="/contact" @click="closeMenu">Contact</router-link>
      </div>
    </transition>
  </nav>
</template>


<style>
  .navbar {
  position: fixed;
  top: 0;
  width: 100%;
  height: 80px;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(10px);
  z-index: 1000;
}

.nav-content {
  max-width: 1400px;
  margin: auto;
  padding: 0 24px;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

/* LOGO */
.logo {
  font-size: 28px;
  font-weight: 600;
  color: white;
  font-family: "Playfair Display", serif;
}

/* DESKTOP LINKS */
.nav-links {
  display: flex;
  gap: 40px;
  list-style: none;
}

.nav-links a {
  color: white;
  text-decoration: none;
  font-weight: 300;
  opacity: 0.85;
}

.nav-links a:hover,
.router-link-active {
  opacity: 1;
}

/* ICONS */
.desktop-only {
  display: flex;
  gap: 18px;
}

/* HAMBURGER */
.hamburger {
  display: none;
  flex-direction: column;
  gap: 6px;
  cursor: pointer;
}

.hamburger span {
  width: 26px;
  height: 2px;
  background: white;
  transition: 0.3s;
}

.hamburger span.open:nth-child(1) {
  transform: rotate(45deg) translateY(8px);
}
.hamburger span.open:nth-child(2) {
  opacity: 0;
}
.hamburger span.open:nth-child(3) {
  transform: rotate(-45deg) translateY(-8px);
}

/* MOBILE MENU */
.mobile-menu {
  position: absolute;
  top: 80px;
  left: 0;
  width: 100%;
  background: #000;
  display: flex;
  flex-direction: column;
  text-align: center;
}

.mobile-menu a {
  padding: 18px;
  color: white;
  text-decoration: none;
  font-size: 18px;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

/* ANIMATION */
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease;
}

.slide-enter-from {
  transform: translateY(-100%);
}
.slide-enter-to {
  transform: translateY(0);
}

/* RESPONSIVE */
@media (max-width: 900px) {
  .nav-links,
  .desktop-only {
    display: none;
  }

  .hamburger {
    display: flex;
  }
}

</style>

<script>
export default {
  name: "Navbar",
  data() {
    return {
      menuOpen: false
    }
  },
  methods: {
    toggleMenu() {
      this.menuOpen = !this.menuOpen
    },
    closeMenu() {
      this.menuOpen = false
    }
  }
}
</script>

