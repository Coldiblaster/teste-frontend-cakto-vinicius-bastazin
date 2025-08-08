import Link from "next/link";

import { Button } from "@/components/ui/button";

const NotFoundPage = () => {
  return (
    <div className="bg-background flex min-h-screen flex-col items-center justify-center gap-4">
      <div className="text-center">
        <h1 className="text-foreground text-6xl font-bold">404</h1>
        <h2 className="text-muted-foreground mt-4 text-2xl font-semibold">Página Não Encontrada</h2>
        <p className="text-muted-foreground mt-2 text-lg">
          Desculpe, mas a página que você está procurando não existe.
        </p>
      </div>
      <Button asChild>
        <Link href="/checkout">Voltar para o Início</Link>
      </Button>
    </div>
  );
};

export default NotFoundPage;
