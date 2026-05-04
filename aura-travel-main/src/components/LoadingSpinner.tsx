import { Loader2 } from "lucide-react";

const LoadingSpinner = ({ text = "Loading..." }: { text?: string }) => (
  <div className="flex flex-col items-center justify-center py-20 gap-3">
    <Loader2 className="h-8 w-8 text-primary animate-spin" />
    <p className="text-muted-foreground text-sm">{text}</p>
  </div>
);

export default LoadingSpinner;
