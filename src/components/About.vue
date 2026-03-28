<template>
  <section class="about">
    <div class="about-container">
      <!-- Image -->
      <div class="about-image">
        <img src="../assets/Lamb Shank with Rosemary Jus.jpg" alt="Nue Restaurant Interior" />
      </div>

      <!-- Text -->
      <div class="about-text">
        <h2>Our Story</h2>
        <p>
          At <strong>Nue</strong>, we believe in fresh ingredients, modern flavors, and exceptional presentation.  
          Every dish is thoughtfully crafted by our chefs to bring you a unique dining experience, whether you're enjoying it in our elegant restaurant or from the comfort of your home.  
          Our passion for quality and innovation is what sets us apart, ensuring every bite is a memorable experience.
        </p>
      </div>
    </div>
  </section>
</template>

<style>
.about {
  padding: 6rem 2rem;
  background: #f9f9f9;
}

.about-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  gap: 50px;
  flex-wrap: wrap;
}

.about-image {
  flex: 1 1 45%;
}

.about-image img {
  width: 100%;
  height: auto;
  border-radius: 12px;
  object-fit: cover;
  box-shadow: 0 6px 18px rgba(0,0,0,0.08);
}

.about-text {
  flex: 1 1 50%;
}

.about-text h2 {
  font-size: 36px;
  font-weight: 600;
  margin-bottom: 20px;
  letter-spacing: 1px;
  color: #222;
}

.about-text p {
  font-size: 18px;
  line-height: 1.7;
  color: #555;
}

/* Mobile responsiveness */
@media (max-width: 768px) {
  .about-container {
    flex-direction: column;
    gap: 30px;
  }

  .about-text h2 {
    font-size: 28px;
  }

  .about-text p {
    font-size: 16px;
  }
}
</style>
