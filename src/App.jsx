import { create } from 'zustand'
import { useState } from 'react'
import { Heart, Share2, Bookmark, Plus, Wallet, User, Search, Home, Globe, ShoppingBag } from 'lucide-react'

// Zustand store
const useStore = create((set) => ({
  user: { name: 'algoq', level: 1, xp: 0, culture: 'global', following: [], saved: [], wallet: null },
  cultures: [
    { id: 'moroccan', name: 'moroccan', flag: '🇲🇦', herbs: ['ras el hanout', 'preserved lemon', 'cumin'] },
    { id: 'japanese', name: 'japanese', flag: '🇯🇵', herbs: ['miso', 'dashi', 'shiso'] },
    { id: 'senegalese', name: 'senegalese', flag: '🇸🇳', herbs: ['tamarind', 'baobab', 'nététou'] },
    { id: 'greek', name: 'greek', flag: '🇬🇷', herbs: ['oregano', 'dill', 'sumac'] },
    { id: 'mexican', name: 'mexican', flag: '🇲🇽', herbs: ['epazote', 'chipotle', 'achiote'] },
    { id: 'lebanese', name: 'lebanese', flag: '🇱🇧', herbs: ['zaatar', 'sumac', 'seven spice'] },
    { id: 'indian', name: 'indian', flag: '🇮🇳', herbs: ['turmeric', 'garam masala', 'asafoetida'] },
    { id: 'korean', name: 'korean', flag: '🇰🇷', herbs: ['gochugaru', 'doenjang', 'perilla'] },
    { id: 'vietnamese', name: 'vietnamese', flag: '🇻🇳', herbs: ['lemongrass', 'fish sauce', 'thai basil'] },
    { id: 'ethiopian', name: 'ethiopian', flag: '🇪🇹', herbs: ['berbere', 'mitmita', 'korarima'] },
    { id: 'peruvian', name: 'peruvian', flag: '🇵🇪', herbs: ['ají amarillo', 'huacatay', 'maca'] },
    { id: 'thai', name: 'thai', flag: '🇹🇭', herbs: ['galangal', 'kaffir lime', 'bird eye chili'] }
  ],
  market: [
    { id: 1, name: 'organic turmeric', origin: 'india', price: 12, currency: 'USDC', seller: 'spice_master' },
    { id: 2, name: 'saffron threads', origin: 'iran', price: 45, currency: 'ETH', seller: 'persian_gold' },
    { id: 3, name: 'zaatar blend', origin: 'palestine', price: 8, currency: 'USDC', seller: 'olive_branch' },
    { id: 4, name: 'berbere spice', origin: 'ethiopia', price: 15, currency: 'SOL', seller: 'habesha_spice' },
    { id: 5, name: 'gochugaru flakes', origin: 'korea', price: 18, currency: 'USDC', seller: 'seoul_kitchen' },
    { id: 6, name: 'ras el hanout', origin: 'morocco', price: 22, currency: 'ETH', seller: 'medina_spices' }
  ],
  levels: [
    { level: 1, name: 'curious', xp: 0, perks: ['view recipes'] },
    { level: 2, name: 'learner', xp: 100, perks: ['save', 'comment'] },
    { level: 3, name: 'cook', xp: 500, perks: ['share recipes'] },
    { level: 4, name: 'teacher', xp: 1500, perks: ['sell content', 'earn'] },
    { level: 5, name: 'master', xp: 5000, perks: ['create programmes'] },
    { level: 6, name: 'elder', xp: 15000, perks: ['full library', 'mentor'] }
  ],
  addXP: (amount) => set(state => {
    const newXP = state.user.xp + amount
    const levels = state.levels
    let newLevel = 1
    for (let i = levels.length - 1; i >= 0; i--) {
      if (newXP >= levels[i].xp) { newLevel = levels[i].level; break }
    }
    return { user: { ...state.user, xp: newXP, level: newLevel } }
  }),
  connectWallet: (address, chain) => set(state => ({ user: { ...state.user, wallet: { address, chain } } })),
  savePost: (id) => set(state => ({ user: { ...state.user, saved: [...state.user.saved, id] } }))
}))

