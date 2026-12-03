import { useEffect, useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import type { Preparation, PreparationParameter } from '@brobean/shared';
import { brewRepository, preparationRepository } from '../services/brewRepository';

const phaseLabels = { before: 'Before brewing', during: 'During brewing', after: 'After brewing' } as const;

export default function PreparationLibrary() {
  const [items, setItems] = useState<Preparation[]>([]);
  const [selected, setSelected] = useState<Preparation | null>(null);
  const [parameters, setParameters] = useState<PreparationParameter[]>([]);
  const [showArchived, setShowArchived] = useState(false);
  const [query, setQuery] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Preparation | null>(null);
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const load = async () => { try { setItems(await brewRepository.getPreparations(true)); } catch { setError('Preparation Library gagal dimuat. Periksa koneksi API.'); } };
  useEffect(() => { void load(); }, []);
  const visible = useMemo(() => items.filter((p) => (showArchived || !p.archived_at) && `${p.name} ${p.note ?? ''}`.toLowerCase().includes(query.toLowerCase())), [items, showArchived, query]);

  const openDetail = async (item: Preparation) => { setSelected(item); setError(''); try { setParameters(await brewRepository.getPreparationParameters(item.id)); } catch { setError('Parameter metode gagal dimuat.'); } };
  const openForm = (item?: Preparation) => { setEditing(item ?? null); setName(item?.name ?? ''); setNote(item?.note ?? ''); setFormOpen(true); setError(''); };
  const save = async (event: FormEvent) => { event.preventDefault(); setBusy(true); setError(''); try { if (editing) await preparationRepository.update(editing.id, { name, note }); else await preparationRepository.create({ name, note }); setFormOpen(false); await load(); if (editing) { const fresh = items.find(x => x.id === editing.id); if (fresh) await openDetail({ ...fresh, name, note }); } } catch (e) { setError(e instanceof Error ? e.message : 'Metode gagal disimpan.'); } finally { setBusy(false); } };
  const toggleParameter = async (parameter: PreparationParameter, enabled: boolean) => { if (!selected || selected.is_builtin) return; const next = parameters.map(p => ({ key: p.parameter_key, enabled: p.parameter_key === parameter.parameter_key ? enabled : p.is_enabled === 1, phase: p.preparation_phase, sortOrder: p.preparation_sort_order, required: p.parameter_key === parameter.parameter_key ? (enabled && p.is_required === 1) : p.is_required === 1 })); try { setParameters(await preparationRepository.updateParameters(selected.id, next)); } catch { setError('Parameter gagal diperbarui.'); } };
  const changeArchive = async (item: Preparation) => { try { if (item.archived_at) await preparationRepository.restore(item.id); else if (window.confirm(`Arsipkan metode ${item.name}? Brew Log lama tetap menyimpannya.`)) await preparationRepository.archive(item.id); await load(); setSelected(null); } catch (e) { setError(e instanceof Error ? e.message : 'Status metode gagal diubah.'); } };

  return <main className="page-wrap brew-page library-page">
    <section className="brew-page-header"><div><div className="eyebrow"><span className="eyebrow-line"/> BREWING WORKSPACE</div><h1>Preparation <em>Library.</em></h1><p>Manage your brewing methods and the parameters you want to track for every cup.</p></div><div className="brew-page-header-side"><span className="brew-total-number">{items.filter(x => !x.archived_at).length.toString().padStart(2,'0')}</span><span className="brew-total-label">ACTIVE<br/>METHODS</span></div></section>
    {error && <p className="brew-inline-error" role="alert">{error}</p>}
    {selected ? <section className="brew-form-panel library-detail"><button className="library-back" onClick={() => setSelected(null)}>← All preparations</button><div className="brew-form-heading"><div><span className="section-kicker">{selected.is_builtin ? 'BUILT-IN METHOD' : 'CUSTOM METHOD'}</span><h2>{selected.name}.</h2><p>{selected.note || 'Configure the parameters you want to record when brewing with this method.'}</p></div><div className="library-actions">{!selected.is_builtin && !selected.archived_at && <button className="brew-cancel-button" onClick={() => openForm(selected)}>Edit</button>}<button className="brew-cancel-button" onClick={() => changeArchive(selected)}>{selected.archived_at ? 'Restore' : 'Archive'}</button></div></div>
      {(['before','during','after'] as const).map(phase => <div className="library-parameter-group" key={phase}><h3>{phaseLabels[phase]}</h3>{parameters.filter(p => p.preparation_phase === phase).map(p => <label className="library-parameter" key={p.parameter_key}><span><strong>{p.label}</strong><small>{p.value_type.replace('_',' ')}{p.unit ? ` · ${p.unit}` : ''}</small></span><input type="checkbox" checked={p.is_enabled === 1} disabled={Boolean(selected.is_builtin || selected.archived_at)} onChange={e => void toggleParameter(p,e.target.checked)}/></label>)}</div>)}
      {selected.is_builtin && <p className="field-hint">Built-in methods are read-only. You can still use them in Brew Log.</p>}{selected.archived_at && <p className="field-hint">Archived methods remain available in historical Brew Log entries.</p>}</section> : <>
      <div className="brew-toolbar"><div><span className="section-kicker">YOUR METHODS</span><h2>Brewing methods</h2></div><button className="brew-new-button" onClick={() => openForm()}><span>＋</span> Add method</button></div>
      <div className="brew-list-controls"><input className="library-search" placeholder="Search methods…" value={query} onChange={e => setQuery(e.target.value)}/><label className="library-archived-toggle"><input type="checkbox" checked={showArchived} onChange={e => setShowArchived(e.target.checked)}/> Show archived</label></div>
      <div className="library-method-grid">{visible.map(item => <button className="library-method-card" key={item.id} onClick={() => void openDetail(item)}><span className="library-method-icon">{item.style_type.toLowerCase().includes('espresso') ? '◉' : '☕'}</span><span className="library-method-copy"><strong>{item.name}</strong><small>{item.note || (item.is_builtin ? 'Built-in preparation' : 'Your custom method')}</small></span><span className="library-method-tag">{item.archived_at ? 'ARCHIVED' : item.is_builtin ? 'BUILT-IN' : 'CUSTOM'}</span><span className="brew-card-arrow">→</span></button>)}</div>
      {!visible.length && <div className="brew-empty-state"><span className="brew-state-symbol">☕</span><h2>No methods found.</h2><p>Try another search or add your own brewing method.</p></div>}
    </>}
    {formOpen && <div className="library-modal-backdrop" role="presentation"><section className="brew-form-panel library-modal" role="dialog" aria-modal="true" aria-labelledby="preparation-form-title"><div className="brew-form-heading"><div><span className="section-kicker">CUSTOM PREPARATION</span><h2 id="preparation-form-title">{editing ? 'Edit method.' : 'New method.'}</h2><p>Give your brewing workflow a name and a short description.</p></div><button className="brew-close-button" onClick={() => setFormOpen(false)} aria-label="Close">×</button></div><form className="brew-form" onSubmit={save}><div className="field-group"><label htmlFor="preparation-name">Method name *</label><input id="preparation-name" required maxLength={80} value={name} onChange={e => setName(e.target.value)} placeholder="e.g. V60, AeroPress, Cold Brew"/></div><div className="field-group"><label htmlFor="preparation-note">Description</label><textarea id="preparation-note" rows={3} value={note} onChange={e => setNote(e.target.value)} placeholder="Describe your method or workflow…"/></div>{error && <p className="brew-form-error" role="alert">{error}</p>}<div className="brew-form-actions"><button type="button" className="brew-cancel-button" onClick={() => setFormOpen(false)}>Cancel</button><button className="brew-save-button" disabled={busy}>{busy ? 'Saving…' : 'Save method →'}</button></div></form></section></div>}
  </main>;
}
