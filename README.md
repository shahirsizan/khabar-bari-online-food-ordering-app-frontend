# Khabarbari (খাবারবাড়ি)

An online food ordering platform featuring SSLCommerz Payment Gateway, real-time chat and notification system.

---

# 🌐 Demo

- **Live Website:** [https://khabar-bari-frontend.vercel.app](https://khabar-bari-frontend.vercel.app)

---

# 🧩 Features

### Functional Features

- **Pay Online:** Users can pay online through `SSLCommerz`.
- **Download Receipt:** Users can download `order receipts`.
- **Bidirectional communication:** Clients and the restaurant owner can `chat` with each other. `Online status indicator` enabled.
- **Notification:** Real-time `notification` to notify relevant party about important events.
- **Control Panel:** `Control panel` for both the admin and the customers.
- **Audit Logging:** System-wide `audit logging` for admin to keep track of important activities.
- **Search, Filter & Pagination :** For better UX.
- **Password Reset:** Authenticated users can `change` their password. Unauthenticated users can `reset` their forgotten password.

### Non-Functional Features

- **Throttling:** To prevent bot attacks and to protect system resources, `sliding-window rate limiter` is incorporated.
- **Idempotency:** `Idempotency key` header and `atomic MongoDB update` are implemented to ensure during online payments, unintentional double-clicks or webhook-retries never create duplicate orders or charge the customer more than once.
- **Dual-Token Authentication (AT/RT):** For improved security of logged in sessions, `dual-token` authentication consisting of `Access-Tokens` and `Refresh-Tokens` are implemented using JWT.
- **Role-Based Access Control (RBAC):** To manage multi-tier user roles, `RBAC` is implemented.
- **Asynchronous Background Jobs:** To prevent prolonged waiting period for users, heavy backend tasks such as audit-log generation is offloaded to `asynchronous background workers` using Redis and BullMQ so that the `HTTP threads` are not blocked.
- **WebSocket:** To get latest chats and notifications without doing continuous HTTP polling, `Websockets` is utilized.
- **Caching:** To cache `hot data` in order to reduce database read overhead, `Redis` cache is utilized.
- **Valet Key:** While uploading multimedia files, in order to reduce backend server load, direct `frontend-to-cloudinary` upload is implemented by implementing `Valet-Key` pattern with `pre-signed URLs`.

---

# 🛠️ Tech Stack

### Frontend

- **Structure and State Management:** React
- **Styling:** Tailwind CSS
- **Real-Time Communication:** Socket.io-client

### Backend

- **Runtime:** Node.js, Express.js
- **Database:** MongoDB
- **Cache & Message Broker:** Redis
- **Background Worker:** BullMQ
- **Real-Time Communication:** Socket.io

### Deployment & Infrastructure

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas
