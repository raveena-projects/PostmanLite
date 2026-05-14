import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { api } from "../services/api";
import { getActiveRequest, useAppStore } from "../store/useAppStore";
import { Sidebar } from "../components/Sidebar";
import { RequestEditor } from "../components/RequestEditor";
import { ResponseViewer } from "../components/ResponseViewer";
import { RequestTabs } from "../components/RequestTabs";
import { ApiRequest } from "../types";

const emptyRequest: ApiRequest = { name: "New Request", method: "GET", url: "", queryParams: {}, headers: {}, auth: { type: "none", token: "" }, bodyType: "json", body: "{}", collectionId: "" };

export const App = () => {
  const store = useAppStore();
  const { collections, setCollections, response, setResponse, token, setToken, openTab, updateActiveRequest } = store;
  const activeRequest = useAppStore(getActiveRequest);
  const [email, setEmail] = useState("demo@example.com");
  const [password, setPassword] = useState("password123");
  const [activeCollectionId, setActiveCollectionId] = useState("");
  const [newCollectionName, setNewCollectionName] = useState("");
  const authed = Boolean(token);

  const loadCollections = async () => {
    const { data } = await api.get("/collections", { headers: { Authorization: `Bearer ${token}` } });
    setCollections(data);
  };

  useEffect(() => { if (authed) loadCollections(); }, [authed, token]);
  useEffect(() => {
    const bootstrap = async () => {
      if (token) {
        try {
          await api.get("/auth/me", { headers: { Authorization: `Bearer ${token}` } });
        } catch {
          setToken("");
          localStorage.removeItem("postman_lite_token");
        }
      }
    };
    bootstrap();
  }, []);

  const login = async () => {
    try {
      const { data } = await api.post("/auth/login", { email, password });
      setToken(data.token);
      toast.success("Logged in");
    } catch {
      toast.error("Login failed");
    }
  };

  const send = async () => {
    try {
      if (!activeRequest) return toast.error("No active request");
      if (!activeRequest.collectionId) return toast.error("Select a collection first");

      let requestId = activeRequest._id;
      if (!requestId) {
        const created = await api.post("/requests", activeRequest, { headers: { Authorization: `Bearer ${token}` } });
        requestId = created.data._id;
        updateActiveRequest({ ...activeRequest, _id: requestId });
      } else {
        await api.patch(`/requests/${requestId}`, activeRequest, { headers: { Authorization: `Bearer ${token}` } });
      }

      const { data } = await api.post("/requests/send", { requestId }, { headers: { Authorization: `Bearer ${token}` } });
      setResponse(data);
      toast.success("Request complete");
    } catch (e: any) {
      setResponse(e.response?.data || { message: e.message });
      toast.error("Request failed");
    }
  };

  const createCollection = async () => {
    if (!newCollectionName.trim()) return toast.error("Collection name required");
    try {
      const { data } = await api.post("/collections", { name: newCollectionName.trim() }, { headers: { Authorization: `Bearer ${token}` } });
      setCollections([data, ...collections]);
      setNewCollectionName("");
      toast.success("Collection created");
    } catch {
      toast.error("Failed to create collection");
    }
  };

  const logout = async () => {
    await api.post("/auth/logout");
    setToken("");
    localStorage.removeItem("postman_lite_token");
    toast.success("Logged out");
  };

  const request = useMemo(() => activeRequest || { ...emptyRequest, collectionId: activeCollectionId }, [activeRequest, activeCollectionId]);

  if (!authed) return <main className="h-screen grid place-items-center"><div className="bg-slate-900 p-6 rounded w-96 space-y-3"><h1 className="text-xl font-semibold">Postman Lite</h1><input className="w-full bg-slate-800 p-2 rounded" value={email} onChange={(e) => setEmail(e.target.value)} /><input className="w-full bg-slate-800 p-2 rounded" value={password} onChange={(e) => setPassword(e.target.value)} type="password" /><button className="w-full bg-blue-600 p-2 rounded" onClick={login}>Login</button></div></main>;

  return (
    <div className="h-screen flex">
      <Sidebar collections={collections} onSelect={(id) => { setActiveCollectionId(id); openTab({ ...emptyRequest, collectionId: id, name: `Request ${Date.now()}` }); }} />
      <section className="flex-1 min-w-0 flex flex-col overflow-hidden">
        <div className="p-3 border-b border-slate-800 flex gap-2">
          <input value={newCollectionName} onChange={(e) => setNewCollectionName(e.target.value)} placeholder="New collection name" className="bg-slate-900 p-2 rounded w-72" />
          <button onClick={createCollection} className="bg-blue-600 px-3 rounded">Create Collection</button>
          <button onClick={logout} className="bg-slate-700 px-3 rounded ml-auto">Logout</button>
        </div>
        <RequestTabs />
        <RequestEditor request={request} onChange={updateActiveRequest} onSend={send} />
        <ResponseViewer response={response} />
      </section>
    </div>
  );
};
