import { createFileRoute } from '@tanstack/react-router';
import { Layout, AccountRequired, routeHead } from '@/features/layout';
export const Route=createFileRoute('/nova-tarefa')({head:()=>routeHead('Nova tarefa','Crie uma tarefa com data, horário e prioridade.'),component:Page});
function Page(){return <Layout><header className="page-heading"><h2>Nova tarefa</h2></header><AccountRequired/></Layout>;}
