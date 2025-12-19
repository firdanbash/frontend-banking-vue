<script setup>
import { ref } from "vue";
import { useAuthStore } from "../stores/auth";
import { useRouter } from "vue-router";
import { LogIn, User, Lock, Loader2 } from "lucide-vue-next";

const authStore = useAuthStore();
const router = useRouter();

const username = ref("");
const password = ref("");

const handleLogin = async () => {
  if (!username.value || !password.value) return;

  const success = await authStore.login(username.value, password.value);
  if (success) {
    router.push("/");
  }
};
</script>

<template>
  <div class="auth-container">
    <div class="auth-card glass-panel animate-fade-in">
      <div class="auth-header">
        <h1>Banking App</h1>
        <p>Welcome back! Please login to your account.</p>
      </div>

      <form @submit.prevent="handleLogin" class="auth-form">
        <div class="form-group">
          <label>Username</label>
          <div class="input-wrapper">
            <User class="input-icon" size="20" />
            <input
              v-model="username"
              type="text"
              placeholder="Enter your username"
              class="glass-input"
              required
            />
          </div>
        </div>

        <div class="form-group">
          <label>Password</label>
          <div class="input-wrapper">
            <Lock class="input-icon" size="20" />
            <input
              v-model="password"
              type="password"
              placeholder="Enter your password"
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
            <span>Login</span>
            <LogIn size="18" />
          </div>
        </button>

        <div class="auth-footer">
          <p>
            Don't have an account?
            <router-link to="/register">Register here</router-link>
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
  background: radial-gradient(circle at top right, #1e293b, #0f172a);
}

.auth-card {
  width: 100%;
  max-width: 400px;
  padding: 2.5rem;
}

.auth-header {
  text-align: center;
  margin-bottom: 2rem;
}

.auth-header h1 {
  font-size: 2rem;
  background: linear-gradient(to right, #3b82f6, #06b6d4);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 0.5rem;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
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
