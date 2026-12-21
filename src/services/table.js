import { api } from '@/api/client'

class TableService {
	async getTableList(params = {}) {
		const response = await api.get('/tables/', { params })
		return response.data.data
	}
	async getTable(id) {
		const response = await api.get(`/tables/${id}`)
		return response.data.data
	}

	async createTable() {
		const response = await api.post('/tables/', {})
		return response.data.data
	}
	async moveTable(id, targetTableId) {
		const response = await api.post(`/tables/${id}/move`, { target_table_id: targetTableId })
		return response.data.data
	}
}

export const tableService = new TableService()
