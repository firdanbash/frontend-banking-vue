import { defineStore } from "pinia";
import api from "../services/api";

export const useAccountStore = defineStore("account", {
  state: () => ({
    accounts: [],
    primaryAccount: null,
    transactions: [],
    loading: false,
    error: null,
    pagination: null,
  }),

  actions: {
    async fetchAccounts() {
      this.loading = true;
      try {
        const response = await api.get("/accounts");
        this.accounts = response.data.data;
        this.primaryAccount =
          this.accounts.find((acc) => acc.is_primary) || this.accounts[0];
      } catch (err) {
        this.error = err.message;
      } finally {
        this.loading = false;
      }
    },

    async fetchTransactions(accountId = null, page = 1) {
      // Don't set global loading here to avoid full page spinner for pagination
      try {
        const params = { page, limit: 10 };
        if (accountId) params.account_id = accountId;

        const response = await api.get("/accounts/transactions", { params });
        this.transactions = response.data.data;
        this.pagination = response.data.pagination;
      } catch (err) {
        console.error("Failed to fetch transactions", err);
      }
    },

    async createAccount(data) {
      try {
        await api.post("/accounts/create", data);
        await this.fetchAccounts();
        return true;
      } catch (err) {
        this.error = err.response?.data?.error || "Failed to create account";
        return false;
      }
    },

    async deposit(data) {
      try {
        // data: { amount, account_id (optional) }
        const payload = { amount: parseInt(data.amount) };
        const config = {
          params: data.account_id ? { account_id: data.account_id } : {},
        };
        await api.post("/accounts/deposit", payload, config);
        await this.refreshData();
        return true;
      } catch (err) {
        throw new Error(err.response?.data?.error || "Deposit failed");
      }
    },

    async withdraw(data) {
      try {
        // data: { amount, account_id (optional) }
        const payload = { amount: parseInt(data.amount) };
        const config = {
          params: data.account_id ? { account_id: data.account_id } : {},
        };
        await api.post("/accounts/withdraw", payload, config);
        await this.refreshData();
        return true;
      } catch (err) {
        throw new Error(err.response?.data?.error || "Withdrawal failed");
      }
    },

    async transfer(data) {
      try {
        // data: { amount, to_account_number, description, from_account_id }
        const payload = {
          amount: parseInt(data.amount),
          to_account_number: data.to_account_number,
          description: data.description,
        };
        const config = {
          params: data.from_account_id
            ? { from_account_id: data.from_account_id }
            : {},
        };

        await api.post("/accounts/transfer", payload, config);
        await this.refreshData();
        return true;
      } catch (err) {
        throw new Error(err.response?.data?.error || "Transfer failed");
      }
    },

    async setPrimaryAccount(accountId) {
      try {
        await api.put(`/accounts/${accountId}/set-primary`);
        await this.refreshData();
        return true;
      } catch (err) {
        throw new Error(
          err.response?.data?.error || "Failed to set primary account"
        );
      }
    },

    async refreshData() {
      await this.fetchAccounts();
      await this.fetchTransactions(this.primaryAccount?.id); // Refresh for primary or current view
    },
  },
});
