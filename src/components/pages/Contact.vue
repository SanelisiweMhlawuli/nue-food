<template>
  <section class="contact-section">
    
    <!-- Left Content -->
    <div class="contact-info">
      <h2>Contact Us</h2>
      <p class="subtitle">We’d love to hear from you.</p>

      <div class="info-block">
        <h3>Address</h3>
        <p>123 Grove Street<br>New Haven, CT</p>
      </div>

      <div class="info-block">
        <h3>Phone</h3>
        <p>+1 (203) 555-0192</p>
      </div>

      <div class="info-block">
        <h3>Email</h3>
        <p>contact@nuerestaurant.com</p>
      </div>

      <div class="info-block">
        <h3>Opening Hours</h3>
        <p>Mon–Fri: 9am – 9pm</p>
        <p>Sat–Sun: 11am – 11pm</p>
      </div>

      <!-- Make Reservation Button -->
      <button class="reserve-btn" @click="openModal = true">Make Reservation</button>
    </div>

    <!-- Right Content: Map -->
    <div class="map-container">
      <iframe
        width="100%"
        height="100%"
        style="border:0; border-radius: 16px;"
        loading="lazy"
        allowfullscreen
        referrerpolicy="no-referrer-when-downgrade"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3023.839815508927!2d-73.98565608459313!3d40.74881717932778!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDQ0JzU2LjAiTiA3M8KwNTknMDguMiJX!5e0!3m2!1sen!2sus!4v1679876543210"
      ></iframe>
    </div>

    <!-- Modal -->
    <div v-if="openModal" class="modal-overlay" @click.self="openModal = false">
      <div class="modal-content">
        <h3>Make a Reservation</h3>
        <form @submit.prevent="submitReservation">
          <label>
            Name
            <input type="text" v-model="form.name" required />
          </label>

          <label>
            Email
            <input type="email" v-model="form.email" required />
          </label>

          <label>
            Phone
            <input type="tel" v-model="form.phone" required />
          </label>

          <label>
            Date
            <input type="date" v-model="form.date" required />
          </label>

          <label>
            Time
            <input type="time" v-model="form.time" required />
          </label>

          <label>
            Guests
            <input type="number" min="1" v-model="form.guests" required />
          </label>

          <div class="modal-buttons">
            <button type="submit" class="submit-btn">Reserve</button>
            <button type="button" class="close-btn" @click="openModal = false">Cancel</button>
          </div>
        </form>
      </div>
    </div>

  </section>
</template>

<script>
export default {
  name: "Contact",
  data() {
    return {
      openModal: false,
      form: {
        name: "",
        email: "",
        phone: "",
        date: "",
        time: "",
        guests: 1
      }
    };
  },
  methods: {
    submitReservation() {
      alert(`Thank you, ${this.form.name}! Your reservation for ${this.form.guests} guests on ${this.form.date} at ${this.form.time} is confirmed.`);
      this.openModal = false;
      this.form = { name: "", email: "", phone: "", date: "", time: "", guests: 1 };
    }
  }
};
</script>

<style scoped>
.contact-section {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 6rem 4rem;
  background: #0a0a0a;
  color: #f4f4f4;
  gap: 3rem;
}

.contact-info {
  flex: 1;
  max-width: 450px;
  animation: fadeUp 1s ease forwards;
}

h2 {
  font-size: 42px;
  font-weight: 600;
  margin-bottom: 0.3rem;
}

.subtitle {
  font-size: 18px;
  margin-bottom: 2rem;
  color: #bdbdbd;
  letter-spacing: 0.5px;
}

.info-block {
  margin-bottom: 1.7rem;
}

.info-block h3 {
  font-size: 20px;
  margin-bottom: 4px;
  font-weight: 500;
  color: #e6e6e6;
}

.info-block p {
  font-size: 16px;
  color: #cfcfcf;
}

.reserve-btn {
  margin-top: 1rem;
  padding: 12px 28px;
  background: transparent;
  border: 2px solid #fff;
  border-radius: 50px;
  color: #fff;
  cursor: pointer;
  transition: 0.3s;
  font-size: 16px;
}

.reserve-btn:hover {
  background: #fff;
  color: #000;
}

/* Modal */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.6);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
}

.modal-content {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  width: 90%;
  max-width: 500px;
  position: relative;
}

.modal-content h3 {
  margin-bottom: 1.5rem;
  font-size: 24px;
  color: #222;
}

.modal-content label {
  display: block;
  margin-bottom: 1rem;
  font-weight: 500;
  text-align: left;
  color: black;
}

.modal-content input {
  width: 100%;
  padding: 8px 10px;
  margin-top: 4px;
  border-radius: 6px;
  border: 1px solid #ccc;
}

.modal-buttons {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 1rem;
}

.submit-btn {
  background: #222;
  color: white;
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.submit-btn:hover {
  background: #d87e2b;
}

.close-btn {
  background: #eee;
  padding: 8px 16px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
}

.close-btn:hover {
  background: #ccc;
}

.map-container {
  flex: 1.2;
  height: 420px;
  animation: fadeUp 1.3s ease forwards;
}

/* Fade Up Animation */
@keyframes fadeUp {
  0% { opacity: 0; transform: translateY(20px); }
  100% { opacity: 1; transform: translateY(0); }
}

/* Mobile */
@media (max-width: 850px) {
  .contact-section {
    flex-direction: column;
    padding: 4rem 2rem;
  }
  
  .map-container {
    width: 100%;
    height: 300px;
    margin-top: 2rem;
  }
}
</style>
