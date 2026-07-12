import { type ComponentProps } from "react";

import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { cn } from "@/lib/utils";

type SaveChangesButtonProps = ComponentProps<typeof Button> & {
  isLoading?: boolean;
  loadingText?: string;
};

function SaveChangesButton({
  isLoading = false,
  loadingText = "Saving changes",
  children,
  disabled,
  className,
  ...props
}: SaveChangesButtonProps) {
  return (
    <Button
      type="submit"
      disabled={disabled || isLoading}
      aria-busy={isLoading}
      className={cn(className)}
      {...props}
    >
      {isLoading ? (
        <span className="inline-flex items-center gap-2">
          <Spinner className="size-4" label={loadingText} />
          <span>{loadingText}</span>
        </span>
      ) : (
        children
      )}
    </Button>
  );
}

export { SaveChangesButton };
