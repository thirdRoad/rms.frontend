<script setup>
import { reactive } from 'vue'
import AppButton from './AppButton.vue'
import FormField from './FormField.vue'

defineProps({
	loading: {
		type: Boolean,
		default: false,
	},
})

const emit = defineEmits(['submit-login'])

const formData = reactive({
	username: '',
	password: '',
})

// user information is being initialized...
const onSubmit = () => {
	emit('submit-login', { ...formData })
}
</script>

<template>
	<form @submit.prevent="onSubmit">
		<FormField label="User Name">
			<input
				id="username"
				v-model="formData.username"
				type="text"
				placeholder="Enter your username"
				required
			/>
		</FormField>

		<FormField label="Password">
			<input
				id="password"
				v-model="formData.password"
				type="password"
				placeholder="••••••••"
				required
			/>
		</FormField>

		<AppButton type="submit" class="submit" :disabled="loading">
			<span v-if="loading" class="spinner"></span>
			<span>{{ loading ? 'Logging in...' : 'Log in' }}</span>
		</AppButton>
	</form>
</template>

<style scoped>
.submit {
	width: 100%;
	margin-top: 1.75rem;
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 0.5rem;
}

.spinner {
	width: 16px;
	height: 16px;
	border: 2px solid rgba(255, 255, 255, 0.3);
	border-top-color: var(--color-white);
	border-radius: 50%;
	animation: spin 0.8s linear infinite;
}

@keyframes spin {
	to {
		transform: rotate(360deg);
	}
}
</style>
