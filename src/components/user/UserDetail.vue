<script setup>
import InfoItem from '@/components/common/InfoItem.vue'
import { formatDate } from '@/utils/format'

defineProps({
	user: {
		type: Object,
		required: true,
	},
})
</script>

<template>
	<div class="user-detail-card">
		<div class="card-header">
			<div>
				<h1>{{ user.display_name }}</h1>
				<span class="username">@{{ user.username }}</span>
			</div>
			<span v-if="user.role" class="role-badge">{{ user.role.name }}</span>
		</div>

		<div class="info-grid">
			<InfoItem label="Email" full-width>{{ user.email }}</InfoItem>

			<InfoItem label="User ID">{{ user.id }}</InfoItem>

			<InfoItem v-if="user.created_at" label="Created At">{{
				formatDate(user.created_at)
			}}</InfoItem>
		</div>
	</div>
</template>

<style scoped>
.user-detail-card {
	width: 100%;
	padding: 2rem;
	background: var(--color-white);
	border: 1.5px solid var(--color-gray-200);
	border-radius: 12px;
	box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
	box-sizing: border-box;
}

.card-header {
	display: flex;
	justify-content: space-between;
	align-items: flex-start;
	gap: 1rem;
	padding-bottom: 1.25rem;
	margin-bottom: 1.5rem;
	border-bottom: 1px solid var(--color-gray-100);
}

.card-header h1 {
	margin: 0;
	font-size: 1.5rem;
	font-weight: 700;
	color: var(--color-gray-900);
	letter-spacing: -0.025em;
}

.username {
	font-size: 0.9rem;
	color: var(--color-primary);
}

.role-badge {
	padding: 4px 12px;
	font-size: 0.8rem;
	font-weight: 600;
	color: var(--color-primary);
	background-color: var(--color-primary-light);
	border-radius: 20px;
	white-space: nowrap;
}

.info-grid {
	display: grid;
	grid-template-columns: repeat(2, 1fr);
	gap: 1.25rem;
}

@media (max-width: 480px) {
	.user-detail-card {
		padding: 1.5rem;
	}

	.info-grid {
		grid-template-columns: 1fr;
	}
}
</style>
