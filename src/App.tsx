// import type React from "react";
// import Button from "./components/Button";
// import Container from "./components/Container";
// import TextCard from "./components/TextCard";
// import { House, Book } from "lucide-react";

import CounterApp from "./components/CounterApp";

function App() {
  // const handleClick = () => {
  //   alert("hello world")
  // }

  // const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
  //   alert("hello world");
  //   console.log(e.currentTarget);
  // };
  return (
    <main>
      {/* <Container className="p-5 space-y-1.5">
        <TextCard
          icon={<House />}
          heading="Text Card One"
          description=" It was popularised in the 1960s with the release of Letraset sheets containing Lorem Ipsum passages, and more recently with desktop publishing software like Aldus PageMaker including versions of Lorem Ipsum."
        />
        <TextCard
          icon={<Book />}
          heading="Text Card Two"
          description="happy birthday"
        />

        <Button variant="outline" onClick={handleClick}>
          Click me
        </Button>
      </Container> */}
      <CounterApp/>
    </main>
  );
}

export default App;
