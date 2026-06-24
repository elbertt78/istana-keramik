import { useState, useRef } from 'react'
import { tokens } from './styles.js'

// ── Constants ─────────────────────────────────────────────────────────────
const WA_NUMBER = '6287714141252'
const DB_KEY    = 'ik_users'
const SES_KEY   = 'ik_session'
const WL_KEY    = 'ik_wishlist'
const CART_KEY  = 'ik_cart'

const LABEL_MAP = {
  lantai:        'Keramik Lantai',
  dinding:       'Keramik Dinding',
  granit:        'Granit',
  mozaik:        'Mozaik',
  'nat-adhesive':'Nat & Adhesive',
  sanitasi:      'Sanitasi',
  'alat-pasang': 'Alat Pasang',
  perekat:       'Perekat',
}

const PALETTES = {
  lantai:        [{bg:'#F0EDE8',fg:'#7B6B5E',icon:'▪'},{bg:'#EFE7DA',fg:'#8A7A5E',icon:'◈'},{bg:'#E9ECEF',fg:'#5F6B76',icon:'▣'},{bg:'#F4F1ED',fg:'#9C8A70',icon:'⊞'}],
  dinding:       [{bg:'#E8EFF0',fg:'#4A7C8A',icon:'◈'},{bg:'#F3E9EE',fg:'#A4607F',icon:'◉'},{bg:'#EAF0EC',fg:'#5E8A6C',icon:'▪'},{bg:'#EEF2F5',fg:'#5A7A9A',icon:'▦'}],
  granit:        [{bg:'#EAEAEA',fg:'#777',icon:'▪'},{bg:'#E5E5E5',fg:'#333',icon:'◾'},{bg:'#F1ECE0',fg:'#9C8A5C',icon:'⬡'},{bg:'#EFE7F0',fg:'#7A5C8A',icon:'◆'}],
  mozaik:        [{bg:'#EDE8F5',fg:'#6B4FA8',icon:'⊞'},{bg:'#E9E9E4',fg:'#7A7A6E',icon:'○'},{bg:'#E6EEF6',fg:'#3A6FA0',icon:'◉'},{bg:'#EEF0F2',fg:'#6A7A8A',icon:'▦'}],
  'nat-adhesive':[{bg:'#EFF3F8',fg:'#3A6FA0',icon:'●'},{bg:'#ECECEC',fg:'#6B6B6B',icon:'●'},{bg:'#E9EEF2',fg:'#516B80',icon:'●'},{bg:'#F2F0EC',fg:'#8A7A5E',icon:'●'}],
  sanitasi:      [{bg:'#F3F3F3',fg:'#777',icon:'◎'},{bg:'#EFF2F5',fg:'#4A7C8A',icon:'◎'},{bg:'#ECECEC',fg:'#5A5A5A',icon:'◎'},{bg:'#F0F4F8',fg:'#4A6A8A',icon:'◎'}],
  'alat-pasang': [{bg:'#EAF0F4',fg:'#3A6FA0',icon:'⚙'},{bg:'#F1EFEA',fg:'#8A7A5E',icon:'⚙'},{bg:'#ECECEC',fg:'#6B6B6B',icon:'⚙'},{bg:'#EEF0F6',fg:'#4A5E80',icon:'⚙'}],
  perekat:       [{bg:'#F1EFEA',fg:'#8A7A5E',icon:'◈'},{bg:'#ECECEC',fg:'#6B6B6B',icon:'◈'},{bg:'#EEF0F6',fg:'#4A5E80',icon:'◈'},{bg:'#F2F0EC',fg:'#7A6A4E',icon:'◈'}],
}
const DEFAULT_PAL = [{bg:'#F0EDE8',fg:'#7B6B5E',icon:'▪'},{bg:'#EAEAEA',fg:'#888',icon:'▣'},{bg:'#E8EFF0',fg:'#4A7C8A',icon:'◈'},{bg:'#EDE8F5',fg:'#6B4FA8',icon:'◉'}]

