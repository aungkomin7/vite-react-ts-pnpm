import { useState, useEffect } from "react";
import Container from "./Container";
import Button from "./Button";

const CounterApp = () => {
  const [count, setCount] = useState<number>(0);
  const [animate, setAnimate] = useState<boolean>(false);

  const handleIncrease = () => {
    setCount((prev) => prev + 1);
  };

  const handleDecrease = () => {
    setCount((prev) => Math.max(0, prev - 1));
  };

  useEffect(() => {
    setAnimate(true);

    const timer = setTimeout(() => {
      setAnimate(false);
    }, 150);

    return () => clearTimeout(timer);
  }, [count]);

  return (
    <Container className="flex items-center gap-4">
      <Button onClick={handleDecrease} disabled={count === 0}>
        Decrease
      </Button>

      <h1
        className={`text-3xl font-bold transition-all duration-150 ease-out
          ${animate ? "scale-110 opacity-70" : "scale-100 opacity-100"}
        `}
      >
        {count}
      </h1>

      <Button onClick={handleIncrease}>Increase</Button>
    </Container>
  );
};

export default CounterApp;
