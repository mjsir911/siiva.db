<script>
export let data;
</script>
<body><h1>{data.fullname}</h1>Kirby Café

<h3>Rippers</h3>

<ul>{data.artist}</ul>

<em>{data.slug}</em>

<iframe width="560" height="315" src="https://www.youtube.com/embed/{data.slug}"></iframe>

</body>
