<script setup>
import { useDetail } from '@/composables/useDetail'
import { productService } from '@/services/product'
import ProductDetail from '@/components/product/ProductDetail.vue'
import EditProductModal from '@/components/product/EditProductModal.vue'
import AppButton from '@/components/common/AppButton.vue'
import BackButton from '@/components/common/BackButton.vue'
import ConfirmModal from '@/components/common/ConfirmModal.vue'
import PageLayout from '@/components/common/PageLayout.vue'

const {
	item: product,
	isSaving,
	showEditModal,
	showDeleteModal,
	updateItem,
	deleteItem,
} = useDetail({
	get: (id) => productService.getProduct(id),
	update: (id, data) => productService.updateProduct(id, data),
	remove: (id) => productService.deleteProduct(id),
	listRoute: 'products',
})
</script>

<template>
	<PageLayout :max-width="600">
		<template #back>
			<BackButton :to="{ name: 'products' }">Back to Products</BackButton>
		</template>

		<template v-if="product" #actions>
			<AppButton variant="secondary" @click="showEditModal = true">Edit Product</AppButton>
			<AppButton variant="danger" @click="showDeleteModal = true">Delete Product</AppButton>
		</template>

		<ProductDetail v-if="product" :product="product" />

		<EditProductModal
			v-if="product"
			:show="showEditModal"
			:loading="isSaving"
			:product="product"
			@submit="updateItem"
			@close="showEditModal = false"
		/>

		<ConfirmModal
			:show="showDeleteModal"
			:item-name="product?.name"
			title="Delete Product?"
			@confirm="deleteItem"
			@cancel="showDeleteModal = false"
		/>
	</PageLayout>
</template>
