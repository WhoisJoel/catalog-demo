import React, { useEffect, useState, ReactNode, FormEvent } from 'react';
import { createRoot } from 'react-dom/client';
import { Search, ShoppingBag, Plus, Minus, Trash2, X, Star, Truck, ShieldCheck, Wrench, Instagram, Facebook, MessageCircle, Menu, Pencil, Lightbulb } from 'lucide-react';

type Product = { id: number; name: string; price: number; cat: string; photo: string; desc: string; specs: string; featured: boolean; active: boolean };
const img = (p: string, w = 800) => p.startsWith('http') ? p : `https://unsplash.com/photos/${p}/download?force=true&w=${w}`;
const bs = (n: number) => `Bs ${n.toLocaleString('es-BO')}`;
const CATS = ['Lámparas colgantes', 'Plafones', 'Focos LED', 'Reflectores', 'Tiras LED', 'Iluminación decorativa'];
const S = 'Voltaje: 220 V\n';
const raw: [string, number, number, string, string, string, boolean?][] = [
  ['Colgante Nube', 420, 0, 'SzZwx-z6tE0', 'Pantalla blanca de líneas limpias para comedor o estudio.', 'Casquillo E27\nDiámetro 35 cm', true],
  ['Colgante Alba', 380, 0, 'pxoZSTdAzeU', 'Diseño claro y discreto que combina con muros de color.', 'Casquillo E27\nCable regulable 120 cm'],
  ['Colgante Latón', 590, 0, 'df7jDxCcMNs', 'Acabado cálido tipo latón para una mesa protagonista.', 'Metal\nCasquillo E27', true],
  ['Plafón Luna', 260, 1, 'Qkk0wERKwl4', 'Plafón circular de luz uniforme.', '24 W\n4000 K\nIP20'],
  ['Plafón Dúo', 190, 1, '2ILPFvo7S9A', 'Dos puntos redondos para pasillos y dormitorios.', '2 × 12 W\n3000 K'],
  ['Plafón Espiral', 340, 1, 'Pa8Bm3Vrq_s', 'Presencia arquitectónica para recibidores.', '36 W\n3000 K'],
  ['Foco LED Claro 9 W', 25, 2, '5lkM0fhhg4Q', 'Foco de vidrio transparente y bajo consumo.', '9 W\n806 lm\nE27'],
  ['Foco Filamento Cálido', 38, 2, 'gxsRL8B_ZqE', 'Luz ámbar con filamento visible.', '6 W\n2700 K\nE27'],
  ['Reflector Foco 50 W', 145, 3, 'KwvrIn3ICdk', 'Luz dirigida para fachadas y talleres.', '50 W\nIP65'],
  ['Tira LED 5 m', 110, 4, 'GspRTEGIHrI', 'Tira adhesiva para repisas y cielos falsos.', '5 m\n12 V con adaptador'],
  ['Conjunto Ámbar', 460, 5, 'p1MrRrw5sd4', 'Luces colgantes de ambiente cálido.', 'Casquillo E27', true],
  ['Colgante Atelier', 310, 5, 'd8v7UEoKc5M', 'Pieza de acento para barras y rincones.', 'Casquillo E27'],
  ['Bombilla Escultura', 175, 5, 'ODNe1jriB4Y', 'Una luz a la vista que decora por sí sola.', 'Casquillo E27\nRegulable', true],
];
const seed: Product[] = raw.map(([name, price, c, photo, desc, sp, f], i) => ({ id: i + 1, name, price, cat: CATS[c], photo, desc, specs: S + sp, featured: !!f, active: true }));

const btn = 'rounded-full bg-stone-900 text-white px-6 py-3 text-sm font-semibold hover:bg-stone-700 transition';
const ghost = 'rounded-full border border-stone-300 px-5 py-2.5 text-sm font-semibold hover:bg-stone-100';
const field = 'w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm';
const wrap = 'mx-auto max-w-7xl px-5 py-12';
const h2 = 'text-3xl font-light tracking-tight mb-8';
const go = (r: string) => { location.hash = '/' + r; };

