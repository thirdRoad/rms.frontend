import { ref, onUnmounted } from 'vue'

export function useToast() {
	const toast = ref(null)
	let timer = null

	const showToast = (title, message, type = 'success') => {
		toast.value = { title, message, type }
		clearTimeout(timer)
		timer = setTimeout(() => (toast.value = null), 2500)
	}

	const showError = (title, error) => {
		showToast(title, error.response?.data?.message ?? 'Something went wrong', 'error')
	}

	onUnmounted(() => clearTimeout(timer))

	return { toast, showToast, showError }
}
