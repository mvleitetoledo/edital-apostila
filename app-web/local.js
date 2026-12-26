// Guarda os estudos no próprio aparelho quando o app roda fora do Claude. Mesma interface do armazenamento do Claude.
window.Local = async () => {
  const db = await new Promise((ok, no) => { const r = indexedDB.open('edital-apostila', 1); r.onupgradeneeded = () => r.result.createObjectStore('d'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const op = (modo, fn) => new Promise((ok, no) => { const t = db.transaction('d', modo), r = fn(t.objectStore('d')); t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => no(t.error || r.error); });
  const doc = (id, d) => ({ id, exists: d !== undefined, data: () => d });
  const colecao = p => ({
    doc: id => ({ get: async () => doc(id, await op('readonly', s => s.get(p + id))), set: d => op('readwrite', s => s.put(d, p + id)), delete: () => op('readwrite', s => s.delete(p + id)), collection: n => colecao(`${p}${id}/${n}/`) }),
    get: async () => { const f = IDBKeyRange.bound(p, p + '\uffff'), ks = await op('readonly', s => s.getAllKeys(f)), vs = await op('readonly', s => s.getAll(f)); return { docs: ks.map((k, i) => [k.slice(p.length), vs[i]]).filter(([k]) => !k.includes('/')).map(([k, v]) => doc(k, v)) }; }
  });
  return colecao('/');
};
