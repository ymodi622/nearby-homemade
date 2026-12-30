const envs = {
  API_URL: import.meta.env.VITE_API_URL || import.meta.env.VITE_CMS_HOST || "http://localhost:4000/api/v1",
  CMS_HOST: import.meta.env.VITE_API_URL || import.meta.env.VITE_CMS_HOST || "http://localhost:4000/api/v1",
  CDN_URL: import.meta.env.VITE_CDN_URL || "",
};

export default envs;
