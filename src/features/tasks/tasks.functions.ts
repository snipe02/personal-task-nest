import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { taskSchema } from './schema';
export const listTasks = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator(z.object({ from: z.iso.date().optional(), to: z.iso.date().optional(), page: z.number().int().min(0).max(10000).default(0) })).handler(async ({ data, context }) => {
 let query = context.supabase.from('tasks').select('*', { count: 'exact' }).eq('user_id', context.userId).order('data', { ascending: false }).order('hora').order('id');
 if(data.from) query = query.gte('data', data.from);
 if(data.to) query = query.lte('data', data.to);
 const result = await query.range(data.page*50, data.page*50+49);
 if(result.error) throw new Error('Não foi possível carregar as tarefas.');
 return { tasks: result.data, count: result.count ?? 0 };
});
export const getTask = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator(z.object({ id: z.uuid() })).handler(async ({ data, context }) => {
 const result = await context.supabase.from('tasks').select('*').eq('id',data.id).eq('user_id',context.userId).single();
 if(result.error) throw new Error('Tarefa não encontrada.'); return result.data;
});
export const saveTask = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator(taskSchema.extend({ id: z.uuid().optional() })).handler(async ({ data, context }) => {
 const { id, ...values } = data;
 const result = id ? await context.supabase.from('tasks').update(values).eq('id',id).eq('user_id',context.userId).select().single() : await context.supabase.from('tasks').insert({...values,user_id:context.userId}).select().single();
 if(result.error) throw new Error('Não foi possível salvar a tarefa.'); return result.data;
});
export const completeTask = createServerFn({ method: 'POST' }).middleware([requireSupabaseAuth]).inputValidator(z.object({ id:z.uuid(), concluida:z.boolean() })).handler(async ({ data, context }) => {
 const result=await context.supabase.from('tasks').update({concluida:data.concluida}).eq('id',data.id).eq('user_id',context.userId).select('id').single();
 if(result.error) throw new Error('Não foi possível atualizar a tarefa.'); return {ok:true};
});
export const deleteTask = createServerFn({ method:'POST' }).middleware([requireSupabaseAuth]).inputValidator(z.object({id:z.uuid()})).handler(async ({data,context})=>{
 const result=await context.supabase.from('tasks').delete().eq('id',data.id).eq('user_id',context.userId).select('id').single();
 if(result.error) throw new Error('Não foi possível excluir a tarefa.'); return {ok:true};
});
