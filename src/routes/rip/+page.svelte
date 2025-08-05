<script>
	let data = {
		yt_id: "unUxSDjVIKM",
        rippers: [
            "Moola Mixtape",
        ],
		jokes: [
			"Sky at Sunset",
			"The Noble Haltmann",
			"earning for Yellow (Vroom!)",
		],
		albums: [
			{ 
				album: "The Year of Grand Dad Sound Selection [Side A]",
				trackname: "Sunset Beyond the Skyline - Kirby Café",
			}
		]
    };
</script>
<body><h1>Sunset Beyond the Skyline</h1>

<a href="/game/Kirby Café">Kirby Café</a>


<div>
	<h2>Rippers</h2>
	<ul>
		{#each data.rippers as ripper}
			<li>
				<a href="/blog/{ripper}">{ripper}</a>
			</li>
		{/each}
	</ul>
</div>
<div>
	<h2>Jokes</h2>
	<ul>
		{#each data.jokes as joke}
			<li>
				<a href="/blog/{joke}">{joke}</a>
			</li>
		{/each}
	</ul>
</div>
<div>
	<h2>Album</h2>
	<ul>
		{#each data.albums as {album, trackname}}
			<li>
				<a href="/album/{album}#{trackname}">{album} - {trackname}</a>
			</li>
		{/each}
	</ul>
</div>

<iframe width="560" height="315" src="https://www.youtube.com/embed/{data.yt_id}"></iframe>

</body>
