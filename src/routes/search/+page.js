import { loadSqlJs } from '$lib/sqljs';
export const ssr = false;

export async function load({ fetch }) {
	const SQL = await loadSqlJs();
	const data = await fetch('/siiva.db').then(res => res.arrayBuffer());
	const db = new SQL.Database(new Uint8Array(data));

	// Optional: preload top 10 or all rows (expensive if huge)
	const stmt = db.prepare("SELECT rip_id, fullname, artist FROM rip LIMIT 10");
	const results = [];
	while (stmt.step()) {
		results.push(stmt.getAsObject());
	}
	stmt.free();

	return {
		initialResults: results
	};
}
