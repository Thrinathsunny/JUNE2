import api from "./axios";
import type { Tenant } from "../types/tenant";

export const getTenants = async (): Promise<Tenant[]> => {
  const { data } = await api.get<Tenant[]>("/admin/tenants");
  return data;
};

export const getUsage = async (id: string) => {
  const { data } = await api.get(`/admin/usage/${id}`);
  return data;
};

export const generateCredential = async (id: string) => {
  const { data } = await api.post(`/admin/credential/${id}`);
  return data;
};

export const rotateCredential = async (id: string) => {
  const { data } = await api.post(`/admin/credential/${id}/rotate`);
  return data;
};

export const revokeCredential = async (id: string) => {
  await api.delete(`/admin/credential/${id}`);
};