// Styles
const s = {
  app: { fontFamily: 'system-ui, -apple-system, sans-serif', background: '#fff', minHeight: '100vh', color: '#111' },
  header: { borderBottom: '1px solid #eee', padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: 0, background: '#fff', zIndex: 100 },
  logo: { fontSize: '18px', fontWeight: 600, letterSpacing: '-0.5px' },
  nav: { display: 'flex', gap: '24px' },
  navItem: { fontSize: '14px', color: '#666', cursor: 'pointer', padding: '4px 0', borderBottom: '2px solid transparent', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '6px' },
  navActive: { color: '#111', borderBottom: '2px solid #111' },
  main: { maxWidth: '680px', margin: '0 auto', padding: '24px' },
  card: { border: '1px solid #eee', padding: '20px', marginBottom: '16px' },
  cardTitle: { fontSize: '15px', fontWeight: 600, marginBottom: '8px' },
  cardMeta: { fontSize: '12px', color: '#888', marginBottom: '12px' },
  cardContent: { fontSize: '14px', lineHeight: 1.6, color: '#333' },
  cardActions: { display: 'flex', gap: '16px', marginTop: '16px', paddingTop: '12px', borderTop: '1px solid #f5f5f5' },
  btn: { background: '#111', color: '#fff', border: 'none', padding: '10px 20px', fontSize: '13px', cursor: 'pointer', fontWeight: 500 },
  btnOut: { background: '#fff', color: '#111', border: '1px solid #111', padding: '10px 20px', fontSize: '13px', cursor: 'pointer', fontWeight: 500 },
  btnSmall: { background: 'transparent', border: 'none', fontSize: '13px', color: '#666', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' },
  input: { width: '100%', border: '1px solid #ddd', padding: '12px', fontSize: '14px', marginBottom: '12px', outline: 'none' },
  textarea: { width: '100%', border: '1px solid #ddd', padding: '12px', fontSize: '14px', marginBottom: '12px', outline: 'none', minHeight: '100px', resize: 'vertical' },
  select: { border: '1px solid #ddd', padding: '10px 12px', fontSize: '13px', background: '#fff', cursor: 'pointer' },
  tag: { display: 'inline-block', padding: '4px 10px', background: '#f5f5f5', fontSize: '12px', marginRight: '8px', marginBottom: '8px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px' },
  stat: { textAlign: 'center', padding: '16px' },
  statNum: { fontSize: '24px', fontWeight: 600 },
  statLabel: { fontSize: '12px', color: '#888', marginTop: '4px' },
  level: { display: 'inline-block', padding: '2px 8px', background: '#111', color: '#fff', fontSize: '11px', fontWeight: 500 },
  modal: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 },
  modalBox: { background: '#fff', padding: '32px', maxWidth: '400px', width: '90%' }
}

const samplePosts = [
  { id: 1, type: 'recipe', title: 'miso glazed eggplant', user: 'tokyo_cook', culture: 'japanese', content: 'slice eggplant, score flesh, brush with white miso paste mixed with mirin. broil until caramelized.', likes: 42, shares: 12 },
  { id: 2, type: 'herb', title: 'berbere: ethiopian soul spice', user: 'habesha_spice', culture: 'ethiopian', content: 'blend of chili, fenugreek, coriander, cardamom, cinnamon, cloves, ginger. essential for doro wat.', likes: 28, shares: 8 },
  { id: 3, type: 'menu', title: 'lebanese mezze spread', user: 'cedar_kitchen', culture: 'lebanese', content: 'hummus, baba ganoush, tabbouleh, fattoush, labneh with zaatar, falafel, grilled halloumi.', likes: 67, shares: 23 },
  { id: 4, type: 'routine', title: 'morning golden milk', user: 'ayur_life', culture: 'indian', content: 'warm oat milk with turmeric, black pepper, ginger, cinnamon, cardamom. add raw honey after cooling.', likes: 89, shares: 34 },
  { id: 5, type: 'knowledge', title: 'fermentation basics', user: 'seoul_kitchen', culture: 'korean', content: 'kimchi requires 2-3% salt ratio, proper vegetable prep, controlled fermentation. room temp 1-2 days, then refrigerate.', likes: 51, shares: 19 }
]


