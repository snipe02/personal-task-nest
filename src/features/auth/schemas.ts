import { z } from 'zod';
export const profileSchema = z.object({nome:z.string().trim().min(1,'Informe seu nome.').max(120),lembretes_ativos:z.boolean()});
export const passwordSchema = z.string().min(6,'A senha deve ter pelo menos 6 caracteres.').max(128);
