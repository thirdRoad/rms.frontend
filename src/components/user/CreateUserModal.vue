<script setup>
import { reactive, ref, onMounted, watch } from 'vue'
import { roleService } from '@/services/role'
import AppButton from '@/components/common/AppButton.vue'
import AppModal from '@/components/common/AppModal.vue'
import FormField from '@/components/common/FormField.vue'

const props = defineProps({
	show: { type: Boolean, default: false },
	loading: { type: Boolean, default: false },
})

const emit = defineEmits(['submit', 'close'])

const roleList = ref([])

const emptyForm = {
	username: '',
	display_name: '',
	email: '',
	password: '',
	role_id: null,
}

const formData = reactive({ ...emptyForm })

onMounted(async () => {
	roleList.value = await roleService.getRoleList()
})

// Clear the form every time the modal is opened
watch(
	() => props.show,
	(isOpen) => {
		if (isOpen) {
			Object.assign(formData, emptyForm)
		}
	},
)

const onSubmit = () => {
	emit('submit', { ...formData })
}
</script>

<template>
	<AppModal :show="show" title="Add User" @submit="onSubmit" @close="emit('close')">
		<FormField label="Username">
			<input v-model="formData.username" type="text" required />
		</FormField>

		<FormField label="Display Name">
			<input v-model="formData.display_name" type="text" required />
		</FormField>

		<FormField label="Email">
			<input v-model="formData.email" type="email" required />
		</FormField>

		<FormField label="Password">
			<input v-model="formData.password" type="password" required />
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
