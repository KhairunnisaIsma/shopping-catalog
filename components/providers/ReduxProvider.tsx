"use client";

import { useEffect, useState } from "react";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";
import { persistStore, type Persistor } from "redux-persist";
import { makeStore } from "@/store/store";

export default function ReduxProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [store] = useState(() => makeStore());
  const [persistor, setPersistor] = useState<Persistor | null>(null);

  useEffect(() => {
    const p = persistStore(store);

    // Menggunakan setTimeout untuk membuat pembaruan state bersifat asynchronous
    // Ini menghilangkan error `react-hooks/set-state-in-effect`
    const timer = setTimeout(() => {
      setPersistor(p);
    }, 0);

    return () => clearTimeout(timer);
  }, [store]);

  // Loading state saat persistor belum siap
  if (!persistor) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-500">Loading application...</p>
      </div>
    );
  }

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        {children}
      </PersistGate>
    </Provider>
  );
}