import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime focus-visible:ring-offset-2 focus-visible:ring-offset-midnight disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 relative overflow-hidden",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        primary: "bg-gradient-lime text-midnight hover:shadow-glow-hover transform hover:scale-[1.02] hover:-translate-y-0.5",
        secondary: "border-2 border-lime/30 text-lime hover:bg-lime/10 hover:border-lime/50 hover:shadow-glow",
        royal: "bg-gradient-royal text-white hover:shadow-royal-glow transform hover:scale-[1.02]",
        outline: "border-2 border-lime/30 text-lime hover:bg-lime/10 hover:border-lime/50",
        ghost: "text-lime hover:bg-lime/10 hover:text-lime",
        magnetic: "bg-gradient-lime text-midnight hover:shadow-glow-hover magnetic-button",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        link: "text-lime underline-offset-4 hover:underline",
      },
      size: {
        default: "h-12 px-6 py-3 text-sm",
        sm: "h-10 px-4 py-2 text-sm",
        lg: "h-14 px-8 py-4 text-base",
        icon: "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