function Photo({ p, className = '', w }: { p: { photo: string; name: string }; className?: string; w?: number }) {
  return <img src={img(p.photo, w)} alt={p.name} loading="lazy" className={'object-cover bg-stone-100 ' + className} />;
}
function Modal({ title, close, children }: { title: string; close: () => void; children: ReactNode }) {
  return <div className="fixed inset-0 z-50 bg-black/50 grid place-items-center p-4">
    <div role="dialog" aria-label={title} className="bg-white rounded-3xl p-6 w-full max-w-lg max-h-[90vh] overflow-auto">
      <div className="flex justify-between mb-5"><h3 className="text-xl font-semibold">{title}</h3><button aria-label="Cerrar" onClick={close}><X /></button></div>{children}
    </div></div>;
}
function Card({ p, add }: { p: Product; add: (id: number) => void }) {
  return <article className="group">
    <button onClick={() => go('producto/' + p.id)} className="relative block w-full overflow-hidden rounded-2xl">
      <Photo p={p} className="aspect-[4/5] w-full group-hover:scale-105 transition duration-500" />
      {p.featured && <span className="absolute top-3 left-3 flex items-center gap-1 rounded-full bg-[#e9e0d2] px-3 py-1 text-xs font-semibold"><Star size={12} />Destacado</span>}
    </button>
    <div className="flex justify-between gap-2 mt-3">
      <div><h3 className="font-semibold">{p.name}</h3><p className="text-sm text-stone-500">{p.cat}</p><p className="mt-1">{bs(p.price)}</p></div>
      <button aria-label={'Agregar ' + p.name} onClick={() => add(p.id)} className="self-start rounded-full border p-2.5 hover:bg-stone-900 hover:text-white"><Plus size={18} /></button>
    </div></article>;
}
const Grid = ({ list, add }: { list: Product[]; add: (id: number) => void }) =>
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">{list.map(p => <Card key={p.id} p={p} add={add} />)}</div>;
const Qty = ({ n, set }: { n: number; set: (n: number) => void }) =>
  <div className="inline-flex items-center gap-4 rounded-full border px-4 py-2"><button aria-label="Disminuir" onClick={() => set(Math.max(1, n - 1))}><Minus size={16} /></button><b>{n}</b><button aria-label="Aumentar" onClick={() => set(n + 1)}><Plus size={16} /></button></div>;

function Detail({ p, list, add }: { p: Product; list: Product[]; add: (id: number, n?: number) => void }) {
  const [n, setN] = useState(1);
  const [view, setView] = useState(0);
  const views = ['scale-100', 'scale-150 origin-center', 'scale-150 origin-top'];
  const related = [...list.filter(x => x.id !== p.id)].sort((a, b) => Number(b.cat === p.cat) - Number(a.cat === p.cat)).slice(0, 4);
  return <main className={wrap}>
    <div className="grid md:grid-cols-2 gap-10">
      <div><div className="overflow-hidden rounded-3xl"><Photo p={p} w={1200} className={'aspect-square w-full ' + views[view]} /></div>
        <div className="flex gap-3 mt-3">{views.map((v, i) => <button key={v} aria-label={'Vista ' + (i + 1)} onClick={() => setView(i)} className={'w-20 h-20 overflow-hidden rounded-xl border-2 ' + (view === i ? 'border-stone-900' : 'border-transparent')}><Photo p={p} w={300} className={'w-full h-full ' + v} /></button>)}</div></div>
      <div><p className="text-stone-500">{p.cat}</p><h1 className="text-4xl font-light my-2">{p.name}</h1><p className="text-2xl mb-5">{bs(p.price)}</p><p className="mb-6 text-stone-600">{p.desc}</p>
        <div className="flex flex-wrap gap-3 mb-8"><Qty n={n} set={setN} /><button className={btn} onClick={() => add(p.id, n)}>Agregar al carrito</button></div>
        <h2 className="font-semibold mb-2">Características técnicas</h2><ul>{p.specs.split('\n').map(s => <li key={s} className="border-b py-2 text-sm">{s}</li>)}</ul></div>
    </div>
    <h2 className={h2 + ' mt-16'}>También te puede interesar</h2><Grid list={related} add={add} />
  </main>;
}

