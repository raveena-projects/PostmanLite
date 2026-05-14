import { z } from "zod";

const objectId = z.string().regex(/^[0-9a-fA-F]{24}$/);
const kvRecord = z.record(z.string(), z.string());

export const signupSchema = z.object({ body: z.object({ name: z.string().min(2), email: z.string().email(), password: z.string().min(6) }) });
export const loginSchema = z.object({ body: z.object({ email: z.string().email(), password: z.string().min(6) }) });

export const createCollectionSchema = z.object({ body: z.object({ name: z.string().min(1) }) });
export const renameCollectionSchema = z.object({ params: z.object({ id: objectId }), body: z.object({ name: z.string().min(1) }) });

export const createFolderSchema = z.object({ body: z.object({ name: z.string().min(1), collectionId: objectId }) });
export const renameFolderSchema = z.object({ params: z.object({ id: objectId }), body: z.object({ name: z.string().min(1) }) });

export const createRequestSchema = z.object({ body: z.object({ name: z.string().min(1), method: z.enum(["GET", "POST", "PUT", "PATCH", "DELETE"]), url: z.string().min(1), queryParams: kvRecord.default({}), headers: kvRecord.default({}), auth: z.object({ type: z.string(), token: z.string() }).default({ type: "none", token: "" }), bodyType: z.enum(["json", "raw"]).default("json"), body: z.string().default(""), collectionId: objectId, folderId: objectId.optional() }) });
export const updateRequestSchema = z.object({ params: z.object({ id: objectId }), body: z.object({ name: z.string().min(1).optional(), method: z.enum(["GET", "POST", "PUT", "PATCH", "DELETE"]).optional(), url: z.string().min(1).optional(), queryParams: kvRecord.optional(), headers: kvRecord.optional(), auth: z.object({ type: z.string(), token: z.string() }).optional(), bodyType: z.enum(["json", "raw"]).optional(), body: z.string().optional(), collectionId: objectId.optional(), folderId: objectId.optional() }) });
export const sendRequestSchema = z.object({ body: z.object({ requestId: objectId, environmentId: objectId.optional() }) });

export const createEnvSchema = z.object({ body: z.object({ name: z.string().min(1), variables: kvRecord.default({}) }) });
