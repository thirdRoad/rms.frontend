<script setup>
import { computed, onMounted } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

const route = useRoute()
const router = useRouter()
const { loadUser, hasRole } = useAuth()

// Keep "Moderation" highlighted on its sub pages too
const isModerationActive = computed(() => route.path.startsWith('/moderation'))

const canSee = (name) => {
	const { roles } = router.resolve({ name }).meta
	return !roles || hasRole(roles)
}

onMounted(loadUser)
</script>

<template>
	<header>
		<nav class="container">
			<div class="branding">
				<h1>RMs</h1>
			</div>

			<ul class="nav-routes">
				<li><RouterLink :to="{ name: 'home' }">Home</RouterLink></li>
				<li v-if="canSee('tables')"><RouterLink :to="{ name: 'tables' }">Tables</RouterLink></li>
				<li v-if="canSee('products')">
					<RouterLink :to="{ name: 'products' }">Products</RouterLink>
				</li>
				<li v-if="canSee('kitchen')"><RouterLink :to="{ name: 'kitchen' }">Kitchen</RouterLink></li>
				<li v-if="canSee('moderation')" class="has-dropdown">
					<RouterLink
						:to="{ name: 'moderation' }"
						:class="{ 'router-link-active': isModerationActive }"
					>
						Moderation ▾
					</RouterLink>

					<ul class="dropdown">
						<li>
							<RouterLink :to="{ name: 'users' }">User Management</RouterLink>
						</li>
					</ul>
				</li>
				<li v-if="canSee('check')"><RouterLink :to="{ name: 'check' }">Check</RouterLink></li>
				<li><RouterLink :to="{ name: 'logout' }">Logout</RouterLink></li>
			</ul>
		</nav>
	</header>
</template>

<style scoped>
header {
	background-color: rgba(255, 255, 255, 0.95);
	backdrop-filter: blur(8px);
	border-bottom: 1px solid var(--color-gray-200);
	box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
	position: sticky;
	top: 0;
	z-index: 100;
	width: 100%;

	nav {
		display: flex;
		align-items: center;
		justify-content: space-between;
		max-width: 1200px;
		margin: 0 auto;
		padding: 12px 24px;

		.branding {
			h1 {
				font-size: 1.1rem;
				font-weight: 700;
				color: var(--color-gray-900);
				margin: 0;
				letter-spacing: -0.025em;
			}
		}

		.nav-routes {
			display: flex;
			align-items: center;
			gap: 6px;
			list-style: none;
			margin: 0;
			padding: 0;

			a {
				display: block;
				text-decoration: none;
				color: var(--color-gray-600);
				font-weight: 500;
				font-size: 0.9rem;
				padding: 8px 14px;
				border-radius: 8px;
				transition: all 0.2s ease-in-out;

				&:hover {
					color: var(--color-primary);
					background-color: var(--color-primary-light);
				}

				&.router-link-active {
					color: var(--color-white);
					font-weight: 600;
					background-color: var(--color-primary);
					box-shadow: 0 4px 12px color-mix(in srgb, var(--color-primary) 25%, transparent);
				}
			}
		}

		.has-dropdown {
			position: relative;

			/* Shown on hover, and on keyboard focus */
			&:hover .dropdown,
			&:focus-within .dropdown {
				display: block;
			}
		}

		.dropdown {
			display: none;
			position: absolute;
			top: 100%;
			left: 0;
			min-width: 180px;
			margin: 0;
			padding: 6px;
			list-style: none;
			background-color: var(--color-white);
			border: 1px solid var(--color-gray-200);
			border-radius: 10px;
			box-shadow: 0 10px 20px -5px rgba(0, 0, 0, 0.1);

			a,
			a.router-link-active {
				color: var(--color-gray-600);
				font-weight: 500;
				background-color: transparent;
				box-shadow: none;
				white-space: nowrap;
			}

			a:hover,
			a.router-link-exact-active {
				color: var(--color-primary);
				background-color: var(--color-primary-light);
			}
		}
	}
}
</style>