// ── Sample product data ────────────────────────────────────────────────────
const PRODUCTS = [
  { pid:'lantai_roman_60x60_0',   name:'Roman Granit 60×60 Polished',    category:'lantai',        size:'60x60', finishing:'polished', price:'Rp 145.000/m²', orig:'Rp 180.000', stock:'Stok tersedia',     stars:'★★★★★', meta:'240 terjual', badge:'PROMO', badgeCls:'pbadge-sale' },
  { pid:'lantai_milan_40x40_1',   name:'Milan Ceramic 40×40 Matte',      category:'lantai',        size:'40x40', finishing:'matte',    price:'Rp 89.000/m²',  orig:'',           stock:'Stok tersedia',     stars:'★★★★☆', meta:'158 terjual', badge:'',      badgeCls:'' },
  { pid:'dinding_metro_25x40_2',  name:'Metro Dinding 25×40 Glossy',     category:'dinding',       size:'25x40', finishing:'glossy',   price:'Rp 95.000/m²',  orig:'',           stock:'Stok tersedia',     stars:'★★★★★', meta:'312 terjual', badge:'BARU',  badgeCls:'pbadge-new' },
  { pid:'granit_vitto_60x60_3',   name:'Vitto Granit 60×60 Matt',        category:'granit',        size:'60x60', finishing:'matte',    price:'Rp 175.000/m²', orig:'Rp 210.000', stock:'Stok tersedia',     stars:'★★★★★', meta:'89 terjual',  badge:'PROMO', badgeCls:'pbadge-sale' },
  { pid:'mozaik_glass_30x30_4',   name:'Glass Mozaik 30×30 Mix',         category:'mozaik',        size:'30x30', finishing:'glossy',   price:'Rp 225.000/m²', orig:'',           stock:'Stok tersedia',     stars:'★★★★☆', meta:'47 terjual',  badge:'',      badgeCls:'' },
  { pid:'sanitasi_closet_5',      name:'Closet Duduk Standar',           category:'sanitasi',      size:'',      finishing:'',         price:'Rp 850.000/unit',orig:'Rp 950.000', stock:'Stok tersedia',     stars:'★★★★★', meta:'203 terjual', badge:'PROMO', badgeCls:'pbadge-sale' },
  { pid:'nat_tile_grout_6',       name:'Nat Keramik 2mm Abu-abu 5kg',    category:'nat-adhesive',  size:'',      finishing:'',         price:'Rp 35.000/kg',  orig:'',           stock:'Stok tersedia',     stars:'★★★★☆', meta:'521 terjual', badge:'',      badgeCls:'' },
  { pid:'perekat_mortar_7',       name:'Mortar Perekat Keramik 25kg',    category:'perekat',       size:'',      finishing:'',         price:'Rp 65.000/sak', orig:'',           stock:'Stok tersedia',     stars:'★★★★★', meta:'399 terjual', badge:'',      badgeCls:'' },
  { pid:'lantai_granite_80x80_8', name:'Granit 80×80 Polished White',    category:'lantai',        size:'80x80', finishing:'polished', price:'Rp 220.000/m²', orig:'',           stock:'Stok tersedia',     stars:'★★★★★', meta:'76 terjual',  badge:'BARU',  badgeCls:'pbadge-new' },
  { pid:'dinding_subway_10x20_9', name:'Subway Tile 10×20 White Glossy', category:'dinding',       size:'10x20', finishing:'glossy',   price:'Rp 72.000/m²',  orig:'',           stock:'Stok tersedia',     stars:'★★★★☆', meta:'287 terjual', badge:'',      badgeCls:'' },
  { pid:'alat_tile_cutter_10',    name:'Tile Cutter Manual 60cm',        category:'alat-pasang',   size:'',      finishing:'',         price:'Rp 350.000/unit',orig:'Rp 420.000', stock:'Stok tersedia',     stars:'★★★★★', meta:'134 terjual', badge:'PROMO', badgeCls:'pbadge-sale' },
  { pid:'sanitasi_wastafel_11',   name:'Wastafel Tanam Oval Putih',      category:'sanitasi',      size:'',      finishing:'',         price:'Rp 450.000/unit',orig:'',           stock:'Stok tersedia',     stars:'★★★★☆', meta:'92 terjual',  badge:'',      badgeCls:'' },
]

// ── Storage helpers ────────────────────────────────────────────────────────
const storage = {
  get: (k, def) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : def } catch { return def } },
  set: (k, v)   => localStorage.setItem(k, JSON.stringify(v)),
  del: (k)       => localStorage.removeItem(k),
}

function hashPw(pw) {
  let h = 0
  for (let i = 0; i < pw.length; i++) { h = ((h << 5) - h) + pw.charCodeAt(i); h |= 0 }
  return h.toString(36)
}

// ── Toast ──────────────────────────────────────────────────────────────────
function Toast({ message, show }) {
  return (
    <div className={`cart-toast${show ? ' show' : ''}`}>
      🛍 <span>{message}</span>
    </div>
  )
}

// ── Product image tile ─────────────────────────────────────────────────────
function ProdImg({ category, idx = 0, size = 120, iconSize = 40 }) {
  const pals = PALETTES[category] || DEFAULT_PAL
  const pal  = pals[idx % pals.length]
  return (
    <div style={{ width: '100%', height: size, background: pal.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: iconSize, color: pal.fg, flexShrink: 0 }}>
      {pal.icon}
    </div>
  )
}

