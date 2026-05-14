import { useMemo, useState } from "react";
import { Collection } from "../types";

export const Sidebar = ({ collections, onSelect }: { collections: Collection[]; onSelect: (id: string) => void }) => {
  const [q, setQ] = useState("");
  const filtered = useMemo(() => collections.filter((c) => c.name.toLowerCase().includes(q.toLowerCase())), [collections, q]);
  return (
    <aside className="w-72 border-r border-slate-800 p-4 overflow-y-auto">
      <h2 className="font-semibold mb-3">Collections</h2>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search collections" className="w-full bg-slate-900 p-2 rounded mb-3" />
      {filtered.map((c) => (
        <button key={c._id} onClick={() => onSelect(c._id)} className="w-full text-left p-2 rounded bg-slate-900 hover:bg-slate-800 mb-2">{c.name}</button>
      ))}
      {!filtered.length ? <p className="text-slate-400 text-sm">No collections yet. Create one.</p> : null}
    </aside>
  );
};
