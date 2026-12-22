<script setup>
import { ref, onMounted } from 'vue'
import { tableService } from '@/services/table'
import { useToast } from '@/composables/useToast'
import AppButton from '@/components/common/AppButton.vue'
import AppToast from '@/components/common/AppToast.vue'
import CardGrid from '@/components/common/CardGrid.vue'

const props = defineProps({
	tableId: { type: Number, required: true },
})

const emit = defineEmits(['moved', 'cancel'])

const tables = ref(null)
const targetId = ref(null)

const isMoving = ref(false)
const { toast, showError } = useToast()

const fetchTables = async () => {
	tables.value = await tableService.getTableList({ status: 'available' })
}

const moveTable = async () => {
	const target = targetId.value
	isMoving.value = true

	try {
		await tableService.moveTable(props.tableId, target)
		emit('moved', target)
	} catch (error) {
		showError('Could not move table', error)
		// The target may have been taken meanwhile: pick again from a fresh list
		targetId.value = null
		fetchTables()
	} finally {
		isMoving.value = false
	}
}

onMounted(fetchTables)
</script>

<template>
	<section class="change-table">
		<div>
			<h2>Move Table #{{ tableId }}</h2>
			<p class="muted">Select the table to move the open check and its orders to</p>
		</div>

		<CardGrid v-if="tables?.length" :min-width="160">
			<button
				v-for="table in tables"
				:key="table.id"
				type="button"
				class="option"
				:class="{ selected: targetId === table.id }"
				@click="targetId = table.id"
			>
				Table #{{ table.id }}
			</button>
		</CardGrid>
		<p v-else-if="tables" class="muted">No available tables.</p>

		<div class="actions">
			<AppButton variant="secondary" :disabled="isMoving" @click="emit('cancel')">Cancel</AppButton>
			<AppButton :disabled="!targetId || isMoving" @click="moveTable">
				{{ isMoving ? 'Moving...' : 'Move Table' }}
			</AppButton>
		</div>

		<AppToast v-if="toast" v-bind="toast" />
	</section>
</template>

<style scoped>
.change-table {
	display: flex;
	flex-direction: column;
	gap: 1.25rem;
	padding: 1.5rem;
	border: 1px solid var(--color-gray-200);
	border-radius: 12px;
	background: var(--color-white);
}

h2 {
	margin: 0 0 0.25rem;
	font-size: 1.5rem;
	color: var(--color-gray-900);
}

.muted {
	margin: 0;
	color: var(--color-gray-500);
}

.option {
	padding: 1.25rem;
	border: 1.5px solid var(--color-gray-200);
	border-radius: 12px;
	background: var(--color-white);
	color: var(--color-gray-800);
	font-weight: 600;
	cursor: pointer;
	transition: all 0.2s ease;
}

.option:hover,
.option.selected {
	border-color: var(--color-primary);
}

.option.selected {
	background: var(--color-danger-light);
	color: var(--color-primary-dark);
}

.actions {
	display: flex;
	justify-content: flex-end;
	gap: 0.75rem;
}
</style>
