import { createFileRoute } from '@tanstack/react-router';
import { Layout, AccountGate, routeHead } from '@/features/layout';
import { TaskListScreen } from '@/features/tasks/screens';
export const Route=createFileRoute('/historico')({head:()=>routeHead('Histórico de tarefas','Consulte suas tarefas por período.'),component:Page});
function Page(){return <Layout><AccountGate><TaskListScreen history/></AccountGate></Layout>;}
