import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { createAuthClient, isSupabaseConfigured } from '@/lib/supabase/server';

export async function POST(request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: true });
  }
  const sb = await createAuthClient();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const { data: isAdmin } = await sb.rpc('is_admin');
  if (!isAdmin) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  let slug = null;
  try {
    const body = await request.json();
    slug = body?.slug || null;
  } catch {
    // empty body is fine
  }

  revalidatePath('/');
  revalidatePath('/gallery');
  if (slug) revalidatePath(`/gallery/${slug}`);
  revalidatePath('/gallery/[slug]', 'page');
  return NextResponse.json({ ok: true });
}
