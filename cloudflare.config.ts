import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "a4pv-ca",
    compatibilityDate: "2026-12-08",
    domains: ["a4pv.ca", "www.a4pv.ca"],
  },
});
