<script setup>
defineProps({
	// primary | secondary | danger
	variant: { type: String, default: 'primary' },
})
</script>

<template>
	<!-- disabled, @click and type="submit" are passed through from the parent -->
	<button type="button" class="app-button" :class="variant">
		<slot />
	</button>
</template>

<style scoped>
.app-button {
	padding: 0.7rem 1.25rem;
	border: 1.5px solid transparent;
	border-radius: 8px;
	font-size: 0.9rem;
	font-weight: 600;
	cursor: pointer;
	transition: all 0.2s ease;
}

.app-button:disabled {
	opacity: 0.6;
	cursor: not-allowed;
}

.primary {
	background: var(--color-primary);
	color: var(--color-white);
}

.primary:hover:not(:disabled) {
	background: var(--color-primary-dark);
}

.secondary {
	background: var(--color-white);
	border-color: var(--color-gray-200);
	color: var(--color-gray-700);
}

.secondary:hover:not(:disabled) {
	background: var(--color-gray-100);
	border-color: var(--color-gray-300);
}

.danger {
	background: var(--color-danger-light);
	border-color: var(--color-danger-border);
	color: var(--color-danger);
}

.danger:hover:not(:disabled) {
	background: var(--color-danger);
	border-color: var(--color-danger);
	color: var(--color-white);
}
</style>
