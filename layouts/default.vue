/* Prevent text selection and show pointer for Windows 98 buttons */
.windows98-btn {
	user-select: none;
	cursor: pointer;
}
<script setup lang="ts">

</script>

<template>
<div class="windows98-layout min-h-screen flex flex-col">
	<header class="windows98-header bg-gray-200 border-b-2 border-gray-400 p-4 flex items-center justify-between">
		<div class="flex items-center gap-4">
			<span class="windows98-title text-2xl font-bold">Nuxt TODO Course</span>
		</div>
		<nav>
			<NuxtLink to="/" class="windows98-btn">Home</NuxtLink>
		</nav>
	</header>
	<main class="flex-1 container mx-auto p-4 windows98-main">
		<slot />
	</main>
	<footer class="windows98-footer text-center p-4 text-sm text-gray-700 border-t-2 border-gray-400 bg-gray-100">
		© Your Course
	</footer>
</div>
</template>
<style scoped>
.windows98-layout {
	background: #e0e0e0;
	font-family: 'Tahoma', 'Geneva', sans-serif;
}
.windows98-header {
	border-radius: 0 0 8px 8px;
	box-shadow: 0 2px 0 #bbb;
}
.windows98-title {
	color: #222;
	text-shadow: 1px 1px 0 #fff, 2px 2px 0 #bbb;
}
.windows98-main {
	background: #f0f0f0;
	border: 2px outset #bbb;
	border-radius: 8px;
	box-shadow: 4px 4px 0 #888, 8px 8px 0 #ccc;
	margin-top: 2rem;
	margin-bottom: 2rem;
}
.windows98-footer {
	border-radius: 8px 8px 0 0;
	box-shadow: 0 -2px 0 #bbb;
}
</style>