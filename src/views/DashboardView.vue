<script setup>
import { onMounted, ref, computed } from "vue";
import { useAuthStore } from "../stores/auth";
import { useAccountStore } from "../stores/account";
import { useRouter } from "vue-router";
import {
  LogOut,
  Wallet,
  ArrowUpRight,
  ArrowDownLeft,
  RefreshCw,
  Plus,
  CreditCard,
  Landmark,
  History,
  Search,
} from "lucide-vue-next";
import { format } from "date-fns";
import TransactionModal from "../components/TransactionModal.vue";
import CreateAccountModal from "../components/CreateAccountModal.vue";
import TransactionDetailModal from "../components/TransactionDetailModal.vue";

const authStore = useAuthStore();
const accountStore = useAccountStore();
const router = useRouter();

const showTransactionModal = ref(false);
const showCreateAccountModal = ref(false);
const showDetailModal = ref(false);
const selectedTransaction = ref(null);
const transactionType = ref("");
const selectedAccountId = ref(null);

const user = computed(() => authStore.user);
const accounts = computed(() => accountStore.accounts);
const transactions = computed(() => accountStore.transactions);
// Primary account is prioritized
const primaryAccount = computed(() => accountStore.primaryAccount);

const greeting = computed(() => {
  const hour = new Date().getHours();
  if (hour < 12) return "Good Morning";
  if (hour < 18) return "Good Afternoon";
  return "Good Evening";
});

onMounted(async () => {
  await accountStore.fetchAccounts();
  if (primaryAccount.value) {
    await accountStore.fetchTransactions(primaryAccount.value.id);
  }
});

const handleLogout = () => {
  authStore.logout();
  router.push("/login");
};

const formatCurrency = (amount) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
  }).format(amount);
};

const formatDate = (dateString) => {
  return format(new Date(dateString), "dd MMM yyyy, HH:mm");
};

const openTransaction = (type, accountId) => {
  transactionType.value = type;
  selectedAccountId.value = accountId;
  showTransactionModal.value = true;
};

const openDetail = (tx) => {
  selectedTransaction.value = tx;
  showDetailModal.value = true;
};

const handleSetPrimary = async (accountId) => {
  try {
    await accountStore.setPrimaryAccount(accountId);
    // Optionally show success toast
  } catch (error) {
    console.error("Failed to set primary account", error);
  }
};

const handleTransactionSuccess = async () => {
  // Refresh data handled in store, but maybe show toast
};

const getAccountIcon = (type) => {
  if (type === "GIRO") return Landmark;
  return Wallet;
};
</script>

<template>
  <div class="dashboard-layout">
    <!-- Navbar -->
    <nav class="navbar glass-panel">
      <div class="nav-brand">
        <h1>Banking App</h1>
      </div>
      <div class="nav-user">
        <div class="greeting-container">
          <span class="greeting-text">{{ greeting }},</span>
          <span class="user-name">{{ user?.full_name }}</span>
        </div>
        <button class="logout-btn" @click="handleLogout" title="Logout">
          <LogOut size="20" />
        </button>
      </div>
    </nav>

    <main class="main-content">
      <!-- Accounts Section -->
      <section class="accounts-section animate-fade-in">
        <div class="section-header">
          <h2>Your Accounts</h2>
          <button
            class="btn-sm btn-secondary"
            @click="showCreateAccountModal = true"
          >
            <Plus size="16" /> New Account
          </button>
        </div>

        <div class="accounts-grid">
          <div v-if="accountStore.loading" class="loading-state">
            Loading accounts...
          </div>

          <div
            v-else
            v-for="acc in accounts"
            :key="acc.account_number"
            class="account-card glass-panel"
            :class="{ 'primary-account': acc.is_primary }"
          >
            <div class="card-header">
              <component
                :is="getAccountIcon(acc.account_type)"
                size="24"
                class="card-icon"
              />
              <span class="account-type">{{ acc.account_type }}</span>
              <span v-if="acc.is_primary" class="badge">Primary</span>
            </div>
            <div class="card-balance">
              <small>Balance</small>
              <h3>{{ formatCurrency(acc.balance) }}</h3>
            </div>
            <div class="card-footer">
              <p class="account-number">{{ acc.account_number }}</p>
              <div class="card-actions">
                <button
                  @click="openTransaction('DEPOSIT', acc.id)"
                  title="Deposit"
                >
                  <ArrowDownLeft size="18" />
                </button>
                <button
                  @click="openTransaction('WITHDRAWAL', acc.id)"
                  title="Withdraw"
                >
                  <ArrowUpRight size="18" />
                </button>
                <button
                  @click="openTransaction('TRANSFER', acc.id)"
                  title="Transfer"
                >
                  <RefreshCw size="18" />
                </button>
              </div>
            </div>
            <button
              v-if="!acc.is_primary"
              class="btn-xs btn-outline-primary set-primary-btn"
              @click="handleSetPrimary(acc.id)"
              title="Set as Primary"
            >
              Make Primary
            </button>
          </div>
        </div>
      </section>

      <!-- Transaction History -->
      <section
        class="history-section animate-fade-in"
        style="animation-delay: 0.1s"
      >
        <div class="section-header">
          <h2>Recent Transactions</h2>
        </div>

        <div class="transactions-panel glass-panel">
          <div v-if="transactions.length === 0" class="empty-state">
            No transactions found.
          </div>
          <table v-else class="transactions-table">
            <thead>
              <tr>
                <th>Type</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="tx in transactions"
                :key="tx.id"
                @click="openDetail(tx)"
                class="transaction-row"
              >
                <td>
                  <span class="tx-type" :class="tx.type.toLowerCase()">
                    {{ tx.type }}
                  </span>
                </td>
                <td>{{ tx.description }}</td>
                <td
                  :class="{
                    'text-success': tx.type === 'DEPOSIT',
                    'text-danger':
                      tx.type === 'WITHDRAWAL' || tx.type === 'TRANSFER',
                  }"
                >
                  {{ tx.type === "DEPOSIT" ? "+" : "-" }}
                  {{ formatCurrency(tx.amount) }}
                </td>
                <td>{{ formatDate(tx.created_at) }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>

    <TransactionModal
      v-if="showTransactionModal"
      :is-open="showTransactionModal"
      :type="transactionType"
      :accountId="selectedAccountId"
      :accountNumber="
        accounts.find((a) => a.id === selectedAccountId)?.account_number
      "
      @close="showTransactionModal = false"
      @success="handleTransactionSuccess"
    />

    <CreateAccountModal
      v-if="showCreateAccountModal"
      :is-open="showCreateAccountModal"
      @close="showCreateAccountModal = false"
      @success="handleTransactionSuccess"
    />

    <TransactionDetailModal
      v-if="showDetailModal"
      :is-open="showDetailModal"
      :transaction="selectedTransaction"
      @close="showDetailModal = false"
    />
  </div>
</template>

<style scoped>
.dashboard-layout {
  min-height: 100vh;
  padding-bottom: 2rem;
}

.navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  margin-bottom: 2rem;
  position: sticky;
  top: 0;
  z-index: 100;
  border-radius: 0 0 1rem 1rem;
}

