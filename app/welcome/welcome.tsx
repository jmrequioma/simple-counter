import { useState } from "react";
import { Button } from "../components/Button";
import { useCounter } from "../hooks/useCounter";

export function Welcome() {

  const { count, increment, decrement, setCount, autoCountInterval, startAutoCount, stopAutoCount } = useCounter();

  return (
    <main className="flex items-center justify-center pt-16 pb-4">
      <div className="flex flex-col items-center gap-4">
        <h1 className="text-4xl font-bold">Simple counter app</h1>
        <p className="text-2xl" >Count: {count}</p>
        <div className="flex gap-4">
          <Button color="red" onClick={decrement}>Decrement</Button>
          <Button color="green" onClick={() => setCount(0)}>Reset</Button>
          <Button onClick={increment}>Increment</Button>
        </div>
        <div>
          <Button color="yellow" onClick={() => {
            if (autoCountInterval) {
              stopAutoCount();
            } else {
              startAutoCount();
            }
          }}>{autoCountInterval ? "Stop auto count" : "Start auto count"}</Button>
        </div>
      </div>
    </main>
  );
}
