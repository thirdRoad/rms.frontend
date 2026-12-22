<script setup>
defineProps({
	label: { type: String, required: true },
})
</script>

<template>
	<!-- The label wraps the input, so no id/for pair is needed -->
	<label class="form-field">
		<span>{{ label }}</span>
		<slot />
	</label>
</template>

<style scoped>
.form-field {
	display: flex;
	flex-direction: column;
	gap: 0.4rem;
	text-align: left;
}

.form-field + .form-field {
	margin-top: 1rem;
}

span {
	font-size: 0.875rem;
	font-weight: 600;
	color: var(--color-gray-700);
}

/* The input or select comes from the parent, so it needs :slotted */
:slotted(input),
:slotted(select) {
	width: 100%;
	padding: 0.75rem 1rem;
	border: 1.5px solid var(--color-gray-200);
	border-radius: 8px;
	background: var(--color-gray-50);
	color: var(--color-gray-800);
	font-size: 0.95rem;
	outline: none;
	box-sizing: border-box;
	transition: all 0.2s ease;
}

:slotted(input::placeholder) {
	color: var(--color-gray-400);
}

:slotted(input:focus),
:slotted(select:focus) {
	border-color: var(--color-primary);
	background: var(--color-white);
	box-shadow: 0 0 0 4px color-mix(in srgb, var(--color-primary) 10%, transparent);
}
</style>
