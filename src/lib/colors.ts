import { BadgeColor } from "@/components/ui/badge/Badge";

export const colors: Record<"BAIXA" | "MÉDIA" | "ALTA" | "PENDENTE" | "ATRASADA" | "CONCLUÍDA", BadgeColor> = {
    BAIXA: "success",     // verde, por exemplo
    MÉDIA: "warning",     // amarelo
    ALTA: "error",
    ATRASADA: "error",
    PENDENTE: "warning",
    CONCLUÍDA: 'success'
  }