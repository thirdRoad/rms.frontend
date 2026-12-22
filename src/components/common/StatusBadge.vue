<script setup>
defineProps({
	status: { type: String, required: true },
})
</script>

<template>
	<span class="status-badge" :class="status">{{ status }}</span>
</template>

<style scoped>
/* Unknown statuses stay gray */
.status-badge {
	padding: 4px 10px;
	border-radius: 20px;
	background: var(--color-gray-100);
	color: var(--color-gray-600);
	font-size: 0.75rem;
	font-weight: 600;
	text-transform: capitalize;
}

.available {
	background: var(--color-success-light);
	color: var(--color-success);
}

.occupied {
	background: var(--color-primary-light);
	color: var(--color-primary);
}

.reserved {
	background: var(--color-warning-light);
	color: var(--color-warning);
}
</style>
