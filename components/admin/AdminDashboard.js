'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getBrowserClient } from '@/lib/supabase/client';
import Logo from '@/components/Logo';

const slugify = (s) =>
  s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

function readDimensions(file) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const img = new window.Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      resolve({ width: 1200, height: 1500 });
    };
    img.src = url;
  });
}

export default function AdminDashboard({ userEmail, initialCategories, initialPhotos, initialEnquiries }) {
  const router = useRouter();
  const [tab, setTab] = useState('photos');
  const [categories, setCategories] = useState(initialCategories);
  const [photos, setPhotos] = useState(initialPhotos);
  const [enquiries, setEnquiries] = useState(initialEnquiries);
  const [msg, setMsg] = useState(null);

  // Photos tab state
  const [uploadCat, setUploadCat] = useState(initialCategories[0]?.id || '');
  const [filterCat, setFilterCat] = useState('all');
  const [featuredOnUpload, setFeaturedOnUpload] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [drag, setDrag] = useState(false);

  // Categories tab state
  const [newCatName, setNewCatName] = useState('');
  const [busyCat, setBusyCat] = useState(false);

  const notify = (type, text) => {
    setMsg({ type, text });
    setTimeout(() => setMsg((m) => (m?.text === text ? null : m)), 5000);
  };

  async function revalidate(slug) {
    await fetch('/api/revalidate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slug }),
    }).catch(() => {});
  }

  async function signOut() {
    const sb = getBrowserClient();
    await sb.auth.signOut();
    router.refresh();
  }

  /* ==================== PHOTOS ==================== */
  async function handleFiles(fileList) {
    const files = [...fileList].filter((f) => f.type.startsWith('image/'));
    if (!files.length) return notify('err', 'Please choose image files (JPG, PNG, WebP).');
    if (!uploadCat) return notify('err', 'Create a category first before uploading photos.');

    const sb = getBrowserClient();
    const cat = categories.find((c) => c.id === uploadCat);
    setUploading(true);
    setProgress(0);

    const added = [];
    let failed = 0;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      try {
        const ext = (file.name.split('.').pop() || 'jpg').toLowerCase().replace(/[^a-z0-9]/g, '');
        const cleanName = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim();
        const storagePath = `${cat?.slug || 'general'}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
        const dims = await readDimensions(file);

        const { error: upErr } = await sb.storage.from('photos').upload(storagePath, file, {
          cacheControl: '31536000',
          upsert: false,
        });
        if (upErr) throw upErr;

        const { data: pub } = sb.storage.from('photos').getPublicUrl(storagePath);
        const { data: row, error: dbErr } = await sb
          .from('photos')
          .insert({
            category_id: uploadCat,
            title: cleanName,
            url: pub.publicUrl,
            storage_path: storagePath,
            width: dims.width,
            height: dims.height,
            featured: featuredOnUpload,
          })
          .select()
          .single();
        if (dbErr) throw dbErr;
        added.push(row);
      } catch (err) {
        console.error('Upload failed:', err);
        failed++;
      }
      setProgress(Math.round(((i + 1) / files.length) * 100));
    }

    if (added.length) {
      setPhotos((prev) => [...added.reverse(), ...prev]);
      await revalidate(cat?.slug);
    }
    setUploading(false);
    setProgress(0);
    if (failed) notify('warn', `Uploaded ${added.length} photo(s). ${failed} failed.`);
    else notify('ok', `Uploaded ${added.length} photo(s) to ${cat?.name || 'gallery'}.`);
  }

  async function updatePhoto(id, patch) {
    const sb = getBrowserClient();
    const { error } = await sb.from('photos').update(patch).eq('id', id);
    if (error) return notify('err', error.message);
    setPhotos((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
    await revalidate();
  }

  async function deletePhoto(photo) {
    if (!confirm(`Delete "${photo.title || 'this photo'}"?`)) return;
    const sb = getBrowserClient();
    const { error } = await sb.from('photos').delete().eq('id', photo.id);
    if (error) return notify('err', error.message);
    if (photo.storage_path) {
      await sb.storage.from('photos').remove([photo.storage_path]);
    }
    setPhotos((prev) => prev.filter((p) => p.id !== photo.id));
    await revalidate();
    notify('ok', 'Photo deleted.');
  }

  /* ==================== CATEGORIES ==================== */
  async function addCategory(e) {
    e.preventDefault();
    const name = newCatName.trim();
    if (!name) return;
    const slug = slugify(name);
    if (!slug) return notify('err', 'Please enter a valid category name.');

    setBusyCat(true);
    const sb = getBrowserClient();
    const { data, error } = await sb
      .from('categories')
      .insert({ name, slug, sort_order: categories.length + 1 })
      .select()
      .single();
    setBusyCat(false);
    if (error) return notify('err', error.message);

    setCategories((prev) => [...prev, data]);
    if (!uploadCat) setUploadCat(data.id);
    setNewCatName('');
    await revalidate(data.slug);
    notify('ok', `Category "${data.name}" created.`);
  }

  async function renameCategory(cat) {
    const name = prompt('New category name:', cat.name);
    if (!name || name.trim() === cat.name) return;
    const slug = slugify(name);
    const sb = getBrowserClient();
    const { error } = await sb.from('categories').update({ name: name.trim(), slug }).eq('id', cat.id);
    if (error) return notify('err', error.message);
    setCategories((prev) => prev.map((c) => (c.id === cat.id ? { ...c, name: name.trim(), slug } : c)));
    await revalidate(slug);
    notify('ok', 'Category renamed.');
  }

  async function deleteCategory(cat) {
    const count = photos.filter((p) => p.category_id === cat.id).length;
    if (!confirm(`Delete category "${cat.name}"${count ? ` and its ${count} photo(s)` : ''}?`)) return;
    const sb = getBrowserClient();
    const catPhotos = photos.filter((p) => p.category_id === cat.id);
    const paths = catPhotos.map((p) => p.storage_path).filter(Boolean);
    const { error } = await sb.from('categories').delete().eq('id', cat.id);
    if (error) return notify('err', error.message);
    if (paths.length) await sb.storage.from('photos').remove(paths);

    const remaining = categories.filter((c) => c.id !== cat.id);
    setCategories(remaining);
    setPhotos((prev) => prev.filter((p) => p.category_id !== cat.id));
    if (uploadCat === cat.id) setUploadCat(remaining[0]?.id || '');
    await revalidate(cat.slug);
    notify('ok', `Deleted category "${cat.name}".`);
  }

  /* ==================== ENQUIRIES ==================== */
  async function deleteEnquiry(id) {
    if (!confirm('Delete this enquiry?')) return;
    const sb = getBrowserClient();
    const { error } = await sb.from('enquiries').delete().eq('id', id);
    if (error) return notify('err', error.message);
    setEnquiries((prev) => prev.filter((e) => e.id !== id));
    notify('ok', 'Enquiry deleted.');
  }

  const visiblePhotos = filterCat === 'all' ? photos : photos.filter((p) => p.category_id === filterCat);

  return (
    <div className="admin">
      <header className="admin-bar">
        <Logo />
        <div className="admin-bar__right">
          <span>{userEmail}</span>
          <Link href="/" target="_blank" className="a-btn a-btn--ghost a-btn--sm">View Site</Link>
          <button className="a-btn a-btn--ghost a-btn--sm" onClick={signOut}>Sign Out</button>
        </div>
      </header>

      <div className="admin-wrap">
        <div className="admin-tabs">
          <button className={tab === 'photos' ? 'on' : ''} onClick={() => setTab('photos')}>
            Photos ({photos.length})
          </button>
          <button className={tab === 'categories' ? 'on' : ''} onClick={() => setTab('categories')}>
            Categories ({categories.length})
          </button>
          <button className={tab === 'enquiries' ? 'on' : ''} onClick={() => setTab('enquiries')}>
            Enquiries ({enquiries.length})
          </button>
        </div>

        {msg && <div className={`a-msg ${msg.type}`}>{msg.text}</div>}

        {/* ==================== TAB: PHOTOS ==================== */}
        {tab === 'photos' && (
          <>
            <section className="panel">
              <h2>Upload Photos</h2>
              <div className="a-row">
                <label style={{ fontSize: 14, color: '#bbb' }}>Category:</label>
                <select className="a-select" value={uploadCat} onChange={(e) => setUploadCat(e.target.value)}>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
                <label className="a-row" style={{ gap: 8, fontSize: 14, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={featuredOnUpload}
                    onChange={(e) => setFeaturedOnUpload(e.target.checked)}
                  />
                  Show on Homepage (★ Featured)
                </label>
              </div>

              <label
                className={`dropzone${drag ? ' drag' : ''}`}
                onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
                onDragLeave={() => setDrag(false)}
                onDrop={(e) => { e.preventDefault(); setDrag(false); handleFiles(e.dataTransfer.files); }}
              >
                <i className="fa-solid fa-cloud-arrow-up" />
                <p style={{ color: '#fff', fontWeight: 600 }}>
                  {uploading ? `Uploading... ${progress}%` : 'Click or drag & drop photos here'}
                </p>
                <p className="a-note">Select multiple JPG, PNG or WebP images at once.</p>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  disabled={uploading}
                  onChange={(e) => { handleFiles(e.target.files); e.target.value = ''; }}
                />
              </label>

              {uploading && (
                <div className="progress"><span style={{ width: `${progress}%` }} /></div>
              )}
            </section>

            <section className="panel">
              <div className="a-row" style={{ justifyContent: 'space-between', marginBottom: 18 }}>
                <h2 style={{ margin: 0 }}>Manage Photos ({visiblePhotos.length})</h2>
                <select className="a-select" value={filterCat} onChange={(e) => setFilterCat(e.target.value)}>
                  <option value="all">All Categories</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              {visiblePhotos.length === 0 ? (
                <p className="a-note">No photos here yet. Upload some above!</p>
              ) : (
                <div className="a-grid">
                  {visiblePhotos.map((p) => (
                    <div className="a-photo" key={p.id}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.url} alt={p.title || ''} loading="lazy" />
                      <button
                        className={`star${p.featured ? ' on' : ''}`}
                        title={p.featured ? 'Featured on homepage (click to unfeature)' : 'Click to feature on homepage'}
                        onClick={() => updatePhoto(p.id, { featured: !p.featured })}
                      >
                        <i className="fa-solid fa-star" />
                      </button>
                      <div className="a-photo__body">
                        <input
                          className="a-input"
                          defaultValue={p.title || ''}
                          placeholder="Photo title"
                          onBlur={(e) => {
                            if (e.target.value !== (p.title || '')) updatePhoto(p.id, { title: e.target.value });
                          }}
                        />
                        <select
                          className="a-select"
                          value={p.category_id}
                          onChange={(e) => updatePhoto(p.id, { category_id: e.target.value })}
                        >
                          {categories.map((c) => (
                            <option key={c.id} value={c.id}>{c.name}</option>
                          ))}
                        </select>
                        <div className="a-photo__actions">
                          <a href={p.url} target="_blank" rel="noopener" className="a-btn a-btn--ghost a-btn--sm">Open</a>
                          <button className="a-btn a-btn--sm" onClick={() => deletePhoto(p)}>Delete</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {/* ==================== TAB: CATEGORIES ==================== */}
        {tab === 'categories' && (
          <>
            <section className="panel">
              <h2>Add New Category</h2>
              <form className="a-row" onSubmit={addCategory}>
                <input
                  className="a-input"
                  style={{ flex: 1, minWidth: 220 }}
                  placeholder="e.g. Haldi, Engagement, Destination Wedding"
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  required
                />
                <button className="a-btn" type="submit" disabled={busyCat}>
                  <i className="fa-solid fa-plus" /> Add Category
                </button>
              </form>
            </section>

            <section className="panel">
              <h2>Your Categories</h2>
              <div className="cat-list">
                {categories.map((c) => {
                  const count = photos.filter((p) => p.category_id === c.id).length;
                  return (
                    <div className="cat-item" key={c.id}>
                      <div className="cat-item__name">
                        {c.name}
                        <small>/gallery/{c.slug} · {count} {count === 1 ? 'photo' : 'photos'}</small>
                      </div>
                      <Link href={`/gallery/${c.slug}`} target="_blank" className="a-btn a-btn--ghost a-btn--sm">View</Link>
                      <button className="a-btn a-btn--ghost a-btn--sm" onClick={() => renameCategory(c)}>Rename</button>
                      <button className="a-btn a-btn--sm" onClick={() => deleteCategory(c)}>Delete</button>
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {/* ==================== TAB: ENQUIRIES ==================== */}
        {tab === 'enquiries' && (
          <section className="panel">
            <h2>Contact Form Enquiries</h2>
            {enquiries.length === 0 ? (
              <p className="a-note">No enquiries received yet.</p>
            ) : (
              <div className="a-table-wrap">
                <table className="a-table">
                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Client</th>
                      <th>Service &amp; Event</th>
                      <th>Message</th>
                      <th />
                    </tr>
                  </thead>
                  <tbody>
                    {enquiries.map((e) => (
                      <tr key={e.id}>
                        <td style={{ whiteSpace: 'nowrap', color: '#888' }}>
                          {new Date(e.created_at).toLocaleDateString('en-IN')}
                        </td>
                        <td>
                          <b style={{ color: '#fff' }}>{e.name}</b><br />
                          <a href={`mailto:${e.email}`} style={{ color: '#bbb' }}>{e.email}</a>
                          {e.phone && <><br /><a href={`tel:${e.phone}`} style={{ color: '#bbb' }}>{e.phone}</a></>}
                        </td>
                        <td>
                          {e.service || '-'}
                          {e.event_date && <><br /><span style={{ color: '#999' }}>{e.event_date}</span></>}
                        </td>
                        <td style={{ maxWidth: 360 }}>{e.message || '-'}</td>
                        <td>
                          <button className="a-btn a-btn--ghost a-btn--sm" onClick={() => deleteEnquiry(e.id)}>Delete</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
