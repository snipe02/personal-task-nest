import {describe,it,expect} from 'vitest';
import {taskSchema} from './schema';
const task={titulo:'Comprar café',descricao:'',data:'2026-12-10',hora:'12:00',prioridade:'alta',lembrete:true};
describe('Validação de tarefas',()=>{
 it('aceita as três prioridades',()=>{ for(const prioridade of ['alta','media','baixa']) expect(taskSchema.parse({...task,prioridade}).prioridade).toBe(prioridade); expect(taskSchema.safeParse({...task,prioridade:'outra'}).success).toBe(false); });
 it('rejeita título vazio',()=>expect(taskSchema.safeParse({...task,titulo:'   '}).success).toBe(false));
 it('rejeita horário inexistente',()=>expect(taskSchema.safeParse({...task,hora:'25:70'}).success).toBe(false));
 it('rejeita data inexistente',()=>expect(taskSchema.safeParse({...task,data:'2026-02-30'}).success).toBe(false));
});
