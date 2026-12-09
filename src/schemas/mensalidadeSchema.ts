import { isValidCPF } from "@/utils/isValidCPF";
import z from "zod";
import { enderecoDefaultValues, enderecoSchema } from "./enderecoSchema";
import { contatoSchema } from "./contatoSchema";
import { date } from "zod/v3";
import { formatToCurrency, parseCurrencyToNumber } from "@/utils/formatMoeda";

export const mensalidadeFormSchema = z
.object({
  alunos: z.string(),
  mes: z.string(),
  ano: z.string(),
  valorMensal: z
    .string()
    .refine((val) => {
      return formatToCurrency(val);
    })
    .transform((val) => String(parseCurrencyToNumber(val))),
  valorDesconto: z
    .string()
    .refine((val) => {
      return formatToCurrency(val);
    })
    .transform((val) => String(parseCurrencyToNumber(val))),
  jurosMora: z
    .string()
    .refine((val) => {
      return formatToCurrency(val);
    })
    .transform((val) => String(parseCurrencyToNumber(val))),
  vencimento: z.date(),
  dataPagamento: z
  .date()
  .optional()
      .refine((val) => val !== undefined && val !== null, {
        message: "Data inicial é obrigatória",
      })      
});

export type MensalidadeFormSchema = z.infer<typeof mensalidadeFormSchema>;

export const mensalidadeFormDefaultValues: MensalidadeFormSchema = {
  alunos: "",
  mes: "",
  ano: "",
  valorMensal: '',
  valorDesconto: '',
  jurosMora: '',
  vencimento: new Date(),
  dataPagamento: new Date(),
};
