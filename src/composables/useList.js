import { ref, onMounted } from 'vue'

// List screen logic: load on mount, reload whenever a filter, search or sort changes
export function useList(getList) {
	const items = ref([])
	const hasLoaded = ref(false)
	const params = {}

	const reload = async () => {
		items.value = await getList({ ...params })
		hasLoaded.value = true
	}

	// An empty value (null or '') removes the param
	const setParam = async (name, value) => {
		if (value) params[name] = value
		else delete params[name]
		await reload()
	}

	onMounted(reload)

	return { items, hasLoaded, reload, setParam }
}
