import axios from "~/axios";

// 1. 获取分类列表（GET 方法正确，无需修改）
export function getImageClassList(page) {
    return axios.get("/admin/image_class/" + page);
}

// 2. 新增分类：改用 POST 方法（提交数据必须用 POST/PUT，不能用 GET）
export function createImageClass(data) {
    return axios.post("/admin/image_class", data); // 改为 post，第二个参数是请求体
}


export function updateImageClassList(id, data) {
    return axios.post("/admin/image_class/" + id, data);
}

export function deleteImageClassList(id) {
    return axios.post(`/admin/image_class/${id}/delete`);
}