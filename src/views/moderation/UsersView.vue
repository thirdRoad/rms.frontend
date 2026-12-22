<script setup>
import UserCard from '@/components/user/UserCard.vue'
import CreateUserModal from '@/components/user/CreateUserModal.vue'
import AppButton from '@/components/common/AppButton.vue'
import CardGrid from '@/components/common/CardGrid.vue'
import EmptyCard from '@/components/common/EmptyCard.vue'
import PageLayout from '@/components/common/PageLayout.vue'
import SearchBox from '@/components/common/SearchBox.vue'
import SidebarFilter from '@/components/common/SidebarFilter.vue'
import SortSelect from '@/components/common/SortSelect.vue'
import { userService } from '@/services/user'
import { roleService } from '@/services/role'
import { useList } from '@/composables/useList'
import { ref, computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'

const {
	items: users,
	hasLoaded,
	reload,
	setParam,
} = useList((params) => userService.getUserList(params))
const roles = ref([])
const showCreateModal = ref(false)
const isCreating = ref(false)

const roleOptions = computed(() =>
	roles.value.map((role) => ({ label: role.name, value: role.id })),
)

const sortOptions = [
	{ label: 'Newest', value: '-created_at' },
	{ label: 'Oldest', value: 'created_at' },
	{ label: 'Username (A-Z)', value: 'username' },
	{ label: 'Username (Z-A)', value: '-username' },
	{ label: 'Display name (A-Z)', value: 'display_name' },
	{ label: 'Display name (Z-A)', value: '-display_name' },
	{ label: 'Email (A-Z)', value: 'email' },
	{ label: 'Email (Z-A)', value: '-email' },
]

const fetchRoles = async () => {
	roles.value = await roleService.getRoleList()
}

onMounted(fetchRoles)

async function createUser(data) {
	isCreating.value = true

	try {
		await userService.createUser(data)
		await reload()
		showCreateModal.value = false
	} catch (error) {
		console.error(error)
	} finally {
		isCreating.value = false
	}
}
</script>

<template>
	<PageLayout title="User Management" :subtitle="hasLoaded ? `${users.length} users` : ''">
		<template #toolbar>
			<SearchBox
				placeholder="Search by displayname..."
				label="Search users"
				@search="(value) => setParam('display_name', value)"
			/>
			<SortSelect
				:options="sortOptions"
				label="Sort users"
				@sort="(value) => setParam('sort', value)"
			/>
		</template>

		<template #actions>
			<AppButton @click="showCreateModal = true">Add User</AppButton>
			<AppButton variant="secondary">Add Role</AppButton>
		</template>

		<template #sidebar>
			<SidebarFilter
				title="Roles"
				all-label="All Roles"
				:options="roleOptions"
				@select="(value) => setParam('role', value)"
			/>
		</template>

		<CardGrid v-if="users.length > 0">
			<RouterLink
				v-for="user in users"
				:key="user.id"
				:to="{ name: 'user-detail', params: { id: user.id } }"
			>
				<UserCard :user="user" />
			</RouterLink>
		</CardGrid>

		<EmptyCard v-else-if="hasLoaded" />

		<CreateUserModal
			:show="showCreateModal"
			:loading="isCreating"
			@submit="createUser"
			@close="showCreateModal = false"
		/>
	</PageLayout>
</template>
