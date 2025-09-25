import { createRouter, createWebHistory } from 'vue-router'
import Admin from '../layout/admin.vue'
import Index from '~/pages/index.vue'
import Login from '~/pages/login.vue'
import NotFound from '~/pages/404.vue'
import GoodList from '~/pages/goods/list.vue' // 确保正确导入组件
import CategoryList from '~/pages/category/list.vue' // 确保正确导入组件
import ImageList from '~/pages/image/list.vue' // 确保正确导入组件
import OrderList from '~/pages/order/list.vue' // 确保正确导入组件
import UserList from '~/pages/user/list.vue' // 确保正确导入组件
import SettingBase from '~/pages/setting/base.vue' // 确保正确导入组件
import CommentList from '~/pages/comment/list.vue' // 确保正确导入组件
import NoticeList from '~/pages/notice/list.vue' // 确保正确导入组件
import CouponList from '~/pages/coupon/list.vue' // 确保正确导入组件
import ManagerList from '~/pages/manager/list.vue' // 确保正确导入组件
import AccessList from '~/pages/access/list.vue' // 确保正确导入组件
import RoleList from '~/pages/role/list.vue' // 确保正确导入组件
import SkusList from '~/pages/skus/list.vue' // 确保正确导入组件
//默认路由配置文件
const routes = [
    {
        path: "/",
        name: "admin",

        component: Admin,

    },
    {
        path: "/login",
        component: Login,
        meta: { title: '登录' }
    },
    {
        path: '/:pathMatch(.*)*',
        name: 'NotFound',
        component: NotFound,
        meta: { title: '404' }
    }
]
// 动态添加路由
const asyncRoutes = [
    {
        path: "/",
        name: '/', // 建议使用字符串作为路由名称
        component: Index,
        meta: { title: '后台首页' }
    },
    {
        path: "/goods/list",
        name: "/goods/list", // ✅ 修正路由名称
        component: GoodList, // ✅ 修正组件引用
        meta: { title: '商品管理' }
    },
    {
        path: "/category/list",
        name: "/category/list",
        component: CategoryList,
        meta: { title: '分类列表' }
    },
    {
        path: "/image/list",
        name: "/image/list",
        component: ImageList,
        meta: { title: '图片列表' }
    },
    {
        path: "/order/list",
        name: "/order/list",
        component: OrderList,
        meta: { title: '订单列表' }
    },
    {
        path: "/user/list",
        name: "/user/list",
        component: UserList,
        meta: { title: '用户管理' }
    },
    {
        path: "/notice/list",
        name: "/notice/list",
        component: NoticeList,
        meta: { title: '公告管理' }
    },
    {
        path: "/setting/base",
        name: "/setting/base",
        component: SettingBase,
        meta: { title: '配置' }
    },
    {
        path: "/coupon/list",
        name: "/coupon/list",
        component: CouponList,
        meta: { title: '优惠券列表' }
    },
    {
        path: "/comment/list",
        name: "/comment/list",
        component: CommentList,
        meta: { title: '评价列表' }
    },
    {
        path: "/manager/list",
        name: "/manager/list",
        component: ManagerList,
        meta: { title: '管理员管理' }
    },
    {
        path: "/access/list",
        name: "/access/list",
        component: AccessList,
        meta: { title: '菜单权限管理' }
    }
    ,
    {
        path: "/role/list",
        name: "/role/list",
        component: RoleList,
        meta: { title: '角色管理' }
    },
    {
        path: "/skus/list",
        name: "/skus/list",
        component: SkusList,
        meta: { title: '规格管理' }
    }

]

export const router = createRouter({
    history: createWebHistory(),
    routes,
})

// 动态添加路由
export function addRoutes(menus) {
    let hasNewRoutes = false; // 标记是否有新路由被添加
    const findAndAddRoutesByMenus = (arr) => {

        arr.forEach(e => {
            let item = asyncRoutes.find(o => o.path == e.frontpath)
            if (item && !router.hasRoute(item.path)) {
                router.addRoute("admin", item)
                hasNewRoutes = true; // 标记有新路由被添加

            }
            if (e.child && e.child.length > 0) {
                findAndAddRoutesByMenus(e.child)
            }
        });

    }
    findAndAddRoutesByMenus(menus)
    return hasNewRoutes;
}