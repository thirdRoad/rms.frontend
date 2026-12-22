<script setup>
import { ref } from 'vue'
import { tableService } from '@/services/table'
import { useList } from '@/composables/useList'
import { useToast } from '@/composables/useToast'
import TableCard from '@/components/table/TableCard.vue'
import AppButton from '@/components/common/AppButton.vue'
import AppToast from '@/components/common/AppToast.vue'
import CardGrid from '@/components/common/CardGrid.vue'
import PageLayout from '@/components/common/PageLayout.vue'
import { RouterLink } from 'vue-router'

const { items: tables } = useList(() => tableService.getTableList())
const isCreating = ref(false)
const { toast, showToast } = useToast()

async function createTable() {
	isCreating.value = true

	try {
		const createdTable = await tableService.createTable()
		tables.value.push(createdTable)
		showToast('Success', 'Table created')
	} catch (error) {
		console.error(error)
	} finally {
		isCreating.value = false
	}
}
</script>

<template>
	<PageLayout
		title="Tables Management"
		subtitle="Monitor table status and active layouts"
		scrollable
	>
		<template #actions>
			<AppButton :disabled="isCreating" @click="createTable">Add Table</AppButton>
		</template>

		<CardGrid :min-width="220">
			<RouterLink
				v-for="table in tables"
				:key="table.id"
				:to="{ name: 'table-detail', params: { id: table.id } }"
			>
				<TableCard :table="table" />
			</RouterLink>
		</CardGrid>

		<AppToast v-if="toast" v-bind="toast" />
	</PageLayout>
</template>
