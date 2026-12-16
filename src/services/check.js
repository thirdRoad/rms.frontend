import { api } from '@/api/client'

class CheckService {
	async getCheckList(params = {}) {
		const response = await api.get('/checks/', { params })
		return response.data.data
	}

	async createCheck(tableId) {
		const response = await api.post('/checks/', { table_id: tableId })
		return response.data.data
	}

	async getCheck(id) {
		const response = await api.get(`/checks/${id}`)
		return response.data.data
	}

	async addProduct(id, body) {
		const response = await api.post(`/checks/${id}/products`, body)
		return response.data.data
	}

	async updateProduct(id, productId, data) {
		const response = await api.patch(`/checks/${id}/products/${productId}`, data)
		return response.data.data
	}

	async deleteProduct(id, productId) {
		await api.delete(`/checks/${id}/products/${productId}`)
	}

	async closeCheck(id) {
		const response = await api.post(`/checks/${id}/close`)
		return response.data.data
	}

	async cancelCheck(id) {
		const response = await api.post(`/checks/${id}/cancel`)
		return response.data.data
	}
}

export const checkService = new CheckService()
