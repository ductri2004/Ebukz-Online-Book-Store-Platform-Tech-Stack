import { login } from '@/api/auth'
import router from '@/router'

const state = {
    name: null,
    id: null,
    code: null,
};

const mutations = {
    SET_NAME: (state, name) => {
        state.name = name;
    },
    SET_ID: (state, id) => {
        state.id = id;
    },
    SET_CODE: (state, code) => {
        state.code = code;
    }
};

const actions = {
    // user login
    login({ commit }, userInfo) {
        return new Promise((resolve, reject) => {
            login(userInfo)
                .then((resData) => {
                    commit('SET_NAME', resData.user.TENNGUOIDUNG);
                    commit('SET_ID', resData.user.MANGUOIDUNG);
                    localStorage.setItem('user', JSON.stringify(resData.user));
                    router.push({ name: 'home' });                                    
                    resolve();
                })
                .catch((error) => {
                    reject(error);
                });
        });
    },

}

export default {
  namespaced: true,
  state,
  mutations,
  actions,
};
