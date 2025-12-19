<script setup>
import { ref } from "vue";
import { useAccountStore } from "../stores/account";
import { X, Loader2, Wallet } from "lucide-vue-next";

const props = defineProps({
  isOpen: Boolean,
});

const emit = defineEmits(["close", "success"]);
const accountStore = useAccountStore();

const accountName = ref("");
const accountType = ref("TABUNGAN"); // Default
const loading = ref(false);
const error = ref(null);

const accountTypes = ["TABUNGAN", "GIRO", "DEPOSITO"];

const handleSubmit = async () => {
  loading.value = true;
  error.value = null;
  try {
    await accountStore.createAccount({
      account_name: accountName.value,
      account_type: accountType.value,
    });
    emit("success");
    close();
  } catch (err) {
    error.value = err.message || "Failed to create account";
  } finally {
    loading.value = false;
  }
};

const close = () => {
  accountName.value = "";
  accountType.value = "TABUNGAN";
  error.value = null;
  emit("close");
};
</script>

<template>
  <div v-if="isOpen" class="modal-overlay animate-fade-in" @click.self="close">
    <div class="modal-card glass-panel">
      <div class="modal-header">
        <h3>Open New Account</h3>
        <button class="close-btn" @click="close">
          <X size="20" />
        </button>
      </div>

      <form @submit.prevent="handleSubmit">
        <div class="form-group">
          <label>Account Name</label>
          <div class="input-wrapper">
            <Wallet class="input-icon" size="18" />
            <input
              v-model="accountName"
              type="text"
              class="glass-input"
              placeholder="e.g. My Savings"
              required
            />
          </div>
        </div>

        <div class="form-group">
          <label>Account Type</label>
          <div class="type-grid">
            <div
              v-for="type in accountTypes"
              :key="type"
              class="type-option"
              :class="{ active: accountType === type }"
              @click="accountType = type"
            >
              {{ type }}
            </div>
          </div>
        </div>

        <div v-if="error" class="error-message">
          {{ error }}
        </div>

        <button type="submit" class="btn btn-primary" :disabled="loading">
          <Loader2 v-if="loading" class="animate-spin" />
          <span v-else>Create Account</span>
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(4px);
}

.modal-card {
  width: 100%;
  max-width: 400px;
  padding: 1.5rem;
  background: #1e293b;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.close-btn {
  background: transparent;
  border: none;
  color: var(--color-text-muted);
  cursor: pointer;
}

.form-group {
  margin-bottom: 1.25rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.85rem;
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

.type-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 0.5rem;
}

.type-option {
  padding: 0.5rem;
  text-align: center;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
  cursor: pointer;
  font-size: 0.85rem;
  transition: all 0.2s;
}

.type-option.active {
  background: var(--color-primary);
  border-color: var(--color-primary);
  color: white;
}

.error-message {
  color: var(--color-danger);
  background: rgba(239, 68, 68, 0.1);
  padding: 0.5rem;
  border-radius: 0.5rem;
  margin-bottom: 1rem;
  font-size: 0.85rem;
}

.btn {
  width: 100%;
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
