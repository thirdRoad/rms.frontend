<script setup>
import { RouterLink } from 'vue-router'

defineProps({
	to: { type: Object, required: true },
})
</script>

<template>
	<RouterLink :to="to" class="back-button">← <slot>Back</slot></RouterLink>
</template>

<style scoped>
.back-button {
	display: inline-block;
	padding: 0.5rem 0;
	color: var(--color-gray-600);
	font-size: 0.95rem;
	font-weight: 600;
	text-decoration: none;
	transition: color 0.2s ease;
}

.back-button:hover {
	color: var(--color-gray-900);
}
</style>
