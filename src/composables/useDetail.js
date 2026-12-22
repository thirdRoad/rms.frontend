import { ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

// Detail screen logic: load by route id, edit and delete through modals
export function useDetail({ get, update, remove, listRoute }) {
	const route = useRoute()
	const router = useRouter()

	const item = ref(null)
	const isSaving = ref(false)
	const showEditModal = ref(false)
	const showDeleteModal = ref(false)

	const fetchItem = async (id) => {
		try {
			item.value = await get(id)
		} catch (error) {
			console.error(error)
		}
	}

	const updateItem = async (data) => {
		isSaving.value = true

		try {
			await update(route.params.id, data)
			await fetchItem(route.params.id)
			showEditModal.value = false
		} catch (error) {
			console.error(error)
		} finally {
			isSaving.value = false
		}
	}

	const deleteItem = async () => {
		try {
			await remove(route.params.id)
			showDeleteModal.value = false
			router.push({ name: listRoute })
		} catch (error) {
			console.error(error)
		}
	}

	watch(
		() => route.params.id,
		(id) => {
			// The id is gone when leaving the page
			if (id) fetchItem(id)
		},
		{ immediate: true },
	)

	return { item, isSaving, showEditModal, showDeleteModal, updateItem, deleteItem }
}
