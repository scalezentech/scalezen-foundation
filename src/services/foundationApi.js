import api from "../lib/api";

export const authApi = {
  login: async (payload) => {
    const { data } = await api.post("/auth/login", payload);
    return data;
  },
  logout: async () => {
    const { data } = await api.post("/auth/logout");
    return data;
  },
  getMe: async () => {
    const { data } = await api.get("/auth/me");
    return data.admin;
  },
  forgotPassword: async (payload) => {
    const { data } = await api.post("/auth/forgot-password", payload);
    return data;
  },
  resetPassword: async (payload) => {
    const { data } = await api.post("/auth/reset-password", payload);
    return data;
  },
  changePassword: async (payload) => {
    const { data } = await api.put("/auth/change-password", payload);
    return data;
  },
};

export const publicApi = {
  getProgrammes: async (params = {}) => {
    const { data } = await api.get("/public/programmes", { params });
    return data.programmes;
  },
  getProgramme: async (slug) => {
    const { data } = await api.get(`/public/programmes/${slug}`);
    return data.programme;
  },
  submitApplication: async (payload) => {
    const { data } = await api.post("/public/applications", payload);
    return data.application;
  },
  trackApplication: async (payload) => {
    const { data } = await api.post("/public/applications/track", payload);
    return data.application;
  },
  submitInquiry: async (payload) => {
    const { data } = await api.post("/public/inquiries", payload);
    return data.inquiry;
  },
  getSettings: async () => {
    const { data } = await api.get("/public/settings");
    return data.contact;
  },
};

export const adminApi = {
  getDashboard: async () => {
    const { data } = await api.get("/admin/dashboard");
    return data;
  },
  getProgrammes: async (params = {}) => {
    const { data } = await api.get("/admin/programmes", { params });
    return data;
  },
  getProgramme: async (slug) => {
    const { data } = await api.get(`/admin/programmes/${slug}`);
    return data;
  },
  createProgramme: async (payload) => {
    const { data } = await api.post("/admin/programmes", payload);
    return data.programme;
  },
  updateProgramme: async ({ slug, payload }) => {
    const { data } = await api.put(`/admin/programmes/${slug}`, payload);
    return data.programme;
  },
  deleteProgramme: async (slug) => {
    const { data } = await api.delete(`/admin/programmes/${slug}`);
    return data;
  },
  getApplications: async (params = {}) => {
    const { data } = await api.get("/admin/applications", { params });
    return data;
  },
  getApplication: async (slug) => {
    const { data } = await api.get(`/admin/applications/${slug}`);
    return data;
  },
  reviewApplication: async ({ slug, payload }) => {
    const { data } = await api.patch(`/admin/applications/${slug}/review`, payload);
    return data;
  },
  getSettings: async () => {
    const { data } = await api.get("/admin/settings");
    return data.settings;
  },
  updateSettings: async (payload) => {
    const { data } = await api.put("/admin/settings", payload);
    return data;
  },
};
