<script setup>
import { formatDate } from '@/utils/format'

defineProps({
	user: { type: Object, required: true },
})
</script>

<template>
	<div class="user-card">
		<div class="user-card__head">
			<h4>{{ user.display_name }}</h4>
			<span class="username">@{{ user.username }}</span>
		</div>

		<span class="email">{{ user.email }}</span>
		<span class="joined">Created {{ formatDate(user.created_at) }}</span>
	</div>
</template>

<style scoped>
.user-card {
	display: flex;
	height: 100%;
	box-sizing: border-box;
	flex-direction: column;
	gap: 0.4rem;
	padding: 1.5rem;
	background: var(--color-white);
	border: 1.5px solid var(--color-gray-200);
	border-radius: 12px;
	box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02);
	transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
}

.user-card:hover {
	border-color: var(--color-primary);
	transform: translateY(-2px);
	box-shadow: 0 10px 20px -5px color-mix(in srgb, var(--color-primary) 10%, transparent);
}

.user-card__head h4 {
	margin: 0;
	font-size: 1.1rem;
	font-weight: 600;
	color: var(--color-gray-800);
}

.username {
	font-size: 0.85rem;
	color: var(--color-primary);
}

.email {
	font-size: 0.9rem;
	color: var(--color-gray-600);
	overflow-wrap: anywhere;
}

.joined {
	margin-top: 0.4rem;
	font-size: 0.8rem;
	color: var(--color-gray-400);
}
</style>
