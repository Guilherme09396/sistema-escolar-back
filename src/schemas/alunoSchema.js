import { z } from "zod";

export const alunoSchema = z.object({
  nome: z.string("Nome é obrigatório").min(3, "Nome deve ter no mínimo 3 caracteres"),
  dataNascimento: z.string("Data de Nascimento é obrigatório"),
  responsavelId: z.string("Responsável Id obrigatório")
})