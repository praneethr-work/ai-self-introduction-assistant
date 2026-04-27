<script>
	import '../app.css';
	import Header from '../components/Header.svelte';

	let { children } = $props();
</script>

<!-- Header component containing the navbar -->
<!-- Similarly a footer could be made. Not required as of now lets see afterwards -->
<Header/>

{@render children()}
