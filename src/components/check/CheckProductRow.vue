<script setup>
import { ref, computed, watch } from 'vue'
import { formatPrice } from '@/utils/format'

const props = defineProps({
	item: { type: Object, required: true },
})

const emit = defineEmits(['save', 'remove'])

// The input is only a draft: nothing is sent to the backend until the tick is pressed
const draft = ref(props.item.quantity)

const isValid = computed(() => Number.isInteger(draft.value) && draft.value >= 0)
const isChanged = computed(() => draft.value !== props.item.quantity)

const save = () => {
	if (isValid.value && isChanged.value) emit('save', props.item.product_id, draft.value)
}

const reset = () => {
	draft.value = props.item.quantity
}

// The quantity changed on the server (for example after a refresh)
watch(() => props.item.quantity, reset)
</script>

<template>
	<li>
		<div class="product">
			<strong>{{ item.product_name }}</strong>
			<small>{{ formatPrice(item.unit_price) }}</small>
		</div>

		<div class="stepper">
			<button type="button" aria-label="Decrease" :disabled="draft <= 0" @click="draft--">−</button>
			<input
				v-model.number="draft"
				type="number"
				min="0"
				aria-label="Quantity"
				@keyup.enter="save"
				@keyup.esc="reset"
			/>
			<button type="button" aria-label="Increase" @click="draft++">+</button>

			<template v-if="isChanged">
				<button type="button" class="ok" aria-label="Confirm" :disabled="!isValid" @click="save">
					✓
				</button>
				<button type="button" class="no" aria-label="Cancel" @click="reset">✕</button>
			</template>
		</div>

		<b>{{ formatPrice(item.line_total) }}</b>

		<button
			type="button"
			class="remove"
			aria-label="Remove product"
			@click="emit('remove', item.product_id)"
		>
			✕
		</button>
	</li>
</template>

<style scoped>
li {
	display: grid;
	grid-template-columns: 1fr auto 90px 32px;
	gap: 0.75rem;
	align-items: center;
	padding: 0.85rem 0;
	border-bottom: 1px dashed #e5e7eb;
}

.product {
	display: flex;
	flex-direction: column;
	gap: 0.2rem;
}

small {
	color: #6b7280;
}

b {
	text-align: right;
	color: #e11d48;
}

.stepper {
	display: flex;
	align-items: center;
	gap: 0.4rem;
}

button,
input {
	width: 32px;
	height: 32px;
	border: 1.5px solid #e5e7eb;
	border-radius: 8px;
	background: #ffffff;
	box-sizing: border-box;
}

button {
	font-weight: 600;
	cursor: pointer;
}

button:disabled {
	opacity: 0.5;
	cursor: not-allowed;
}

input {
	width: 56px;
	background: #f9fafb;
	text-align: center;
	outline: none;
	appearance: textfield;
}

/* Hide the browser's own arrows, we have - and + buttons */
input::-webkit-inner-spin-button {
	appearance: none;
}

input:focus {
	border-color: #e11d48;
}

.ok {
	background: #ecfdf5;
	border-color: #a7f3d0;
	color: #059669;
}

.no {
	background: #fef2f2;
	border-color: #fecaca;
	color: #dc2626;
}

.remove {
	border-color: transparent;
	background: none;
	color: #9ca3af;
}

.remove:hover {
	color: #dc2626;
}
</style>