function ProductForm({ p, cats, save }: { p: Product; cats: string[]; save: (p: Product) => void }) {
  const [f, setF] = useState(p);
  const up = (k: keyof Product, v: string | number | boolean) => setF({ ...f, [k]: v });
  const submit = (e: FormEvent) => { e.preventDefault(); save(f); };
  return <form onSubmit={submit} className="space-y-3 text-sm">
    <label className="block">Nombre<input required className={field} value={f.name} onChange={e => up('name', e.target.value)} /></label>
    <label className="block">Precio (Bs)<input required type="number" min="1" className={field} value={f.price || ''} onChange={e => up('price', Number(e.target.value))} /></label>
    <label className="block">Categoría<select className={field} value={f.cat} onChange={e => up('cat', e.target.value)}>{cats.map(c => <option key={c}>{c}</option>)}</select></label>
    <label className="block">Fotografía (enlace https)<input required className={field} value={f.photo} onChange={e => up('photo', e.target.value)} /></label>
    <label className="block">O subir archivo<input type="file" accept="image/*" className={field} onChange={e => { const file = e.target.files?.[0]; if (file) up('photo', URL.createObjectURL(file).replace('blob:', 'blob:')); }} /></label>
    {f.photo && <img src={f.photo.startsWith('blob:') ? f.photo : img(f.photo, 300)} alt="Vista previa" className="h-32 rounded-xl object-cover" />}
    <label className="block">Descripción<textarea className={field} value={f.desc} onChange={e => up('desc', e.target.value)} /></label>
    <label className="block">Características (una por línea)<textarea className={field} value={f.specs} onChange={e => up('specs', e.target.value)} /></label>
    <label className="flex gap-2"><input type="checkbox" checked={f.featured} onChange={e => up('featured', e.target.checked)} />Producto destacado</label>
    <button className={btn}>Guardar producto</button></form>;
}

