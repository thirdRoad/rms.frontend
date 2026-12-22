<script setup>
import { ref } from 'vue'
import { formatPrice } from '@/utils/format'
import AppButton from '@/components/common/AppButton.vue'
import CheckProductRow from './CheckProductRow.vue'

defineProps({
	check: { type: Object, required: true },
	products: { type: Array, default: () => [] },
})

const emit = defineEmits(['add', 'update'])

const productId = ref(null)
const quantity = ref(1)

const onAdd = () => {
	emit('add', { product_id: productId.value, quantity: quantity.value })
	quantity.value = 1
}
</script>

<template>
	<section class="card">
		<form @submit.prevent="onAdd">
			<select v-model="productId" required>
				<option :value="null" disabled>Select a product</option>
				<option v-for="product in products" :key="product.id" :value="product.id">
					{{ product.name }} · {{ formatPrice(product.price) }}
				</option>
			</select>
			<input v-model.number="quantity" type="number" min="1" required />
			<AppButton type="submit">Add</AppButton>
		</form>

		<p v-if="check.products.length === 0" class="muted">No products yet.</p>

		<ul v-else>
			<CheckProductRow
				v-for="item in check.products"
				:key="item.product_id"
				:item="item"
				@save="(id, qty) => emit('update', id, qty)"
				@remove="(id) => emit('update', id, 0)"
			/>
		</ul>

		<p class="total">
			<span>Total</span>
			<strong>{{ formatPrice(check.total) }}</strong>
		</p>

		<section v-if="check.cancelled?.products?.length" class="cancelled">
			<h3>Cancelled (not charged)</h3>
			<p v-for="item in check.cancelled.products" :key="item.product_id">
				<s>{{ item.product_name }} × {{ item.quantity }}</s>
				<span>{{ formatPrice(item.line_total) }}</span>
			</p>
		</section>
	</section>
</template>

<style scoped>
.card {
	background: var(--color-white);
	border: 1.5px solid var(--color-gray-200);
	border-radius: 12px;
	padding: 1.5rem;
}

form {
	display: flex;
	gap: 0.75rem;
	margin-bottom: 1.25rem;
}

select,
input {
	padding: 0.7rem 1rem;
	border: 1.5px solid var(--color-gray-200);
	border-radius: 8px;
	background: var(--color-gray-50);
	outline: none;
}

select {
	flex: 1;
	min-width: 0;
}

input {
	width: 80px;
}

select:focus,
input:focus {
	border-color: var(--color-primary);
}

ul {
	list-style: none;
	margin: 0;
	padding: 0;
}

.muted {
	color: var(--color-gray-500);
}

.total {
	display: flex;
	justify-content: space-between;
	margin: 1.25rem 0 0;
	font-size: 1.25rem;
}

.cancelled h3 {
	margin: 1.5rem 0 0.5rem;
	font-size: 0.95rem;
	color: var(--color-gray-500);
}

.cancelled p {
	display: flex;
	justify-content: space-between;
	margin: 0.25rem 0;
	color: var(--color-gray-400);
}
</style>
