import {describe,it,expect} from 'vitest';
import {profileSchema,passwordSchema} from './schemas';
describe('Perfil e conta',()=>{
 it('salva nome e preferência de lembretes',()=>{expect(profileSchema.parse({nome:' Lucas Mestre ',lembretes_ativos:false})).toEqual({nome:'Lucas Mestre',lembretes_ativos:false});});
 it('exige nome',()=>{expect(profileSchema.safeParse({nome:' ',lembretes_ativos:true}).success).toBe(false);});
 it('senha exige seis caracteres',()=>{expect(passwordSchema.safeParse('12345').success).toBe(false);expect(passwordSchema.parse('123456')).toBe('123456');});
});
