import type { PropsWithChildren, ButtonHTMLAttributes } from "react";

export type ButtonVariant = "solid" | "plain" | "outline";

export type ButtonProps = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant;
  }
>;


export type ContainerProps = PropsWithChildren<{
  className?: string;
}>;