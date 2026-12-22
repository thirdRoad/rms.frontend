<script setup>
import { reactive, watch } from 'vue'
import AppButton from '@/components/common/AppButton.vue'
import AppModal from '@/components/common/AppModal.vue'
import FormField from '@/components/common/FormField.vue'

const props = defineProps({
	show: { type: Boolean, default: false },
	loading: { type: Boolean, default: false },
	categories: { type: Array, default: () => [] },
})

const emit = defineEmits(['submit', 'close'])

const emptyForm = {
	name: '',
	price: null,
	category_id: null,
}

const formData = reactive({ ...emptyForm })

// Clear the form every time the modal is opened
watch(
	() => props.show,
	(isOpen) => {
		if (isOpen) {
			Object.assign(formData, emptyForm)
		}
	},
)

const onSubmit = () => {
	emit('submit', { ...formData })
}
</script>

<template>
	<AppModal :show="show" title="Add Product" @submit="onSubmit" @close="emit('close')">
		<FormField label="Product Name">
			<input
				v-model="formData.name"
				type="text"
				placeholder="e.g. Cheese Burger, Espresso..."
				required
			/>
		</FormField>

		<FormField label="Price (₺)">
			<input
				v-model.number="formData.price"
				type="number"
				step="0.01"
				min="0"
				placeholder="0.00"
				required
			/>
		</FormField>

		<FormField label="Category">
			<select v-model="formData.category_id" required>
				<option :value="null" disabled>Select a category</option>
				<option v-for="category in categories" :key="category.id" :value="category.id">
					{{ category.name }}
				</option>
			</select>
		</FormField>

		<template #actions>
			<AppButton variant="secondary" @click="emit('close')">Cancel</AppButton>
			<AppButton type="submit" :disabled="loading">{{ loading ? 'Saving...' : 'Save' }}</AppButton>
		</template>
	</AppModal>
</template>
