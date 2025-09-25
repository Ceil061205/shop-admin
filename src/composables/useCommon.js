import { computed, reactive, ref } from "vue";
import { toast } from "~/composables/util";
//封装分页搜索列表  删除修改

export function useInitTable(opt = {}) {

    // const searchForm = reactive({
    //     keyword: "",
    // });
    // function resetSearchForm() {
    //     searchForm.keyword = "";
    //     getData();
    // }

    let searchForm = null;
    let resetSearchForm = null;
    if (opt.searchForm) {
        searchForm = reactive({ ...opt.searchForm });
        resetSearchForm = () => {
            for (const key in opt.searchForm) {
                searchForm[key] = opt.searchForm[key];
            }
            getData();
        };
    }



    const tableData = ref([]);
    const loading = ref(false);
    //分页部分
    const currentPage = ref(1);
    const total = ref(0);
    const limit = ref(10);

    function getData(p = null) {
        if (typeof p == "number") {
            currentPage.value = p;
        }
        loading.value = true;
        opt.getList(currentPage.value, searchForm)
            .then((res) => {
                if (opt.onGetListSuccess && typeof opt.onGetListSuccess === "function") {
                    opt.onGetListSuccess(res);
                } else {

                    tableData.value = res.list;
                    total.value = res.totalCount;
                }
            })
            .finally(() => {
                loading.value = false;
            });
    }
    getData();

    //删除
    function handleDelete(id) {
        // console.log("删除", id);
        loading.value = true;
        opt.delete(id)
            .then((res) => {
                toast("删除成功");
                getData();
            })
            .finally(() => {
                loading.value = false;
            });
    }

    //修改状态
    const handleStatusChange = (status, row) => {
        row.statusLoading = true;
        opt.updateStatus(row.id, status)
            .then((res) => {
                toast("修改状态成功");
                row.status = status;
            })
            .finally(() => {
                row.statusLoading = false;
            });
    };

    //多选选中id
    const multiSelectionIds = ref([]);
    const handleSelectionChange = (e) => {
        multiSelectionIds.value = e.map((item) => item.id);
    };
    //批量删除
    const multipleTableRef = ref(null);
    const handleMutiDelete = () => {
        loading.value = true;
        opt.delete(multiSelectionIds.value)
            .then((res) => {
                toast("删除成功");
                //清空选中
                if (multipleTableRef.value) multipleTableRef.value.clearSelection();

                getData();
            })
            .finally(() => {
                loading.value = false;
            });
    };

    //批量修改状态
    const handleMutiStatusChange = (status) => {
        loading.value = true;
        opt.updateStatus(multiSelectionIds.value, status)
            .then((res) => {
                toast("修改状态成功");
                //清空选中
                if (multipleTableRef.value) multipleTableRef.value.clearSelection();
                getData();
            })
            .finally(() => {
                loading.value = false;
            });
    };
    return {
        searchForm,
        resetSearchForm,
        tableData,
        loading,
        currentPage,
        total,
        limit,
        getData,
        handleDelete,
        handleStatusChange,
        handleSelectionChange,
        multipleTableRef,
        handleMutiDelete,
        handleMutiStatusChange,
    };
}


//封装新增
export function useInitForm(opt = {}) {
    //表单部分
    const formDrawerRef = ref(null);
    const formRef = ref(null);
    const defaultForm = opt.form;

    const form = reactive({});
    const rules = opt.rules || {}
    // const rules = reactive({
    //   title: [
    //     {
    //       required: true,
    //       message: "公告标题不能为空",
    //       trigger: "blur",
    //     },
    //   ],
    //   content: [
    //     {
    //       required: true,
    //       message: "公告内容不能为空",
    //       trigger: "blur",
    //     },
    //   ],
    // });

    const editId = ref(0);
    const drawerTitle = computed(() => (editId.value ? "修改" : "新增"));

    function handleSubmit(data) {
        formRef.value.validate((valid) => {
            if (!valid) return;
            formDrawerRef.value.showLoading();

            let body = {}
            if (opt.beforeSubmit && typeof opt.beforeSubmit === "function") {
                body = opt.beforeSubmit({ ...form });
            } else {
                body = form
            }


            const fun = editId.value
                ? opt.update(editId.value, body)
                : opt.create(body);
            fun
                .then((res) => {
                    toast(drawerTitle.value + "成功");
                    // 刷新数据，如果是新增则回到第一页，否则刷新当前页
                    opt.getData(editId.value ? false : 1);
                    formDrawerRef.value.close();
                })
                .finally(() => {
                    formDrawerRef.value.hideLoading();
                });
        });
    }
    //重置表单
    function resetForm(row = false) {
        if (formRef.value) formRef.value.clearValidate();
        if (row) {
            for (const key in defaultForm) {
                form[key] = row[key];
            }
        }
    }

    //新增公告
    const handleCreate = () => {
        editId.value = 0;
        resetForm(defaultForm);
        formDrawerRef.value.open();
    };

    //编辑公告
    const handleEdit = (row) => {
        editId.value = row.id;
        resetForm(row);
        formDrawerRef.value.open();
    };
    return {
        formDrawerRef,
        formRef,
        form,
        rules,
        editId,
        drawerTitle,
        handleSubmit,
        resetForm,
        handleCreate,
        handleEdit,

    };
}

