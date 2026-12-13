import { bindings, defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "jbj-astro",
		compatibilityDate: "2026-12-01",
		compatibilityFlags: [
			"global_fetch_strictly_public",
		],
		entrypoint: "@astrojs/cloudflare/entrypoints/server",
		observability: {
			enabled: true,
		},
		env: {
			ASSETS: bindings.assets(),
		},
	},
});
