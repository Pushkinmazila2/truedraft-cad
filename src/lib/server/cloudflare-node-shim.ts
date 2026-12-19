import type { D1Database, D1PreparedStatement, D1Result } from '@cloudflare/workers-types';

function createNoopStatement(): D1PreparedStatement {
	const emptyResult: D1Result = {
		results: [],
		success: true,
		meta: {
			duration: 0,
			size_after: 0,
			rows_read: 0,
			rows_written: 0,
			last_row_id: 0,
			changed_db: false,
			changes: 0
		}
	};

	const stmt: D1PreparedStatement = {
		bind() {
			return stmt;
		},
		async first<T = unknown>() {
			return null as T | null;
		},
		async run() {
			return emptyResult;
		},
		async all<T = unknown>() {
			return emptyResult as D1Result<T>;
		},
		async raw<T = unknown[]>() {
			return [] as T[];
		}
	};

	return stmt;
}

const noopDb: D1Database = {
	prepare() {
		return createNoopStatement();
	},
	async dump() {
		return new ArrayBuffer(0);
	},
	async batch<T = unknown>(statements: D1PreparedStatement[]) {
		const results: D1Result<T>[] = [];
		for (const s of statements) {
			results.push(await s.all<T>());
		}
		return results;
	},
	async exec() {
		return { count: 0, duration: 0 };
	},
	withSession() {
		return noopDb as unknown as ReturnType<D1Database['withSession']>;
	}
};

export const env = new Proxy(
	{
		DB: noopDb
	} as Record<string, unknown>,
	{
		get(target, prop) {
			if (prop === 'DB') return target.DB;
			if (typeof prop === 'string' && prop in process.env) {
				return process.env[prop];
			}
			return target[prop as string];
		}
	}
);
