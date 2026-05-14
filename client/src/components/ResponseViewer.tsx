export const ResponseViewer = ({ response }: { response: any }) => (
  <div className="p-4 border-t border-slate-800 h-[320px] overflow-hidden">
    <h3 className="font-semibold mb-2">Response</h3>
    {!response ? <p className="text-slate-400">No response yet</p> : <pre className="bg-slate-900 p-3 rounded overflow-auto text-sm h-[260px] whitespace-pre-wrap break-words">{JSON.stringify(response, null, 2)}</pre>}
  </div>
);
