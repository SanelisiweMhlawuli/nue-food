<template>
  <section class="about-page">
    <div class="container">
      <div class="content">
        <div class="text">
          <h1>About Nue</h1>
          <p class="lead">
            A modern dining experience rooted in simplicity, elegance, and flavor.
          </p>

          <p>
            At Nue, we believe food should feel intentional. Every dish is crafted
            with seasonal ingredients, refined techniques, and a respect for
            balance and detail.
          </p>

          <p>
            Our chefs draw inspiration from contemporary cuisine while honoring
            classic foundations — resulting in plates that feel both familiar
            and exciting.
          </p>
        </div>

        <div class="image">
          <img src="https://images.unsplash.com/photo-1528605248644-14dd04022da1" alt="Restaurant interior" />
        </div>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: 'AboutPage'
}
</script>

<style scoped>
.about-page {
  min-height: 100vh;
  background: #000;
  color: #fff;
  padding: 120px 24px;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
}

.content {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  gap: 64px;
  align-items: center;
}

h1 {
  font-size: 48px;
  font-weight: 500;
  margin-bottom: 16px;
}

.lead {
  font-size: 18px;
  opacity: 0.8;
  margin-bottom: 24px;
}

.text p {
  font-size: 15px;
  line-height: 1.8;
  opacity: 0.7;
  margin-bottom: 18px;
}

.image img {
  width: 100%;
  height: 480px;
  object-fit: cover;
  border-radius: 16px;
  filter: grayscale(10%);
}

/* Mobile */
@media (max-width: 900px) {
  .content {
    grid-template-columns: 1fr;
  }

  .image img {
    height: 360px;
  }
}
</style>

