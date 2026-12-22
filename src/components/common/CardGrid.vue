<script setup>
defineProps({
	// Minimum card width in px, the grid fits as many columns as it can
	minWidth: { type: Number, default: 240 },
})
</script>

<template>
	<div
		class="card-grid"
		:style="{ gridTemplateColumns: `repeat(auto-fill, minmax(${minWidth}px, 1fr))` }"
	>
		<slot />
	</div>
</template>

<style scoped>
.card-grid {
	display: grid;
	gap: 1.25rem;
}

/* Cards wrapped in a RouterLink */
:slotted(a) {
	display: block;
	color: inherit;
	text-decoration: none;
}
</style>
