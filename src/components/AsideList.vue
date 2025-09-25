<template>
  <div class="aside-list" :class="{ active: active }">
    <span class="truncate"> <slot /></span>
    <el-button
      class="ml-auto px-1"
      text
      type="primary"
      size="small"
      @click.stop="$emit('edit')"
    >
      <!--  防止冒泡阻止父组件的点击事件 -->
      <el-icon :size="12"><Edit /></el-icon>
    </el-button>
    <span @click.stop="() => {}">
      <el-popconfirm
        title="是否要删除该分类？"
        confirm-button-text="确认"
        cancel-button-text="取消"
        @confirm="$emit('delete')"
      >
        <template #reference>
          <el-button class="px-1" text type="primary" size="small">
            <el-icon :size="12"><Close /></el-icon>
          </el-button>
        </template>
      </el-popconfirm>
    </span>
  </div>
</template>

<script setup>
defineProps({
  active: {
    type: Boolean,
    default: false,
  },
});

defineEmits(["edit", "delete"]);
</script>
<style>
.aside-list {
  border-buttom: 1px solid #f4f4f4;
  @apply flex items-center  p-3 text-sm text-gray-600;
  cursor: pointer;
}
.aside-list:hover,
.active {
  @apply bg-blue-50;
}
</style>
    