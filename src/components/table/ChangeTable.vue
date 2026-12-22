<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { tableService } from '@/services/table'
import AppToast from '@/components/common/AppToast.vue'

const props = defineProps({
	tableId: { type: Number, required: true },
})

const emit = defineEmits(['moved', 'cancel'])

const tables = ref(null)
const targetId = ref(null)

const isMoving = ref(false)
const errorMessage = ref(null)
let toastTimer = null

const fetchTables = async () => {
	tables.value = await tableService.getTableList({ status: 'available' })
}

const showError = (error) => {
	errorMessage.value = error.response?.data?.message ?? 'Something went wrong'
	clearTimeout(toastTimer)
	toastTimer = setTimeout(() => (errorMessage.value = null), 2500)
}

const moveTable = async () => {
	const target = targetId.value
	isMoving.value = true

	try {
		await tableService.moveTable(props.tableId, target)
		emit('moved', target)
	} catch (error) {
		showError(error)
		// The target may have been taken meanwhile: pick again from a fresh list
		targetId.value = null
		fetchTables()
	} finally {
		isMoving.value = false
	}
}

onMounted(fetchTables)
onUnmounted(() => clearTimeout(toastTimer))
</script>

<template>
	<section class="change-table">
		<div>
			<h2>Move Table #{{ tableId }}</h2>
			<p class="muted">Select the table to move the open check and its orders to</p>
		</div>

		<div v-if="tables?.length" class="grid">
			<button
				v-for="table in tables"
				:key="table.id"
				type="button"
				:class="{ selected: targetId === table.id }"
				@click="targetId = table.id"
			>
				Table #{{ table.id }}
			</button>
		</div>
		<p v-else-if="tables" class="muted">No available tables.</p>

		<div class="actions">
			<button type="button" class="secondary" :disabled="isMoving" @click="emit('cancel')">
				Cancel
			</button>
			<button type="button" class="primary" :disabled="!targetId || isMoving" @click="moveTable">
				{{ isMoving ? 'Moving...' : 'Move Table' }}
			</button>
		</div>

		<AppToast
			v-if="errorMessage"
			title="Could not move table"
			:message="errorMessage"
			type="error"
		/>
	</section>
</template>

<style scoped>
.change-table {
	display: flex;
	flex-direction: column;
	gap: 1.25rem;
	padding: 1.5rem;
	border: 1px solid #e5e7eb;
	border-radius: 12px;
	background: #ffffff;
}

h2 {
	margin: 0 0 0.25rem;
	font-size: 1.5rem;
	color: #111827;
}

.muted {
	margin: 0;
	color: #6b7280;
}

.grid {
	display: grid;
	grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
	gap: 1rem;
}

.grid button {
	padding: 1.25rem;
	border: 1.5px solid #e5e7eb;
	border-radius: 12px;
	background: #ffffff;
	color: #1f2937;
	font-weight: 600;
	cursor: pointer;
	transition: all 0.2s ease;
}

.grid button:hover,
.grid button.selected {
	border-color: #e11d48;
}

.grid button.selected {
	background: #fef2f2;
	color: #be123c;
}

.actions {
	display: flex;
	justify-content: flex-end;
	gap: 0.75rem;
}

.primary,
.secondary {
	padding: 0.7rem 1.5rem;
	border: 1px solid transparent;
	border-radius: 8px;
	font-weight: 600;
	cursor: pointer;
}

.primary {
	background: #e11d48;
	color: #ffffff;
}

.primary:hover {
	background: #be123c;
}

.secondary {
	border-color: #e5e7eb;
	background: #ffffff;
	color: #4b5563;
}

.secondary:hover {
	background: #f9fafb;
}

button:disabled {
	opacity: 0.6;
	cursor: not-allowed;
}
</style>
