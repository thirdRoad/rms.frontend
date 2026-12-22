<script setup>
import InfoItem from '@/components/common/InfoItem.vue'
import { formatDate, formatPrice } from '@/utils/format'

defineProps({
	product: {
		type: Object,
		required: true,
	},
})
</script>

<template>
	<div class="product-detail-container">
		<div class="product-detail-card">
			<div class="card-header">
				<h1>{{ product.name }}</h1>
				<span class="product-id-badge">ID: {{ product.id }}</span>
			</div>

			<div class="product-info-grid">
				<InfoItem label="Product Name">{{ product.name }}</InfoItem>

				<InfoItem label="Price"
					><span class="price-tag">{{ formatPrice(product.price) }}</span></InfoItem
				>

				<InfoItem label="Stock Quantity"
					><span class="stock-tag">{{
						product.stock != null ? `${product.stock} units` : '—'
					}}</span></InfoItem
				>

				<InfoItem v-if="product.created_at" label="Created At" full-width>{{
					formatDate(product.created_at)
				}}</InfoItem>
			</div>
		</div>
	</div>
</template>

<style scoped>
.product-detail-container {
	display: flex;
	justify-content: center;
	align-items: center;
	padding: 1.5rem;
	width: 100%;
}

.product-detail-card {
	background: var(--color-white);
	border: 1.5px solid var(--color-gray-200);
	border-radius: 12px;
	padding: 2rem;
	box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
	width: 100%;
	max-width: 500px;
	box-sizing: border-box;

	.card-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding-bottom: 1.25rem;
		border-bottom: 1px solid var(--color-gray-100);
		margin-bottom: 1.5rem;

		h1 {
			margin: 0;
			font-size: 1.5rem;
			font-weight: 700;
			color: var(--color-gray-900);
			letter-spacing: -0.025em;
		}

		.product-id-badge {
			font-size: 0.8rem;
			font-weight: 600;
			color: var(--color-gray-500);
			background-color: var(--color-gray-100);
			padding: 4px 10px;
			border-radius: 20px;
		}
	}

	.product-info-grid {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 1.25rem;

		.price-tag {
			font-size: 1.25rem;
			font-weight: 700;
			color: var(--color-primary);
		}

		.stock-tag {
			color: var(--color-success);
		}
	}
}

@media (max-width: 480px) {
	.product-detail-card {
		padding: 1.5rem;

		.product-info-grid {
			grid-template-columns: 1fr;
		}
	}
}
</style>
