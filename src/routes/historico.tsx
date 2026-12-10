import { createFileRoute } from '@tanstack/react-router';
import { Layout, AccountRequired, routeHead } from '@/features/layout';
export const Route=createFileRoute('/historico')({head:()=>routeHead('Histórico de tarefas','Consulte suas tarefas por período.'),component:Page});
function Page(){return <Layout><header className="page-heading"><h2>Histórico de tarefas</h2></header><AccountRequired/></Layout>;}
