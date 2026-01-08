import type { FC } from "react";
import type { ContainerProps } from "../types/PropsTypes";



const Container: FC<ContainerProps> = ({ children, className = "" }) => {
  return (
    <div className={`container mx-auto ${className}`}>
      {children}
    </div>
  );
};

export default Container;
