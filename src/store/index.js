import { computedInject } from '@vueuse/core';
import { menuEmits } from 'element-plus';
import { computed } from 'vue';
import { createStore } from 'vuex'
import { login, getinfo } from "~/api/manager";
import { setToken, removeToken } from "~/composables/auth";

// 创建一个新的 store 实例
const store = createStore({
    state() {
        return {
            // 用户信息
            user: {},

            // 侧边宽度
            asideWidth: "250px",

            menus: [],
            ruleNames: [] // 注意这里是 ruleNames（单数）
        }
    },
    mutations: {
        // 记录用户信息
        SET_USERINFO(state, user) {
            state.user = user
        },
        handleAsideWidth(state) {
            state.asideWidth = state.asideWidth == "250px" ? "64px" : "250px"
        },
        SET_MENUS(state, menus) {
            state.menus = menus
        },
        SET_RULENAMES(state, rulenames) {
            state.ruleNames = rulenames
        }
    },
    actions: {
        // 用户登录
        login({ commit }, { username, password }) {
            return new Promise((resolve, reject) => {
                login(username, password).then(res => {
                    setToken(res.token)
                    resolve(res)
                }).catch(err => {
                    reject(err)
                })
            })
        },

        // 获取当前用户登录信息
        getinfo({ commit }) {
            return new Promise((resolve, reject) => {
                getinfo().then(res => {
                    commit('SET_USERINFO', res)
                    commit('SET_MENUS', res.menus)
                    commit('SET_RULENAMES', res.ruleNames); // 修正为 res.ruleNames
                    resolve(res)
                }).catch(err => {
                    reject(err)
                })
            })
        },

        // 退出登录
        logout({ commit }) {
            removeToken()
            commit('SET_USERINFO', {})
        }
    }
});

export default store