import { createFileRoute } from '@tanstack/react-router';
import { Layout, AccountRequired, routeHead } from '@/features/layout';
export const Route=createFileRoute('/editar-tarefa/$id')({head:()=>routeHead('Editar tarefa','Atualize os detalhes da sua tarefa.'),component:Page});
function Page(){return <Layout><header className="page-heading"><h2>Editar tarefa</h2></header><AccountRequired/></Layout>;}
