import { api } from '@/services/api';
import axios from 'axios';
import { createStore } from 'vuex'

export interface Item { id: number; validade: string; valorDeCompra: string; valorDeVenda: string; quantidade: number }
export interface GrupoVenda { valorDeVenda: string; quantidade_total: number; itens: Item[] }
export interface GrupoCompra { valorDeCompra: string; grupos_venda: GrupoVenda[] }
export interface Estoque { validade: string; grupos_compra: GrupoCompra[] }
export interface Produto { produto_id: number; produto: string; estoque: Estoque[] }
export interface Fornecedor { fornecedor_id: number; fornecedor: string; produtos: Produto[] }
export interface EventoEstoque { evento_id: number; estoque_id: number; quantidade: number; produto_id: number; produto: string; validade: string }
export interface FornecedorSimples { id: number; nome: string }
export interface EventoAgrupado { evento: string; dataDoEvento: string; quantidadeTotal: number; estoques: EventoEstoque[] }

export interface State {
  token: string | null
  isLoading: boolean
  fornecedores: Fornecedor[]
  fornecedoresSimples: FornecedorSimples[]
  eventos: EventoAgrupado[]
  firstTime: boolean
}

export const store = createStore<State>({
  state: {
    token: localStorage.getItem('token'),
    isLoading: false,
    fornecedores: [],
    fornecedoresSimples: [],
    eventos: [],
    firstTime: localStorage.getItem('firstTime') === null,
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
    },
    setEventos(state, eventos: EventoAgrupado[]) {
      state.eventos = eventos
    },
    clearEventos(state) {
      state.eventos = []
    },
    setFornecedoresSimples(state, listaSimples: FornecedorSimples[]){
      state.fornecedoresSimples = listaSimples
    },
    setFirstTime(state, firstTime: boolean) {
      state.firstTime = firstTime
      if (!firstTime) {
        localStorage.setItem('firstTime', 'false')
      }
    }
  },
  
  actions: {
    async fetchEventos({ commit }) {
      try {
        const response = await axios.get('http://localhost:8080/api/eventos', {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        })
        commit('setEventos', response.data)
      } catch (err) {
        console.error('Erro ao buscar eventos:', err)
      }
    },
    async fetchFornecedores({ commit }) {
      try {
        const response = await api.get('/fornecedores/all-informations')
        commit('setFornecedores', response.data.data)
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
        commit('setFornecedores', response.data.data)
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
    },
    async fetchFornecedoresDropdownList({commit}){
      try{
        const response = await api.get('/fornecedores')

        const simpleList: FornecedorSimples[] = response.data.data.map((f: any) =>({
          id: f.id,
          nome: f.nome
        }))
        
        commit('setFornecedoresSimples', simpleList)
      }
      catch (err){
        console.error('Erro ao buscar lista de fornecedores para dropdown:', err)
      }
    },
    async realizarVendaEstoque({ commit }, payload: { evento: string; dataDoEvento: string; estoque_id: number; quantidade: number }) {
      try {
        await api.post('/eventos/venda-unitaria', payload)
      } catch (err) {
        console.error('Erro ao criar evento de venda:', err)
        throw err
      } finally {
        commit('setLoading', false)
      }
    },
    async deleteEvento({ dispatch }, eventoId: number) {
      try {
        await api.delete(`/eventos/${eventoId}`);
        dispatch('fetchEventos');
      } catch (err) {
        console.error('Erro ao desfazer venda:', err);
        throw err;
      }
    },
    setFirstTime({commit}, status: boolean){
      commit('setFirstTime', status)
    }
  },
  getters: {
    isLoggedIn: state => !!state.token,
    isLoading: state => state.isLoading,
    fornecedores: state => state.fornecedores,
    fornecedoresSimples: state => state.fornecedoresSimples,
    eventos: state => state.eventos,
    firstTime: state => state.firstTime
  }
})
