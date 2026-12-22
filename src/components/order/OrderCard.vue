<script setup>
import { formatTime } from '@/utils/format'

defineProps({
	order: { type: Object, required: true },
})
const emit = defineEmits(['done', 'cancel'])
</script>

<template>
	<div class="order-card" :class="`status-${order.status}`">
		<div class="order-meta">
			<span>#{{ order.id }}</span>
			<span>Table: {{ order.table.id }}</span>
			<span>User: {{ order.user.username }}</span>

			<span>{{ formatTime(order.created_at) }}</span>
		</div>

		<ul class="order-items">
			<li v-for="item in order.items" :key="item.product_id">
				{{ item.product_name }} x {{ item.quantity }}
			</li>
		</ul>

		<div class="order-status">
			<button
				class="btn-done"
				:class="{ active: order.status === 'done' }"
				@click="emit('done', order.id)"
			>
				Done
			</button>
			<button
				class="btn-cancel"
				:class="{ active: order.status === 'cancelled' }"
				@click="emit('cancel', order.id)"
			>
				Cancel
			</button>
		</div>
	</div>
</template>

<style scoped>
.order-card {
	display: flex;
	flex-direction: column;
	padding: 14px 16px;
	background: var(--color-white);
	border: 1px solid var(--color-gray-200);
	border-radius: 10px;
}

.status-preparation {
	border-left: 4px solid var(--color-warning-bright);
}

.status-done {
	border-left: 4px solid var(--color-success-bright);
}

.status-cancelled {
	border-left: 4px solid var(--color-primary);
}

.order-meta {
	display: flex;
	flex-direction: column;
	align-items: flex-end;
	font-size: 0.8rem;
	color: var(--color-gray-500);
}

.order-meta span:first-child {
	font-weight: 600;
	color: var(--color-gray-900);
}

.order-items {
	flex: 1;
	margin: 8px 0 0;
	padding: 0;
	list-style: none;
}

.order-items li {
	padding: 6px 0;
	border-bottom: 1px dashed var(--color-gray-200);
	font-size: 0.95rem;
	color: var(--color-gray-800);
}

.order-items li:last-child {
	border-bottom: none;
}

.order-status {
	display: flex;
	justify-content: flex-end;
	gap: 6px;
	margin-top: 12px;
}

.order-status button {
	padding: 4px 12px;
	font-size: 0.8rem;
	font-weight: 500;
	border: 1px solid var(--color-gray-200);
	border-radius: 6px;
	background: var(--color-white);
	color: var(--color-gray-600);
	cursor: pointer;
	transition: background-color 0.15s ease;
}

.btn-done:hover,
.btn-done.active {
	background: var(--color-success-bright);
	border-color: var(--color-success-bright);
	color: var(--color-white);
}

.btn-cancel:hover,
.btn-cancel.active {
	background: var(--color-primary);
	border-color: var(--color-primary);
	color: var(--color-white);
}
</style>
