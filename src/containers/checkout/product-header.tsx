import { Clock, Shield, Zap } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { capitalize, formatCurrency } from "@/utils";

interface ProductHeaderProps {
  originalPrice: number;
  currentPrice: number;
  name: string;
  producer: string;
  format: string;
  deliveryTime: string;
}

export function ProductHeader({
  currentPrice,
  originalPrice,
  name,
  producer,
  deliveryTime,
  format,
}: ProductHeaderProps) {
  return (
    <Card className="border shadow-lg dark:shadow-xl">
      <CardContent className="p-6">
        <div className="space-y-4 text-center">
          <div className="from-primary to-primary/80 mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br">
            <Zap className="text-primary-foreground h-8 w-8" />
          </div>

          <div>
            <h1 className="text-foreground mb-2 text-xl font-bold">{name}</h1>
            <p className="text-muted-foreground mb-4 text-sm">por {producer}</p>

            <div className="mb-3 flex items-center justify-center gap-3">
              <span className="text-muted-foreground text-lg line-through">
                {formatCurrency(originalPrice)}
              </span>
              <span className="text-3xl font-bold text-green-600 dark:text-green-400">
                {formatCurrency(currentPrice)}
              </span>
            </div>

            <div className="text-muted-foreground flex items-center justify-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <Shield className="h-4 w-4" />
                <span>{capitalize(format)}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>Acesso {deliveryTime}</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
