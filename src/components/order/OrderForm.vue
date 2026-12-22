<script setup>
import { ref, onMounted } from 'vue'
import { productService } from '@/services/product'
import AppButton from '@/components/common/AppButton.vue'
import CardGrid from '@/components/common/CardGrid.vue'
import ProductCard from '@/components/product/ProductCard.vue'
import SelectedProduct from '@/components/order/SelectedProduct.vue'

defineProps({
	loading: { type: Boolean, default: false },
})

const emit = defineEmits(['submit', 'cancel'])

const products = ref([])
const selectedProduct = ref(null)
const orderItems = ref([])

onMounted(async () => {
	products.value = await productService.getProductList()
})

const selectProduct = (product) => {
	selectedProduct.value = product
}

const saveOrderItem = (quantity) => {
	const existingItem = orderItems.value.find((item) => item.product_id === selectedProduct.value.id)

	if (existingItem) {
		existingItem.quantity += quantity
	} else {
		orderItems.value.push({
			product_id: selectedProduct.value.id,
			quantity: quantity,
		})
	}

	selectedProduct.value = null
}

const removeOrderItem = (productId) => {
	orderItems.value = orderItems.value.filter((item) => item.product_id !== productId)
}

const getProductName = (productId) => {
	return products.value.find((product) => product.id === productId)?.name
}

const onSubmit = () => {
	emit('submit', orderItems.value)
}
</script>

<template>
	<div class="order-form">
		<div class="order-container">
			<!-- Left: quantity form for the clicked product -->
			<div class="selected-product-section">
				<SelectedProduct v-if="selectedProduct" :product="selectedProduct" @save="saveOrderItem" />
				<div v-else class="select-prompt">
					<h3>Select a Product</h3>
					<p>Click on any product from the menu to specify quantity and add it to the order.</p>
				</div>
			</div>

			<!-- Right: menu -->
			<div class="product-list-section">
				<h3 class="section-title">Menu Items</h3>
				<CardGrid class="products-grid" :min-width="200">
					<ProductCard
						v-for="product in products"
						:key="product.id"
						:product="product"
						@click="selectProduct(product)"
					/>
				</CardGrid>
			</div>
		</div>

		<!-- Bottom: order summary -->
		<div class="order-items-card">
			<h2>Order Summary</h2>

			<div v-if="orderItems.length === 0" class="empty-order">
				<p>No items added to this order yet.</p>
			</div>

			<div v-else class="order-list">
				<div v-for="item in orderItems" :key="item.product_id" class="order-item">
					<span class="item-name">{{ getProductName(item.product_id) }}</span>
					<span class="item-qty">
						Quantity: <strong>{{ item.quantity }}</strong>
					</span>
					<AppButton variant="danger" @click="removeOrderItem(item.product_id)">Remove</AppButton>
				</div>
			</div>

			<div class="form-actions">
				<AppButton variant="secondary" class="cancel" @click="emit('cancel')">Cancel</AppButton>
				<AppButton class="submit" :disabled="orderItems.length === 0 || loading" @click="onSubmit">
					{{ loading ? 'Creating...' : 'Create Order' }}
				</AppButton>
			</div>
		</div>
	</div>
</template>

<style scoped>
.order-form {
	display: flex;
	flex-direction: column;
	gap: 1.5rem;
}

.order-container {
	display: grid;
	grid-template-columns: 380px 1fr;
	gap: 1.5rem;
	align-items: start;
}

.selected-product-section,
.product-list-section,
.order-items-card {
	background: var(--color-white);
	padding: 1.75rem;
	border-radius: 12px;
	border: 1.5px solid var(--color-gray-200);
	box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}

.select-prompt {
	text-align: center;
	padding: 3rem 1rem;
	color: var(--color-gray-500);
}

.select-prompt h3 {
	color: var(--color-gray-900);
	font-size: 1.15rem;
	margin: 0 0 0.5rem;
}

.select-prompt p {
	font-size: 0.9rem;
	margin: 0;
}

.section-title {
	margin-top: 0;
	margin-bottom: 1.25rem;
	font-size: 1.15rem;
	font-weight: 700;
	color: var(--color-gray-900);
}

.products-grid {
	max-height: 450px;
	overflow-y: auto;
	padding-right: 4px;
}

.order-items-card h2 {
	margin-top: 0;
	margin-bottom: 1.25rem;
	font-size: 1.25rem;
	font-weight: 700;
	color: var(--color-gray-900);
}

.empty-order {
	text-align: center;
	color: var(--color-gray-500);
	padding: 1rem 0;
}

.order-list {
	display: flex;
	flex-direction: column;
	gap: 0.5rem;
	margin-bottom: 1.5rem;
	max-height: 250px;
	overflow-y: auto;
}

.order-item {
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 0.75rem 1rem;
	background-color: var(--color-gray-50);
	border: 1px solid var(--color-gray-200);
	border-radius: 8px;
}

.item-name {
	font-weight: 600;
	color: var(--color-gray-800);
}

.item-qty {
	color: var(--color-gray-600);
	font-size: 0.9rem;
}

.form-actions {
	display: flex;
	gap: 0.75rem;
}

.cancel {
	flex: 1;
}

.submit {
	flex: 2;
}

@media (max-width: 900px) {
	.order-container {
		grid-template-columns: 1fr;
	}
}
</style>
