<script setup>
import {
  X,
  ArrowUpRight,
  ArrowDownLeft,
  RefreshCw,
  Calendar,
  FileText,
  CreditCard,
} from "lucide-vue-next";
import { format } from "date-fns";

const props = defineProps({
  isOpen: Boolean,
  transaction: Object,
});

const emit = defineEmits(["close"]);

const formatDate = (dateString) => {
  if (!dateString) return "-";
  return format(new Date(dateString), "dd MMMM yyyy, HH:mm");
};

const formatCurrency = (amount) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
  }).format(amount);
};

const getIcon = (type) => {
  switch (type) {
    case "DEPOSIT":
      return ArrowDownLeft;
    case "WITHDRAWAL":
      return ArrowUpRight;
    case "TRANSFER":
      return RefreshCw;
    default:
      return FileText;
  }
};

const getTypeColor = (type) => {
  switch (type) {
    case "DEPOSIT":
      return "text-success";
    case "WITHDRAWAL":
      return "text-danger";
    case "TRANSFER":
      return "text-info";
    default:
      return "text-muted";
  }
};
</script>

<template>
  <div v-if="isOpen" class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-content glass-panel animate-scale-in">
      <div class="modal-header">
        <h3>Transaction Details</h3>
        <button class="close-btn" @click="$emit('close')">
          <X size="20" />
        </button>
      </div>

      <div class="modal-body" v-if="transaction">
        <!-- Amount Header -->
        <div class="amount-header">
          <div class="icon-wrapper" :class="getTypeColor(transaction.type)">
            <component :is="getIcon(transaction.type)" size="32" />
          </div>
          <span class="transaction-type">{{ transaction.type }}</span>
          <h2 :class="getTypeColor(transaction.type)">
            {{ transaction.type === "DEPOSIT" ? "+" : "-" }}
            {{ formatCurrency(transaction.amount) }}
          </h2>
        </div>

        <!-- Details Grid -->
        <div class="details-grid">
          <div class="detail-item">
            <div class="detail-label">
              <Calendar size="16" />
              <span>Date & Time</span>
            </div>
            <p>{{ formatDate(transaction.created_at) }}</p>
          </div>

          <div class="detail-item">
            <div class="detail-label">
              <FileText size="16" />
              <span>Description</span>
            </div>
            <p>{{ transaction.description || "No description provided" }}</p>
          </div>

          <div class="detail-item">
            <div class="detail-label">
              <CreditCard size="16" />
              <span>Transaction ID</span>
            </div>
            <p class="monospace">#{{ transaction.id }}</p>
          </div>

          <div class="detail-item" v-if="transaction.from_account_id">
            <div class="detail-label">
              <span>From</span>
            </div>
            <p class="data-value">
              {{ transaction.from_username || "Unknown" }}
              <small class="text-muted"
                >({{ transaction.from_account_id }})</small
              >
            </p>
          </div>
          <div class="detail-item" v-if="transaction.to_account_id">
            <div class="detail-label">
              <span>To</span>
            </div>
            <p class="data-value">
              {{ transaction.to_username || "Unknown" }}
              <small class="text-muted"
                >({{ transaction.to_account_id }})</small
              >
            </p>
          </div>
        </div>
      </div>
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
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 1rem;
}

.modal-content {
  width: 100%;
  max-width: 450px;
  background: rgba(20, 20, 30, 0.95); /* Darker context for modal */
  padding: 0;
  overflow: hidden;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
}

.modal-header {
  padding: 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.modal-header h3 {
  margin: 0;
  font-size: 1.25rem;
}

.close-btn {
  background: transparent;
  border: none;
  color: var(--color-text-muted);
  cursor: pointer;
  padding: 0.5rem;
  transition: color 0.2s;
}

.close-btn:hover {
  color: var(--color-text-main);
}

.modal-body {
  padding: 2rem 1.5rem;
}

.amount-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 2rem;
  text-align: center;
}

.icon-wrapper {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.05);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1rem;
}

.icon-wrapper.text-success {
  background: rgba(16, 185, 129, 0.1);
  color: #34d399;
}
.icon-wrapper.text-danger {
  background: rgba(239, 68, 68, 0.1);
  color: #f87171;
}
.icon-wrapper.text-info {
  background: rgba(59, 130, 246, 0.1);
  color: #60a5fa;
}

.transaction-type {
  font-size: 0.875rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-text-muted);
  margin-bottom: 0.5rem;
}

.amount-header h2 {
  font-size: 2rem;
  margin: 0;
  font-weight: 700;
}

.text-success {
  color: #34d399;
}
.text-danger {
  color: #f87171;
}
.text-info {
  color: #60a5fa;
}
.text-muted {
  color: var(--color-text-muted);
}

.details-grid {
  display: grid;
  gap: 1.5rem;
  background: rgba(255, 255, 255, 0.02);
  padding: 1.5rem;
  border-radius: 1rem;
}

.detail-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.detail-label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-text-muted);
  font-size: 0.875rem;
}

.detail-item p {
  margin: 0;
  font-size: 1rem;
  color: var(--color-text-main);
}

.data-value {
  margin: 0;
  font-size: 1rem;
  color: var(--color-text-main);
  font-weight: 500;
}

.text-muted {
  color: var(--color-text-muted);
  font-size: 0.85em;
  font-family: monospace;
}

/* Animations */
.animate-scale-in {
  animation: scaleIn 0.2s ease-out;
}

@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
