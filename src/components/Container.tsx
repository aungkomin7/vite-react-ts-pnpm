import type { FC, PropsWithChildren } from "react";

type ContainerProps = PropsWithChildren<{
  className?: string;
}>;

const Container: FC<ContainerProps> = ({ children, className = "" }) => {
  return (
    <div className={`container mx-auto ${className}`}>
      {children}
    </div>
  );
};

export default Container;
