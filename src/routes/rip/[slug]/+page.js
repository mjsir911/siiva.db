import { error } from '@sveltejs/kit';
import { loadSqlJs } from '$lib/sqljs';

export const ssr = false;
const SQL = await loadSqlJs();
// console.log(SQL);
// 
// // Create a database


export async function load({ params, fetch }) {
    // const resp = await fetch("/siiva.db");
    // const reader = resp.body.getReader();
    // for await (const chunk of resp.body) {
    //     console.log(chunk);
    //     break;
    // }
    const data = await fetch("/siiva.db").then(res => res.arrayBuffer());
    const db = new SQL.Database(new Uint8Array(data));
    const stmt = db.prepare("SELECT * FROM rip where rip_id=:ripid");
    // const stmt = db.prepare("SELECT * FROM rip where rip_id=:ripid")
    const result = stmt.getAsObject({':ripid': params.slug})
    console.log(result);

    // console.log('test');

    return {
        "slug": params.slug,
        "fullname": result.fullname,
        "artist": result.artist
    };
	if (params.slug === 'hello-world') {
		return {
			title: 'Hello world!',
			content: 'Welcome to our blog. Lorem ipsum dolor sit amet...'
		};
	}

	error(404, 'Not found');
}
