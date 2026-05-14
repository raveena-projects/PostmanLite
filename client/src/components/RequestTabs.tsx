import { useAppStore } from "../store/useAppStore";

export const RequestTabs = () => {
  const { tabs, activeTabId, closeTab, setActiveTab, goToNextTab, goToPrevTab } = useAppStore();
  return (
    <div className="flex gap-2 border-b border-slate-800 p-2 overflow-x-auto">
      <button className="px-2 py-1 rounded bg-slate-900 text-xs" onClick={goToPrevTab}>Prev</button>
      <button className="px-2 py-1 rounded bg-slate-900 text-xs" onClick={goToNextTab}>Next</button>
      {tabs.map((t) => (
        <div key={t.id} className={`px-3 py-1 rounded flex items-center gap-2 ${activeTabId === t.id ? "bg-slate-700" : "bg-slate-900"}`}>
          <button className="text-sm whitespace-nowrap" onClick={() => setActiveTab(t.id)}>{t.request.name}</button>
          <button className="text-xs text-slate-300" onClick={() => closeTab(t.id)}>x</button>
        </div>
      ))}
    </div>
  );
};
