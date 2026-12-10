import {createContext,useContext,useEffect,useState,type ReactNode} from 'react';
import {useQueryClient} from '@tanstack/react-query';
import {supabase} from '@/integrations/supabase/client';
import type {User} from '@supabase/supabase-js';
const AuthContext=createContext<{user:User|null;loading:boolean}>({user:null,loading:true});
export function AuthProvider({children}:{children:ReactNode}){
 const [user,setUser]=useState<User|null>(null),[loading,setLoading]=useState(true);const cache=useQueryClient();
 useEffect(()=>{
  let live=true;let generation=0;
  async function validate(){const current=++generation;try{const result=await supabase.auth.getUser();if(live&&current===generation){setUser(result.data.user);setLoading(false);}}catch{if(live&&current===generation){setUser(null);setLoading(false);}}}
  const {data:{subscription}}=supabase.auth.onAuthStateChange(event=>{
   if(event==='SIGNED_OUT'){generation++;setUser(null);setLoading(false);cache.clear();}
   if(event==='SIGNED_IN'||event==='USER_UPDATED'||event==='PASSWORD_RECOVERY'){void validate();}
  });
  void validate();return()=>{live=false;subscription.unsubscribe();};
 },[cache]);
 return <AuthContext.Provider value={{user,loading}}>{children}</AuthContext.Provider>;
}
export const useAuth=()=>useContext(AuthContext);
