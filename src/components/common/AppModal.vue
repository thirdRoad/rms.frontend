<script setup>
defineProps({
	show: { type: Boolean, default: false },
	title: { type: String, required: true },
})

const emit = defineEmits(['submit', 'close'])
</script>

<template>
	<div v-if="show" class="overlay" @click.self="emit('close')">
		<!-- Always a form, so a type="submit" button in the actions slot validates the fields -->
		<form class="modal" @submit.prevent="emit('submit')">
			<slot name="icon" />
			<h2>{{ title }}</h2>

			<slot />

			<div v-if="$slots.actions" class="actions">
				<slot name="actions" />
			</div>
		</form>
	</div>
</template>

<style scoped>
.overlay {
	position: fixed;
	inset: 0;
	z-index: 9999;
	display: flex;
	justify-content: center;
	align-items: center;
	padding: 20px;
	background: rgba(0, 0, 0, 0.5);
}

.modal {
	width: 100%;
	max-width: 440px;
	padding: 30px;
	border-radius: 14px;
	background: var(--color-white);
	box-shadow: 0 10px 35px rgba(0, 0, 0, 0.15);
	box-sizing: border-box;
}

h2 {
	margin: 0 0 1.25rem;
	font-size: 22px;
	color: var(--color-gray-900);
	text-align: center;
}

/* Buttons share the row equally */
.actions {
	display: grid;
	grid-auto-flow: column;
	grid-auto-columns: 1fr;
	gap: 12px;
	margin-top: 1.5rem;
}
</style>
