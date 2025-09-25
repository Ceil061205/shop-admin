import { ref, onMounted } from "vue";
import { useRoute, onBeforeRouteUpdate, useRouter } from "vue-router";
import { useCookies } from "@vueuse/integrations/useCookies";
import { router } from "~/router";

export function useTabList() {

    const cookies = useCookies();
    const route = useRoute();
    const router = useRouter();

    // 初始化标签列表（确保初始值正确）
    const tagList = ref([
        {
            title: "后台首页",
            path: "/",
        },
    ]);
    const activeTab = ref(route.path);

    // 初始化标签列表（从cookies恢复）
    const initTagList = () => {
        try {
            const savedTabs = cookies.get("tagList");
            if (savedTabs && Array.isArray(savedTabs) && savedTabs.length > 0) {
                tagList.value = savedTabs;
            }
        } catch (error) {
            console.error("恢复标签列表失败:", error);
            // 恢复默认值
            tagList.value = [{ title: "后台首页", path: "/" }];
        }
    };

    // 添加标签方法（增加空值校验）
    const addTab = (tab) => {
        // 校验标签数据合法性
        if (!tab.path || !tab.title) {
            console.warn("无效的标签数据:", tab);
            return;
        }

        // 检查是否已存在该标签
        const isExists = tagList.value.some((item) => item.path === tab.path);
        if (!isExists) {
            tagList.value.push(tab);
            // 持久化到cookies
            cookies.set("tagList", tagList.value);
        }
    };

    // 切换标签方法
    const changeTab = (targetName) => {
        activeTab.value = targetName;
        router.push(targetName);
    };

    // 移除标签方法（修正引用方式）
    const removeTab = (targetName) => {
        // 避免删除首页标签
        if (targetName === "/") return;

        // 使用value属性访问ref变量
        const newTabs = tagList.value.filter((tab) => tab.path !== targetName);
        // 处理当前激活标签被删除的情况
        if (activeTab.value === targetName) {
            // 切换到最后一个标签或首页
            const lastTab = newTabs[newTabs.length - 1] || { path: "/" };
            activeTab.value = lastTab.path;
            router.push(lastTab.path);
        }
        // 更新标签列表并持久化
        tagList.value = newTabs;
        cookies.set("tagList", newTabs);
    };

    // 路由更新时同步标签
    onBeforeRouteUpdate((to) => {
        activeTab.value = to.path;
        // 确保title存在，避免空值
        addTab({
            title: to.meta.title || "未命名页面",
            path: to.path,
        });
    });

    // 组件挂载时初始化标签列表
    onMounted(() => {
        initTagList();
        // 初始化当前页面标签
        if (!tagList.value.some((item) => item.path === route.path)) {
            addTab({
                title: route.meta.title || "未命名页面",
                path: route.path,
            });
        }
    });

    const handleClose = (c) => {
        if (c == "clearAll") {
            activeTab.value = "/";
            tagList.value = [{ title: "后台首页", path: "/" }];
        } else if (c == "clearOther") {
            tagList.value = tagList.value.filter(
                (item) => item.path == "/" || item.path == activeTab.value
            );
        }
        cookies.set("tagList", tagList.value);
    };

    return {
        tagList,
        activeTab,
        changeTab,
        removeTab,
        handleClose,
    }

}