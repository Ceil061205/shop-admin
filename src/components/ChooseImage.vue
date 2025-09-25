<template>
  <div v-if="modelValue && preview">
    <el-image
      v-if="typeof modelValue === 'string'"
      :src="modelValue"
      fit="cover"
      class="w-[100px] h-[100px] rounded border mr-2"
    ></el-image>
    <div v-else class="flex flex-wrap">
      <div
        class="relative mx-1 mb-2 w-[100px] h-[100px]"
        v-for="(url, index) in modelValue"
        :key="index"
      >
        <el-icon
          class="absolute right-[5px] top-[5px] cursor-pointer bg-white rounded-full"
          style="z-index: 10"
          @click="removeImage(url)"
          ><CircleClose
        /></el-icon>
        <el-image
          :src="url"
          fit="cover"
          class="w-[100px] h-[100px] rounded border mr-2"
        ></el-image>
      </div>
    </div>
  </div>

  <div v-if="preview" class="choose-image-btn" @click="open">
    <el-icon :size="25" class="text-gray-500"><Plus /></el-icon>
  </div>
  <el-dialog title="选择图片" v-model="dialogVisable" width="80%" top="5vh">
    <el-container class="bg-white rounded" style="height: 70vh">
      <el-header class="image-header">
        <el-button type="primary" size="small" @click="handleOpenCreate"
          >新增图片分类</el-button
        >
        <el-button type="warning" size="small" @click="handleOpenUpload"
          >上传图片</el-button
        >
      </el-header>
      <el-container>
        <ImageAside ref="ImageAsideRef" @change="handleAsideChange" />
        <ImageMain
          :limit="limit"
          openChoose
          ref="ImageMainRef"
          @choose="handleChoose"
        />
      </el-container>
    </el-container>
    <template #footer>
      <span>
        <el-button @click="close">取消</el-button>
        <el-button type="primary" @click="submit">确定</el-button>
      </span>
    </template>
  </el-dialog>
</template>
<!-- <script setup>
import ImageAside from "~/components/ImageAside.vue";
import ImageMain from "~/components/ImageMain.vue";
import { ref } from "vue";
import { toast } from "../composables/util";

const dialogVisable = ref(false);
// 1. urls 改为响应式变量
const urls = ref([]);

// 2. 打开时重置/同步 urls
const open = () => {
  dialogVisable.value = true;
  if (props.modelValue) {
    urls.value = props.limit === 1 ? [props.modelValue] : props.modelValue;
  } else {
    urls.value = [];
  }
};
const close = () => {
  dialogVisable.value = false;
};

const ImageAsideRef = ref(null);
const handleOpenCreate = () => {
  ImageAsideRef.value.handleCreate();
};
const ImageMainRef = ref(null);

const handleAsideChange = (image_class_id) => {
  ImageMainRef.value.loadData(image_class_id);
};
const handleOpenUpload = () => {
  ImageMainRef.value.openUploadFile();
};

// 3. 接收父组件 props
const props = defineProps({
  modelValue: [String, Array],
  limit: {
    type: Number,
    default: 1,
  },
});
const emit = defineEmits(["update:modelValue"]);

// 4. 选择图片时更新响应式 urls
const handleChoose = (e) => {
  urls.value = e.map((o) => o.url);
};

// 5. 重构 submit 函数
const submit = () => {
  let finalValue;

  if (props.limit === 1) {
    // 单图模式：取选中的第一张图（无选中则为 undefined）
    finalValue = urls.value[0];
  } else {
    // 多图模式：合并旧值与新值
    const existingUrls = Array.isArray(props.modelValue)
      ? props.modelValue
      : [];
    finalValue = [...existingUrls, ...urls.value];

    // 校验数量
    if (finalValue.length > props.limit) {
      const remaining = props.limit - existingUrls.length;
      return toast(`最多还能选择 ${remaining} 张图片`);
    }
  }

  // 同步最终值到父组件
  emit("update:modelValue", finalValue);
  close();
};

const removeImage = (url) => {
  emit(
    "update:modelValue",
    props.modelValue.filter((u) => u !== url)
  );
};
</script> -->
<script setup>
import ImageAside from "~/components/ImageAside.vue";
import ImageMain from "~/components/ImageMain.vue";
import { ref } from "vue";
import { toast } from "../composables/util";
const dialogVisable = ref(false);

const callbackFunction = ref(null);
const open = (callback = null) => {
  callbackFunction.value = callback;
  dialogVisable.value = true;
};
const close = () => {
  dialogVisable.value = false;
};

const ImageAsideRef = ref(null);
const handleOpenCreate = () => {
  ImageAsideRef.value.handleCreate();
};
const ImageMainRef = ref(null);

const handleAsideChange = (image_class_id) => {
  ImageMainRef.value.loadData(image_class_id);
};
const handleOpenUpload = () => {
  ImageMainRef.value.openUploadFile();
};

const props = defineProps({
  modelValue: [String, Array],
  limit: {
    type: Number,
    default: 1,
  },
  preview: {
    type: Boolean,
    default: true,
  },
});
const emit = defineEmits(["update:modelValue"]);
let urls = [];
const handleChoose = (e) => {
  urls = e.map((o) => o.url);
};
const submit = () => {
  let value = [];
  if (props.limit == 1) {
    value = urls[0];
  } else {
    value = props.preview ? [...props.modelValue, ...urls] : [...urls];
    if (value.length > props.limit) {
      let limit = props.preview
        ? props.limit - props.modelValue.length
        : props.limit;
      return toast("最多还能选择" + limit + "张");
    }
  }
  if (value && props.preview) {
    emit("update:modelValue", value);
  }
  if (!props.preview && typeof callbackFunction.value === "function") {
    callbackFunction.value(value);
  }
  close();
};
const removeImage = (url) => {
  emit(
    "update:modelValue",
    props.modelValue.filter((u) => u != url)
  );
};
defineExpose({ open });
</script>
<style >
.choose-image-btn {
  @apply w-[100px] h-[100px] rounded border  flex justify-center items-center cursor-pointer 
    hover:(bg-gray-100);
}
.image-header {
  border-bottom: 1px solid #eeeeee;
  @apply flex items-center;
}
</style>