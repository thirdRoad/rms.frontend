<script setup>
import { computed } from 'vue'
import AppButton from '@/components/common/AppButton.vue'
import StatusBadge from '@/components/common/StatusBadge.vue'

const props = defineProps({
	table: {
		type: Object,
		required: true,
	},
})

const emit = defineEmits(['order', 'change-table'])

// Only an occupied table has an open check to move
const isOccupied = computed(() => String(props.table.status).toLowerCase() === 'occupied')
</script>

<template>
	<div class="table-detail-card">
		<div class="table-info">
			<div class="card-header">
				<h2>Table #{{ table.id }}</h2>
				<StatusBadge :status="table.status" />
			</div>
			<p class="table-meta">Manage table orders and status options</p>
		</div>

		<div class="table-actions">
			<AppButton @click="emit('order')">Place Order</AppButton>

			<AppButton v-if="isOccupied" variant="secondary" @click="emit('change-table')">
				Change Table
			</AppButton>
		</div>
	</div>
</template>

<style scoped>
.table-detail-card {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 1.75rem;
	border: 1.5px solid var(--color-gray-200);
	border-radius: 12px;
	background: var(--color-white);
	box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
	width: 100%;
	box-sizing: border-box;
}

.table-info {
	display: flex;
	flex-direction: column;
	gap: 0.35rem;
}

.card-header {
	display: flex;
	align-items: center;
	gap: 12px;
}

.card-header h2 {
	margin: 0;
	font-size: 1.35rem;
	font-weight: 700;
	color: var(--color-gray-900);
}

.table-meta {
	margin: 0;
	font-size: 0.9rem;
	color: var(--color-gray-500);
}

.table-actions {
	display: flex;
	align-items: center;
	gap: 10px;
}

@media (max-width: 550px) {
	.table-detail-card {
		flex-direction: column;
		align-items: stretch;
		gap: 1.25rem;
	}

	.table-actions {
		width: 100%;
	}

	.table-actions > * {
		flex: 1;
	}
}
</style>
