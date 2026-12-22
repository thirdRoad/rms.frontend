<script setup>
import { ref } from 'vue'

defineProps({
	title: { type: String, required: true },
	allLabel: { type: String, default: 'All' },
	// [{ label, value }]
	options: { type: Array, default: () => [] },
})

const emit = defineEmits(['select'])

// null means "All", no filter
const selected = ref(null)

const select = (value) => {
	selected.value = value
	emit('select', value)
}
</script>

<template>
	<aside>
		<h3>{{ title }}</h3>

		<nav>
			<button type="button" :class="{ active: selected === null }" @click="select(null)">
				{{ allLabel }}
			</button>
			<button
				v-for="option in options"
				:key="option.value"
				type="button"
				:class="{ active: selected === option.value }"
				@click="select(option.value)"
			>
				{{ option.label }}
			</button>
		</nav>
	</aside>
</template>

<style scoped>
aside {
	width: 260px;
	max-height: calc(100vh - 120px);
	display: flex;
	flex-direction: column;
	gap: 1rem;
	padding: 1.25rem 1rem;
	background: var(--color-white);
	border: 1.5px solid var(--color-gray-200);
	border-radius: 12px;
	box-shadow: 0 2px 4px rgba(0, 0, 0, 0.02);
	box-sizing: border-box;
}

h3 {
	margin: 0;
	padding-bottom: 0.75rem;
	border-bottom: 1px solid var(--color-gray-100);
	font-size: 1.1rem;
	font-weight: 700;
	color: var(--color-gray-900);
}

nav {
	display: flex;
	flex-direction: column;
	gap: 0.35rem;
	overflow-y: auto;
}

button {
	flex-shrink: 0;
	padding: 0.75rem 1rem;
	border: none;
	border-radius: 8px;
	background: none;
	color: var(--color-gray-600);
	font-size: 0.925rem;
	font-weight: 500;
	text-align: left;
	cursor: pointer;
	transition: all 0.2s ease;
}

button:hover {
	background: var(--color-primary-light);
	color: var(--color-primary);
}

button.active {
	background: var(--color-primary);
	color: var(--color-white);
	font-weight: 600;
}

@media (max-width: 768px) {
	aside {
		width: 100%;
		max-height: none;
	}
}
</style>
