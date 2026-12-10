import { createServerFn } from '@tanstack/react-start';
import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';
import { profileSchema } from './schemas';
export const getProfile = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).handler(async ({context})=>{
 const {data,error}=await context.supabase.from('profiles').select('id,nome,lembretes_ativos').eq('id',context.userId).single();
 if(error)throw new Error('Não foi possível carregar seu perfil.');return data;
});
export const updateProfile = createServerFn({method:'POST'}).middleware([requireSupabaseAuth]).inputValidator(profileSchema).handler(async ({data,context})=>{
 const result=await context.supabase.from('profiles').update(data).eq('id',context.userId).select('id,nome,lembretes_ativos').single();
 if(result.error)throw new Error('Não foi possível salvar seu perfil.');return result.data;
});
