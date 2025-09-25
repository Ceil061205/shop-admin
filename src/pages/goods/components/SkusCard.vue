<template>
  <div>
    <el-form-item label="规格选项">
      <el-card
        shadow="never"
        class="w-full mb-3"
        v-for="(item, index) in sku_card_list"
        :key="item.id"
        v-loading="item.loading"
      >
        <template #header>
          <div class="flex items-center">
            <el-input
              v-model="item.text"
              placeholder="规格名称"
              style="width: 200px"
              @change="handleUpdate(item)"
            >
              <template #append>
                <el-icon>
                  <more />
                </el-icon>
              </template>
            </el-input>
            <el-button
              class="ml-auto"
              size="small"
              @click="sortCard('up', index)"
              :disabled="index === 0"
              ><el-icon><Top /></el-icon
            ></el-button>
            <el-button
              size="small"
              @click="sortCard('down', index)"
              :disabled="index === sku_card_list.length - 1"
              ><el-icon><Bottom /></el-icon
            ></el-button>

            <el-popconfirm
              title="是否要删除该选项？"
              confirm-button-text="确认"
              cancel-button-text="取消"
              @confirm="handleDelete(item)"
            >
              <template #reference>
                <el-button class="ml-auto" size="small">
                  <el-icon><Delete /></el-icon
                ></el-button>
              </template>
            </el-popconfirm>
          </div>
        </template>
        <SkusCardItem :skuCardId="item.id" />
      </el-card>
      <el-button
        type="success"
        size="small"
        :loading="btnLoading"
        @click="addSkuCardEvent"
        >添加规格</el-button
      >
    </el-form-item>
  </div>
</template>

<script setup>
import SkusCardItem from "./SkusCardItem.vue";
import {
  sku_card_list,
  addSkuCardEvent,
  btnLoading,
  handleUpdate,
  handleDelete,
  sortCard,
} from "~/composables/useSkus.js";
</script>

<style>
.el-card__header {
  @apply !p-2 bg-gray-50;
}
</style>