# Shopp Catalog

A modern shopping catalog application built with Next.js, TypeScript, TanStack Query, and Redux Persist.

---

## Technologies Used

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Redux Toolkit + Redux Persist**
- **TanStack Query (React Query)**
- **Framer Motion**
- **Lucide React**
- **Fake Store API**

---

## Installation Steps

1. Clone the repository
```bash
git clone https://github.com/KhairunnisaIsma/shopping-catalog.git
cd shopping-catalog
```

2. Install dependencies
```bash
npm install
```

3. Run the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Handling Hydration Issues (Cart Persistence)

When implementing cart persistence in Next.js App Router, hydration mismatch is a common issue because `localStorage` is only available on the client side.

### Solution Implemented:

1. **Create the Redux store only on the client**
```tsx
const [store] = useState(() => makeStore());
```

2. **Use PersistGate from redux-persist**
```tsx
<PersistGate loading={null} persistor={persistor}>
  {children}
</PersistGate>
```
This ensures the cart state is only rehydrated after the component has mounted on the client.

3. **Initialize the persistor inside `useEffect`**
This prevents accessing browser APIs (like `localStorage`) during server-side rendering.

4. **Clear separation of Server and Client Components**
- Interactive components (Navbar, CartDrawer, ProductCard, AddToCartButton) are marked as Client Components (`"use client"`).
- Data fetching and static pages remain as Server Components where possible.

This approach successfully avoids hydration mismatches while keeping the cart persistent across page reloads.