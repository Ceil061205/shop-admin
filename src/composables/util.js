// 导入依赖
import { ElNotification, ElMessageBox } from 'element-plus';
import nProgress from 'nprogress';
import 'nprogress/nprogress.css';
//消息提示
export function toast(message, type = "success", dangerouslyUseHTMLString = true) {

    ElNotification({
        message,
        type,
        dangerouslyUseHTMLString,
        duration: 3000,
    });
}
export function showModal(content = "提示内容", type = "warning", title = "") {
    return ElMessageBox.confirm(
        content,
        type,
        {
            confirmButtonText: '确定',
            cancelButtonText: '取消',
            type,
        }
    )

}
//显示全屏loading
export function showFullLoading() {
    nProgress.start();
}
//隐藏全屏loading
export function hideFullLoading() {
    nProgress.done();
}


export function showPrompt(tip, value) {
    return ElMessageBox.prompt(tip, '', {
        confirmButtonText: '确认',
        cancelButtonText: '取消',
        inputValue: value,
    })
}

// 将query对象转为url参数
export function queryParams(query = {}) { // 修复：补充闭合的}
    let q = []; // 修复：添加分号
    for (const key in query) {
        // 修复：增加对null和undefined的判断，只处理有效值
        if (query[key] !== undefined && query[key] !== null && query[key] !== '') {
            q.push(`${key}=${encodeURIComponent(query[key])}`); // 修复：添加分号
        }
    }
    let r = q.join('&');
    r = r ? ("?" + r) : ""; // 修复：添加分号
    return r;
}

//上移

export function useArrayMoveUp(arr, index) {
    swapArray(arr, index, index - 1);
}

//下移
export function useArrayMoveDown(list, index) {
    swapArray(list, index, index + 1);
}

function swapArray(arr, index1, index2) {
    arr[index1] = arr.splice(index2, 1, arr[index1])[0];
    return arr;

}