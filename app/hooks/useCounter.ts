import { useState } from "react";

export function useCounter() {
  const [count, setCount] = useState(0);
  const [autoCountInterval, setAutoCountInterval] = useState<NodeJS.Timeout | null>(null);

  const increment = () => setCount((curr) => curr + 1);
  const decrement = () => setCount((curr) => curr > 0 ? curr - 1 : 0);
  const startAutoCount = () => {
    if (!autoCountInterval) {
      const interval = setInterval(() => {
        setCount((curr) => curr + 1);
      }, 1000);
      setAutoCountInterval(interval);
    }
  };

  const stopAutoCount = () => {
    if (autoCountInterval) {
      clearInterval(autoCountInterval);
      setAutoCountInterval(null);
    }
  };

  return { count, increment, decrement, setCount, autoCountInterval, startAutoCount, stopAutoCount };
}