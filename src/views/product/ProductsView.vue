<script setup>
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { useList } from '@/composables/useList'
import { productService } from '@/services/product'
import { categoryService } from '@/services/category'
import ProductCard from '@/components/product/ProductCard.vue'
import CreateProductModal from '@/components/product/CreateProductModal.vue'
import CreateCategoryModal from '@/components/category/CreateCategoryModal.vue'
import AppButton from '@/components/common/AppButton.vue'
import CardGrid from '@/components/common/CardGrid.vue'
import EmptyCard from '@/components/common/EmptyCard.vue'
import PageLayout from '@/components/common/PageLayout.vue'
import SearchBox from '@/components/common/SearchBox.vue'
import SidebarFilter from '@/components/common/SidebarFilter.vue'
import SortSelect from '@/components/common/SortSelect.vue'

const {
	items: products,
	hasLoaded,
	reload,
	setParam,
} = useList((params) => productService.getProductList(params))
const categories = ref([])

const showProductModal = ref(false)
const showCategoryModal = ref(false)
const isCreating = ref(false)

const categoryOptions = computed(() =>
	categories.value.map((category) => ({ label: category.name, value: category.id })),
)

const sortOptions = [
	{ label: 'Newest', value: '-created_at' },
	{ label: 'Oldest', value: 'created_at' },
	{ label: 'Product name (A-Z)', value: 'name' },
	{ label: 'Product name (Z-A)', value: '-name' },
	{ label: 'Increasing in price', value: 'price' },
	{ label: 'Decreasing in price', value: '-price' },
]

const fetchCategories = async () => {
	categories.value = await categoryService.getCategoryList()
}

const createProduct = async (data) => {
	isCreating.value = true

	try {
		await productService.createProduct(data)
		await reload()
		showProductModal.value = false
	} catch (error) {
		console.error(error)
	} finally {
		isCreating.value = false
	}
}

const createCategory = async (data) => {
	isCreating.value = true

	try {
		await categoryService.createCategory(data)
		await fetchCategories()
		showCategoryModal.value = false
	} catch (error) {
		console.error(error)
	} finally {
		isCreating.value = false
	}
}

onMounted(fetchCategories)
</script>

<template>
	<PageLayout title="Products" subtitle="Manage your menu items and product list" scrollable>
		<template #toolbar>
			<SearchBox
				placeholder="Search by product name..."
				label="Search products"
				@search="(value) => setParam('name', value)"
			/>
			<SortSelect
				:options="sortOptions"
				label="Sort products"
				@sort="(value) => setParam('sort', value)"
			/>
		</template>

		<template #actions>
			<AppButton @click="showProductModal = true">Add Product</AppButton>
			<AppButton variant="secondary" @click="showCategoryModal = true">Add Category</AppButton>
		</template>

		<template #sidebar>
			<SidebarFilter
				title="Categories"
				all-label="All Products"
				:options="categoryOptions"
				@select="(value) => setParam('category', value)"
			/>
		</template>

		<CardGrid v-if="products.length > 0">
			<RouterLink
				v-for="product in products"
				:key="product.id"
				:to="{ name: 'product-detail', params: { id: product.id } }"
			>
				<ProductCard :product="product" />
			</RouterLink>
		</CardGrid>

		<EmptyCard v-else-if="hasLoaded" />

		<CreateProductModal
			:show="showProductModal"
			:loading="isCreating"
			:categories="categories"
			@submit="createProduct"
			@close="showProductModal = false"
		/>

		<CreateCategoryModal
			:show="showCategoryModal"
			:loading="isCreating"
			@submit="createCategory"
			@close="showCategoryModal = false"
		/>
	</PageLayout>
</template>
