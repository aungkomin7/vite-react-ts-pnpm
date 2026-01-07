import { useState, useCallback } from "react";
import type { FC } from "react";

import Container from "./Container";
import Button from "./Button";

const CounterApp: FC = () => {
  const [count, setCount] = useState<number>(0);

  const handleIncrease = useCallback((): void => {
    setCount((prev: number) => prev + 1);
  }, []);

  const handleDecrease = useCallback((): void => {
    setCount((prev: number) => Math.max(0, prev - 1));
  }, []);

  return (
    <Container className="flex items-center gap-4">
      <Button
        type="button"
        variant="outline"
        onClick={handleDecrease}
        disabled={count === 0}
      >
        Decrease
      </Button>

      <h1 className="text-3xl font-bold">{count}</h1>

      <Button type="button" variant="solid" onClick={handleIncrease}>
        Increase
      </Button>
    </Container>
  );
};

export default CounterApp;
