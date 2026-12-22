<script setup>
import { useDetail } from '@/composables/useDetail'
import { userService } from '@/services/user'
import UserDetail from '@/components/user/UserDetail.vue'
import EditUserModal from '@/components/user/EditUserModal.vue'
import AppButton from '@/components/common/AppButton.vue'
import BackButton from '@/components/common/BackButton.vue'
import ConfirmModal from '@/components/common/ConfirmModal.vue'
import PageLayout from '@/components/common/PageLayout.vue'

const {
	item: user,
	isSaving,
	showEditModal,
	showDeleteModal,
	updateItem,
	deleteItem,
} = useDetail({
	get: (id) => userService.getUser(id),
	update: (id, data) => userService.updateUser(id, data),
	remove: (id) => userService.deleteUser(id),
	listRoute: 'users',
})
</script>

<template>
	<PageLayout :max-width="600">
		<template #back>
			<BackButton :to="{ name: 'users' }">Back to Users</BackButton>
		</template>

		<template v-if="user" #actions>
			<AppButton variant="secondary" @click="showEditModal = true">Edit User</AppButton>
			<AppButton variant="danger" @click="showDeleteModal = true">Delete User</AppButton>
		</template>

		<UserDetail v-if="user" :user="user" />

		<EditUserModal
			v-if="user"
			:show="showEditModal"
			:loading="isSaving"
			:user="user"
			@submit="updateItem"
			@close="showEditModal = false"
		/>

		<ConfirmModal
			:show="showDeleteModal"
			:item-name="user?.display_name"
			title="Delete User?"
			@confirm="deleteItem"
			@cancel="showDeleteModal = false"
		/>
	</PageLayout>
</template>
