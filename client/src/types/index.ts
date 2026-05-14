export type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
export interface ApiRequest { _id?: string; name: string; method: Method; url: string; queryParams: Record<string,string>; headers: Record<string,string>; auth: { type: string; token: string }; bodyType: "json"|"raw"; body: string; collectionId: string; }
export interface Collection { _id: string; name: string; }
