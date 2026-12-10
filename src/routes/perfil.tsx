import { createFileRoute } from '@tanstack/react-router';
import { Layout, AccountRequired, routeHead } from '@/features/layout';
export const Route=createFileRoute('/perfil')({head:()=>routeHead('Meu perfil','Gerencie sua conta Daily Task.'),component:Page});
function Page(){return <Layout><header className="page-heading"><h2>Meu perfil</h2></header><AccountRequired/></Layout>;}
