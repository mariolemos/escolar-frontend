import {
    alunoFormDefaultValues,
    AlunoFormSchema,
    alunoFormSchema,
} from "@/schemas/alunoschema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useToast } from "@/components/Toast";
import { useRouter } from "next/router";
import { useApiAluno } from '@/hooks/api';
import useResponsavel from "@/pages/responsavel/useResponsavel";
import useColegio from "@/pages/colegio/useColegio";
import { Contato } from "@/layout/componets/ContatosForm";
import { mensalidadeFormDefaultValues, mensalidadeFormSchema, MensalidadeFormSchema } from "@/schemas/mensalidadeSchema";
import useApiMensalidade from "@/hooks/api/mensalidade/useApiMensalidade";

export const useMensalidadeForm = () => {
    const {
        handleSubmit,
        register,
        control,
        setValue,
        reset,
        watch,
        formState: { errors },
    } = useForm<MensalidadeFormSchema>({
        resolver: zodResolver(mensalidadeFormSchema),
        defaultValues: mensalidadeFormDefaultValues,
    });

    const {
        action: { },
        data: { listResponsavel },
    } = useResponsavel();

    const {
        action: { },
        data: { listColegio },
    } = useColegio();

    const turno = [
        { id: 1, nome: "Matutino" },
        { id: 2, nome: "Vespertino" },
        { id: 3, nome: "Noturno" },
        { id: 4, nome: "Integral" },
    ];

    const [isSubmitting, setIsSubmitting] = useState(false);
    const { showToast } = useToast();
    const { query } = useRouter();
    const [loading, setLoading] = useState<boolean>(false);

    const { getById, create, update, pagar } = useApiMensalidade();

    useEffect(() => {
        if (query.id) {
            console.log("ID do exemplo para edição:", query.id);
            buscar(String(query.id));
        }
    }, [query.id]);    

    // Formatando data para inginorar o fuso horário
    const dataFormatada = (dataBackEnd: any) => {
        const dataLocal = new Date(dataBackEnd.replace(/-/g, "/"));
        const dataExibicao = dataLocal.toLocaleDateString("pt-BR");
        return dataExibicao;
    };

    const buscar = async (id: string) => {
        setLoading(true);
        try {
            const response = await getById(id);
            if (!response || !response.success || !response.data) {
                console.error("Erro ao buscar colégio", response);
                return;
            }

            // Mapear dados do backend para o formato esperado pelo form   

            const formValues: MensalidadeFormSchema = {
                alunos: response.data.alunos ?? mensalidadeFormDefaultValues.alunos,
                mes: response.data?.mes ?? mensalidadeFormDefaultValues.mes,  
                ano: response.data?.ano ?? mensalidadeFormDefaultValues.ano, 
                valorMensal: String (response.data?.valorMensal ?? mensalidadeFormDefaultValues.valorMensal),                
                valorDesconto: String (response.data?.valorDesconto ?? mensalidadeFormDefaultValues.valorDesconto),  
                jurosMora: String (response.data?.jurosMora ?? mensalidadeFormDefaultValues.jurosMora),
                vencimento: response.data?.vencimento ?? mensalidadeFormDefaultValues.vencimento,
                dataPagamento: response.data?.dataPagamento ?? mensalidadeFormDefaultValues.dataPagamento,                                                               
            };
            reset(formValues);            
            console.log(response.data);
        } catch (error) {
            showToast("Erro ao carregar os dados!", "error");
            console.log(error);
        } finally {
            setLoading(false);
        }
    }

    const salvar = async (data: MensalidadeFormSchema) => {
        setIsSubmitting(true);
        try {
            let response;
            if (query.id) {                                
                response = await update(String(query.id), data);
            } else if (data.dataPagamento)  {
                response = await pagar(String(query.id), data);
            } else {
                response = await create(data);
            }

            // const parsedData = parseNascimento(data);
            // console.log("Dados do formulário:", parsedData);
            // useApiAluno já exibe toasts de sucesso/erro
        } catch (error) {
            console.error("Erro ao salvar formulário:", error);
            showToast("Erro ao salvar formulário. Tente novamente.", "error");
        } finally {
            setIsSubmitting(false);
        }
    };

    return {
        action: {
            buscar,
            salvar: handleSubmit(salvar, () => console.log("Erros de validação:", errors)),
            watch,
            setValue,
        },
        data: {
            register,
            errors,
            control,
            isSubmitting,
            loading,
            turno,
            listResponsavel,
            listColegio,
        },
    };
}
