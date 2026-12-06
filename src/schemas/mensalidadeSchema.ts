import { isValidCPF } from "@/utils/isValidCPF";
import z from "zod";
import { enderecoDefaultValues, enderecoSchema } from "./enderecoSchema";
import { contatoSchema } from "./contatoSchema";
import { date } from "zod/v3";
import { formatToCurrency, parseCurrencyToNumber } from "@/utils/formatMoeda";

export const mensalidadeFormSchema = z.object({
  alunos: z
  .string(),
  mes: z
  .string(),
  ano: z
  .string(),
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
  valorJuros: z
  .string()
        .refine((val) => {
          return formatToCurrency(val);
        })
        .transform((val) => String(parseCurrencyToNumber(val))),
  vencimento: z
  .date(),
  dataPagamento: z
  .date(),          
});

export type MensalidadeFormSchema = z.infer<typeof mensalidadeFormSchema>;

export const mensalidadeFormDefaultValues: MensalidadeFormSchema = {
  alunos: "",
  mes: "",
  ano: "",
  valorMensal: "",
  valorDesconto: "",
  valorJuros: "",
  vencimento: new Date,
  dataPagamento: new Date,
}
