import { createFileRoute } from '@tanstack/react-router';
import { Layout, AccountGate, routeHead } from '@/features/layout';
import { TaskFormScreen } from '@/features/tasks/screens';
export const Route=createFileRoute('/nova-tarefa')({head:()=>routeHead('Nova tarefa','Crie uma tarefa com data, horário e prioridade.'),component:Page});
function Page(){return <Layout><AccountGate><TaskFormScreen/></AccountGate></Layout>;}
