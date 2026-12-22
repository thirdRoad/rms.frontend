<script setup>
defineProps({
	label: { type: String, required: true },
	// Take the whole row when used inside a grid
	fullWidth: { type: Boolean, default: false },
})
</script>

<template>
	<div class="info-item" :class="{ 'full-width': fullWidth }">
		<span class="label">{{ label }}</span>
		<span class="value"><slot /></span>
	</div>
</template>

<style scoped>
.info-item {
	display: flex;
	flex-direction: column;
	gap: 0.35rem;
}

.full-width {
	grid-column: 1 / -1;
}

.label {
	font-size: 0.8rem;
	font-weight: 600;
	color: var(--color-gray-500);
	text-transform: uppercase;
	letter-spacing: 0.05em;
}

.value {
	font-size: 1rem;
	font-weight: 500;
	color: var(--color-gray-800);
	overflow-wrap: anywhere;
}
</style>