.nav-brand h1 {
  font-size: 1.5rem;
  margin: 0;
  background: linear-gradient(to right, #3b82f6, #06b6d4);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.nav-user {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.logout-btn {
  background: transparent;
  border: none;
  color: var(--color-danger);
  cursor: pointer;
  padding: 0.5rem;
  border-radius: 0.5rem;
  transition: background 0.2s;
}

.logout-btn:hover {
  background: rgba(239, 68, 68, 0.1);
}

.main-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.btn-sm {
  padding: 0.5rem 1rem;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  gap: 0.25rem;
  border-radius: 0.5rem;
  cursor: pointer;
  border: 1px solid var(--color-border);
  background: rgba(255, 255, 255, 0.05);
  color: var(--color-text-main);
}

.accounts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-bottom: 3rem;
}

.account-card {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  position: relative;
  overflow: hidden;
  transition: transform 0.3s;
}

.account-card:hover {
  transform: translateY(-5px);
}

.account-card.primary-account::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 4px;
  height: 100%;
  background: var(--color-primary);
}

.card-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--color-text-muted);
}

.badge {
  margin-left: auto;
  background: var(--color-primary-glow);
  color: var(--color-primary);
  padding: 0.25rem 0.5rem;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 600;
}

.card-balance h3 {
  font-size: 1.75rem;
  margin: 0;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-top: auto;
  position: relative; /* Context for absolute positioning if needed, or just flex flow */
  flex-wrap: wrap;
  gap: 0.5rem;
}

.set-primary-btn {
  width: 100%;
  margin-top: 1rem;
  padding: 0.5rem;
  font-size: 0.75rem;
  border-radius: 0.5rem;
  background: rgba(59, 130, 246, 0.1);
  color: #60a5fa;
  border: 1px solid rgba(59, 130, 246, 0.2);
  cursor: pointer;
  transition: all 0.2s;
}

.set-primary-btn:hover {
  background: rgba(59, 130, 246, 0.2);
}

.account-number {
  font-family: monospace;
  color: var(--color-text-muted);
}

.card-actions {
  display: flex;
  gap: 0.5rem;
}

.card-actions button {
  background: rgba(255, 255, 255, 0.1);
  border: none;
  color: var(--color-text-main);
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.2s;
}

.card-actions button:hover {
  background: var(--color-primary);
  color: white;
}

/* Transactions Table */
.transactions-panel {
  padding: 1rem;
  overflow-x: auto;
}

.transactions-table {
  width: 100%;
  border-collapse: collapse;
}

.transactions-table th,
.transactions-table td {
  padding: 1rem;
  text-align: left;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
}

.transactions-table th {
  color: var(--color-text-muted);
  font-weight: 500;
  font-size: 0.9rem;
}

.tx-type {
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 600;
}

.tx-type.deposit {
  background: rgba(16, 185, 129, 0.2);
  color: #34d399;
}
.tx-type.withdrawal {
  background: rgba(239, 68, 68, 0.2);
  color: #f87171;
}
.tx-type.transfer {
  background: rgba(59, 130, 246, 0.2);
  color: #60a5fa;
}

.text-success {
  color: #34d399;
}
.text-danger {
  color: #f87171;
}

.greeting-container {
  text-align: right;
  margin-right: 1rem;
}

.greeting-text {
  display: block;
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

.user-name {
  font-weight: 600;
  color: var(--color-text-main);
  font-size: 1rem;
}

.transaction-row {
  cursor: pointer;
  transition: background-color 0.2s;
}

.transaction-row:hover {
  background-color: rgba(255, 255, 255, 0.05);
}

.empty-state {
  text-align: center;
  padding: 3rem;
  color: var(--color-text-muted);
  font-style: italic;
}
</style>
