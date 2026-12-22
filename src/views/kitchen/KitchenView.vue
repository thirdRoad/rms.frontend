<script setup>
import { useList } from '@/composables/useList'
import OrderCard from '@/components/order/OrderCard.vue'
import { orderService } from '@/services/order'
import CardGrid from '@/components/common/CardGrid.vue'
import EmptyCard from '@/components/common/EmptyCard.vue'
import PageLayout from '@/components/common/PageLayout.vue'
import SearchBox from '@/components/common/SearchBox.vue'
import SidebarFilter from '@/components/common/SidebarFilter.vue'
import SortSelect from '@/components/common/SortSelect.vue'

const {
	items: orders,
	hasLoaded,
	reload,
	setParam,
} = useList((params) => orderService.getOrderList(params))

const statusOptions = [
	{ label: 'Preparation', value: 'preparation' },
	{ label: 'Cancelled', value: 'cancelled' },
	{ label: 'Done', value: 'done' },
]

const sortOptions = [
	{ label: 'Newest', value: '-created_at' },
	{ label: 'Oldest', value: 'created_at' },
	{ label: 'Increasing Table', value: 'table_id' },
	{ label: 'Decreasing Table', value: '-table_id' },
]

async function setStatusDone(orderId) {
	const success = await orderService.setOrderDone(orderId)

	if (success) {
		const order = orders.value.find((o) => o.id === orderId)
		if (order) order.status = 'done'
	}
	await reload()
}

async function setStatusCancel(orderId) {
	const success = await orderService.setOrderCancelled(orderId)

	if (success) {
		const order = orders.value.find((o) => o.id === orderId)
		if (order) order.status = 'cancelled'
	}
	await reload()
}
</script>

<template>
	<PageLayout title="Orders" scrollable>
		<template #title-extra>
			<span class="order-count">{{ orders.length }}</span>
		</template>

		<template #toolbar>
			<SearchBox
				placeholder="Search by table id..."
				label="Search orders"
				@search="(value) => setParam('table_id', value)"
			/>
			<SortSelect
				:options="sortOptions"
				label="Sort orders"
				@sort="(value) => setParam('sort', value)"
			/>
		</template>

		<template #sidebar>
			<SidebarFilter
				title="Statuses"
				all-label="All Statuses"
				:options="statusOptions"
				@select="(value) => setParam('status', value)"
			/>
		</template>

		<CardGrid v-if="orders.length > 0">
			<OrderCard
				v-for="order in orders"
				:key="order.id"
				:order="order"
				@done="setStatusDone"
				@cancel="setStatusCancel"
			/>
		</CardGrid>

		<EmptyCard v-else-if="hasLoaded" />
	</PageLayout>
</template>

<style scoped>
.order-count {
	padding: 3px 11px;
	border: 1px solid var(--color-primary-border);
	border-radius: 999px;
	background: var(--color-primary-light);
	color: var(--color-primary);
	font-size: 0.85rem;
	font-weight: 700;
}
</style>
