<script setup>
import { formatPrice } from '@/utils/format'

defineProps({
	show: { type: Boolean, default: false },
	loading: { type: Boolean, default: false },
	total: { type: Number, default: 0 },
})

const emit = defineEmits(['confirm', 'close'])
</script>

<template>
	<div v-if="show" class="overlay" @click.self="emit('close')">
		<div class="modal">
			<h2>Take Payment</h2>
			<p>Amount to collect</p>
			<strong>{{ formatPrice(total) }}</strong>

			<div class="actions">
				<button class="cancel" @click="emit('close')">Cancel</button>
				<button class="confirm" :disabled="loading" @click="emit('confirm')">
					{{ loading ? 'Processing...' : 'Confirm Payment' }}
				</button>
			</div>
		</div>
	</div>
</template>

<style scoped>
.overlay {
	position: fixed;
	inset: 0;
	z-index: 9999;
	display: flex;
	justify-content: center;
	align-items: center;
	padding: 20px;
	background: rgba(0, 0, 0, 0.5);
}

.modal {
	width: 100%;
	max-width: 400px;
	padding: 30px;
	border-radius: 14px;
	background: #ffffff;
	box-shadow: 0 10px 35px rgba(0, 0, 0, 0.15);
	box-sizing: border-box;
	text-align: center;
}

h2 {
	margin: 0 0 1rem;
	font-size: 22px;
	color: #111827;
}

p {
	margin: 0;
	color: #6b7280;
}

strong {
	display: block;
	margin-top: 0.25rem;
	font-size: 2rem;
	color: #e11d48;
}

.actions {
	display: flex;
	gap: 12px;
	margin-top: 1.5rem;
}

button {
	flex: 1;
	padding: 11px 18px;
	border: none;
	border-radius: 8px;
	font-size: 14px;
	font-weight: 600;
	cursor: pointer;
}

.cancel {
	background: #f3f4f6;
	color: #374151;
}

.cancel:hover {
	background: #e5e7eb;
}

.confirm {
	background: #e11d48;
	color: #ffffff;
}

.confirm:hover {
	background: #be123c;
}

.confirm:disabled {
	opacity: 0.6;
	cursor: not-allowed;
}
</style>
