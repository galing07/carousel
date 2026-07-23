import { useState, useEffect } from 'react';
import { Plus, Trash2, Copy, ExternalLink, Lock, Menu, BarChart2 } from 'lucide-react';
import ProfileCard from './ProfileCard'; // import komponen di bawah

function App() {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('bioProfile');
    return saved ? JSON.parse(saved) : {
      name: "Nama Kamu",
      bio: "Deskripsi singkat...",
      avatar: "https://picsum.photos/id/64/200/200",
      links: []
    };
  });

  const [shortLinks, setShortLinks] = useState(() => JSON.parse(localStorage.getItem('shortLinks') || '[]'));
  const [activeTab, setActiveTab] = useState('links');
  const [showDashboard, setShowDashboard] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [statsModal, setStatsModal] = useState(null);

  useEffect(() => {
    localStorage.setItem('bioProfile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('shortLinks', JSON.stringify(shortLinks));
  }, [shortLinks]);

  const addLink = () => {
    setProfile(prev => ({
      ...prev,
      links: [...prev.links, { id: Date.now(), label: 'Link Baru', url: 'https://example.com' }]
    }));
  };

  const removeLink = (id) => {
    setProfile(prev => ({ ...prev, links: prev.links.filter(l => l.id !== id) }));
  };

  const addShortlink = () => {
    if (!profile.links.length) return alert('Tambahkan link dulu!');
    const randomCode = Math.random().toString(36).substring(2, 8).toUpperCase();
    const newShort = { code: randomCode, originalUrl: profile.links[0].url };
    setShortLinks([...shortLinks, newShort]);
    alert(`Shortlink dibuat: https://bio-link-editor.vercel.app/s/${randomCode}`);
  };

  const copyLink = (url) => {
    navigator.clipboard.writeText(url);
    alert('Link disalin!');
  };

  const openDashboard = () => {
    if (showDashboard) {
      setShowDashboard(false);
    } else {
      setShowDashboard(true);
      setAdminPassword('');
    }
  };

  const fakeLogin = () => {
    if (adminPassword === 'admin123') {
      setShowDashboard(true);
      setAdminPassword('');
    } else {
      alert('Password salah! (coba: admin123)');
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50 border-b border-white/10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">BioLink Editor</h1>
          <div className="flex gap-4">
            <button onClick={() => setActiveTab('links')} className={`px-4 py-2 rounded ${activeTab === 'links' ? 'bg-white text-black' : ''}`}>Links</button>
            <button onClick={() => setActiveTab('shortlink')} className={`px-4 py-2 rounded ${activeTab === 'shortlink' ? 'bg-white text-black' : ''}`}>Shortlink</button>
            <button onClick={() => setActiveTab('card')} className={`px-4 py-2 rounded ${activeTab === 'card' ? 'bg-white text-black' : ''}`}>FP Card</button>
            <button onClick={openDashboard} className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700 flex items-center gap-2">
              <Lock size={18} /> Dashboard
            </button>
          </div>
        </div>
      </nav>

      <div className="pt-20 max-w-5xl mx-auto px-6">
        {activeTab === 'links' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold">Cara Akses Dashboard</h2>
              <button onClick={addLink} className="flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-medium">
                <Plus size={20} /> Tambah Link
              </button>
            </div>

            <div className="space-y-4">
              {profile.links.map(link => (
                <div key={link.id} className="flex items-center gap-4 bg-zinc-900 p-4 rounded-2xl">
                  <input
                    type="text"
                    value={link.label}
                    onChange={e => setProfile(prev => ({
                      ...prev,
                      links: prev.links.map(l => l.id === link.id ? { ...l, label: e.target.value } : l)
                    }))}
                    className="flex-1 bg-transparent outline-none text-lg"
                  />
                  <input
                    type="url"
                    value={link.url}
                    onChange={e => setProfile(prev => ({
                      ...prev,
                      links: prev.links.map(l => l.id === link.id ? { ...l, url: e.target.value } : l)
                    }))}
                    className="flex-1 bg-transparent outline-none text-sm"
                  />
                  <button onClick={() => copyLink(link.url)} className="p-3 bg-white/10 rounded-xl"><Copy size={18} /></button>
                  <button onClick={() => removeLink(link.id)} className="p-3 bg-red-600/20 rounded-xl text-red-400"><Trash2 size={18} /></button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'shortlink' && (
          <div>
            <h2 className="text-3xl font-bold mb-6">Shortlink Generator</h2>
            <button onClick={addShortlink} className="bg-green-600 px-8 py-4 rounded-2xl text-lg font-medium">Generate Shortlink Baru</button>
            <div className="mt-8 space-y-4">
              {shortLinks.map((s, i) => (
                <div key={i} className="bg-zinc-900 p-6 rounded-3xl flex justify-between items-center">
                  <div>
                    <div className="text-sm text-zinc-400">https://bio-link-editor.vercel.app/s/</div>
                    <div className="text-2xl font-mono text-green-400">{s.code}</div>
                  </div>
                  <button onClick={() => copyLink(`https://bio-link-editor.vercel.app/s/${s.code}`)} className="bg-white text-black px-6 py-3 rounded-2xl font-medium">Copy</button>
                  <button onClick={() => setStatsModal(s)} className="flex items-center gap-2 text-zinc-400 hover:text-white">
                    <BarChart2 size={20} /> Stats
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'card' && (
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <ProfileCard profile={profile} />
            <div className="flex-1 space-y-8">
              <div>
                <label className="block text-sm mb-2">Nama</label>
                <input value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} className="w-full bg-zinc-900 p-4 rounded-2xl" />
              </div>
              <div>
                <label className="block text-sm mb-2">Bio</label>
                <textarea value={profile.bio} onChange={e => setProfile({...profile, bio: e.target.value})} className="w-full bg-zinc-900 p-4 rounded-2xl h-32" />
              </div>
              <div>
                <label className="block text-sm mb-2">Avatar URL</label>
                <input value={profile.avatar} onChange={e => setProfile({...profile, avatar: e.target.value})} className="w-full bg-zinc-900 p-4 rounded-2xl" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Dashboard Modal */}
      {showDashboard && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">
          <div className="bg-zinc-900 rounded-3xl p-10 w-full max-w-lg">
            <h2 className="text-3xl font-bold mb-6">🔒 Dashboard Access</h2>
            <input
              type="password"
              value={adminPassword}
              onChange={e => setAdminPassword(e.target.value)}
              placeholder="Masukkan password (coba admin123)"
              className="w-full bg-zinc-800 p-6 rounded-2xl text-xl mb-6"
            />
            <div className="flex gap-4">
              <button onClick={fakeLogin} className="flex-1 bg-white text-black py-5 rounded-2xl font-bold">Masuk</button>
              <button onClick={() => {setShowDashboard(false); setAdminPassword('');}} className="flex-1 border border-white/30 py-5 rounded-2xl">Batal</button>
            </div>
            <p className="text-center text-xs text-zinc-500 mt-8">FB Accounts & Stats tersedia di versi lengkap (bisa ditambah dengan data statis)</p>
          </div>
        </div>
      )}

      {/* Stats Modal */}
      {statsModal && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center">
          <div className="bg-zinc-900 rounded-3xl p-8 w-full max-w-md">
            <h3 className="text-xl font-bold mb-6">Stats Shortlink</h3>
            <div className="text-sm text-zinc-400 mb-2">https://bio-link-editor.vercel.app/s/{statsModal.code}</div>
            <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-2 bg-green-500 w-[73%] rounded-full"></div>
            </div>
            <div className="flex justify-between text-xs mt-1">
              <span>73% clicked</span>
              <span>142 times</span>
            </div>
            <button onClick={() => setStatsModal(null)} className="mt-8 w-full py-4 bg-white text-black rounded-2xl">Tutup</button>
          </div>
        </div>
      )}

      {/* FP Card Preview (floating di kanan atas) */}
      <div className="fixed bottom-8 right-8 z-40">
        <ProfileCard profile={profile} />
      </div>
    </div>
  );
}

export default App;