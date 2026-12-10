import { createFileRoute } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { Layout, AccountGate, routeHead } from '@/features/layout';
import { TaskListScreen } from '@/features/tasks/screens';
import { getProfile } from '@/features/auth/profile.functions';
import { useAuth } from '@/features/auth/provider';
export const Route=createFileRoute('/')({head:()=>routeHead('Hoje','Organize suas tarefas diárias, prioridades e lembretes com o Daily Task.'),component:Index});
function Index(){return <Layout><AccountGate><Today/></AccountGate></Layout>;}
function Today(){const {user}=useAuth();const get=useServerFn(getProfile);const profile=useQuery({queryKey:['profile',user?.id],queryFn:()=>get()});return <TaskListScreen name={profile.data?.nome??''}/>;}
