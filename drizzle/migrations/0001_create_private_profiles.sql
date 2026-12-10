CREATE TABLE public.profiles (
 id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
 nome text NOT NULL DEFAULT '' CHECK(char_length(nome)<=120),
 lembretes_ativos boolean NOT NULL DEFAULT true
);
GRANT SELECT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY profiles_select ON public.profiles FOR SELECT TO authenticated USING(id=(select auth.uid()));
CREATE POLICY profiles_update ON public.profiles FOR UPDATE TO authenticated USING(id=(select auth.uid())) WITH CHECK(id=(select auth.uid()));
CREATE FUNCTION public.create_user_profile() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$
BEGIN
 INSERT INTO public.profiles(id,nome) VALUES(NEW.id,left(coalesce(NEW.raw_user_meta_data->>'nome',NEW.raw_user_meta_data->>'full_name',''),120));
 RETURN NEW;
END;
$$;
REVOKE EXECUTE ON FUNCTION public.create_user_profile() FROM public,anon,authenticated;
CREATE TRIGGER on_user_profile_created AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.create_user_profile();
INSERT INTO public.profiles(id,nome) SELECT id,left(coalesce(raw_user_meta_data->>'nome',raw_user_meta_data->>'full_name',''),120) FROM auth.users ON CONFLICT(id) DO NOTHING;