import { createFileRoute } from '@tanstack/react-router';
import { Layout, AccountGate, routeHead } from '@/features/layout';
import { TaskFormScreen } from '@/features/tasks/screens';
export const Route=createFileRoute('/editar-tarefa/$id')({head:()=>routeHead('Editar tarefa','Atualize os detalhes da sua tarefa.'),component:Page});
function Page(){return <Layout><AccountGate><TaskFormScreen id={Route.useParams().id}/></AccountGate></Layout>;}
