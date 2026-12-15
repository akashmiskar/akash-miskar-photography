import Link from 'next/link';
import { createAuthClient, isSupabaseConfigured } from '@/lib/supabase/server';
import AdminLogin from '@/components/admin/AdminLogin';
import AdminDashboard from '@/components/admin/AdminDashboard';

export const dynamic = 'force-dynamic';
export const metadata = { title: 'Admin Panel', robots: { index: false, follow: false } };

export default async function AdminPage() {
  if (!isSupabaseConfigured()) {
    return (
      <div className="login">
        <div className="panel" style={{ maxWidth: 540 }}>
          <h1>Supabase Not Connected Yet</h1>
          <p className="a-note" style={{ fontSize: 15, lineHeight: 1.7, color: '#ccc' }}>
            To enable dynamic category-wise photo uploads and enquiries:
          </p>
          <ol style={{ margin: '16px 0 20px 20px', lineHeight: 1.8, color: '#bbb', fontSize: 14 }}>
            <li>Create a free project at <b>supabase.com</b>.</li>
            <li>Run <code>supabase/schema.sql</code> in Supabase SQL Editor (and put your login email on the last line).</li>
            <li>Create your login user in Supabase → Authentication → Users.</li>
            <li>Copy <code>.env.example</code> to <code>.env.local</code> and paste your Supabase keys, then restart the server.</li>
          </ol>
          <Link href="/" className="a-btn">← Back to Website</Link>
        </div>
      </div>
    );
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