export default function NourishApp() {
  const store = useStore()
  const [view, setView] = useState('feed')
  const [posts, setPosts] = useState(samplePosts)
  const [selectedCulture, setSelectedCulture] = useState(null)
  const [selectedType, setSelectedType] = useState(null)
  const [showCreate, setShowCreate] = useState(false)
  const [showWalletModal, setShowWalletModal] = useState(false)
  const [newPost, setNewPost] = useState({ type: 'recipe', title: '', content: '', culture: 'global' })

  const types = ['recipe', 'menu', 'routine', 'programme', 'herb', 'knowledge']

  const filteredPosts = posts.filter(p => {
    if (selectedCulture && p.culture !== selectedCulture) return false
    if (selectedType && p.type !== selectedType) return false
    return true
  })

  const handleCreatePost = () => {
    if (!newPost.title || !newPost.content) return
    setPosts([{ ...newPost, id: Date.now(), user: store.user.name, likes: 0, shares: 0 }, ...posts])
    store.addXP(50)
    setNewPost({ type: 'recipe', title: '', content: '', culture: 'global' })
    setShowCreate(false)
  }

  const handleLike = (id) => { setPosts(posts.map(p => p.id === id ? { ...p, likes: p.likes + 1 } : p)); store.addXP(5) }
  const handleShare = (id) => { setPosts(posts.map(p => p.id === id ? { ...p, shares: p.shares + 1 } : p)); store.addXP(10) }

  const connectWallet = async (chain) => {
    try {
      if (chain === 'ethereum' && window.ethereum) {
        const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
        store.connectWallet(accounts[0], 'ethereum')
      } else if (chain === 'solana' && window.solana) {
        const resp = await window.solana.connect()
        store.connectWallet(resp.publicKey.toString(), 'solana')
      } else {
        store.connectWallet('0x' + Math.random().toString(16).slice(2, 14), chain)
      }
      setShowWalletModal(false)
      store.addXP(100)
    } catch (err) { console.error(err) }
  }

  const getCurrentLevel = () => store.levels.find(l => l.level === store.user.level) || store.levels[0]
  const getNextLevel = () => store.levels.find(l => l.level === store.user.level + 1)


  const renderFeed = () => (
    <div>
      <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <select style={s.select} value={selectedType || ''} onChange={e => setSelectedType(e.target.value || null)}>
            <option value="">all types</option>
            {types.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <select style={s.select} value={selectedCulture || ''} onChange={e => setSelectedCulture(e.target.value || null)}>
            <option value="">all cultures</option>
            {store.cultures.map(c => <option key={c.id} value={c.id}>{c.flag} {c.name}</option>)}
          </select>
        </div>
        <button style={s.btn} onClick={() => setShowCreate(true)}><Plus size={14} /> share</button>
      </div>
      {showCreate && (
        <div style={{ ...s.card, background: '#fafafa' }}>
          <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '16px' }}>share your knowledge</div>
          <select style={{ ...s.select, marginBottom: '12px', width: '100%' }} value={newPost.type} onChange={e => setNewPost({ ...newPost, type: e.target.value })}>
            {types.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
          <select style={{ ...s.select, marginBottom: '12px', width: '100%' }} value={newPost.culture} onChange={e => setNewPost({ ...newPost, culture: e.target.value })}>
            <option value="global">global</option>
            {store.cultures.map(c => <option key={c.id} value={c.id}>{c.flag} {c.name}</option>)}
          </select>
          <input style={s.input} placeholder="title" value={newPost.title} onChange={e => setNewPost({ ...newPost, title: e.target.value })} />
          <textarea style={s.textarea} placeholder="share your recipe, routine, or knowledge..." value={newPost.content} onChange={e => setNewPost({ ...newPost, content: e.target.value })} />
          <div style={{ display: 'flex', gap: '8px' }}>
            <button style={s.btn} onClick={handleCreatePost}>publish</button>
            <button style={s.btnOut} onClick={() => setShowCreate(false)}>cancel</button>
          </div>
        </div>
      )}
      {filteredPosts.map(post => (
        <div key={post.id} style={s.card}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div><span style={s.tag}>{post.type}</span><span style={s.tag}>{store.cultures.find(c => c.id === post.culture)?.flag || '🌍'} {post.culture}</span></div>
          </div>
          <div style={s.cardTitle}>{post.title}</div>
          <div style={s.cardMeta}>by @{post.user}</div>
          <div style={s.cardContent}>{post.content}</div>
          <div style={s.cardActions}>
            <button style={s.btnSmall} onClick={() => handleLike(post.id)}><Heart size={14} /> {post.likes}</button>
            <button style={s.btnSmall} onClick={() => handleShare(post.id)}><Share2 size={14} /> {post.shares}</button>
            <button style={s.btnSmall} onClick={() => store.savePost(post.id)}><Bookmark size={14} /> save</button>
          </div>
        </div>
      ))}
    </div>
  )


  const renderDiscover = () => (
    <div>
      <div style={{ fontSize: '14px', marginBottom: '24px', color: '#666' }}>explore cultures and their culinary traditions</div>
      <div style={s.grid}>
        {store.cultures.map(culture => (
          <div key={culture.id} style={{ ...s.card, cursor: 'pointer' }} onClick={() => { setSelectedCulture(culture.id); setView('feed') }}>
            <div style={{ fontSize: '32px', marginBottom: '12px' }}>{culture.flag}</div>
            <div style={s.cardTitle}>{culture.name}</div>
            <div style={{ marginTop: '12px' }}>{culture.herbs.map(h => <span key={h} style={s.tag}>{h}</span>)}</div>
          </div>
        ))}
      </div>
    </div>
  )

  const renderMarket = () => (
    <div>
      <div style={{ fontSize: '14px', marginBottom: '24px', color: '#666' }}>herbs, spices & ingredients from around the world</div>
      <div style={s.grid}>
        {store.market.map(item => (
          <div key={item.id} style={s.card}>
            <div style={s.cardTitle}>{item.name}</div>
            <div style={s.cardMeta}>from {item.origin} · by @{item.seller}</div>
            <div style={{ marginTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 600 }}>{item.price} {item.currency}</span>
              <button style={s.btn} onClick={() => store.user.wallet ? store.addXP(100) : setShowWalletModal(true)}>
                {store.user.wallet ? 'buy' : 'connect'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )


  const renderProfile = () => {
    const currentLevel = getCurrentLevel()
    const nextLevel = getNextLevel()
    const progress = nextLevel ? ((store.user.xp - currentLevel.xp) / (nextLevel.xp - currentLevel.xp)) * 100 : 100
    return (
      <div>
        <div style={s.card}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: '20px', fontWeight: 600 }}>@{store.user.name}</div>
              <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                <span style={s.level}>{currentLevel.name}</span>
                <span style={{ fontSize: '13px', color: '#666' }}>level {store.user.level}</span>
              </div>
            </div>
            {store.user.wallet && (
              <div style={{ textAlign: 'right', fontSize: '12px', color: '#888' }}>
                <div>{store.user.wallet.chain}</div>
                <div style={{ fontFamily: 'monospace' }}>{store.user.wallet.address.slice(0, 6)}...{store.user.wallet.address.slice(-4)}</div>
              </div>
            )}
          </div>
          <div style={{ marginTop: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '4px' }}>
              <span>{store.user.xp} XP</span>
              {nextLevel && <span>{nextLevel.xp} XP to {nextLevel.name}</span>}
            </div>
            <div style={{ background: '#eee', height: '4px' }}>
              <div style={{ background: '#111', height: '100%', width: `${progress}%`, transition: 'width 0.3s' }} />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', marginTop: '24px', borderTop: '1px solid #eee', paddingTop: '16px' }}>
            <div style={s.stat}><div style={s.statNum}>{posts.filter(p => p.user === store.user.name).length}</div><div style={s.statLabel}>shared</div></div>
            <div style={s.stat}><div style={s.statNum}>{store.user.following.length}</div><div style={s.statLabel}>following</div></div>
            <div style={s.stat}><div style={s.statNum}>{store.user.saved.length}</div><div style={s.statLabel}>saved</div></div>
            <div style={s.stat}><div style={s.statNum}>{store.user.xp}</div><div style={s.statLabel}>xp</div></div>
          </div>
        </div>
      </div>
    )
  }

  const renderWallet = () => (
    <div>
      <div style={s.card}>
        <div style={s.cardTitle}>wallet</div>
        {store.user.wallet ? (
          <div style={{ marginTop: '16px' }}>
            <div style={{ fontSize: '13px', color: '#888', marginBottom: '4px' }}>connected to {store.user.wallet.chain}</div>
            <div style={{ fontFamily: 'monospace', fontSize: '14px', padding: '12px', background: '#f5f5f5' }}>{store.user.wallet.address}</div>
            <button style={{ ...s.btnOut, marginTop: '16px' }} onClick={() => store.connectWallet(null, null)}>disconnect</button>
          </div>
        ) : (
          <div style={{ marginTop: '16px' }}>
            <div style={{ fontSize: '13px', color: '#666', marginBottom: '16px' }}>connect your wallet to buy, sell, and earn</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button style={s.btnOut} onClick={() => connectWallet('ethereum')}>connect ethereum</button>
              <button style={s.btnOut} onClick={() => connectWallet('solana')}>connect solana</button>
              <button style={s.btnOut} onClick={() => connectWallet('polygon')}>connect polygon</button>
            </div>
          </div>
        )}
      </div>
    </div>
  )


  return (
    <div style={s.app}>
      <header style={s.header}>
        <div style={s.logo}>nourish</div>
        <nav style={s.nav}>
          {[
            { id: 'feed', icon: Home },
            { id: 'discover', icon: Globe },
            { id: 'market', icon: ShoppingBag },
            { id: 'wallet', icon: Wallet },
            { id: 'profile', icon: User }
          ].map(item => (
            <span key={item.id} style={{ ...s.navItem, ...(view === item.id ? s.navActive : {}) }} onClick={() => { setView(item.id); setSelectedCulture(null); setSelectedType(null) }}>
              <item.icon size={16} /> {item.id}
            </span>
          ))}
        </nav>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span style={s.level}>{getCurrentLevel().name}</span>
          <span style={{ fontSize: '13px', color: '#666' }}>{store.user.xp} XP</span>
        </div>
      </header>

      <main style={s.main}>
        {view === 'feed' && renderFeed()}
        {view === 'discover' && renderDiscover()}
        {view === 'market' && renderMarket()}
        {view === 'wallet' && renderWallet()}
        {view === 'profile' && renderProfile()}
      </main>

      {showWalletModal && (
        <div style={s.modal} onClick={() => setShowWalletModal(false)}>
          <div style={s.modalBox} onClick={e => e.stopPropagation()}>
            <div style={{ fontSize: '16px', fontWeight: 600, marginBottom: '16px' }}>connect wallet</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button style={s.btn} onClick={() => connectWallet('ethereum')}>ethereum</button>
              <button style={s.btnOut} onClick={() => connectWallet('solana')}>solana</button>
              <button style={s.btnOut} onClick={() => connectWallet('polygon')}>polygon</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
