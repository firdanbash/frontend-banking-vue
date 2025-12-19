<script setup>
import { ref, computed } from "vue";
import { useAccountStore } from "../stores/account";
import { X, Loader2, ArrowRight } from "lucide-vue-next";

const props = defineProps({
  isOpen: Boolean,
  type: String, // 'DEPOSIT', 'WITHDRAWAL', 'TRANSFER'
  accountId: Number,
  accountNumber: String,
});

const emit = defineEmits(["close", "success"]);
const accountStore = useAccountStore();

const amount = ref("");
const toAccountNumber = ref("");
const description = ref("");
const loading = ref(false);
const error = ref(null);

const title = computed(() => {
  switch (props.type) {
    case "DEPOSIT":
      return "Deposit Money";
    case "WITHDRAWAL":
      return "Withdraw Money";
    case "TRANSFER":
      return "Transfer Money";
    default:
      return "Transaction";
  }
});

const handleSubmit = async () => {
  loading.value = true;
  error.value = null;
  try {
    if (props.type === "DEPOSIT") {
      await accountStore.deposit({
        amount: amount.value,
        account_id: props.accountId,
      });
    } else if (props.type === "WITHDRAWAL") {
      await accountStore.withdraw({
        amount: amount.value,
        account_id: props.accountId,
      });
    } else if (props.type === "TRANSFER") {
      await accountStore.transfer({
        amount: amount.value,
        to_account_number: toAccountNumber.value,
        description: description.value,
        from_account_id: props.accountId,
      });
    }
    emit("success");
    close();
  } catch (err) {
    error.value = err.message;
  } finally {
    loading.value = false;
  }
};

const close = () => {
  amount.value = "";
  toAccountNumber.value = "";
  description.value = "";
  error.value = null;
  emit("close");
};
</script>

<template>
  <div v-if="isOpen" class="modal-overlay animate-fade-in" @click.self="close">
    <div class="modal-card glass-panel">
      <div class="modal-header">
        <h3>{{ title }}</h3>
        <button class="close-btn" @click="close">
          <X size="20" />
        </button>
      </div>

      <form @submit.prevent="handleSubmit">
        <div class="account-info">
          <p class="label">From Account</p>
          <p class="value">{{ accountNumber }}</p>
        </div>

        <div class="form-group" v-if="type === 'TRANSFER'">
          <label>Recipient Account Number</label>
          <input
            v-model="toAccountNumber"
            type="text"
            class="glass-input"
            placeholder="e.g. 5500123456"
            required
          />
        </div>

        <div class="form-group">
          <label>Amount</label>
          <div class="amount-input">
            <span class="currency">Rp</span>
            <input
              v-model="amount"
              type="number"
              class="glass-input"
              placeholder="0"
              min="1"
              required
            />
          </div>
        </div>

        <div class="form-group" v-if="type === 'TRANSFER'">
          <label>Description (Optional)</label>
          <input
            v-model="description"
            type="text"
            class="glass-input"
            placeholder="For lunch..."
          />
        </div>

        <div v-if="error" class="error-message">
          {{ error }}
        </div>

        <button type="submit" class="btn btn-primary" :disabled="loading">
          <Loader2 v-if="loading" class="animate-spin" />
          <span v-else
            >Confirm
            {{
              type === "TRANSFER"
                ? "Transfer"
                : type === "DEPOSIT"
                ? "Deposit"
                : "Withdrawal"
            }}</span
          >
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
  max-width: 450px;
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

.account-info {
  background: rgba(255, 255, 255, 0.05);
  padding: 0.75rem;
  border-radius: 0.5rem;
  margin-bottom: 1rem;
}

.account-info .label {
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

.form-group {
  margin-bottom: 1rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-size: 0.85rem;
}

.amount-input {
  position: relative;
}

.currency {
  position: absolute;
  left: 10px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-text-muted);
}

.amount-input .glass-input {
  padding-left: 2.5rem;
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
