# Banking Application Frontend

A web interface for the Banking Ledger Service, built with Vue 3 and Vite.

## Dependencies

This frontend application requires the backend service to be running. Please ensure you have set up and started the backend repository:

**Backend Repository:** [https://github.com/firdanbash/banking-ledger-service](https://github.com/firdanbash/banking-ledger-service.git)

## Features

- **Authentication**: JWT-based login and registration.
- **Dashboard**: Account overview and balance display.
- **Account Operations**:
  - Create multiple accounts (Savings, Giro, Deposit).
  - Set primary account.
  - View account details.
- **Transactions**:
  - Deposit, Withdraw, and Transfer functionality.
  - Transaction history with details.

## Technology Stack

- **Vue.js 3**
- **Vite**
- **Pinia** (State Management)
- **Axios** (API Client)
- **Vanilla CSS**

## Getting Started

1. **Setup Backend**
   Clone and run the backend service first. Refer to the [backend repository](https://github.com/firdanbash/banking-ledger-service.git) for instructions.

2. **Clone Frontend**

   ```bash
   git clone https://github.com/firdanbash/frontend-banking-vue.git
   cd frontend-banking-vue
   ```

3. **Install Dependencies**

   ```bash
   npm install
   ```

4. **Run Development Server**

   ```bash
   npm run dev
   ```

5. **Access Application**
   Open `http://localhost:5173` in your browser.

## Project Structure

- `src/views`: Application pages (Login, Dashboard, etc.)
- `src/components`: Reusable UI components.
- `src/stores`: Pinia state management modules.
- `src/api.js`: Axios configuration.

## License

This project is open source.
