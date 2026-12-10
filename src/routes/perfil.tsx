import { createFileRoute } from '@tanstack/react-router';
import { Layout, AccountGate, routeHead } from '@/features/layout';
import { ProfileScreen } from '@/features/auth/profile-screen';
export const Route=createFileRoute('/perfil')({head:()=>routeHead('Meu perfil','Gerencie seu nome, preferências e senha no Daily Task.'),component:Page});
function Page(){return <Layout><AccountGate><ProfileScreen/></AccountGate></Layout>;}
