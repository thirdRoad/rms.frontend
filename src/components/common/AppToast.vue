<script setup>
defineProps({
	title: {
		type: String,
		required: true,
	},
	message: {
		type: String,
		required: true,
	},
	type: {
		type: String,
		default: 'success',
	},
})
</script>

<template>
	<div class="toast" :class="type">
		<strong>{{ title }}</strong>
		<span>{{ message }}</span>
	</div>
</template>

<style scoped>
.toast {
	position: fixed;
	right: 24px;
	bottom: 24px;
	z-index: 10000;
	display: flex;
	flex-direction: column;
	gap: 0.2rem;
	min-width: 220px;
	padding: 0.9rem 1.25rem;
	background-color: var(--color-white);
	border: 1.5px solid var(--color-gray-200);
	border-left: 4px solid var(--color-success-bright);
	border-radius: 10px;
	box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.15);
}

.toast.error {
	border-left-color: var(--color-danger);
}

.toast strong {
	font-size: 0.95rem;
	color: var(--color-gray-900);
}

.toast span {
	font-size: 0.875rem;
	color: var(--color-gray-600);
}
</style>
