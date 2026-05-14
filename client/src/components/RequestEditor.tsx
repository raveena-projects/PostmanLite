import { useState } from "react";
import Editor from "@monaco-editor/react";
import { ApiRequest, Method } from "../types";
import { fromCurl, toCurl } from "../utils/curl";

const methods: Method[] = ["GET", "POST", "PUT", "PATCH", "DELETE"];

export const RequestEditor = ({ request, onChange, onSend }: { request: ApiRequest; onChange: (r: ApiRequest) => void; onSend: () => void }) => {
  const [curlInput, setCurlInput] = useState("");
  return (
    <div className="p-4 space-y-3">
      <div className="flex gap-2">
        <select value={request.method} onChange={(e) => onChange({ ...request, method: e.target.value as Method })} className="bg-slate-900 p-2 rounded">{methods.map((m) => <option key={m}>{m}</option>)}</select>
        <input value={request.url} onChange={(e) => onChange({ ...request, url: e.target.value })} placeholder="https://api.example.com/users" className="flex-1 bg-slate-900 p-2 rounded" />
        <button onClick={onSend} className="bg-emerald-600 px-4 rounded">Send</button>
      </div>
      <div className="flex gap-2">
        <button className="bg-slate-800 px-3 rounded" onClick={() => navigator.clipboard.writeText(toCurl(request))}>Copy cURL</button>
        <input value={curlInput} onChange={(e) => setCurlInput(e.target.value)} placeholder="Paste cURL here" className="flex-1 bg-slate-900 p-2 rounded" />
        <button className="bg-slate-800 px-3 rounded" onClick={() => onChange({ ...request, ...fromCurl(curlInput) })}>Import cURL</button>
      </div>
      <Editor height="260px" defaultLanguage="json" value={request.body} onChange={(v) => onChange({ ...request, body: v || "" })} theme="vs-dark" />
    </div>
  );
};
