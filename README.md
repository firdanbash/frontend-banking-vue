# 🏦 Banking Application Frontend

A modern, responsive, and secure web interface for the Banking Ledger Service. Built with **Vue 3** and **Vite**, featuring a premium "Glassmorphism" UI design.

## ✨ Features

- **🔐 Authentication**: Secure User Registration and Login using JWT.
- **📊 Dashboard Overview**: Real-time view of total balance and active accounts.
- **💳 Account Management**:
  - View multiple accounts (Savings, Giro, Deposit).
  - Create new accounts (up to 5 per user).
  - **Set Primary Account** functionality.
- **💸 Transactions**:
  - **Deposit**: Add funds to your accounts.
  - **Withdraw**: Cash out from your accounts.
  - **Transfer**: Send money to other users instantly.
- **📝 History & Details**:
  - Comprehensive transaction history log.
  - Detailed transaction modal showing sender/receiver usernames and timestamps.
- **🎨 Modern UI**:
  - Fully responsive design.
  - Glassmorphism aesthetic with blurred backdrops and gradients.
  - Smooth animations and transitions.
  - Interactive icons using `lucide-vue-next`.

## 🛠️ Technology Stack

- **Framework**: [Vue.js 3](https://vuejs.org/) (Composition API & Script Setup)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **State Management**: [Pinia](https://pinia.vuejs.org/)
- **Routing**: [Vue Router](https://router.vuejs.org/)
- **HTTP Client**: [Axios](https://axios-http.com/)
- **Icons**: [Lucide Vue Next](https://lucide.dev/)
- **Styling**: Vanilla CSS (Custom design system, Variables, Flexbox/Grid)

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or higher)
- Backend Service running on `http://localhost:9000` (See [Banking Ledger Service](../banking-ledger-service/README.md))

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/firdanbash/frontend-banking-vue.git
   cd frontend-banking-vue
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Run the development server:

   ```bash
   npm run dev
   ```

4. Open your browser at `http://localhost:5173`.

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── CreateAccountModal.vue
│   ├── TransactionModal.vue
│   └── TransactionDetailModal.vue
├── stores/              # Pinia state stores
│   ├── auth.js          # Authentication state
│   └── account.js       # Banking data state
├── views/               # Page views
│   ├── LoginView.vue
│   ├── RegisterView.vue
│   └── DashboardView.vue
├── router/              # Route definitions
├── api.js               # Axios instance configuration
├── style.css            # Global styles and variables
├── App.vue              # Root component
└── main.js              # Application entry point
```

## 🔒 Security

- **JWT Storage**: Tokens are securely stored in `localStorage` for session persistence.
- **Protected Routes**: Navigation guards ensure only authenticated users access the dashboard.
- **Error Handling**: Graceful handling of API errors and edge cases.

## 🤝 Contributing

1. Fork the repository.
2. Create your feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

Made with ❤️ by [Firdan](https://github.com/firdanbash)
