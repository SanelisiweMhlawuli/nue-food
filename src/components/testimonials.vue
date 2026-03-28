<template>
  <section class="testimonials">
    <h2>What Our Guests Say</h2>

    <div class="testimonials-grid">
      <div class="testimonial-card" v-for="review in reviews" :key="review.id">
        <!-- Stars -->
        <div class="stars">
          <span v-for="n in review.stars" :key="n">★</span>
        </div>

        <!-- Text -->
        <p class="review-text">"{{ review.text }}"</p>

        <!-- Name -->
        <p class="review-name">— {{ review.name }}</p>
      </div>
    </div>
  </section>
</template>

<script>
export default {
  name: "Testimonials",
  data() {
    return {
      reviews: [
        {
          id: 1,
          name: "Sarah Thompson",
          stars: 5,
          text: "Absolutely incredible. The flavors were fresh and refined. Easily one of the best dining experiences I’ve had."
        },
        {
          id: 2,
          name: "Michael Rivera",
          stars: 5,
          text: "Nue delivers a perfect blend of elegance and comfort. Beautiful presentation and unforgettable taste."
        },
        {
          id: 3,
          name: "Emily Chen",
          stars: 5,
          text: "The food, the atmosphere, the service — everything was exceptional. I’ll definitely be ordering again."
        }
      ]
    };
  }
};
</script>

<style>
.testimonials {
  padding: 6rem 2rem;
  background: #ffffff;
}

.testimonials h2 {
  text-align: center;
  font-size: 36px;
  font-weight: 600;
  margin-bottom: 3rem;
  color: #222;
  letter-spacing: 1px;
}

/* GRID LAYOUT */
.testimonials-grid {
  max-width: 1100px;
  margin: 0 auto;
  display: grid;
  gap: 30px;
  grid-template-columns: repeat(3, 1fr);
}

/* CARDS */
.testimonial-card {
  background: #f9f9f9;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.06);
  text-align: center;
  transition: 0.3s ease;
}

.testimonial-card:hover {
  transform: translateY(-6px);
}

/* STARS */
.stars span {
  color: #d87e2b; /* luxury warm tone */
  font-size: 20px;
  margin-right: 2px;
}

/* TEXT */
.review-text {
  font-size: 16px;
  color: #555;
  margin: 1rem 0 1.2rem;
  line-height: 1.6;
}

/* NAME */
.review-name {
  font-size: 15px;
  color: #333;
  font-weight: 600;
}

/* MOBILE */
@media (max-width: 900px) {
  .testimonials-grid {
    grid-template-columns: 1fr;
    max-width: 600px;
  }
}
</style>
