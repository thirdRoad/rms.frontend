<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { checkService } from '@/services/check'
import { productService } from '@/services/product'
import CheckDetail from '@/components/check/CheckDetail.vue'
import PaymentModal from '@/components/check/PaymentModal.vue'
import AppButton from '@/components/common/AppButton.vue'
import AppToast from '@/components/common/AppToast.vue'
import BackButton from '@/components/common/BackButton.vue'
import ConfirmModal from '@/components/common/ConfirmModal.vue'
import PageLayout from '@/components/common/PageLayout.vue'
import { useToast } from '@/composables/useToast'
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
const { toast, showToast, showError } = useToast()
let timer = null
let redirectTimer = null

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
	clearTimeout(redirectTimer)
})
</script>

<template>
	<PageLayout :title="`Table #${tableId}`" :max-width="700">
		<template #back>
			<BackButton :to="{ name: 'check' }">Back to Checks</BackButton>
		</template>

		<template v-if="check && !isPaid" #actions>
			<AppButton :disabled="check.products.length === 0" @click="openPayment">
				Take Payment
			</AppButton>
			<AppButton variant="danger" @click="showCancel = true">Cancel Check</AppButton>
		</template>

		<CheckDetail
			v-if="check"
			:check="check"
			:products="products"
			@add="addProduct"
			@update="setQuantity"
		/>

		<section v-else-if="hasLoaded" class="empty">
			<p>This table has no open check.</p>
			<AppButton @click="openCheck">Open Check</AppButton>
		</section>

		<PaymentModal
			v-if="check"
			:show="showPayment"
			:loading="isPaying"
			:total="check.total"
			@confirm="closeCheck"
			@close="showPayment = false"
		/>

		<ConfirmModal
			:show="showCancel"
			title="Cancel Check?"
			action="cancel"
			:item-name="`the check of Table #${tableId}`"
			confirm-label="Cancel Check"
			cancel-label="Keep Check"
			@confirm="cancelCheck"
			@cancel="showCancel = false"
		/>

		<AppToast v-if="toast" v-bind="toast" />
	</PageLayout>
</template>

<style scoped>
.empty {
	padding: 2rem;
	border: 1.5px solid var(--color-gray-200);
	border-radius: 12px;
	background: var(--color-white);
	text-align: center;
	color: var(--color-gray-500);
}
</style>
