import FormComponent from "@/components/FormComponent";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import TextFieldMask from "@/components/TextFieldMask";
import { Controller } from "react-hook-form";
import DatePickerField from "@/components/DatePickerField";
import EnderecoForm from "@/layout/componets/EnderecoForm";
import ContatosForm from "@/layout/componets/ContatosForm";
import { useMensalidadeForm } from "./useFormMensalidade";
import { formatToCurrency } from "@/utils/formatMoeda";

export default function MensalidadeForm() {
  const {
    action: { buscar, salvar, watch, setValue },
    data: {
      register,
      errors,
      loading,
      control,
      isSubmitting,
      turno,
      listResponsavel,
      listColegio,
    },
  } = useMensalidadeForm();

  return (
    <>
      <FormComponent
        onSubmit={salvar}
        titulo="Formulário de Cadastro Mensalidade"
        isSubmitting={isSubmitting || loading}
      >
        <Box
          sx={{
            width: "50%",
            m: 2,
            display: "flex",
            flexWrap: "wrap",
            padding: "30px",
            flexDirection: "column",
            alignContent: "center",
            bgcolor: "#05c2b846",
            borderRadius: "1rem",
          }}
        >
          <Box sx={{ width: "70%", m: 1, display: "flex" }}>
            <Controller
              name="mes"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  value={field.value ?? ""}
                  onChange={(e) => field.onChange(e.target.value)}
                  sx={{ width: "100%", display: "flex" }}
                  error={!!errors.mes}
                  helperText={errors.mes?.message}
                  id="outlined-error"
                  label="Mês"
                  fullWidth
                  focused={true}
                ></TextField>
              )}
            />
          </Box>

          <Box sx={{ width: "70%", m: 1, display: "flex" }}>
            <Controller
              name="alunos"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  value={field.value ?? ""}
                  onChange={(e) => field.onChange(e.target.value)}
                  sx={{ width: "100%", display: "flex" }}
                  error={!!errors.alunos}
                  helperText={errors.alunos?.message}
                  id="outlined-error"
                  label="Aluno"
                  fullWidth
                  focused={true}
                  disabled
                ></TextField>
              )}
            />
          </Box>

          <Box sx={{ width: "70%", m: 1, display: "flex" }}>
            <Controller
              name="ano"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  value={field.value ?? ""}
                  onChange={(e) => field.onChange(e.target.value)}
                  sx={{ width: "100%", display: "flex" }}
                  error={!!errors.ano}
                  helperText={errors.ano?.message}
                  id="outlined-error"
                  label="Ano"
                  fullWidth
                  focused={true}
                ></TextField>
              )}
            />
          </Box>
          <Box sx={{ width: "70%", m: 1, display: "flex" }}>
            <Controller
              name="valorMensal"
              control={control}
              render={({ field }) => (
                <TextField
                  sx={{ width: "100%", display: "flex" }}
                  {...field}
                  error={!!errors.valorMensal}
                  helperText={errors.valorMensal?.message}
                  id="outlined-error-helper-text"
                  label="Valor Mensal"
                  fullWidth
                  focused={true}
                  onChange={(v) => field.onChange(v)}
                  value={formatToCurrency(field.value ?? "")}         
          
                ></TextField>
              )}
            />
          </Box>
          <Box sx={{ width: "70%", m: 1, display: "flex" }}>
            <Controller
              name="valorDesconto"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  value={formatToCurrency(field.value ?? "")}
                  onChange={(v) => field.onChange(v)}
                  sx={{ width: "100%", display: "flex" }}
                  error={!!errors.valorDesconto}
                  helperText={errors.valorDesconto?.message}
                  id="outlined-error"
                  label="Valor Desconto"
                  fullWidth
                  focused={true}
                ></TextField>
              )}
            />
          </Box>
          <Box sx={{ width: "70%", m: 1, display: "flex" }}>
            <Controller
              name="jurosMora"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  value={formatToCurrency(field.value ?? "")}
                  onChange={(v) => field.onChange(v)}
                  sx={{ width: "100%", display: "flex" }}
                  error={!!errors.jurosMora}
                  helperText={errors.jurosMora?.message}
                  id="outlined-error"
                  label="Valor Juros"
                  fullWidth
                  focused={true}
                ></TextField>
              )}
            />
          </Box>
          <Box sx={{ width: "70%", m: 1, display: "flex" }}>
            <Controller
              name="vencimento"
              control={control}
              render={({ field }) => (
                <DatePickerField
                  {...field}
                  value={field.value ?? ""}
                  onChange={(date: Date | null) =>
                    field.onChange(date ?? undefined)
                  }
                  sx={{ width: "100%", display: "flex" }}
                  error={!!errors.vencimento}
                  helperText={errors.vencimento?.message}
                  id="outlined-error"
                  label="Vencimento"
                  fullWidth
                  type="date"
                  focused={true}
                ></DatePickerField>
              )}
            />
          </Box>
          <Box sx={{ width: "70%", m: 1, display: "flex" }}>
            <Controller
              name="dataPagamento"
              control={control}
              render={({ field }) => (
                <DatePickerField
                  {...field}
                  value={field.value ?? ""}
                  onChange={(date: Date | null) =>
                    field.onChange(date ?? undefined)
                  }
                  sx={{ width: "100%", display: "flex" }}
                  error={!!errors.dataPagamento}
                  helperText={errors.dataPagamento?.message}
                  id="outlined-error"
                  label="Data Pagamento"
                  fullWidth
                  type="date"
                  focused={true}
                ></DatePickerField>
              )}
            />
          </Box>
        </Box>
      </FormComponent>
    </>
  );
}
