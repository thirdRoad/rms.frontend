<script setup>
import { reactive, watch } from 'vue'
import AppButton from '@/components/common/AppButton.vue'
import AppModal from '@/components/common/AppModal.vue'
import FormField from '@/components/common/FormField.vue'

const props = defineProps({
	show: { type: Boolean, default: false },
	loading: { type: Boolean, default: false },
})

const emit = defineEmits(['submit', 'close'])

const formData = reactive({ name: '' })

// Clear the form every time the modal is opened
watch(
	() => props.show,
	(isOpen) => {
		if (isOpen) {
			formData.name = ''
		}
	},
)

const onSubmit = () => {
	emit('submit', { ...formData })
}
</script>

<template>
	<AppModal :show="show" title="Add Category" @submit="onSubmit" @close="emit('close')">
		<FormField label="Category Name">
			<input
				v-model="formData.name"
				type="text"
				placeholder="e.g. Hamburger, Dessert..."
				required
			/>
		</FormField>

		<template #actions>
			<AppButton variant="secondary" @click="emit('close')">Cancel</AppButton>
			<AppButton type="submit" :disabled="loading">{{ loading ? 'Saving...' : 'Save' }}</AppButton>
		</template>
	</AppModal>
</template>
