import path from 'node:path';
import adapterCloudflare from '@sveltejs/adapter-cloudflare';
import { sveltekit } from '@sveltejs/kit/vite';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';

export default defineConfig(async () => {
	const isNodeTarget = process.env.BUILD_TARGET === 'node';
	const adapter = isNodeTarget
		? (await import('@sveltejs/adapter-node')).default()
		: adapterCloudflare();

	return {
		plugins: [
			sveltekit({
				preprocess: vitePreprocess(),
				adapter
			})
		],
		...(isNodeTarget
			? {
					resolve: {
						alias: {
							'cloudflare:workers': path.resolve('src/lib/server/cloudflare-node-shim.ts')
						}
					}
				}
			: {})
	};
});
