<script setup>
import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { tableService } from '@/services/table'
import { orderService } from '@/services/order'
import { authService } from '@/services/auth'
import BackButton from '@/components/common/BackButton.vue'
import PageLayout from '@/components/common/PageLayout.vue'
import TableDetail from '@/components/table/TableDetail.vue'
import ChangeTable from '@/components/table/ChangeTable.vue'
import OrderForm from '@/components/order/OrderForm.vue'

const route = useRoute()
const router = useRouter()

const table = ref(null)
const activePanel = ref(null)
const isCreating = ref(false)

const fetchTable = async (id) => {
	table.value = await tableService.getTable(id)
}

const createOrder = async (items) => {
	isCreating.value = true

	try {
		const me = await authService.getMe()

		await orderService.createOrder({
			user_id: me.id,
			table_id: table.value.id,
			items: items,
		})
		router.push({ name: 'tables' })
	} catch (error) {
		console.error(error)
	} finally {
		isCreating.value = false
	}
}

// go to the changing table
const handleMoved = (targetId) => {
	router.push({ name: 'table-detail', params: { id: targetId } })
}

watch(
	() => route.params.id,
	(id) => {
		if (!id) return
		activePanel.value = null
		fetchTable(id)
	},
	{ immediate: true },
)
</script>

<template>
	<PageLayout>
		<template #back>
			<BackButton :to="{ name: 'tables' }">Back to Tables</BackButton>
		</template>

		<div v-if="table" class="panels">
			<TableDetail
				:table="table"
				@order="activePanel = 'order'"
				@change-table="activePanel = 'change-table'"
			/>

			<OrderForm
				v-if="activePanel === 'order'"
				:loading="isCreating"
				@submit="createOrder"
				@cancel="activePanel = null"
			/>

			<ChangeTable
				v-if="activePanel === 'change-table'"
				:table-id="table.id"
				@moved="handleMoved"
				@cancel="activePanel = null"
			/>
		</div>
	</PageLayout>
</template>

<style scoped>
.panels {
	display: flex;
	flex-direction: column;
	gap: 1.25rem;
}
</style>
