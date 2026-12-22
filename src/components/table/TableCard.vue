<script setup>
import StatusBadge from '@/components/common/StatusBadge.vue'

defineProps({
	table: {
		type: Object,
		required: true,
	},
})
</script>

<template>
	<div class="table-card">
		<div class="card-top">
			<span class="table-title">Table #{{ table.id }}</span>
			<StatusBadge :status="table.status" />
		</div>
	</div>
</template>

<style scoped>
.table-card {
	background: var(--color-white);
	border: 1.5px solid var(--color-gray-200);
	border-radius: 12px;
	padding: 1.5rem;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
	box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02);
	cursor: pointer;
}

.table-card:hover {
	border-color: var(--color-primary);
	transform: translateY(-2px);
	box-shadow: 0 10px 20px -5px color-mix(in srgb, var(--color-primary) 10%, transparent);
}

.card-top {
	display: flex;
	align-items: center;
	justify-content: space-between;
	gap: 0.5rem;
}

.table-title {
	font-size: 1.1rem;
	font-weight: 700;
	color: var(--color-gray-800);
}
</style>
