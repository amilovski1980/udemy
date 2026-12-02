-- ============================================================
-- Udemy clone — schéma Supabase / PostgreSQL (v1 MVP)
-- À exécuter dans Supabase : SQL Editor > New query > Run
-- ============================================================

-- ---------- USERS (profils liés à auth.users) ----------
CREATE TABLE IF NOT EXISTS users (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT NOT NULL,
  name TEXT,
  role TEXT NOT NULL DEFAULT 'STUDENT' CHECK (role IN ('STUDENT', 'INSTRUCTOR', 'ADMIN')),
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ---------- COURSES ----------
CREATE TABLE IF NOT EXISTS courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  instructor_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  description TEXT,
  price NUMERIC(10,2) NOT NULL DEFAULT 0 CHECK (price >= 0),
  thumbnail_url TEXT,
  category TEXT NOT NULL,
  level TEXT NOT NULL DEFAULT 'BEGINNER' CHECK (level IN ('BEGINNER', 'INTERMEDIATE', 'ADVANCED')),
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS courses_category_idx ON courses (category);
CREATE INDEX IF NOT EXISTS courses_instructor_idx ON courses (instructor_id);

-- ---------- CHAPTERS ----------
CREATE TABLE IF NOT EXISTS chapters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  position INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS chapters_course_idx ON chapters (course_id, position);

-- ---------- LESSONS ----------
CREATE TABLE IF NOT EXISTS lessons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  chapter_id UUID NOT NULL REFERENCES chapters(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  video_url TEXT,
  duration INTEGER NOT NULL DEFAULT 0, -- secondes
  position INTEGER NOT NULL DEFAULT 0,
  is_free_preview BOOLEAN NOT NULL DEFAULT FALSE
);
CREATE INDEX IF NOT EXISTS lessons_chapter_idx ON lessons (chapter_id, position);

-- ---------- ENROLLMENTS (accès après achat) ----------
CREATE TABLE IF NOT EXISTS enrollments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, course_id)
);
CREATE INDEX IF NOT EXISTS enrollments_user_idx ON enrollments (user_id);

-- ---------- USER PROGRESS ----------
CREATE TABLE IF NOT EXISTS user_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  lesson_id UUID NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  is_completed BOOLEAN NOT NULL DEFAULT FALSE,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, lesson_id)
);
CREATE INDEX IF NOT EXISTS user_progress_user_idx ON user_progress (user_id);

-- ============================================================
-- FONCTIONS UTILITAIRES
-- ============================================================

-- L'utilisateur possède-t-il le cours ? (utilisé par les policies et le serveur)
CREATE OR REPLACE FUNCTION public.owns_course(p_course_id UUID)
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
  SELECT EXISTS (
    SELECT 1 FROM enrollments e
    WHERE e.course_id = p_course_id AND e.user_id = auth.uid()
  ) OR EXISTS (
    SELECT 1 FROM courses c
    WHERE c.id = p_course_id AND c.instructor_id = auth.uid()
  );
$$;

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
STABLE
AS $$
  SELECT EXISTS (SELECT 1 FROM users u WHERE u.id = auth.uid() AND u.role = 'ADMIN');
$$;

-- Création automatique du profil à l'inscription
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.users (id, email, name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'role', 'STUDENT')
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================
ALTER TABLE users         ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses       ENABLE ROW LEVEL SECURITY;
ALTER TABLE chapters      ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons       ENABLE ROW LEVEL SECURITY;
ALTER TABLE enrollments   ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_progress ENABLE ROW LEVEL SECURITY;

-- USERS : chacun lit/écrit son profil, l'admin voit tout
CREATE POLICY users_select ON users FOR SELECT
  USING (id = auth.uid() OR public.is_admin());
CREATE POLICY users_update ON users FOR UPDATE
  USING (id = auth.uid() OR public.is_admin());
CREATE POLICY users_insert ON users FOR INSERT
  WITH CHECK (id = auth.uid());

-- COURSES : publiés lisibles par tous, le formateur gère les siens
CREATE POLICY courses_select ON courses FOR SELECT
  USING (is_published OR instructor_id = auth.uid() OR public.is_admin());
CREATE POLICY courses_insert ON courses FOR INSERT
  WITH CHECK (instructor_id = auth.uid() OR public.is_admin());
CREATE POLICY courses_update ON courses FOR UPDATE
  USING (instructor_id = auth.uid() OR public.is_admin());
CREATE POLICY courses_delete ON courses FOR DELETE
  USING (instructor_id = auth.uid() OR public.is_admin());

-- CHAPTERS : visibles si le cours est lisible ; gérés par le formateur du cours
CREATE POLICY chapters_select ON chapters FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM courses c WHERE c.id = chapters.course_id
      AND (c.is_published OR c.instructor_id = auth.uid() OR public.is_admin())
  ));
CREATE POLICY chapters_write ON chapters FOR ALL
  USING (EXISTS (
    SELECT 1 FROM courses c WHERE c.id = chapters.course_id
      AND (c.instructor_id = auth.uid() OR public.is_admin())
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM courses c WHERE c.id = chapters.course_id
      AND (c.instructor_id = auth.uid() OR public.is_admin())
  ));

-- LESSONS : les métadonnées sont publiques, mais video_url n'est exposé
-- qu'en aperçu gratuit, au propriétaire du cours ou à l'admin.
CREATE POLICY lessons_select ON lessons FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM chapters ch JOIN courses c ON c.id = ch.course_id
      WHERE ch.id = lessons.chapter_id
        AND (c.is_published OR c.instructor_id = auth.uid() OR public.is_admin())
    )
  );
CREATE POLICY lessons_write ON lessons FOR ALL
  USING (EXISTS (
    SELECT 1 FROM chapters ch JOIN courses c ON c.id = ch.course_id
    WHERE ch.id = lessons.chapter_id
      AND (c.instructor_id = auth.uid() OR public.is_admin())
  ))
  WITH CHECK (EXISTS (
    SELECT 1 FROM chapters ch JOIN courses c ON c.id = ch.course_id
    WHERE ch.id = lessons.chapter_id
      AND (c.instructor_id = auth.uid() OR public.is_admin())
  ));

-- Vue publique qui masque les vidéos non autorisées (à utiliser côté client)
CREATE OR REPLACE VIEW public.lessons_safe
WITH (security_invoker = on) AS
SELECT
  l.id,
  l.chapter_id,
  l.title,
  l.duration,
  l.position,
  l.is_free_preview,
  CASE
    WHEN l.is_free_preview OR public.owns_course(c.id) THEN l.video_url
    ELSE NULL
  END AS video_url
FROM lessons l
JOIN chapters ch ON ch.id = l.chapter_id
JOIN courses c ON c.id = ch.course_id;

-- ENROLLMENTS : l'étudiant voit ses achats, le formateur voit ceux de ses cours
CREATE POLICY enrollments_select ON enrollments FOR SELECT
  USING (
    user_id = auth.uid()
    OR public.is_admin()
    OR EXISTS (SELECT 1 FROM courses c WHERE c.id = enrollments.course_id AND c.instructor_id = auth.uid())
  );
-- Insertion réservée au service role (webhook Stripe) : aucune policy INSERT publique
CREATE POLICY enrollments_insert_service ON enrollments FOR INSERT
  WITH CHECK (public.is_admin());

-- USER_PROGRESS : strictement privé
CREATE POLICY user_progress_all ON user_progress FOR ALL
  USING (user_id = auth.uid() OR public.is_admin())
  WITH CHECK (user_id = auth.uid() OR public.is_admin());