function Admin({ products, setProducts, cats, setCats, toast }: { products: Product[]; setProducts: (p: Product[]) => void; cats: string[]; setCats: (c: string[]) => void; toast: (s: string) => void }) {
  const [logged, setLogged] = useState(false);
  const [edit, setEdit] = useState<Product | null>(null);
  const [cat, setCat] = useState('');
  if (!logged) return <main className="max-w-sm mx-auto px-5 py-20"><h1 className={h2}>Administración</h1>
    <form className="space-y-3" onSubmit={e => { e.preventDefault(); setLogged(true); }}>
      <input aria-label="Correo" type="email" required defaultValue="admin@lumiere.bo" className={field} />
      <input aria-label="Contraseña" type="password" required defaultValue="demo1234" className={field} />
      <button className={btn + ' w-full'}>Ingresar</button><p className="text-xs text-stone-500">Acceso simulado: los datos ya están completos.</p></form></main>;
  const patch = (id: number, x: Partial<Product>) => setProducts(products.map(p => p.id === id ? { ...p, ...x } : p));
  const Toggle = ({ on, label, flip }: { on: boolean; label: string; flip: () => void }) =>
    <button role="switch" aria-checked={on} aria-label={label} onClick={flip} className={'w-11 h-6 rounded-full p-0.5 ' + (on ? 'bg-stone-900' : 'bg-stone-300')}><span className={'block w-5 h-5 rounded-full bg-white transition ' + (on ? 'translate-x-5' : '')} /></button>;
  const save = (p: Product) => { setProducts(p.id ? products.map(x => x.id === p.id ? p : x) : [...products, { ...p, id: Math.max(0, ...products.map(x => x.id)) + 1 }]); setEdit(null); toast('Producto guardado'); };
  return <main className={wrap}>
    <div className="flex flex-wrap justify-between gap-3"><h1 className={h2}>Panel de LUMIÉRE</h1><div className="flex gap-2 h-fit"><button className={ghost} onClick={() => setLogged(false)}>Salir</button><button className={btn} onClick={() => setEdit({ id: 0, name: '', price: 0, cat: cats[0], photo: '', desc: '', specs: '', featured: false, active: true })}>Crear producto</button></div></div>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">{([['Productos registrados', products.length], ['Destacados', products.filter(p => p.featured).length], ['Visibles en catálogo', products.filter(p => p.active).length], ['Pedidos del mes (ficticio)', 48]] as const).map(([l, v]) => <div key={l} className="rounded-2xl bg-[#f3eee5] p-5"><p className="text-4xl font-light">{v}</p><p className="text-sm">{l}</p></div>)}</div>
    <div className="overflow-x-auto rounded-2xl border"><table className="w-full text-sm min-w-[640px]"><thead className="bg-stone-100 text-left"><tr>{['Producto', 'Precio (Bs)', 'Destacado', 'Activo', ''].map(h => <th key={h} className="p-3">{h}</th>)}</tr></thead>
      <tbody>{products.map(p => <tr key={p.id} className="border-t"><td className="p-3 flex gap-3 items-center">{<img src={p.photo.startsWith('blob:') ? p.photo : img(p.photo, 200)} alt="" className="w-12 h-12 rounded-lg object-cover" />}<span><b>{p.name}</b><br />{p.cat}</span></td>
        <td className="p-3"><input aria-label={'Precio de ' + p.name} type="number" min="1" value={p.price} onChange={e => patch(p.id, { price: Number(e.target.value) })} className="w-24 border rounded-lg p-1.5" /></td>
        <td className="p-3"><Toggle on={p.featured} label="Destacado" flip={() => patch(p.id, { featured: !p.featured })} /></td>
        <td className="p-3"><Toggle on={p.active} label="Activo" flip={() => patch(p.id, { active: !p.active })} /></td>
        <td className="p-3"><button aria-label={'Editar ' + p.name} onClick={() => setEdit(p)}><Pencil size={18} /></button></td></tr>)}</tbody></table></div>
    <h2 className="text-xl font-semibold mt-10 mb-4">Categorías</h2>
    <div className="flex flex-wrap gap-2">{cats.map(c => { const n = products.filter(p => p.cat === c).length; return <span key={c} className="flex items-center gap-2 rounded-full border px-4 py-2 text-sm">{c} <b>{n}</b>{n === 0 && <button aria-label={'Eliminar ' + c} onClick={() => setCats(cats.filter(x => x !== c))}><X size={14} /></button>}</span>; })}</div>
    <form className="flex gap-2 mt-4 max-w-md" onSubmit={e => { e.preventDefault(); const v = cat.trim(); if (v && !cats.includes(v)) { setCats([...cats, v]); setCat(''); } }}><input aria-label="Nueva categoría" placeholder="Nueva categoría" value={cat} onChange={e => setCat(e.target.value)} className={field} /><button className={ghost}>Añadir</button></form>
    {edit && <Modal title={edit.id ? 'Editar producto' : 'Crear producto'} close={() => setEdit(null)}><ProductForm p={edit} cats={cats} save={save} /></Modal>}
  </main>;
}

function App() {
  const read = () => location.hash.replace('#/', '');
  const [route, setRoute] = useState(read);
  const [products, setProducts] = useState(seed);
  const [cats, setCats] = useState(CATS);
  const [cart, setCart] = useState<Record<number, number>>({});
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('Todos');
  const [sort, setSort] = useState('dest');
  const [note, setNote] = useState('');
  const [menu, setMenu] = useState(false);
  const [order, setOrder] = useState(false);
  const [sent, setSent] = useState(false);
  const [lit, setLit] = useState(true);
  useEffect(() => { const f = () => { setRoute(read()); setMenu(false); window.scrollTo(0, 0); }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  useEffect(() => { if (!note) return; const t = setTimeout(() => setNote(''), 2200); return () => clearTimeout(t); }, [note]);
  const shown = products.filter(p => p.active);
  const add = (id: number, n = 1) => { setCart(c => ({ ...c, [id]: (c[id] || 0) + n })); setNote('Agregado al carrito: ' + products.find(p => p.id === id)!.name); };
  const items = shown.filter(p => cart[p.id]);
  const total = items.reduce((s, p) => s + p.price * cart[p.id], 0);
  const count = items.reduce((s, p) => s + cart[p.id], 0);
  const msg = `Hola LUMIÉRE, quiero hacer este pedido:\n${items.map(p => `• ${cart[p.id]} × ${p.name}: ${bs(p.price * cart[p.id])}`).join('\n')}\nTotal estimado: ${bs(total)}`;
  const nav = [['', 'Inicio'], ['catalogo', 'Catálogo'], ['nosotros', 'Nosotros'], ['contacto', 'Contacto']];
  const list = shown.filter(p => (cat === 'Todos' || p.cat === cat) && (p.name + p.cat).toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => sort === 'asc' ? a.price - b.price : sort === 'desc' ? b.price - a.price : Number(b.featured) - Number(a.featured));
  const detail = route.startsWith('producto/') ? shown.find(p => p.id === Number(route.split('/')[1])) : undefined;
  let page: ReactNode;
  if (detail) page = <Detail key={detail.id} p={detail} list={shown} add={add} />;
  else if (route === 'admin') page = <Admin products={products} setProducts={setProducts} cats={cats} setCats={setCats} toast={setNote} />;
  else if (route === 'catalogo') page = <main className={wrap}><h1 className={h2}>Catálogo</h1>
    <div className="flex flex-col sm:flex-row gap-3 mb-4"><input id="search" aria-label="Buscar" placeholder="Buscar lámparas, focos, tiras…" value={q} onChange={e => setQ(e.target.value)} className={field} />
      <select aria-label="Ordenar" value={sort} onChange={e => setSort(e.target.value)} className={field + ' sm:w-64'}><option value="dest">Destacados primero</option><option value="asc">Precio: menor a mayor</option><option value="desc">Precio: mayor a menor</option></select></div>
    <div className="flex flex-wrap gap-2 mb-8">{['Todos', ...cats].map(c => <button key={c} onClick={() => setCat(c)} className={cat === c ? btn : ghost}>{c}</button>)}</div>
    {list.length ? <Grid list={list} add={add} /> : <p>No hay productos con esa búsqueda. <button className="underline" onClick={() => { setQ(''); setCat('Todos'); }}>Ver todo el catálogo</button></p>}</main>;
  else if (route === 'carrito') page = <main className={wrap}><h1 className={h2}>Tu carrito</h1>
    {!items.length ? <div><p className="mb-5">Aún no agregaste productos.</p><button className={btn} onClick={() => go('catalogo')}>Explorar catálogo</button></div> :
      <div className="grid lg:grid-cols-3 gap-8"><ul className="lg:col-span-2">{items.map(p => <li key={p.id} className="flex gap-4 border-b py-4"><Photo p={p} w={300} className="w-24 h-24 rounded-xl" /><div className="flex-1"><b>{p.name}</b><p className="text-sm mb-2">{bs(p.price)}</p><Qty n={cart[p.id]} set={n => setCart({ ...cart, [p.id]: n })} /></div><div className="text-right"><p>{bs(p.price * cart[p.id])}</p><button aria-label={'Eliminar ' + p.name} className="mt-4" onClick={() => setCart({ ...cart, [p.id]: 0 })}><Trash2 size={18} /></button></div></li>)}</ul>
        <aside className="rounded-3xl bg-[#f3eee5] p-6 h-fit space-y-4"><p className="flex justify-between"><span>Subtotal</span>{bs(total)}</p><p className="flex justify-between text-xl font-semibold"><span>Total estimado</span>{bs(total)}</p><p className="text-xs">El envío se coordina por WhatsApp.</p><button className={btn + ' w-full'} onClick={() => { setSent(false); setOrder(true); }}>Finalizar pedido</button><button className={ghost + ' w-full'} onClick={() => go('catalogo')}>Seguir explorando</button></aside></div>}</main>;
  else if (route === 'nosotros') page = <main className={wrap + ' grid md:grid-cols-2 gap-10 items-center'}><div><h1 className={h2}>Nosotros</h1><p className="text-lg text-stone-600">Somos una tienda pequeña de iluminación y productos eléctricos. Te ayudamos a elegir la temperatura de luz, la potencia y el diseño adecuados para cada ambiente.</p></div><img src={img('0svjcgPkCOM')} alt="Lámpara colgante blanca" className="rounded-3xl aspect-square object-cover" /></main>;
  else if (route === 'contacto') page = <main className="max-w-lg mx-auto px-5 py-12"><h1 className={h2}>Contacto</h1><form className="space-y-3" onSubmit={e => { e.preventDefault(); e.currentTarget.reset(); setNote('Mensaje de prueba registrado (no se envía)'); }}><input required aria-label="Nombre" placeholder="Nombre" className={field} /><input required aria-label="Teléfono" placeholder="Teléfono" className={field} /><textarea required aria-label="Mensaje" placeholder="¿Qué espacio quieres iluminar?" rows={4} className={field} /><button className={btn}>Enviar mensaje</button></form></main>;
  else page = <main>
    <section className="relative min-h-[78vh] flex items-end bg-stone-900 text-white">
      <img src={img('yNBrY4M4atk', 1800)} alt="Sala escandinava con lámpara colgante" className={'absolute inset-0 w-full h-full object-cover transition duration-700 ' + (lit ? 'brightness-75' : 'brightness-[.2]')} />
      <div className="relative mx-auto max-w-7xl w-full px-5 py-14"><h1 className="text-5xl md:text-8xl font-extralight tracking-tight">Ilumina tus espacios</h1><p className="max-w-md my-5 text-lg">Lámparas y soluciones LED para que cada rincón de tu casa se sienta tuyo.</p>
        <div className="flex flex-wrap gap-3"><button className="rounded-full bg-white text-stone-900 px-6 py-3 font-semibold" onClick={() => go('catalogo')}>Explorar catálogo</button><button aria-pressed={lit} className="flex gap-2 rounded-full border px-5 py-3" onClick={() => setLit(!lit)}><Lightbulb />{lit ? 'Apagar la luz' : 'Encender la luz'}</button></div></div></section>
    <section className={wrap}><h2 className={h2}>Categorías</h2><div className="grid grid-cols-2 md:grid-cols-3 gap-4">{cats.map(c => { const p = shown.find(x => x.cat === c); return p && <button key={c} onClick={() => { setCat(c); setQ(''); go('catalogo'); }} className="relative overflow-hidden rounded-2xl text-white text-left"><Photo p={p} className="h-52 w-full brightness-75" /><span className="absolute bottom-4 left-4 text-lg font-semibold">{c}</span></button>; })}</div></section>
    <section className={wrap}><h2 className={h2}>Productos destacados</h2><Grid list={shown.filter(p => p.featured).slice(0, 4)} add={add} /></section>
    <section className="bg-[#f3eee5]"><div className={wrap + ' grid md:grid-cols-3 gap-8'}>{[[Truck, 'Entrega coordinada', 'Acordamos el envío contigo por WhatsApp.'], [ShieldCheck, 'Garantía en tienda', 'Revisamos tu producto si algo falla.'], [Wrench, 'Asesoría de instalación', 'Te orientamos sobre potencia y conexión.']].map(([I, t, d]: any) => <div key={t}><I strokeWidth={1.4} size={32} /><h3 className="font-semibold mt-3">{t}</h3><p className="text-stone-600">{d}</p></div>)}</div></section></main>;
  return <div className="text-stone-900 bg-white min-h-screen">
    <header className="sticky top-0 z-40 bg-white/95 border-b"><div className="mx-auto max-w-7xl px-5 h-16 flex items-center justify-between gap-4">
      <button onClick={() => go('')} className="text-xl font-light tracking-[.3em]">LUMIÉRE</button>
      <nav className={(menu ? 'flex absolute top-16 inset-x-0 bg-white flex-col p-5 border-b' : 'hidden') + ' md:flex md:static md:flex-row md:border-0 md:p-0 gap-7 text-sm'}>{nav.map(([r, l]) => <a key={l} href={'#/' + r} className={route === r ? 'font-bold' : ''}>{l}</a>)}</nav>
      <div className="flex gap-4"><button aria-label="Buscar" onClick={() => { go('catalogo'); setTimeout(() => document.getElementById('search')?.focus(), 100); }}><Search /></button>
        <button aria-label={`Carrito, ${count} productos`} className="relative" onClick={() => go('carrito')}><ShoppingBag />{count > 0 && <span className="absolute -top-2 -right-2 bg-stone-900 text-white text-xs rounded-full min-w-5 px-1">{count}</span>}</button>
        <button aria-label="Menú" className="md:hidden" onClick={() => setMenu(!menu)}><Menu /></button></div></div></header>
    {page}
    <footer className="bg-stone-900 text-stone-300 text-sm"><div className={wrap + ' flex flex-wrap justify-between gap-6'}><div><p className="text-white text-lg tracking-[.3em]">LUMIÉRE</p><p>Cochabamba, Bolivia<br />+591 700 00000 (ficticio)<br />hola@lumiere.example</p></div>
      <div className="flex gap-4 items-center"><Instagram aria-label="Instagram" /><Facebook aria-label="Facebook" /><MessageCircle aria-label="WhatsApp" /></div><a href="#/admin" className="underline">Administración</a></div></footer>
    {note && <div role="status" className="fixed bottom-5 right-5 left-5 sm:left-auto z-50 rounded-2xl bg-stone-900 text-white px-5 py-3 shadow-xl">{note}</div>}
    {order && <Modal title="Pedido por WhatsApp (simulación)" close={() => setOrder(false)}><pre className="whitespace-pre-wrap font-sans text-sm rounded-2xl bg-[#dcf8c6] p-4 mb-4">{msg}</pre>{sent ? <p role="status">Envío simulado. No se mandó ningún mensaje real.</p> : <button className={btn} onClick={() => setSent(true)}>Simular envío</button>}</Modal>}
  </div>;
}
createRoot(document.getElementById('root')!).render(<App />);
