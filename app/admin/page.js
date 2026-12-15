import { redirect } from 'next/navigation';
import { createAuthClient, isSupabaseConfigured } from '@/lib/supabase/server';
import { isSanityConfigured } from '@/sanity/lib/client';
import AdminLogin from '@/components/admin/AdminLogin';
import AdminDashboard from '@/components/admin/AdminDashboard';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin Panel', robots: { index: false, follow: false } };

export default async function AdminPage() {
  if (isSanityConfigured() || !isSupabaseConfigured()) {
    redirect('/studio');
  }

  const sb = await createAuthClient();
  const { data: { user } } = await sb.auth.getUser();

  if (!user) {
    return <AdminLogin />;
  }

  const { data: isAdmin } = await sb.rpc('is_admin');
  if (!isAdmin) {
    return <AdminLogin notAdminEmail={user.email} />;
  }

  const [{ data: categories }, { data: photos }, { data: enquiries }] = await Promise.all([
    sb.from('categories').select('*').order('sort_order').order('name'),
    sb.from('photos').select('*').order('sort_order').order('created_at', { ascending: false }),
    sb.from('enquiries').select('*').order('created_at', { ascending: false }).limit(100),
  ]);

  return (
    <AdminDashboard
      userEmail={user.email}
      initialCategories={categories || []}
      initialPhotos={photos || []}
      initialEnquiries={enquiries || []}
    />
  );
}
