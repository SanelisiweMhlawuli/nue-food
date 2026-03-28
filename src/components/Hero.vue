<template>
  <section class="hero">
    <div class="overlay"></div>

    <div class="hero-content">
      <h1>Nue</h1>
      <p>Fresh. Modern. Delicious. Experience the finest flavors, crafted with care and delivered with elegance.</p>
    </div>
  </section>
</template>

<style>
.hero {
  position: relative;
  width: 100%;
  height: 100vh;
  background-image: url('https://i.pinimg.com/1200x/95/68/2e/95682e60fcb4a3699a11ea17e772b483.jpg'); /* replace with your image */
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

/* Overlay for readability */
.overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.4);
}

/* Centered text */
.hero-content {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  text-align: center;
  color: #ffffff;
}

/* Main title */
.hero h1 {
  font-family: 'Georgia', serif;
  font-size: 72px;
  font-weight: 700;
  letter-spacing: 4px;
  margin: 0;
  text-transform: uppercase;
  text-shadow: 1px 1px 10px rgba(0,0,0,0.5); /* subtle glow */
}

/* Subtitle / tagline */
.hero p {
  font-family: 'Helvetica Neue', sans-serif;
  font-size: 22px;
  font-weight: 400;
  letter-spacing: 2px;
  margin-top: 12px;
  opacity: 0.85;
  text-shadow: 1px 1px 6px rgba(0,0,0,0.5);
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .hero h1 {
    font-size: 48px;
  }
  .hero p {
    font-size: 18px;
  }
}
</style>
