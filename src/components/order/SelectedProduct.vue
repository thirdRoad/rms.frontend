<script setup>
import { ref, watch } from 'vue'
import AppButton from '@/components/common/AppButton.vue'
import FormField from '@/components/common/FormField.vue'

const props = defineProps({
	product: {
		type: Object,
		required: true,
	},
})

const emit = defineEmits(['save'])

const quantity = ref(1)

watch(
	() => props.product,
	() => {
		quantity.value = 1
	},
)

const save = () => {
	if (!Number.isInteger(quantity.value) || quantity.value < 1) return

	emit('save', quantity.value)
}
</script>

<template>
	<div class="selected-product">
		<h3 class="product-title">{{ product.name }}</h3>

		<div class="price-tag">
			Unit Price: <strong>{{ product.price }} ₺</strong>
		</div>

		<FormField label="Quantity" class="quantity">
			<input v-model.number="quantity" type="number" min="1" />
		</FormField>

		<div class="total-box">
			<span>Total:</span>
			<span class="total-price">{{ product.price * quantity }} ₺</span>
		</div>

		<AppButton class="add" @click="save">Add to Order</AppButton>
	</div>
</template>

<style scoped>
.selected-product {
	display: flex;
	flex-direction: column;
}

.product-title {
	margin: 0;
	font-size: 1.25rem;
	font-weight: 700;
	color: var(--color-gray-900);
}

.price-tag {
	font-size: 0.95rem;
	color: var(--color-gray-600);
}

.total-box {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 0.75rem 1rem;
	background-color: var(--color-primary-light);
	border: 1.5px solid var(--color-primary-border);
	border-radius: 8px;
	font-weight: 600;
	color: var(--color-gray-600);
	margin-top: 0.5rem;
}

.total-price {
	color: var(--color-primary);
	font-size: 1.15rem;
}

.quantity,
.add {
	margin-top: 0.5rem;
}
</style>
