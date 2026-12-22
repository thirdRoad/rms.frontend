<script setup>
defineProps({
	message: { type: String, default: 'No results found' },
})
</script>

<template>
	<div class="not-found-box">
		<div class="badge">Empty</div>
		<p class="not-found-text">{{ message }}</p>
	</div>
</template>

<style scoped>
.not-found-box {
	background-color: var(--color-white);
	border: 1.5px dashed var(--color-gray-200);
	border-radius: 12px;
	padding: 3.5rem 1.5rem;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	text-align: center;
	gap: 0.5rem;
}

.badge {
	font-size: 0.75rem;
	font-weight: 700;
	text-transform: uppercase;
	letter-spacing: 0.06em;
	color: var(--color-primary);
	background-color: var(--color-primary-light);
	border: 1px solid var(--color-primary-border);
	padding: 0.25rem 0.75rem;
	border-radius: 999px;
}

.not-found-text {
	margin: 0.25rem 0 0;
	font-size: 0.95rem;
	font-weight: 500;
	color: var(--color-gray-500);
}
</style>
