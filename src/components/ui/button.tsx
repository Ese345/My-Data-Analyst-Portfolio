import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}


const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    // Ripple effect state
    const [ripples, setRipples] = React.useState<{x: number, y: number, key: number}[]>([]);
    const rippleTimeout = React.useRef<any>(null);

    const handleClick = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
      if (props.onClick) props.onClick(e);
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setRipples((prev) => [...prev, { x, y, key: Date.now() }]);
      clearTimeout(rippleTimeout.current);
      rippleTimeout.current = setTimeout(() => setRipples([]), 600);
    };

    // Magnetic hover and 3D tilt
    const btnRef = React.useRef<HTMLButtonElement>(null);
    const [tilt, setTilt] = React.useState({ x: 0, y: 0 });

    const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
      const rect = btnRef.current?.getBoundingClientRect();
      if (!rect) return;
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      setTilt({ x, y });
    };
    const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

    return (
      <Comp
        ref={(node) => {
          if (!asChild && node) btnRef.current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) (ref as React.MutableRefObject<HTMLButtonElement | null>).current = node;
        }}
        className={cn(
          buttonVariants({ variant, size, className }),
          "relative overflow-hidden group active:scale-95 transition-transform duration-100",
          "before:absolute before:inset-0 before:rounded-[inherit] before:pointer-events-none before:opacity-0 before:transition before:duration-300 before:group-hover:opacity-100 before:blur-md before:bg-[radial-gradient(circle,rgba(34,211,238,0.18)_0%,rgba(168,85,247,0.12)_100%)]"
        )}
        style={{
          transform: `perspective(600px) rotateX(${tilt.y * 8}deg) rotateY(${-tilt.x * 8}deg) scale3d(1.03,1.03,1)`,
          transition: 'transform 0.18s cubic-bezier(.22,1,.36,1)',
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        {...props}
        onClick={handleClick}
      >
        {props.children}
        {/* Ripple effect */}
        <span className="absolute left-0 top-0 w-full h-full pointer-events-none">
          {ripples.map((r) => (
            <span
              key={r.key}
              className="absolute rounded-full bg-cyan-400/30 animate-ripple"
              style={{
                left: r.x - 24,
                top: r.y - 24,
                width: 48,
                height: 48,
                pointerEvents: 'none',
              }}
            />
          ))}
        </span>
      </Comp>
    );
  }
);

Button.displayName = "Button";

export { Button, buttonVariants };
