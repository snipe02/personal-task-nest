import { useState, type ReactNode } from 'react';
import { Link, useLocation } from '@tanstack/react-router';
import { CheckCheck, Home, History, UserRound, LogIn, LogOut, Menu, X } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { toast } from 'sonner';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/features/auth/provider';
import { getProfile } from '@/features/auth/profile.functions';
import { Button } from '@/components/ui/button';
export function Brand(){return <div className="brand"><span className="brand-mark"><CheckCheck size={25}/></span><div><h1>Daily Task</h1><small>Lembrete diário</small></div></div>;}
export function Layout({children}:{children:ReactNode}){const [open,setOpen]=useState(false);const path=useLocation({select:l=>l.pathname});const {user}=useAuth();const get=useServerFn(getProfile);const profile=useQuery({queryKey:['profile',user?.id],queryFn:()=>get(),enabled:!!user});return <><aside className={`app-sidebar ${open?'open':''}`}><Brand/><nav className="app-nav"><Link to="/" data-active={path==='/'} onClick={()=>setOpen(false)}><Home/>Hoje</Link><Link to="/historico" data-active={path==='/historico'} onClick={()=>setOpen(false)}><History/>Histórico</Link><Link to="/perfil" data-active={path==='/perfil'} onClick={()=>setOpen(false)}><UserRound/>Perfil</Link></nav><div className="sidebar-bottom"><>{user?<><div className="account"><span className="avatar"><UserRound size={18}/></span><span>{profile.data?.nome||user.email}</span></div><Button variant="outline" className="w-full" onClick={async()=>{const {error}=await supabase.auth.signOut();if(error)toast.error("Não foi possível sair.");}}><LogOut/>Sair</Button></>:<Button variant="outline" className="w-full" asChild><Link to="/auth"><LogIn/>Entrar na conta</Link></Button>}</></div></aside><main className="app-main"><Button variant="outline" size="icon" className="mobile-toggle mb-5" aria-label={open?'Fechar menu':'Abrir menu'} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</Button>{children}</main></>;}
export function AccountRequired(){return <div className="empty"><UserRound/><h4>Acesse sua conta</h4><Button asChild><Link to="/auth"><LogIn/>Entrar</Link></Button></div>;}
export function routeHead(title:string,description:string){return {meta:[{title:`${title} — Daily Task`},{name:'description',content:description},{property:'og:title',content:`${title} — Daily Task`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]};}

export function AccountGate({children}:{children:ReactNode}){const {user,loading}=useAuth();return loading?<div className="empty">Carregando conta...</div>:user?<>{children}</>:<AccountRequired/>;}
