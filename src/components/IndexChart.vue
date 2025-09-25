<template>
  <el-card shadow="never">
    <template #header>
      <div class="flex justify-between">
        <span class="text-sm">订单统计</span>
        <div>
          <el-check-tag
            :checked="current === item.values"
            v-for="(item, index) in options"
            :key="index"
            style="margin-right: 8px"
            @click="handleChoose(item.values)"
            >{{ item.text }}</el-check-tag
          >
        </div>
      </div>
    </template>
    <!-- 统一用 ref 绑定容器，去掉重复的 id -->
    <div ref="chartRef" style="width: 100%; height: 300px"></div>
  </el-card>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import * as echarts from "echarts";
import { getStatistics3 } from "~/api/index.js";
import { useResizeObserver } from "@vueuse/core";

const current = ref("week");
const options = [
  { text: "近1个月", values: "month" },
  { text: "近1周", values: "week" },
  { text: "近24小时", values: "hour" },
];

// 图表容器 ref（替代 id）
const chartRef = ref(null);
// 图表实例（初始为 null）
let myChart = null;

// 切换时间范围
const handleChoose = (type) => {
  current.value = type;
  getData(); // 切换后重新加载数据
};

// 初始化图表
onMounted(() => {
  // 确保 DOM 已挂载
  if (chartRef.value) {
    // 销毁可能存在的旧实例（避免重复初始化）
    if (myChart) echarts.dispose(myChart);
    // 初始化新实例
    myChart = echarts.init(chartRef.value);
    // 加载初始数据
    getData();
  }
});

// 组件卸载时清理
onUnmounted(() => {
  if (myChart) {
    echarts.dispose(myChart);
    myChart = null; // 重置实例，避免内存泄漏
  }
});

// 获取图表数据
function getData() {
  // 实例不存在则直接返回（避免报错）
  if (!myChart) return;

  // 初始配置（空数据）
  const option = {
    xAxis: { type: "category", data: [] },
    yAxis: { type: "value" },
    series: [
      {
        data: [],
        type: "bar",
        showBackground: true,
        backgroundStyle: { color: "rgba(180, 180, 180, 0.2)" },
      },
    ],
  };

  // 显示加载动画
  myChart.showLoading();

  // 请求数据并更新图表
  getStatistics3(current.value)
    .then((res) => {
      // 处理接口可能返回的空数据
      option.xAxis.data = res?.x || [];
      option.series[0].data = res?.y || [];
      myChart.setOption(option);
    })
    .catch((err) => {
      console.error("获取统计数据失败：", err);
    })
    .finally(() => {
      // 无论成功失败，都隐藏加载动画
      myChart.hideLoading();
    });
}

// 监听容器尺寸变化，动态调整图表大小
useResizeObserver(chartRef, () => {
  // 确保实例存在且未被销毁
  if (myChart && !myChart.isDisposed()) {
    myChart.resize();
  }
});
</script>