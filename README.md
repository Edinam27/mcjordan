# Joedy Shop (Mc Jordan iShop)

A Next.js e-commerce application for selling iPhones and managing installment plans.

## Features
- **Product Catalog**: Browse iPhone series (17, 16, 15, etc.) with filtering.
- **Installment Plans**: Apply for weekly/monthly payment plans.
- **Shopping Cart**: Add items, manage quantities, and checkout.
- **Admin Dashboard**: View product and application stats.
- **Paystack Integration**: (Simulated) payment processing.

## Tech Stack
- **Framework**: Next.js 16 (App Router)
- **Database**: SQLite (via Prisma ORM)
- **Styling**: Tailwind CSS v4
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Icons**: Lucide React

## Getting Started

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Database Setup**
    ```bash
    npx prisma generate
    npx prisma db push
    # Optional: Seed data
    npx tsx prisma/seed.ts
    ```

3.  **Run Development Server**
    ```bash
    npm run dev
    ```

4.  **Open Browser**
    Visit [http://localhost:3000](http://localhost:3000).
