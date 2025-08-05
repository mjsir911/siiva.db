<script>
	export let data;
	let results = data.initialResults;
	let searchQuery = '';

	let db;

	import { onMount } from 'svelte';
	import { loadSqlJs } from '$lib/sqljs';

	onMount(async () => {
		const SQL = await loadSqlJs();
		const response = await fetch('/siiva.db');
		const buffer = await response.arrayBuffer();
		db = new SQL.Database(new Uint8Array(buffer));
	});

	function convertSqlJsDataToTablesArray(table) {
		const { columns, values } = table[0]; // hmm

		const rows = values.map(row => {
			const obj = {};
			for (let i = 0; i < columns.length; i++) {
				obj[columns[i]] = row[i];
			}
			return obj;
		});

		// You can make this dynamic if multiple tables are in the structure
		return rows;
	}

	function debounce(callback, delay) {
	  let timer
	  return function() {
		clearTimeout(timer)
		timer = setTimeout(() => {
		  callback();
		}, delay)
	  }
	}

	function performSearch() {
		if (!db || !searchQuery) return;

		// const matches = db.exec(`
		// 	SELECT rip_id, fullname, artist FROM rip
		// 	WHERE fullname LIKE $query OR artist LIKE $query
		// 	LIMIT 50
		// `, { $query: `%${searchQuery}%` });
		const matches = db.exec(`
			select rip.rip_id, rip.fullname, rip.artist from rip join rip_joke where rip.rip_id = rip_joke.rip_id and (rip_joke.joke LIKE $query OR rip.fullname LIKE $query) LIMIT 2000;
		`, { $query: `%${searchQuery}%` });
		let a = convertSqlJsDataToTablesArray(matches);
		console.log(a);
		results = a;
		return a;
	}
</script>

<!-- todo: figure this out with bodybackground-image -->
<div style="display: flex; align-items: center; justify-content: center; flex-direction: column; padding: 30px; background-image: url('https://file.garden/ZWlUCY4S7Xz2vypS/archived%20backgrounds/colours/white/0000152-tile.jpg')">
	<div style="display: flex; align-items: center; justify-content: center; flex-direction: column; border: 1px solid black; border-radius: 10px; max-width: 30em;">
	<h1>siiva.db</h1>
	<input type="text" bind:value={searchQuery} placeholder="Search..." on:input={debounce(performSearch, 200)} />
	<div style="padding: 20px;">
	<ul>
		{#each results as r}
			<li>
				<a href={`/rip/${r.rip_id}`}>{r.fullname}</a>
			</li>
		{/each}
	</ul>
	<p>
	<a href="https://www.youtube.com/watch_videos?video_ids={results.map(r => r.rip_id).join(',')}">playlist</a>
	</p>
	</div>
	</div>
</div>

