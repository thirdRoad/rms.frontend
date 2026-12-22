<script setup>
import CardGrid from '@/components/common/CardGrid.vue'
import LinkCard from '@/components/common/LinkCard.vue'
import PageLayout from '@/components/common/PageLayout.vue'
</script>

<template>
	<PageLayout title="Moderation" subtitle="Manage users and keep track of the system">
		<CardGrid :min-width="280">
			<LinkCard
				:to="{ name: 'users' }"
				title="User Management"
				description="Add, edit and remove users"
			/>
		</CardGrid>
	</PageLayout>
</template>
