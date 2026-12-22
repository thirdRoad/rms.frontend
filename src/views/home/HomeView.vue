<script setup>
import LinkCard from '@/components/common/LinkCard.vue'
</script>

<template>
	<div class="home-container">
		<div class="home-content">
			<div class="welcome-header">
				<h1>RMs</h1>
				<p>Select the module you want to access</p>
			</div>

			<div class="routes-grid">
				<LinkCard :to="{ name: 'tables' }" title="Tables" description="..." />

				<LinkCard :to="{ name: 'products' }" title="Products" description="..." />

				<LinkCard :to="{ name: 'kitchen' }" title="Kitchen" description="..." />

				<LinkCard :to="{ name: 'moderation' }" title="Modaration" description="..." />

				<LinkCard :to="{ name: 'check' }" class="full-width" title="Check" description="..." />
			</div>
		</div>
	</div>
</template>

<style scoped>
.home-container {
	min-height: calc(100vh - 70px);
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 2rem 1.5rem;
	background-color: var(--color-gray-50);
	box-sizing: border-box;
}

.home-content {
	width: 100%;
	max-width: 800px;
	display: flex;
	flex-direction: column;
	gap: 2rem;
}

.welcome-header {
	text-align: center;
}

.welcome-header h1 {
	font-size: 2rem;
	font-weight: 700;
	color: var(--color-gray-900);
	margin: 0;
	letter-spacing: -0.025em;
}

.welcome-header p {
	font-size: 1rem;
	color: var(--color-gray-500);
	margin-top: 0.5rem;
}

.routes-grid {
	display: grid;
	grid-template-columns: repeat(2, 1fr);
	gap: 1.25rem;
}

.full-width {
	grid-column: span 2;
}

@media (max-width: 640px) {
	.routes-grid {
		grid-template-columns: 1fr;
	}

	.full-width {
		grid-column: span 1;
	}
}
</style>
