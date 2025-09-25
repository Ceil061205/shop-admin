import { useCookies } from "@vueuse/integrations/useCookies";

const TokeKey = "admin-token";
const cookies = useCookies();

export function getToken() {
    return cookies.get(TokeKey);
}

export function setToken(token) {
    return cookies.set(TokeKey, token);
}

export function removeToken() {
    // 修正：只传入 TokeKey
    return cookies.remove(TokeKey);
}