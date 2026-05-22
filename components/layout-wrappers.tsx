import * as React from "react";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  as?: React.ElementType;
  space?: "none" | "sm" | "md" | "lg";
}

export const Section = React.forwardRef<HTMLElement, SectionProps>(
  ({ className = "", as: Component = "section", space = "md", ...props }, ref) => {
    const spaceClass = {
      none: "",
      sm: "section-space-sm",
      md: "section-space",
      lg: "section-space-lg",
    }[space];

    return (
      <Component
        ref={ref}
        className={`layout-shell relative z-10 ${spaceClass} ${className}`.trim()}
        {...props}
      />
    );
  }
);
Section.displayName = "Section";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: "default" | "wide";
}

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ className = "", size = "default", ...props }, ref) => {
    const sizeClass = size === "wide" ? "layout-container-wide" : "layout-container";

    return (
      <div
        ref={ref}
        className={`${sizeClass} ${className}`.trim()}
        {...props}
      />
    );
  }
);
Container.displayName = "Container";

export interface StackProps extends React.HTMLAttributes<HTMLDivElement> {
  gap?: "none" | "sm" | "md" | "lg";
}

export const Stack = React.forwardRef<HTMLDivElement, StackProps>(
  ({ className = "", gap = "md", ...props }, ref) => {
    const gapClass = {
      none: "flex flex-col",
      sm: "stack-gap-sm",
      md: "stack-gap",
      lg: "stack-gap-lg",
    }[gap];

    return (
      <div
        ref={ref}
        className={`${gapClass} ${className}`.trim()}
        {...props}
      />
    );
  }
);
Stack.displayName = "Stack";
