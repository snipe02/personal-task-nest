import { z } from 'zod';
export const taskSchema = z.object({
 titulo: z.string().trim().min(1, 'Informe o título.').max(200),
 descricao: z.string().max(5000).default(''),
 data: z.iso.date(),
 hora: z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Informe um horário válido.'),
 prioridade: z.enum(['alta', 'media', 'baixa']),
 lembrete: z.boolean(),
});
export type TaskInput = z.infer<typeof taskSchema>;
export function todayISO() { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; }
