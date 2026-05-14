import { Request, Response } from "express";
import { Collection } from "../models/Collection";
import { ApiRequest } from "../models/ApiRequest";
import { History } from "../models/History";
import { Environment } from "../models/Environment";
import { Folder } from "../models/Folder";
import axios from "axios";

const applyVariables = (input: string, vars: Record<string, string>) => input.replace(/{{(.*?)}}/g, (_, key) => vars[key.trim()] || "");

export const createCollection = async (req: Request, res: Response) => res.status(201).json(await Collection.create({ name: req.body.name, userId: req.user!.id }));
export const listCollections = async (req: Request, res: Response) => res.json(await Collection.find({ userId: req.user!.id }));
export const renameCollection = async (req: Request, res: Response) => res.json(await Collection.findOneAndUpdate({ _id: req.params.id, userId: req.user!.id }, { name: req.body.name }, { new: true }));
export const deleteCollection = async (req: Request, res: Response) => { await ApiRequest.deleteMany({ collectionId: req.params.id, userId: req.user!.id }); await Folder.deleteMany({ collectionId: req.params.id, userId: req.user!.id }); await Collection.deleteOne({ _id: req.params.id, userId: req.user!.id }); res.json({ message: "Deleted" }); };

export const createFolder = async (req: Request, res: Response) => res.status(201).json(await Folder.create({ name: req.body.name, collectionId: req.body.collectionId, userId: req.user!.id }));
export const listFolders = async (req: Request, res: Response) => res.json(await Folder.find({ userId: req.user!.id, collectionId: req.params.collectionId }));
export const renameFolder = async (req: Request, res: Response) => res.json(await Folder.findOneAndUpdate({ _id: req.params.id, userId: req.user!.id }, { name: req.body.name }, { new: true }));
export const deleteFolder = async (req: Request, res: Response) => { await ApiRequest.updateMany({ folderId: req.params.id, userId: req.user!.id }, { $unset: { folderId: 1 } }); await Folder.deleteOne({ _id: req.params.id, userId: req.user!.id }); res.json({ message: "Deleted" }); };

export const createRequest = async (req: Request, res: Response) => res.status(201).json(await ApiRequest.create({ ...req.body, userId: req.user!.id }));
export const listRequests = async (req: Request, res: Response) => res.json(await ApiRequest.find({ userId: req.user!.id, collectionId: req.params.collectionId }));
export const updateRequest = async (req: Request, res: Response) => res.json(await ApiRequest.findOneAndUpdate({ _id: req.params.id, userId: req.user!.id }, req.body, { new: true }));
export const deleteRequest = async (req: Request, res: Response) => { await ApiRequest.deleteOne({ _id: req.params.id, userId: req.user!.id }); res.json({ message: "Deleted" }); };
export const duplicateRequest = async (req: Request, res: Response) => { const found = await ApiRequest.findOne({ _id: req.params.id, userId: req.user!.id }); if (!found) return res.status(404).json({ message: "Request not found" }); const clone = await ApiRequest.create({ ...found.toObject(), _id: undefined, name: `${found.name} Copy` }); res.status(201).json(clone); };

export const sendRequest = async (req: Request, res: Response) => {
  const { requestId, environmentId } = req.body;
  const request = await ApiRequest.findOne({ _id: requestId, userId: req.user!.id });
  if (!request) return res.status(404).json({ message: "Request not found" });
  const env = environmentId ? await Environment.findOne({ _id: environmentId, userId: req.user!.id }) : null;
  const vars = env?.variables || {};
  const url = applyVariables(request.url, vars);
  const headers = Object.fromEntries(Object.entries(request.headers || {}).map(([k, v]) => [k, applyVariables(String(v), vars)]));
  if (request.auth?.type === "bearer" && request.auth.token) headers.Authorization = `Bearer ${applyVariables(request.auth.token, vars)}`;
  const start = Date.now();
  try {
    const parsedUrl = new URL(url);
    Object.entries(request.queryParams || {}).forEach(([k, v]) => {
      if (v !== undefined && v !== null && String(v).length > 0) {
        parsedUrl.searchParams.set(k, applyVariables(String(v), vars));
      }
    });

    const method = request.method.toUpperCase();
    const hasBodyMethod = ["POST", "PUT", "PATCH", "DELETE"].includes(method);
    let dataPayload: any = undefined;
    if (hasBodyMethod) {
      if (request.bodyType === "json" && request.body) {
        headers["Content-Type"] = headers["Content-Type"] || "application/json";
        dataPayload = JSON.parse(applyVariables(request.body, vars));
      } else if (request.body) {
        dataPayload = applyVariables(request.body, vars);
      }
    }

    const response = await axios({
      method: method as any,
      url: parsedUrl.toString(),
      headers,
      data: dataPayload,
      timeout: 30000,
      validateStatus: () => true
    });
    const responseTime = Date.now() - start;
    await History.create({ userId: req.user!.id, requestId: request.id, status: response.status, responseTime });
    return res.status(response.status).json({ status: response.status, responseTime, headers: response.headers, data: response.data });
  } catch (error: any) {
    const responseTime = Date.now() - start;
    const status = error?.response?.status || 500;
    await History.create({ userId: req.user!.id, requestId: request.id, status, responseTime });
    return res.status(status).json({ status, responseTime, headers: error?.response?.headers || {}, data: error?.response?.data || { message: error.message } });
  }
};

export const listHistory = async (req: Request, res: Response) => res.json(await History.find({ userId: req.user!.id }).sort({ createdAt: -1 }).limit(50).populate("requestId"));
export const clearHistory = async (req: Request, res: Response) => { await History.deleteMany({ userId: req.user!.id }); res.json({ message: "History cleared" }); };
export const createEnvironment = async (req: Request, res: Response) => res.status(201).json(await Environment.create({ ...req.body, userId: req.user!.id }));
export const listEnvironments = async (req: Request, res: Response) => res.json(await Environment.find({ userId: req.user!.id }));
