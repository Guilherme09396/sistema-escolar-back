import { z } from "zod";

export const responsavelSchema = z.object({
  nome: z.string("Nome é obrigatório").min(3, "Nome deve ter no mínimo 3 caracteres"),
  email: z.email("E-mail obrigatório"),
  telefone: z.string("Telefone obrigatório").min(9, "Min. 9").max(11, "Máx. 11")
})