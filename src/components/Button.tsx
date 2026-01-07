import type { FC, PropsWithChildren, ButtonHTMLAttributes } from "react";

type ButtonVariant = "solid" | "plain" | "outline";

type ButtonProps = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: ButtonVariant;
  }
>;

const Button: FC<ButtonProps> = ({
  children,
  className = "",
  variant = "solid",
  ...props
}) => {
  const baseStyles = "px-4 py-2 rounded transition";

  const variantStyles: Record<ButtonVariant, string> = {
    solid: "bg-blue-600 text-white hover:bg-blue-700",
    plain: "bg-transparent text-blue-600",
    outline: "border border-blue-600 text-blue-600",
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
