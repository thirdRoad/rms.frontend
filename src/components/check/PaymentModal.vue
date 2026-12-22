<script setup>
import { formatPrice } from '@/utils/format'
import AppButton from '@/components/common/AppButton.vue'
import AppModal from '@/components/common/AppModal.vue'

defineProps({
	show: { type: Boolean, default: false },
	loading: { type: Boolean, default: false },
	total: { type: Number, default: 0 },
})

const emit = defineEmits(['confirm', 'close'])
</script>

<template>
	<AppModal :show="show" title="Take Payment" @close="emit('close')">
		<p>Amount to collect</p>
		<strong>{{ formatPrice(total) }}</strong>

		<template #actions>
			<AppButton variant="secondary" @click="emit('close')">Cancel</AppButton>
			<AppButton :disabled="loading" @click="emit('confirm')">
				{{ loading ? 'Processing...' : 'Confirm Payment' }}
			</AppButton>
		</template>
	</AppModal>
</template>

<style scoped>
p {
	margin: 0;
	color: var(--color-gray-500);
	text-align: center;
}

strong {
	display: block;
	margin-top: 0.25rem;
	font-size: 2rem;
	color: var(--color-primary);
	text-align: center;
}
</style>
