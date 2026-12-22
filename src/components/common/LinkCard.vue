<script setup>
import { RouterLink } from 'vue-router'

defineProps({
	to: { type: Object, required: true },
	title: { type: String, required: true },
	description: { type: String, default: '' },
})
</script>

<template>
	<RouterLink :to="to" class="link-card">
		<div class="content">
			<span class="title">{{ title }}</span>
			<span v-if="description" class="description">{{ description }}</span>
		</div>
		<div class="arrow">→</div>
	</RouterLink>
</template>

<style scoped>
.link-card {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 1.5rem 1.75rem;
	background: var(--color-white);
	border: 1.5px solid var(--color-gray-200);
	border-radius: 12px;
	box-shadow: 0 2px 4px rgba(0, 0, 0, 0.03);
	text-decoration: none;
	transition: all 0.25s ease;
}

.content {
	display: flex;
	flex-direction: column;
	gap: 0.25rem;
}

.title {
	font-size: 1.2rem;
	font-weight: 600;
	color: var(--color-gray-800);
	transition: color 0.2s ease;
}

.description {
	font-size: 0.85rem;
	color: var(--color-gray-500);
}

.arrow {
	font-size: 1.25rem;
	font-weight: 600;
	color: var(--color-gray-400);
	transition: all 0.25s ease;
}

.link-card:hover {
	border-color: var(--color-primary);
	transform: translateY(-3px);
	box-shadow: 0 10px 20px -5px color-mix(in srgb, var(--color-primary) 12%, transparent);
}

.link-card:hover .title {
	color: var(--color-primary);
}

.link-card:hover .arrow {
	color: var(--color-primary);
	transform: translateX(4px);
}
</style>
