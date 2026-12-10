import { createFileRoute } from '@tanstack/react-router';
import { Brand, routeHead } from '@/features/layout';
export const Route=createFileRoute('/auth')({head:()=>routeHead('Acesso à conta','Acesse sua conta Daily Task.'),component:Auth});
function Auth(){return <main className="auth-page"><section className="auth-box"><Brand/><h2>Acesso à conta</h2><p className="feedback">A configuração das contas está aguardando sua escolha sobre os dados de perfil.</p></section></main>;}
