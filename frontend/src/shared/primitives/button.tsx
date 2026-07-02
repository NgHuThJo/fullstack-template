import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import styles from "./button.module.css";
import { cn } from "#frontend/shared/utils/cn";

const buttonVariants = cva(styles.button, {
  variants: {
    variant: {
      abort: styles.abort,
      default: styles["default-variant"],
      destructive: styles.destructive,
      ghost: styles.ghost,
      icon: styles.icon,
      link: styles.link,
    },
    size: {
      default: styles["default-size"],
      small: styles.small,
      large: styles.large,
      icon: styles.icon,
    },
    intent: {
      default: null,
      success: styles.success,
      error: styles.error,
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
    intent: "default",
  },
  compoundVariants: [],
});

export function Button({
  className,
  variant,
  size,
  intent,
  type = "button",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      type={type}
      className={cn(buttonVariants({ variant, size, intent, className }))}
      {...props}
    />
  );
}
