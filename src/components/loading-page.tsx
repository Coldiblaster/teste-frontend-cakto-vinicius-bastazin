import { Loader2 } from "lucide-react";

export function LoadingPage() {
  return (
    <div
      className={`bg-background/80 absolute inset-0 z-10 flex items-center justify-center rounded-lg backdrop-blur-sm`}
    >
      <div className="text-muted-foreground flex items-center gap-3">
        <Loader2 className="h-5 w-5 animate-spin" />
        <span className="text-sm font-medium">"Carregando..."</span>
      </div>
    </div>
  );
}
