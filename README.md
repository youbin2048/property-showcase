# property-showcase

基于 Astro + Vue 3 的纯前端静态房源展示网站，面向手机端优先设计，支持楼栋 / 楼层 / 房间联动查看，并提供重点房源全景看房入口。

## 启动项目

```bash
npm install
npm run dev
```

默认开发地址为 `http://localhost:4321`。

## 打包项目

```bash
npm run build
```

打包结果输出到 `dist/`，可直接部署为静态站点。

## 项目结构

```bash
src/
  components/
  data/
  pages/
  styles/
public/
  images/
  plans/
```

## 如何修改楼栋数据

编辑 [src/data/buildings.ts](/E:/property-showcase/src/data/buildings.ts)：

- `id`、`name`、`totalFloors`
- `vacantCount`、`usage`、`minPrice`
- `coverImage`、`summary`

## 如何修改楼层数据

编辑 [src/data/floors.ts](/E:/property-showcase/src/data/floors.ts)：

- `planSvg` 对应 `public/plans`
- `roomIds` 为楼层房间列表
- `regions` 定义房间可点击区域

## 如何修改房间数据

编辑 [src/data/rooms.ts](/E:/property-showcase/src/data/rooms.ts)：

- 基础信息：房号、楼栋、楼层、面积、租金、押付、房型、朝向
- 展示信息：状态、用途、装修、配套、描述、图片
- 联系信息：`contactPhone`、`contactWechat`
- 全景信息：`hasVrTour`、`vrTourPath`

推荐房源通过 `featured: true` 控制。

## 如何替换平面图

1. 把新的 SVG 放到 `public/plans/`
2. 在 [src/data/floors.ts](/E:/property-showcase/src/data/floors.ts) 更新 `planSvg`
3. 根据新图调整 `regions` 坐标

## 如何替换房间图片

1. 把图片放到 `public/images/rooms/`
2. 在 [src/data/rooms.ts](/E:/property-showcase/src/data/rooms.ts) 更新 `images`

## 如何添加新的全景看房页面

当前示例全景入口为 [src/pages/tours/[roomId].astro](/E:/property-showcase/src/pages/tours/[roomId].astro)。

1. 在 [src/data/rooms.ts](/E:/property-showcase/src/data/rooms.ts) 中启用 `hasVrTour`
2. 配置 `vrTourPath`，例如 `/tours/b-501/`
3. 在 [src/pages/tours/[roomId].astro](/E:/property-showcase/src/pages/tours/[roomId].astro) 添加该房源场景
4. 把全景素材放到 `public/images/tours/`

如果后续使用 Marzipano 官方导出目录，也可以直接把导出内容放到 `public/tours/房号/` 并沿用详情页入口链接。
