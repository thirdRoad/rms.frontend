<script setup>
import { reactive, ref, onMounted, watch } from 'vue'
import { categoryService } from '@/services/category'
import AppButton from '@/components/common/AppButton.vue'
import AppModal from '@/components/common/AppModal.vue'
import FormField from '@/components/common/FormField.vue'

const props = defineProps({
	show: { type: Boolean, default: false },
	loading: { type: Boolean, default: false },
	product: { type: Object, required: true },
})

const emit = defineEmits(['submit', 'close'])

const categories = ref([])

const formData = reactive({
	name: '',
	price: null,
	category_id: null,
})

onMounted(async () => {
	categories.value = await categoryService.getCategoryList()
})

// Fill the form with the current product every time the modal is opened.
// We edit a copy, so Cancel leaves the original product untouched.
watch(
	() => props.show,
	(isOpen) => {
		if (isOpen) {
			Object.assign(formData, {
				name: props.product.name,
				price: props.product.price,
				category_id: props.product.category?.id ?? props.product.category_id ?? null,
			})
		}
	},
)

const onSubmit = () => {
	emit('submit', { ...formData })
}
</script>

<template>
	<AppModal :show="show" title="Edit Product" @submit="onSubmit" @close="emit('close')">
		<FormField label="Product Name">
			<input v-model="formData.name" type="text" required />
		</FormField>

		<FormField label="Price (₺)">
			<input v-model.number="formData.price" type="number" step="0.01" min="0" required />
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
