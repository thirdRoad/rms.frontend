<script setup>
import { reactive, ref, onMounted, watch } from 'vue'
import { roleService } from '@/services/role'
import AppButton from '@/components/common/AppButton.vue'
import AppModal from '@/components/common/AppModal.vue'
import FormField from '@/components/common/FormField.vue'

const props = defineProps({
	show: { type: Boolean, default: false },
	loading: { type: Boolean, default: false },
	user: { type: Object, required: true },
})

const emit = defineEmits(['submit', 'close'])

const roleList = ref([])

const formData = reactive({
	username: '',
	display_name: '',
	email: '',
	password: '',
	role_id: null,
})

onMounted(async () => {
	roleList.value = await roleService.getRoleList()
})

// Fill the form with the current user every time the modal is opened.
// We edit a copy, so Cancel leaves the original user untouched.
watch(
	() => props.show,
	(isOpen) => {
		if (isOpen) {
			Object.assign(formData, {
				username: props.user.username,
				display_name: props.user.display_name,
				email: props.user.email,
				password: '',
				role_id: props.user.role?.id ?? null,
			})
		}
	},
)

const onSubmit = () => {
	const data = { ...formData }

	// Empty password means "keep the current one"
	if (!data.password) {
		delete data.password
	}

	emit('submit', data)
}
</script>

<template>
	<AppModal :show="show" title="Edit User" @submit="onSubmit" @close="emit('close')">
		<FormField label="Username">
			<input v-model="formData.username" type="text" required />
		</FormField>

		<FormField label="Display Name">
			<input v-model="formData.display_name" type="text" required />
		</FormField>

		<FormField label="Email">
			<input v-model="formData.email" type="email" required />
		</FormField>

		<FormField label="New Password">
			<input
				v-model="formData.password"
				type="password"
				placeholder="Leave empty to keep current password"
				autocomplete="new-password"
			/>
		</FormField>

		<FormField label="Role">
			<select v-model="formData.role_id" required>
				<option :value="null" disabled>Select a role</option>
				<option v-for="role in roleList" :key="role.id" :value="role.id">
					{{ role.name }}
				</option>
			</select>
		</FormField>

		<template #actions>
			<AppButton variant="secondary" @click="emit('close')">Cancel</AppButton>
			<AppButton type="submit" :disabled="loading">{{ loading ? 'Saving...' : 'Save' }}</AppButton>
		</template>
	</AppModal>
</template>