// ── Product Card ───────────────────────────────────────────────────────────
function ProductCard({ prod, wishlist, onToggleWish, onAddCart, onOrderWA, onOpenDetail }) {
  const inWish = wishlist.some(w => w.pid === prod.pid)
  return (
    <div className="prod-card" onClick={() => onOpenDetail(prod.pid)}>
      <div className="pimg">
        <ProdImg category={prod.category} size={120} iconSize={40} />
        {prod.badge && <span className={`pbadge ${prod.badgeCls}`}>{prod.badge}</span>}
        <button
          className={`pwish${inWish ? ' active' : ''}`}
          onClick={e => { e.stopPropagation(); onToggleWish(prod) }}
          title={inWish ? 'Hapus dari Wishlist' : 'Tambah ke Wishlist'}
        >
          {inWish ? '❤' : '♡'}
        </button>
      </div>
      <div className="pinfo">
        <div className="pname">{prod.name}</div>
        <div className="pmeta">
          <span className="pstars">{prod.stars}</span>
          <span>{prod.meta}</span>
        </div>
        <div className="pprice">{prod.price}</div>
        {prod.orig && <div className="porig">{prod.orig}</div>}
        <div className="pstock">✓ {prod.stock}</div>
        <div className="pcard-actions">
          <button className="btn-cart" onClick={e => { e.stopPropagation(); onAddCart(prod) }}>
            🛒 Keranjang
          </button>
          <button className="btn-order" onClick={e => { e.stopPropagation(); onOrderWA(prod) }}>
            💬 Pesan
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Home Page ──────────────────────────────────────────────────────────────
function HomePage({ onNavigate }) {
  const trustItems = [
    { icon: '🚚', label: 'Pengiriman Cepat', sub: 'Ke seluruh Indonesia' },
    { icon: '🏆', label: 'Produk Original', sub: 'Garansi resmi pabrik' },
    { icon: '💬', label: 'Konsultasi Gratis', sub: 'Tim ahli siap bantu' },
    { icon: '↩️', label: 'Retur Mudah', sub: 'Cacat pabrik diganti' },
  ]
  return (
    <>
      {/* Hero */}
      <div className="hero">
        <div className="hero-accent" />
        <div className="hero-accent2" />
        <div>
          <div className="hero-label">ISTANA KERAMIK SEMARANG</div>
          <h1 className="hero-h1">
            Keramik & Granit<br /><em>Terbaik</em> untuk<br />Hunian Anda
          </h1>
          <p className="hero-desc">
            Distributor keramik, granit, mozaik, dan sanitasi terpercaya. Kualitas premium, harga bersaing.
          </p>
          <div className="hero-actions">
            <button className="btn-hero-p" onClick={() => onNavigate('produk')}>
              Jelajahi Produk →
            </button>
            <a className="btn-hero-s" href={`https://wa.me/${WA_NUMBER}?text=Halo, saya ingin konsultasi produk keramik.`} target="_blank" rel="noopener">
              💬 WhatsApp
            </a>
          </div>
        </div>
        <div className="hero-mosaic">
          {['⬛','🔷','⬜','◆','▪'].map((ic, i) => (
            <div key={i} className="mosaic-tile" style={{ fontSize: 22, color: '#fff' }}>{ic}</div>
          ))}
        </div>
      </div>

      {/* Trust strip */}
      <div className="trust-strip">
        {trustItems.map((t, i) => (
          <div key={i} className="trust-item">
            <div className="trust-icon">{t.icon}</div>
            <div>
              <div className="trust-label">{t.label}</div>
              <div className="trust-sub">{t.sub}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Category quick links */}
      <div style={{ padding: '1.5rem' }}>
        <div className="sec-header">
          <div className="sec-title"><div className="sec-line" />Kategori Produk</div>
          <button className="see-all" onClick={() => onNavigate('produk')}>Lihat Semua →</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(130px,1fr))', gap: 10 }}>
          {Object.entries(LABEL_MAP).map(([key, label]) => (
            <button
              key={key}
              onClick={() => onNavigate('produk', { kategori: key })}
              style={{
                background: '#fff', border: '0.5px solid #e5e7eb', borderRadius: 10,
                padding: '14px 8px', cursor: 'pointer', textAlign: 'center',
                fontSize: 13, fontWeight: 500, color: tokens.textPrimary, transition: 'all .2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = tokens.brand; e.currentTarget.style.color = tokens.brand }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.color = tokens.textPrimary }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Promo banner */}
      <div style={{ padding: '0 1.5rem 1.5rem' }}>
        <div className="promo-banner">
          <div className="promo-icon">🎁</div>
          <div>
            <div className="promo-title">Promo Akhir Tahun!</div>
            <div className="promo-desc">Diskon hingga 30% untuk keramik lantai pilihan.</div>
          </div>
          <button className="promo-btn" onClick={() => onNavigate('produk', { kategori: 'lantai' })}>
            Lihat Promo
          </button>
        </div>
      </div>
    </>
  )
}

// ── Produk Page ────────────────────────────────────────────────────────────
function ProdukPage({ params, wishlist, onToggleWish, onAddCart, onOrderWA, onOpenDetail, onNavigate }) {
  const { kategori = '', ukuran = '', finishing = '' } = params

  const filtered = PRODUCTS.filter(p => {
    if (kategori  && p.category  !== kategori)  return false
    if (ukuran    && p.size      !== ukuran)    return false
    if (finishing && p.finishing !== finishing) return false
    return true
  })

  const heading = kategori && LABEL_MAP[kategori]
    ? LABEL_MAP[kategori]
    : ukuran    ? `Ukuran ${ukuran.replace('x', '×')}`
    : finishing ? `Finishing ${finishing.charAt(0).toUpperCase() + finishing.slice(1)}`
    : 'Semua Produk'

  const filterSizes     = ['30x30', '40x40', '60x60', '80x80', '10x20', '25x40']
  const filterFinishing = ['polished', 'matte', 'glossy']

  return (
    <div className="layout">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-title">Kategori</div>
        <button
          className={`sidebar-item${!kategori && !ukuran && !finishing ? ' active' : ''}`}
          onClick={() => onNavigate('produk', {})}
        >Semua Produk</button>
        {Object.entries(LABEL_MAP).map(([k, l]) => (
          <button
            key={k}
            className={`sidebar-item${kategori === k ? ' active' : ''}`}
            onClick={() => onNavigate('produk', { kategori: k })}
          >{l}</button>
        ))}

        <div className="sidebar-title" style={{ marginTop: 12 }}>Ukuran</div>
        {filterSizes.map(s => (
          <button
            key={s}
            className={`sidebar-item${ukuran === s ? ' active' : ''}`}
            onClick={() => onNavigate('produk', { ukuran: s })}
          >{s.replace('x', '×')}</button>
        ))}

        <div className="sidebar-title" style={{ marginTop: 12 }}>Finishing</div>
        {filterFinishing.map(f => (
          <button
            key={f}
            className={`sidebar-item${finishing === f ? ' active' : ''}`}
            onClick={() => onNavigate('produk', { finishing: f })}
          >{f.charAt(0).toUpperCase() + f.slice(1)}</button>
        ))}
      </div>

      {/* Content */}
      <div className="content">
        <div className="sec-header">
          <div className="sec-title"><div className="sec-line" />{heading}</div>
          <span id="produk-count" style={{ fontSize: 12, color: tokens.textSecondary }}>
            {filtered.length} produk ditemukan
          </span>
        </div>

        {/* Filter chips */}
        <div className="cat-row">
          {[
            { label: 'Semua', params: {} },
            { label: 'Ukuran 60×60', params: { ukuran: '60x60' } },
            { label: 'Ukuran 40×40', params: { ukuran: '40x40' } },
            { label: 'Polished', params: { finishing: 'polished' } },
            { label: 'Matte', params: { finishing: 'matte' } },
            { label: 'Glossy', params: { finishing: 'glossy' } },
          ].map(chip => {
            const active =
              (chip.label === 'Semua' && !kategori && !ukuran && !finishing) ||
              (chip.params.ukuran    && ukuran    === chip.params.ukuran)    ||
              (chip.params.finishing && finishing === chip.params.finishing)
            return (
              <button
                key={chip.label}
                className={`cat-chip${active ? ' active' : ''}`}
                onClick={() => onNavigate('produk', chip.params)}
              >{chip.label}</button>
            )
          })}
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">😶 Belum ada produk untuk filter ini.</div>
        ) : (
          <div className="prod-grid">
            {filtered.map(p => (
              <ProductCard
                key={p.pid} prod={p} wishlist={wishlist}
                onToggleWish={onToggleWish} onAddCart={onAddCart}
                onOrderWA={onOrderWA} onOpenDetail={onOpenDetail}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

// ── Detail Page ────────────────────────────────────────────────────────────
function DetailPage({ pid, wishlist, onToggleWish, onAddCart, onBack }) {
  const [thumbIdx, setThumbIdx] = useState(0)
  const prod = PRODUCTS.find(p => p.pid === pid)

  if (!prod) return (
    <div className="content empty-state">
      <div style={{ fontSize: 40, marginBottom: 12 }}>😶</div>
      <div>Produk tidak ditemukan.</div>
      <button className="detail-back" style={{ marginTop: 16 }} onClick={onBack}>← Kembali</button>
    </div>
  )

  const inWish = wishlist.some(w => w.pid === prod.pid)
  const pals   = PALETTES[prod.category] || DEFAULT_PAL
  const pal    = pals[thumbIdx % pals.length]

  const specs = [
    prod.category && ['Kategori',      LABEL_MAP[prod.category] || prod.category],
    prod.size      && ['Ukuran',        prod.size.replace('x', '×') + ' cm'],
    prod.finishing && ['Finishing',     prod.finishing.charAt(0).toUpperCase() + prod.finishing.slice(1)],
    ['Ketersediaan', 'Stok Tersedia'],
    ['Pengiriman',   'Dari Semarang ke seluruh Indonesia'],
    ['Garansi',      'Garansi cacat pabrik'],
  ].filter(Boolean)

  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    `Halo, saya tertarik dengan produk: ${prod.name} (${prod.price}). Apakah masih tersedia?`
  )}`

  return (
    <div className="content">
      <button className="detail-back" onClick={onBack}>← Kembali</button>
      <div className="detail-layout">
        {/* Gallery */}
        <div className="detail-gallery">
          <div className="detail-main-img" style={{ background: pal.bg, fontSize: 80, color: pal.fg }}>
            {pal.icon}
          </div>
          <div className="detail-thumbs">
            {pals.map((p, i) => (
              <div
                key={i}
                className={`detail-thumb${thumbIdx === i ? ' active' : ''}`}
                style={{ background: p.bg, fontSize: 26, color: p.fg }}
                onClick={() => setThumbIdx(i)}
              >{p.icon}</div>
            ))}
          </div>
          <div style={{ padding: '0 12px 12px', fontSize: 11, color: tokens.textTertiary, textAlign: 'center', fontStyle: 'italic' }}>
            Foto ilustrasi — dapat diganti dengan foto produk asli
          </div>
        </div>

        {/* Info */}
        <div className="detail-info">
          <div className="detail-badge-row">
            {prod.badge && <span className={`pbadge ${prod.badgeCls}`} style={{ fontSize: 11, padding: '3px 8px', borderRadius: 4 }}>{prod.badge}</span>}
            <span style={{ fontSize: 11, background: '#EFF6FF', color: '#1E40AF', padding: '3px 8px', borderRadius: 4, fontWeight: 500 }}>{LABEL_MAP[prod.category] || prod.category}</span>
            {prod.size && <span style={{ fontSize: 11, background: '#F0FDF4', color: '#166534', padding: '3px 8px', borderRadius: 4, fontWeight: 500 }}>{prod.size.replace('x', '×')}</span>}
          </div>
          <div className="detail-name">{prod.name}</div>
          <div className="detail-meta-row">
            <span className="pstars">{prod.stars}</span>
            <span>{prod.meta}</span>
            <span style={{ color: tokens.borderPrimary }}>|</span>
            <span>{prod.stock}</span>
          </div>
          <div className="detail-price">{prod.price}</div>
          {prod.orig && <div className="detail-orig">{prod.orig}</div>}

          <div className="detail-specs">
            {specs.map(([k, v]) => (
              <div key={k} className="detail-spec-row">
                <span className="detail-spec-label">{k}</span>
                <span className="detail-spec-val">{v}</span>
              </div>
            ))}
          </div>

          <div className="detail-actions">
            <button
              className={`btn-detail-wish${inWish ? ' liked' : ''}`}
              onClick={() => onToggleWish(prod)}
              title={(inWish ? 'Hapus dari' : 'Tambah ke') + ' Wishlist'}
            >{inWish ? '❤' : '♡'}</button>
            <a className="detail-wa" href={waHref} target="_blank" rel="noopener">
              💬 Tanya Stok
            </a>
            <button className="btn-detail-buy" onClick={() => onAddCart(prod)}>
              🛒 Tambah Keranjang
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Wishlist Page ──────────────────────────────────────────────────────────
function WishlistPage({ wishlist, onToggleWish, onAddCart, onOrderWA, onOpenDetail, onNavigate }) {
  const clearAll = () => {
    if (window.confirm('Hapus semua produk dari wishlist?')) onToggleWish(null, true)
  }
  return (
    <div className="content">
      <div className="sec-header">
        <div className="sec-title">
          <div className="sec-line" />Wishlist
          <span style={{ fontSize: 12, fontWeight: 400, color: tokens.textSecondary, marginLeft: 6 }}>
            {wishlist.length} produk
          </span>
        </div>
        {wishlist.length > 0 && (
          <button onClick={clearAll} style={{ fontSize: 12, color: tokens.brand, background: 'none', border: `0.5px solid ${tokens.brand}`, borderRadius: 20, padding: '4px 12px', cursor: 'pointer' }}>
            Hapus Semua
          </button>
        )}
      </div>

      {wishlist.length === 0 ? (
        <div className="empty-state">
          <div style={{ fontSize: 40, marginBottom: 12 }}>🤍</div>
          <div style={{ marginBottom: 16 }}>Wishlist Anda masih kosong.</div>
          <button onClick={() => onNavigate('produk')} style={{ background: tokens.brand, color: '#fff', border: 'none', borderRadius: 9, padding: '10px 22px', cursor: 'pointer', fontWeight: 600 }}>
            Jelajahi Produk
          </button>
        </div>
      ) : (
        <div className="prod-grid">
          {wishlist.map(w => {
            const fullProd = PRODUCTS.find(p => p.pid === w.pid) || w
            return (
              <ProductCard key={w.pid} prod={fullProd} wishlist={wishlist}
                onToggleWish={onToggleWish} onAddCart={onAddCart}
                onOrderWA={onOrderWA} onOpenDetail={onOpenDetail} />
            )
          })}
        </div>
      )}
    </div>
  )
}

// ── Cart Page ──────────────────────────────────────────────────────────────
function CartPage({ cart, onQty, onRemove, onClear, onNavigate }) {
  const totalQty = cart.reduce((s, i) => s + (i.qty || 1), 0)

  const waMsg = 'Halo Istana Keramik, saya ingin memesan:\n\n'
    + cart.map((i, n) => `${n + 1}. *${i.name}* (${i.price}) x${i.qty || 1}`).join('\n')
    + '\n\nMohon informasi total harga dan cara pembayaran. Terima kasih.'

  return (
    <div className="content">
      <div className="sec-header">
        <div className="sec-title">
          <div className="sec-line" />Keranjang Belanja
          <span style={{ fontSize: 12, fontWeight: 400, color: tokens.textSecondary, marginLeft: 6 }}>
            {totalQty} item
          </span>
        </div>
        {cart.length > 0 && (
          <button onClick={onClear} style={{ fontSize: 12, color: tokens.brand, background: 'none', border: `0.5px solid ${tokens.brand}`, borderRadius: 20, padding: '4px 12px', cursor: 'pointer' }}>
            Kosongkan
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div style={{ background: '#fff', border: '0.5px solid #e5e7eb', borderRadius: 14, padding: '2.5rem', textAlign: 'center' }}>
          <div style={{ fontSize: 36, marginBottom: 12 }}>🛒</div>
          <p style={{ color: tokens.textSecondary, fontSize: 14, lineHeight: 1.7 }}>Keranjang belanja Anda masih kosong.</p>
          <button onClick={() => onNavigate('produk')} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: '1rem', background: tokens.brand, color: '#fff', borderRadius: 10, padding: '10px 20px', fontSize: 13, fontWeight: 500, border: 'none', cursor: 'pointer' }}>
            Jelajahi Produk ↗
          </button>
        </div>
      ) : (
        <div style={{ background: '#fff', border: '0.5px solid #e5e7eb', borderRadius: 14, padding: '0.5rem 1.25rem' }}>
          {cart.map((item, idx) => {
            const prodCategory = PRODUCTS.find(p => p.pid === item.pid)?.category || ''
            const pal = (PALETTES[prodCategory] || DEFAULT_PAL)[0]
            return (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: '0.5px solid #f3f4f6' }}>
                <div style={{ width: 52, height: 52, borderRadius: 10, background: pal.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, color: pal.fg, flexShrink: 0 }}>
                  {pal.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 500, color: tokens.textPrimary, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.name}</div>
                  <div style={{ fontSize: 13, color: tokens.brand, fontWeight: 600, marginTop: 2 }}>{item.price}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                  <button onClick={() => onQty(idx, -1)} style={{ width: 26, height: 26, borderRadius: 6, border: '0.5px solid #e5e7eb', background: '#fff', cursor: 'pointer', fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>−</button>
                  <span style={{ fontSize: 13, fontWeight: 500, minWidth: 20, textAlign: 'center' }}>{item.qty || 1}</span>
                  <button onClick={() => onQty(idx, 1)} style={{ width: 26, height: 26, borderRadius: 6, border: '0.5px solid #e5e7eb', background: '#fff', cursor: 'pointer', fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>+</button>
                </div>
                <button onClick={() => onRemove(idx)} style={{ width: 30, height: 30, borderRadius: 8, border: 'none', background: '#FEF2F2', color: tokens.brand, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>🗑</button>
              </div>
            )
          })}
          <a
            href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waMsg)}`}
            target="_blank" rel="noopener"
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, margin: '1.25rem 0 0.5rem', background: '#25D366', color: '#fff', borderRadius: 10, padding: 13, fontSize: 14, fontWeight: 500, textDecoration: 'none' }}
          >
            💬 Pesan Semua via WhatsApp
          </a>
        </div>
      )}
    </div>
  )
}

// ── Login Page ─────────────────────────────────────────────────────────────
function LoginPage({ onSuccess, onNavigate }) {
  const [step,   setStep]  = useState(1)
  const [email,  setEmail] = useState('')
  const [pass,   setPass]  = useState('')
  const [showPw, setShowPw]= useState(false)
  const [msg,    setMsg]   = useState(null)

  const doLogin = () => {
    setMsg(null)
    if (!email) return setMsg({ type: 'error', text: 'Email wajib diisi.' })
    if (!pass)  return setMsg({ type: 'error', text: 'Kata sandi wajib diisi.' })
    const users = storage.get(DB_KEY, [])
    const user  = users.find(u => u.email === email.toLowerCase() && u.provider === 'email')
    if (!user || user.pw !== hashPw(pass)) return setMsg({ type: 'error', text: 'Email atau kata sandi salah.' })
    const ses = { id: user.id, name: user.name, email: user.email, photo: user.photo, provider: 'email' }
    storage.set(SES_KEY, ses)
    onSuccess(ses)
  }

  const doForgot = () => {
    setMsg(null)
    if (!email) return setMsg({ type: 'error', text: 'Masukkan email Anda.' })
    const users = storage.get(DB_KEY, [])
    if (!users.find(u => u.email === email.toLowerCase())) return setMsg({ type: 'error', text: 'Email tidak terdaftar.' })
    setMsg({ type: 'info', text: 'Karena autentikasi disimpan lokal, reset kata sandi tidak tersedia. Silakan hubungi admin toko.' })
  }

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">🏛</div>
          <div className="auth-title">{step === 1 ? 'Masuk ke Akun' : 'Lupa Kata Sandi'}</div>
          <div className="auth-sub">Istana Keramik Semarang</div>
        </div>
        <div className="auth-body">
          {msg && (
            <div className={`msg-box show ${msg.type}`}>
              <span>{msg.type === 'error' ? '⚠️' : msg.type === 'success' ? '✅' : 'ℹ️'}</span>
              <span>{msg.text}</span>
            </div>
          )}
          <div className="form-group">
            <label className="form-label">Email</label>
            <input className="form-input" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="email@contoh.com" />
          </div>
          {step === 1 && (
            <div className="form-group">
              <label className="form-label">Kata Sandi</label>
              <div className="input-wrap">
                <input className="form-input" type={showPw ? 'text' : 'password'} value={pass} onChange={e => setPass(e.target.value)} placeholder="Kata sandi Anda" onKeyDown={e => e.key === 'Enter' && doLogin()} />
                <span className="input-icon" onClick={() => setShowPw(!showPw)}>{showPw ? '🙈' : '👁'}</span>
              </div>
              <div style={{ textAlign: 'right', marginTop: 6 }}>
                <button className="auth-link" onClick={() => { setStep(2); setMsg(null) }}>Lupa kata sandi?</button>
              </div>
            </div>
          )}
          <button className="btn-primary" onClick={step === 1 ? doLogin : doForgot}>
            {step === 1 ? 'Masuk' : 'Kirim'}
          </button>
          {step === 2 && (
            <button className="btn-primary" style={{ marginTop: 8, background: '#f3f4f6', color: tokens.textPrimary }} onClick={() => { setStep(1); setMsg(null) }}>
              ← Kembali ke Login
            </button>
          )}
          {step === 1 && (
            <div className="auth-footer">
              Belum punya akun?{' '}
              <button className="auth-link" onClick={() => onNavigate('daftar')}>Daftar</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ── Register Page ──────────────────────────────────────────────────────────
function DaftarPage({ onSuccess, onNavigate }) {
  const [step,   setStep]  = useState(1)
  const [name,   setName]  = useState('')
  const [email,  setEmail] = useState('')
  const [pass,   setPass]  = useState('')
  const [pass2,  setPass2] = useState('')
  const [showPw, setShowPw]= useState(false)
  const [msg,    setMsg]   = useState(null)

  const strengthLevels = [
    { w: '0%',   c: '#e5e7eb', t: '' },
    { w: '25%',  c: '#ef4444', t: 'Lemah' },
    { w: '50%',  c: '#f97316', t: 'Cukup' },
    { w: '75%',  c: '#eab308', t: 'Baik' },
    { w: '100%', c: '#22c55e', t: 'Kuat' },
  ]
  const strengthScore = [pass.length >= 8, /[A-Z]/.test(pass), /[0-9]/.test(pass), /[^A-Za-z0-9]/.test(pass)].filter(Boolean).length
  const strength = strengthLevels[strengthScore]

  const doRegister = () => {
    setMsg(null)
    if (!name)  return setMsg({ type: 'error', text: 'Nama lengkap wajib diisi.' })
    if (!email) return setMsg({ type: 'error', text: 'Email wajib diisi.' })
    if (!/\S+@\S+\.\S+/.test(email)) return setMsg({ type: 'error', text: 'Format email tidak valid.' })
    if (pass.length < 8) return setMsg({ type: 'error', text: 'Kata sandi minimal 8 karakter.' })
    if (pass !== pass2)  return setMsg({ type: 'error', text: 'Konfirmasi kata sandi tidak cocok.' })
    const users = storage.get(DB_KEY, [])
    if (users.find(u => u.email === email.toLowerCase())) return setMsg({ type: 'error', text: 'Email sudah terdaftar. Silakan masuk.' })
    const user = { id: 'ep_' + Date.now(), name, email: email.toLowerCase(), pw: hashPw(pass), photo: '', provider: 'email' }
    storage.set(DB_KEY, [...users, user])
    const ses = { id: user.id, name: user.name, email: user.email, photo: '', provider: 'email' }
    storage.set(SES_KEY, ses)
    setStep(2)
    setTimeout(() => onSuccess(ses), 1500)
  }

  if (step === 2) return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">✅</div>
          <div className="auth-title">Akun Berhasil Dibuat!</div>
          <div className="auth-sub">Mengalihkan ke halaman utama...</div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="auth-wrap">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">🏛</div>
          <div className="auth-title">Buat Akun Baru</div>
          <div className="auth-sub">Daftar untuk pengalaman belanja lebih mudah</div>
        </div>
        <div className="auth-body">
          {msg && (
            <div className="msg-box show error">
              <span>⚠️</span><span>{msg.text}</span>
            </div>
          )}
          {[
            ['Nama Lengkap', 'text',  name,  setName,  'Nama Anda'],
            ['Email',        'email', email, setEmail, 'email@contoh.com'],
          ].map(([label, type, val, setVal, ph]) => (
            <div key={label} className="form-group">
              <label className="form-label">{label}</label>
              <input className="form-input" type={type} value={val} onChange={e => setVal(e.target.value)} placeholder={ph} />
            </div>
          ))}
          <div className="form-group">
            <label className="form-label">Kata Sandi</label>
            <div className="input-wrap">
              <input className="form-input" type={showPw ? 'text' : 'password'} value={pass} onChange={e => setPass(e.target.value)} placeholder="Minimal 8 karakter" />
              <span className="input-icon" onClick={() => setShowPw(!showPw)}>{showPw ? '🙈' : '👁'}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
              <div style={{ flex: 1, height: 3, borderRadius: 2, background: '#e5e7eb' }}>
                <div className="pw-strength" style={{ width: strength.w, background: strength.c }} />
              </div>
              <span style={{ fontSize: 11, color: strength.c, fontWeight: 600, minWidth: 36 }}>{strength.t}</span>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Konfirmasi Kata Sandi</label>
            <input className="form-input" type="password" value={pass2} onChange={e => setPass2(e.target.value)} placeholder="Ulangi kata sandi" />
          </div>
          <button className="btn-primary" onClick={doRegister}>Buat Akun</button>
          <div className="auth-footer">
            Sudah punya akun?{' '}
            <button className="auth-link" onClick={() => onNavigate('login')}>Masuk</button>
          </div>
        </div>
      </div>
    </div>
  )
}

// ── Simple Info Page ───────────────────────────────────────────────────────
function InfoPage({ title, icon, children }) {
  return (
    <div className="content" style={{ maxWidth: 600, margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: 24 }}>
        <div style={{ fontSize: 48, marginBottom: 12 }}>{icon}</div>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: tokens.textPrimary }}>{title}</h2>
      </div>
      {children}
    </div>
  )
}

// ── Main App ───────────────────────────────────────────────────────────────
export default function App() {
  const [route,    setRoute]    = useState('home')
  const [params,   setParams]   = useState({})
  const [session,  setSession]  = useState(() => storage.get(SES_KEY, null))
  const [wishlist, setWishlist] = useState(() => storage.get(WL_KEY, []))
  const [cart,     setCart]     = useState(() => storage.get(CART_KEY, []))
  const [toast,    setToast]    = useState({ msg: '', show: false })
  const toastTimer = useRef(null)

  const showToast = msg => {
    setToast({ msg, show: true })
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(t => ({ ...t, show: false })), 2500)
  }

  const navigate = (r, p = {}) => { setRoute(r); setParams(p); window.scrollTo(0, 0) }

  // Wishlist
  const toggleWish = (prod, clearAll = false) => {
    if (clearAll) { setWishlist([]); storage.set(WL_KEY, []); return }
    setWishlist(prev => {
      const idx  = prev.findIndex(w => w.pid === prod.pid)
      const next = idx >= 0 ? prev.filter((_, i) => i !== idx) : [...prev, prod]
      storage.set(WL_KEY, next)
      if (idx < 0) showToast((prod.name || 'Produk').substring(0, 28) + ' ditambahkan ke Wishlist ❤️')
      return next
    })
  }

  // Cart
  const addToCart = prod => {
    setCart(prev => {
      const idx  = prev.findIndex(i => i.pid === prod.pid)
      const next = idx >= 0
        ? prev.map((i, j) => j === idx ? { ...i, qty: (i.qty || 1) + 1 } : i)
        : [...prev, { pid: prod.pid, name: prod.name, price: prod.price, qty: 1 }]
      storage.set(CART_KEY, next)
      return next
    })
    showToast((prod.name || 'Produk').substring(0, 28) + ' ditambahkan ke keranjang')
  }

  const orderWA = prod => {
    const msg = `Halo Istana Keramik, saya ingin memesan:\n\n🛒 *${prod.name}*\n💰 Harga: ${prod.price}\n\nMohon informasi ketersediaan stok dan cara pembayaran. Terima kasih.`
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank')
  }

  const cartQty = (idx, delta) => {
    setCart(prev => {
      const next = prev.map((i, j) => j === idx ? { ...i, qty: Math.max(1, (i.qty || 1) + delta) } : i)
      storage.set(CART_KEY, next)
      return next
    })
  }

  const cartRemove = idx => {
    setCart(prev => { const next = prev.filter((_, j) => j !== idx); storage.set(CART_KEY, next); return next })
  }

  const clearCart = () => {
    if (!window.confirm('Kosongkan keranjang?')) return
    setCart([]); storage.set(CART_KEY, [])
  }

  const logout = () => { storage.del(SES_KEY); setSession(null); navigate('home') }

  const cartCount = cart.reduce((s, i) => s + (i.qty || 1), 0)

  const commonProps = {
    wishlist, onToggleWish: toggleWish, onAddCart: addToCart,
    onOrderWA: orderWA, onOpenDetail: pid => navigate('produk-detail', { pid }), onNavigate: navigate,
  }

  const renderPage = () => {
    switch (route) {
      case 'home':         return <HomePage onNavigate={navigate} />
      case 'produk':       return <ProdukPage params={params} {...commonProps} />
      case 'produk-detail':return <DetailPage pid={params.pid} {...commonProps} onBack={() => navigate('produk')} />
      case 'wishlist':     return <WishlistPage {...commonProps} />
      case 'keranjang':    return <CartPage cart={cart} onQty={cartQty} onRemove={cartRemove} onClear={clearCart} onNavigate={navigate} />
      case 'login':        return <LoginPage onSuccess={ses => { setSession(ses); navigate('home') }} onNavigate={navigate} />
      case 'daftar':       return <DaftarPage onSuccess={ses => { setSession(ses); navigate('home') }} onNavigate={navigate} />
      case 'tentang':
        return (
          <InfoPage title="Tentang Kami" icon="🏢">
            <p style={{ fontSize: 14, color: tokens.textSecondary, lineHeight: 1.8, marginBottom: 12 }}>Istana Keramik adalah distributor keramik, granit, mozaik, dan sanitasi terpercaya yang berlokasi di Semarang, Jawa Tengah.</p>
            <p style={{ fontSize: 14, color: tokens.textSecondary, lineHeight: 1.8, marginBottom: 12 }}>Kami menyediakan produk berkualitas premium dari berbagai merek ternama dengan harga yang kompetitif dan pengiriman ke seluruh Indonesia.</p>
            <p style={{ fontSize: 14, color: tokens.textSecondary, lineHeight: 1.8 }}>Tim kami siap membantu Anda menemukan produk yang tepat sesuai kebutuhan dan anggaran Anda.</p>
          </InfoPage>
        )
      case 'bantuan':
        return (
          <InfoPage title="Bantuan & FAQ" icon="❓">
            {[
              ['Jam Operasional', 'Senin–Sabtu 08.00–17.00 WIB'],
              ['WhatsApp', '+62 877-1414-1252'],
              ['Email', 'info@istanakeramik.com'],
              ['Alamat', 'Jl. Keramik No. 1, Semarang, Jawa Tengah'],
            ].map(([k, v]) => (
              <div key={k} style={{ display: 'flex', gap: 12, padding: '10px 0', borderBottom: '0.5px solid #e5e7eb', fontSize: 14 }}>
                <span style={{ fontWeight: 600, minWidth: 160, color: tokens.textPrimary }}>{k}</span>
                <span style={{ color: tokens.textSecondary }}>{v}</span>
              </div>
            ))}
          </InfoPage>
        )
      default: return <HomePage onNavigate={navigate} />
    }
  }

  const navItems = [
    { key: 'home',      label: 'Home' },
    { key: 'produk',    label: 'Produk' },
    { key: 'promo',     label: 'Promo', pill: 'BARU', pillCls: 'pill-amber' },
    { key: 'tentang',   label: 'Tentang' },
    { key: 'bantuan',   label: 'Bantuan' },
  ]

  return (
    <>
      {/* Topbar */}
      <div className="topbar">
        <span>📍 Istana Keramik — Semarang, Jawa Tengah</span>
        <span>
          <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener">💬 WhatsApp</a>
          <a href="mailto:info@istanakeramik.com">✉️ Email</a>
        </span>
      </div>

      {/* Navbar */}
      <nav className="nav">
        <button onClick={() => navigate('home')} className="logo" style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
          <div className="logo-mark">🏛</div>
          <div className="logo-text">
            <div className="name">Istana Keramik</div>
            <div className="tagline">Semarang</div>
          </div>
        </button>

        <div className="nav-links">
          {navItems.map(n => (
            <a
              key={n.key}
              className={route === n.key ? 'active' : ''}
              onClick={() => navigate(n.key)}
              style={{ cursor: 'pointer' }}
              data-route={n.key}
            >
              {n.label}
              {n.pill && <span className={`pill ${n.pillCls}`}>{n.pill}</span>}
            </a>
          ))}
        </div>

        <div className="search-area">
          <input type="search" placeholder="Cari keramik, granit, sanitasi…" />
          <i>🔍</i>
        </div>

        <div className="nav-right">
          {/* Wishlist */}
          <button className="icon-btn" onClick={() => navigate('wishlist')} title="Wishlist">
            ♡
            {wishlist.length > 0 && (
              <span className="badge-count">{wishlist.length > 9 ? '9+' : wishlist.length}</span>
            )}
          </button>
          {/* Cart */}
          <button className="icon-btn" onClick={() => navigate('keranjang')} title="Keranjang">
            🛒
            {cartCount > 0 && (
              <span className="badge-count">{cartCount > 99 ? '99+' : cartCount}</span>
            )}
          </button>

          {session ? (
            <>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: tokens.brand, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 13 }}>
                {(session.name || session.email || '?').charAt(0).toUpperCase()}
              </div>
              <span style={{ fontSize: 13, fontWeight: 500, color: tokens.textPrimary }}>
                {(session.name || session.email || '').split(' ')[0]}
              </span>
              <button id="btn-logout" onClick={logout}>Keluar</button>
            </>
          ) : (
            <>
              <button className="btn-login" onClick={() => navigate('login')}>Masuk</button>
              <button className="btn-reg"   onClick={() => navigate('daftar')}>Daftar</button>
            </>
          )}
        </div>
      </nav>

      {/* Page content */}
      <main style={{ maxWidth: 1200, margin: '0 auto' }}>
        {renderPage()}
      </main>

      {/* Footer */}
      <footer className="footer" style={{ marginTop: 40 }}>
        <span>© {new Date().getFullYear()} Istana Keramik Semarang. All rights reserved.</span>
        <div className="footer-socials">
          <a href={`https://wa.me/${WA_NUMBER}`} target="_blank" rel="noopener" style={{ color: '#FCA5A5', textDecoration: 'none' }}>💬</a>
          <span style={{ cursor: 'pointer' }}>📸</span>
          <span style={{ cursor: 'pointer' }}>👍</span>
        </div>
      </footer>

      {/* WhatsApp float */}
      <a
        className="wa-float"
        href={`https://wa.me/${WA_NUMBER}?text=Halo, saya ingin tanya tentang produk keramik.`}
        target="_blank" rel="noopener"
      >
        💬 Chat Kami
      </a>

      <Toast message={toast.msg} show={toast.show} />
    </>
  )
}
