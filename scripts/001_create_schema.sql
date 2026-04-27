-- Create profiles table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "profiles_select_own" ON public.profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "profiles_insert_own" ON public.profiles FOR INSERT WITH CHECK (auth.uid() = id);
CREATE POLICY "profiles_update_own" ON public.profiles FOR UPDATE USING (auth.uid() = id);

-- Create albums table
CREATE TABLE IF NOT EXISTS public.albums (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  description TEXT,
  cover_url TEXT,
  code TEXT UNIQUE NOT NULL,
  owner_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.albums ENABLE ROW LEVEL SECURITY;

-- Album policies
CREATE POLICY "albums_select_members" ON public.albums FOR SELECT USING (
  owner_id = auth.uid() OR 
  EXISTS (SELECT 1 FROM public.album_members WHERE album_id = albums.id AND user_id = auth.uid())
);
CREATE POLICY "albums_insert_owner" ON public.albums FOR INSERT WITH CHECK (auth.uid() = owner_id);
CREATE POLICY "albums_update_owner" ON public.albums FOR UPDATE USING (auth.uid() = owner_id);
CREATE POLICY "albums_delete_owner" ON public.albums FOR DELETE USING (auth.uid() = owner_id);

-- Create album_members table (for users who joined an album)
CREATE TABLE IF NOT EXISTS public.album_members (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  album_id UUID NOT NULL REFERENCES public.albums(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  joined_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(album_id, user_id)
);

ALTER TABLE public.album_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "album_members_select_members" ON public.album_members FOR SELECT USING (
  user_id = auth.uid() OR 
  EXISTS (SELECT 1 FROM public.albums WHERE id = album_members.album_id AND owner_id = auth.uid())
);
CREATE POLICY "album_members_insert_self" ON public.album_members FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "album_members_delete" ON public.album_members FOR DELETE USING (
  user_id = auth.uid() OR 
  EXISTS (SELECT 1 FROM public.albums WHERE id = album_members.album_id AND owner_id = auth.uid())
);

-- Create photos table
CREATE TABLE IF NOT EXISTS public.photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  album_id UUID NOT NULL REFERENCES public.albums(id) ON DELETE CASCADE,
  uploader_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  blob_pathname TEXT NOT NULL,
  caption TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.photos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "photos_select_members" ON public.photos FOR SELECT USING (
  EXISTS (
    SELECT 1 FROM public.albums 
    WHERE id = photos.album_id AND (
      owner_id = auth.uid() OR 
      EXISTS (SELECT 1 FROM public.album_members WHERE album_id = albums.id AND user_id = auth.uid())
    )
  )
);
CREATE POLICY "photos_insert_members" ON public.photos FOR INSERT WITH CHECK (
  auth.uid() = uploader_id AND
  EXISTS (
    SELECT 1 FROM public.albums 
    WHERE id = photos.album_id AND (
      owner_id = auth.uid() OR 
      EXISTS (SELECT 1 FROM public.album_members WHERE album_id = albums.id AND user_id = auth.uid())
    )
  )
);
CREATE POLICY "photos_delete_own_or_owner" ON public.photos FOR DELETE USING (
  uploader_id = auth.uid() OR 
  EXISTS (SELECT 1 FROM public.albums WHERE id = photos.album_id AND owner_id = auth.uid())
);

-- Create trigger for auto-creating profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.profiles (id, display_name)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data ->> 'display_name', split_part(new.email, '@', 1))
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN new;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_new_user();

-- Create index for faster album code lookups
CREATE INDEX IF NOT EXISTS idx_albums_code ON public.albums(code);
CREATE INDEX IF NOT EXISTS idx_album_members_user ON public.album_members(user_id);
CREATE INDEX IF NOT EXISTS idx_photos_album ON public.photos(album_id);
