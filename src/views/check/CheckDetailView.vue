<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { checkService } from '@/services/check'
import { productService } from '@/services/product'
import CheckDetail from '@/components/check/CheckDetail.vue'
import PaymentModal from '@/components/check/PaymentModal.vue'
import DeleteConfirmModal from '@/components/common/DeleteConfirmModal.vue'
import Toast from '@/components/common/AppToast.vue'
import { formatPrice } from '@/utils/format'

const route = useRoute()
const router = useRouter()
const tableId = Number(route.params.tableId)

const check = ref(null)
const products = ref([])
const hasLoaded = ref(false)
const showPayment = ref(false)
const showCancel = ref(false)
const isPaying = ref(false)
const isPaid = ref(false)
const toast = ref(null)
let timer = null
let toastTimer = null
let redirectTimer = null

const showToast = (title, message, type = 'success') => {
	toast.value = { title, message, type }
	clearTimeout(toastTimer)
	toastTimer = setTimeout(() => (toast.value = null), 2500)
}

const showError = (title, error) => {
	showToast(title, error.response?.data?.message ?? 'Something went wrong', 'error')
}

const fetchProducts = async () => {
	products.value = await productService.getProductList()
}

const fetchCheck = async () => {
	check.value = await checkService.getTableCheck(tableId)
	hasLoaded.value = true
}

// Fails with 409 when the table already has an open check
const openCheck = async () => {
	try {
		check.value = await checkService.createCheck(tableId)
		showToast('Check opened', `Table #${tableId} is now occupied`)
	} catch (error) {
		showError('Could not open check', error)
	}
}

// add on top of the current one
const addProduct = async ({ product_id, quantity }) => {
	const current = check.value.products.find((p) => p.product_id === product_id)?.quantity ?? 0

	try {
		check.value = await checkService.updateProducts(check.value.id, [
			{ product_id, quantity: current + quantity },
		])
		showToast('Product added', 'The product was added to the check')
	} catch (error) {
		showError('Could not add product', error)
	}
}

// quantity 0 remove the product
const setQuantity = async (productId, quantity) => {
	try {
		check.value = await checkService.updateProducts(check.value.id, [
			{ product_id: productId, quantity },
		])
	} catch (error) {
		showError('Could not update product', error)
	}
}

// Refresh first so the cashier collects the current total
const openPayment = async () => {
	try {
		await fetchCheck()
		if (check.value) showPayment.value = true
	} catch (error) {
		showError('Could not refresh check', error)
	}
}

const closeCheck = async () => {
	isPaying.value = true

	try {
		const paid = await checkService.payCheck(check.value.id)
		isPaid.value = true
		showPayment.value = false
		showToast('Payment taken', formatPrice(paid.total))
		// Show the toast, then go back to the table list
		redirectTimer = setTimeout(() => router.push({ name: 'check' }), 1000)
	} catch (error) {
		showError('Could not take payment', error)
	} finally {
		isPaying.value = false
	}
}

const cancelCheck = async () => {
	showCancel.value = false

	try {
		await checkService.cancelCheck(check.value.id)
		router.push({ name: 'check' })
	} catch (error) {
		showError('Could not cancel check', error)
	}
}

onMounted(() => {
	// Order products are live and there is no push: refresh every 20s
	timer = setInterval(() => check.value && fetchCheck(), 20000)
	fetchProducts()
	fetchCheck()
})

onUnmounted(() => {
	clearInterval(timer)
	clearTimeout(toastTimer)
	clearTimeout(redirectTimer)
})
</script>

<template>
	<div class="page">
		<main>
			<header>
				<button class="back" @click="router.push({ name: 'check' })">← Back to Checks</button>

				<div v-if="check && !isPaid">
					<button class="primary" :disabled="check.products.length === 0" @click="openPayment">
						Take Payment
					</button>
					<button class="danger" @click="showCancel = true">Cancel Check</button>
				</div>
			</header>

			<h1>Table #{{ tableId }}</h1>

			<CheckDetail
				v-if="check"
				:check="check"
				:products="products"
				@add="addProduct"
				@update="setQuantity"
			/>

			<section v-else-if="hasLoaded" class="empty">
				<p>This table has no open check.</p>
				<button class="primary" @click="openCheck">Open Check</button>
			</section>
		</main>

		<PaymentModal
			v-if="check"
			:show="showPayment"
			:loading="isPaying"
			:total="check.total"
			@confirm="closeCheck"
			@close="showPayment = false"
		/>

		<DeleteConfirmModal
			:show="showCancel"
			title="Cancel Check?"
			action="cancel"
			:item-name="`the check of Table #${tableId}`"
			confirm-label="Cancel Check"
			cancel-label="Keep Check"
			@confirm="cancelCheck"
			@cancel="showCancel = false"
		/>

		<Toast v-if="toast" :title="toast.title" :message="toast.message" :type="toast.type" />
	</div>
</template>

<style scoped>
.page {
	min-height: calc(100vh - 70px);
	display: flex;
	justify-content: center;
	padding: 2.5rem 1.5rem;
	background: #f9fafb;
	box-sizing: border-box;
}

main {
	width: 100%;
	max-width: 700px;
	display: flex;
	flex-direction: column;
	gap: 1.5rem;
}

h1 {
	margin: 0;
	font-size: 2rem;
	color: #111827;
}

header {
	display: flex;
	align-items: center;
	justify-content: space-between;
}

header div {
	display: flex;
	gap: 0.75rem;
}

button {
	padding: 0.6rem 1.2rem;
	border: none;
	border-radius: 8px;
	font-weight: 600;
	cursor: pointer;
}

.back {
	padding: 0.5rem 0;
	background: none;
	color: #4b5563;
}

.primary {
	background: #e11d48;
	color: #ffffff;
}

.primary:hover {
	background: #be123c;
}

.primary:disabled {
	opacity: 0.6;
	cursor: not-allowed;
}

.danger {
	background: #fef2f2;
	color: #dc2626;
	border: 1.5px solid #fecaca;
}

.danger:hover {
	background: #dc2626;
	color: #ffffff;
}

.empty {
	padding: 2rem;
	border: 1.5px solid #e5e7eb;
	border-radius: 12px;
	background: #ffffff;
	text-align: center;
	color: #6b7280;
}
</style>
