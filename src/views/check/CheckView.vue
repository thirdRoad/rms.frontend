<script setup>
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { tableService } from '@/services/table'
import EmptyCard from '@/components/common/EmptyCard.vue'

const tables = ref([])
const hasLoaded = ref(false)

const fetchTables = async () => {
	tables.value = await tableService.getTableList()
	hasLoaded.value = true
}

onMounted(fetchTables)
</script>

<template>
	<div class="page">
		<main>
			<header>
				<div>
					<h1>Checks</h1>
					<p class="muted">Select a table to view its check</p>
				</div>
			</header>

			<div v-if="tables.length > 0" class="grid">
				<RouterLink
					v-for="table in tables"
					:key="table.id"
					:to="{ name: 'check-detail', params: { tableId: table.id } }"
				>
					<b>Table #{{ table.id }}</b>
					<small :class="table.status">{{ table.status }}</small>
				</RouterLink>
			</div>

			<EmptyCard v-else-if="hasLoaded" message="No tables found" />
		</main>
	</div>
</template>

<style scoped>
.page {
	min-height: calc(100vh - 70px);
	display: flex;
	justify-content: center;
	padding: 2.5rem 1.5rem;
	background: #f9fafb;
	box-sizing: border-box;
}

main {
	width: 100%;
	max-width: 1200px;
}

header {
	display: flex;
	align-items: center;
	justify-content: space-between;
	flex-wrap: wrap;
	gap: 1rem;
	margin-bottom: 1.5rem;
}

h1 {
	margin: 0;
	font-size: 2rem;
	color: #111827;
}

.muted {
	margin: 0.4rem 0 0;
	color: #6b7280;
}

.grid {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
	gap: 1.25rem;
}

a {
	display: flex;
	align-items: center;
	justify-content: space-between;
	padding: 1.5rem;
	background: #ffffff;
	border: 1.5px solid #e5e7eb;
	border-radius: 12px;
	color: #1f2937;
	text-decoration: none;
	transition: all 0.2s ease;
}

a:hover {
	border-color: #e11d48;
	transform: translateY(-2px);
}

small {
	padding: 0.2rem 0.75rem;
	border-radius: 999px;
	background: #ecfdf5;
	color: #059669;
	font-weight: 600;
	text-transform: capitalize;
}

small.occupied {
	background: #fef2f2;
	color: #dc2626;
}
</style>
