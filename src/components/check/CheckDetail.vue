<script setup>
import { ref } from 'vue'
import { formatPrice } from '@/utils/format'

defineProps({
	check: { type: Object, required: true },
	products: { type: Array, default: () => [] },
})

const emit = defineEmits(['add', 'update', 'remove'])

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
			<li
				v-for="item in check.products"
				:key="`${item.source}-${item.order_id}-${item.product_id}`"
			>
				<div>
					<strong>{{ item.product_name }}</strong>
					<small v-if="item.source === 'order'" class="tag">Order #{{ item.order_id }}</small>
					<small class="muted">{{ formatPrice(item.unit_price) }}</small>
				</div>

				<div v-if="item.source === 'check'" class="stepper">
					<button
						type="button"
						@click="
							item.quantity > 1
								? emit('update', item.product_id, item.quantity - 1)
								: emit('remove', item.product_id)
						"
					>
						−
					</button>
					<span>{{ item.quantity }}</span>
					<button type="button" @click="emit('update', item.product_id, item.quantity + 1)">
						+
					</button>
					<button type="button" @click="emit('remove', item.product_id)">✕</button>
				</div>
				<span v-else>× {{ item.quantity }}</span>

				<b>{{ formatPrice(item.quantity * item.unit_price) }}</b>
			</li>
		</ul>

		<p class="total">
			<span>Total</span>
			<strong>{{ formatPrice(check.total) }}</strong>
		</p>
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
	border: 1.5px solid #e5e7eb;
	border-radius: 8px;
	background: #ffffff;
	font-weight: 600;
	cursor: pointer;
}

button.primary {
	border: none;
	background: #e11d48;
	color: #ffffff;
}

button.primary:hover {
	background: #be123c;
}

ul {
	list-style: none;
	margin: 0;
	padding: 0;
}

li {
	display: grid;
	grid-template-columns: 1fr auto 90px;
	gap: 0.75rem;
	align-items: center;
	padding: 0.85rem 0;
	border-bottom: 1px dashed #e5e7eb;
}

li > div:first-child {
	display: flex;
	flex-direction: column;
	gap: 0.2rem;
}

li > b {
	text-align: right;
	color: #e11d48;
}

.stepper {
	display: flex;
	align-items: center;
	gap: 0.5rem;
}

.tag {
	align-self: flex-start;
	padding: 1px 10px;
	border-radius: 999px;
	background: #f3f4f6;
	color: #4b5563;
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
</style>
