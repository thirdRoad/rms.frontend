<script setup>
import { RouterLink } from 'vue-router'
import { tableService } from '@/services/table'
import { useList } from '@/composables/useList'
import TableCard from '@/components/table/TableCard.vue'
import CardGrid from '@/components/common/CardGrid.vue'
import EmptyCard from '@/components/common/EmptyCard.vue'
import PageLayout from '@/components/common/PageLayout.vue'

const { items: tables, hasLoaded } = useList(() => tableService.getTableList())
</script>

<template>
	<PageLayout title="Checks" subtitle="Select a table to view its check">
		<CardGrid v-if="tables.length > 0" :min-width="220">
			<RouterLink
				v-for="table in tables"
				:key="table.id"
				:to="{ name: 'check-detail', params: { tableId: table.id } }"
			>
				<TableCard :table="table" />
			</RouterLink>
		</CardGrid>

		<EmptyCard v-else-if="hasLoaded" message="No tables found" />
	</PageLayout>
</template>
