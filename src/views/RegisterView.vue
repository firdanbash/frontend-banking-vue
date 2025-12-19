<script setup>
import { ref } from "vue";
import { useAuthStore } from "../stores/auth";
import { useRouter } from "vue-router";
import {
  UserPlus,
  User,
  Lock,
  Mail,
  Phone,
  Type,
  Loader2,
} from "lucide-vue-next";

const authStore = useAuthStore();
const router = useRouter();

const form = ref({
  username: "",
  password: "",
  email: "",
  full_name: "",
  phone_number: "",
  address: "",
  nik: "",
  place_of_birth: "",
  date_of_birth: "",
  mother_maiden_name: "",
});

const handleRegister = async () => {
  const success = await authStore.register(form.value);
  if (success) {
    // Redirect to login after successful registration
    router.push("/login");
  }
};
</script>

<template>
  <div class="auth-container">
    <div class="auth-card glass-panel animate-fade-in">
      <div class="auth-header">
        <h1>Create Account</h1>
        <p>Join us today to manage your finances.</p>
      </div>

      <form @submit.prevent="handleRegister" class="auth-form">
        <div class="form-row">
          <div class="form-group">
            <label>Full Name</label>
            <div class="input-wrapper">
              <Type class="input-icon" size="18" />
              <input
                v-model="form.full_name"
                type="text"
                placeholder="John Doe"
                class="glass-input"
                required
              />
            </div>
          </div>
          <div class="form-group">
            <label>Username</label>
            <div class="input-wrapper">
              <User class="input-icon" size="18" />
              <input
                v-model="form.username"
                type="text"
                placeholder="johndoe"
                class="glass-input"
                required
              />
            </div>
          </div>
        </div>

        <div class="form-group">
          <label>Email</label>
          <div class="input-wrapper">
            <Mail class="input-icon" size="18" />
            <input
              v-model="form.email"
              type="email"
              placeholder="john@example.com"
              class="glass-input"
              required
            />
          </div>
        </div>

        <div class="form-group">
          <label>Phone Number</label>
          <div class="input-wrapper">
            <Phone class="input-icon" size="18" />
            <input
              v-model="form.phone_number"
              type="tel"
              placeholder="08123456789"
              class="glass-input"
              required
            />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>NIK (16 Digits)</label>
            <div class="input-wrapper">
              <input
                v-model="form.nik"
                type="text"
                placeholder="1234567890123456"
                class="glass-input"
                maxlength="16"
                required
              />
            </div>
          </div>
          <div class="form-group">
            <label>Birth Date</label>
            <div class="input-wrapper">
              <input
                v-model="form.date_of_birth"
                type="date"
                class="glass-input"
                required
              />
            </div>
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Birth Place</label>
            <div class="input-wrapper">
              <input
                v-model="form.place_of_birth"
                type="text"
                placeholder="Jakarta"
                class="glass-input"
                required
              />
            </div>
          </div>
          <div class="form-group">
            <label>Mother's Maiden Name</label>
            <div class="input-wrapper">
              <input
                v-model="form.mother_maiden_name"
                type="text"
                placeholder="Mother's Name"
                class="glass-input"
                required
              />
            </div>
          </div>
        </div>

        <div class="form-group">
          <label>Address</label>
          <div class="input-wrapper">
            <input
              v-model="form.address"
              type="text"
              placeholder="Full Address"
              class="glass-input"
              required
            />
          </div>
        </div>

        <div class="form-group">
          <label>Password</label>
          <div class="input-wrapper">
            <Lock class="input-icon" size="18" />
            <input
              v-model="form.password"
              type="password"
              placeholder="Min 8 chars, letters & numbers"
              class="glass-input"
              required
            />
          </div>
        </div>

        <div v-if="authStore.error" class="error-message">
          {{ authStore.error }}
        </div>

        <button
          type="submit"
          class="btn btn-primary"
          :disabled="authStore.loading"
        >
          <Loader2 v-if="authStore.loading" class="animate-spin" />
          <div v-else class="btn-content">
            <span>Register</span>
            <UserPlus size="18" />
          </div>
        </button>

        <div class="auth-footer">
          <p>
            Already have an account?
            <router-link to="/login">Login here</router-link>
          </p>
        </div>
      </form>
    </div>
  </div>
</template>

<style scoped>
.auth-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background: radial-gradient(circle at bottom left, #1e293b, #0f172a);
}

.auth-card {
  width: 100%;
  max-width: 600px;
  padding: 2.5rem;
}

.auth-header {
  text-align: center;
  margin-bottom: 2rem;
}

.auth-header h1 {
  font-size: 2rem;
  background: linear-gradient(to right, #3b82f6, #06b6d4);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 0.5rem;
}

.form-row {
  display: flex;
  gap: 1rem;
}

.form-row .form-group {
  flex: 1;
}

.form-group {
  margin-bottom: 1.25rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.85rem;
  color: var(--color-text-muted);
}

.input-wrapper {
  position: relative;
}

.input-icon {
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-text-muted);
}

.glass-input {
  padding-left: 2.5rem;
}

.error-message {
  color: var(--color-danger);
  font-size: 0.875rem;
  margin-bottom: 1rem;
  text-align: center;
  background: rgba(239, 68, 68, 0.1);
  padding: 0.5rem;
  border-radius: 0.5rem;
}

.btn {
  width: 100%;
  margin-top: 1rem;
}

.auth-footer {
  margin-top: 1.5rem;
  text-align: center;
  font-size: 0.9rem;
}

.btn-content {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.animate-spin {
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}
</style>
