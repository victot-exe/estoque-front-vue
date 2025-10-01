import { api } from '@/services/api';
import axios from 'axios';
import { createStore } from 'vuex'

export interface Item { id: number; validade: string; valorDeCompra: string; valorDeVenda: string; quantidade: number }
export interface GrupoVenda { valorDeVenda: string; quantidade_total: number; itens: Item[] }
export interface GrupoCompra { valorDeCompra: string; grupos_venda: GrupoVenda[] }
export interface Estoque { validade: string; grupos_compra: GrupoCompra[] }
export interface Produto { produto_id: number; produto: string; estoque: Estoque[] }
export interface Fornecedor { fornecedor_id: number; fornecedor: string; produtos: Produto[] }

export interface State {
  token: string | null
  isLoading: boolean
  fornecedores: Fornecedor[]
}

export const store = createStore<State>({
  state: {
    token: localStorage.getItem('token'),
    isLoading: false,
    fornecedores: []
  },
  mutations: {
    setToken(state, token: string) {
      state.token = token
      localStorage.setItem('token', token)
    },
    clearToken(state) {
      state.token = null
      localStorage.removeItem('token')
    },
    setLoading(state, status: boolean) {
      state.isLoading = status
    },
    setFornecedores(state, fornecedores: Fornecedor[]) {
    state.fornecedores = fornecedores
    },
    clearFornecedores(state) {
      state.fornecedores = []
    }
  },
  
  actions: {
    async fetchFornecedores({ commit }) {
      try {
        const response = await api.get('/fornecedores/all-informations')
        commit('setFornecedores', response.data)
      } catch (err) {
        console.error('Erro ao buscar fornecedores:', err)
      }
    },
    async fetchFornecedoresWithoutLoading( {commit }){
      try{
        const response = await axios.get('http://localhost:8080/api/fornecedores/all-informations',{
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        })
        commit('setFornecedores', response.data)
      }catch (err){
        console.error('Erro ao buscar fornecedores:', err)
      }
    },
    login({ commit }, token: string) {
      commit('setToken', token)
    },
    logout({ commit }) {
      commit('clearToken')
    },
    setLoading({ commit }, status: boolean) {
      commit('setLoading', status)
    }
  },
  getters: {
    isLoggedIn: state => !!state.token,
    isLoading: state => state.isLoading,
    fornecedores: state => state.fornecedores
  }
})
