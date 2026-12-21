<script setup>
import { ref } from 'vue'
import { formatPrice } from '@/utils/format'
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
			<button class="primary">Add</button>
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
	background: #ffffff;
	border: 1.5px solid #e5e7eb;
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
	border: 1.5px solid #e5e7eb;
	border-radius: 8px;
	background: #f9fafb;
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
	border-color: #e11d48;
}

button {
	padding: 0.5rem 0.8rem;
	border: none;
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

ul {
	list-style: none;
	margin: 0;
	padding: 0;
}

.muted {
	color: #6b7280;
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
	color: #6b7280;
}

.cancelled p {
	display: flex;
	justify-content: space-between;
	margin: 0.25rem 0;
	color: #9ca3af;
}
</style>
