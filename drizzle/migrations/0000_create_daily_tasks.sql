CREATE TABLE public.tasks (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 user_id uuid NOT NULL,
 titulo text NOT NULL CHECK (char_length(titulo) BETWEEN 1 AND 200),
 descricao text NOT NULL DEFAULT '' CHECK (char_length(descricao) <= 5000),
 data date NOT NULL,
 hora time NOT NULL DEFAULT '12:00',
 prioridade text NOT NULL DEFAULT 'media' CHECK (prioridade IN ('alta','media','baixa')),
 lembrete boolean NOT NULL DEFAULT true,
 concluida boolean NOT NULL DEFAULT false,
 created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.tasks TO authenticated;
GRANT ALL ON public.tasks TO service_role;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
CREATE POLICY tasks_select ON public.tasks FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
CREATE POLICY tasks_insert ON public.tasks FOR INSERT TO authenticated WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY tasks_update ON public.tasks FOR UPDATE TO authenticated USING (user_id = (select auth.uid())) WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY tasks_delete ON public.tasks FOR DELETE TO authenticated USING (user_id = (select auth.uid()));
CREATE INDEX tasks_owner_date ON public.tasks(user_id, data DESC, hora);