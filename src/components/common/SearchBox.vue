<script setup>
import { ref, useId } from 'vue'

defineProps({
	placeholder: { type: String, default: 'Search...' },
	label: { type: String, default: 'Search' },
})

const emit = defineEmits(['search'])

const inputId = useId()
const searchValue = ref('')

const search = () => {
	emit('search', searchValue.value.trim())
}

const clear = () => {
	searchValue.value = ''
	search()
}
</script>

<template>
	<div class="search-box">
		<label :for="inputId" class="sr-only">{{ label }}</label>
		<div class="search-input-group">
			<input
				:id="inputId"
				v-model="searchValue"
				type="search"
				:placeholder="placeholder"
				@keydown.enter.prevent="search"
			/>
			<button type="button" class="search-btn" @click="search">Search</button>
		</div>
		<button v-if="searchValue" type="button" class="clear-btn" @click="clear">Clear</button>
	</div>
</template>

<style scoped>
.search-box {
	display: flex;
	align-items: center;
	gap: 0.6rem;
}

.sr-only {
	position: absolute;
	width: 1px;
	height: 1px;
	padding: 0;
	margin: -1px;
	overflow: hidden;
	clip: rect(0, 0, 0, 0);
	white-space: nowrap;
	border: 0;
}

.search-input-group {
	display: flex;
	align-items: center;
	background-color: var(--color-white);
	border: 1.5px solid var(--color-gray-200);
	border-radius: 8px;
	overflow: hidden;
	transition:
		border-color 0.2s ease,
		box-shadow 0.2s ease;

	&:focus-within {
		border-color: var(--color-primary);
		box-shadow: 0 0 0 4px color-mix(in srgb, var(--color-primary) 10%, transparent);
	}

	input[type='search'] {
		border: none;
		outline: none;
		padding: 0.65rem 0.9rem;
		font-size: 0.9rem;
		color: var(--color-gray-800);
		background: transparent;
		min-width: 200px;

		&::placeholder {
			color: var(--color-gray-400);
		}

		&::-webkit-search-cancel-button {
			cursor: pointer;
		}
	}
}

.search-btn {
	padding: 0.65rem 1rem;
	border: none;
	background-color: var(--color-primary);
	color: var(--color-white);
	font-size: 0.875rem;
	font-weight: 600;
	cursor: pointer;
	transition: background-color 0.2s ease;

	&:hover {
		background-color: var(--color-primary-dark);
	}

	&:active {
		background-color: var(--color-primary-darker);
	}
}

.clear-btn {
	font-size: 0.85rem;
	font-weight: 600;
	color: var(--color-gray-500);
	background: none;
	border: none;
	padding: 0.35rem 0.4rem;
	border-radius: 6px;
	cursor: pointer;
	transition:
		color 0.2s ease,
		background-color 0.2s ease;

	&:hover {
		color: var(--color-primary);
		background-color: var(--color-primary-light);
	}
}

@media (max-width: 576px) {
	.search-box {
		width: 100%;
		flex-wrap: wrap;
	}

	.search-input-group {
		flex: 1;

		input[type='search'] {
			width: 100%;
			min-width: 0;
		}
	}
}
</style>
