# 数据填写模板

这些 `.csv` 文件可以直接用 Excel 或 WPS 打开编辑。

## 文件说明

- `buildings_template.csv`
  - 一行代表一栋楼
- `floors_template.csv`
  - 一行代表一个楼层
- `rooms_template.csv`
  - 一行代表一个房间，是最核心的表
- `contact_template.csv`
  - 全站统一联系方式

## 字段填写建议

### `category`

只填这三个值之一：

- `dormitory`：宿舍
- `office`：办公室
- `industrial`：厂房 / 仓库

### `status`

只填这四个值之一：

- `vacant`：空置可租
- `rented`：已出租
- `reserved`：已预定
- `offline`：暂未开放

### 多值字段写法

这些字段如果有多个值，用竖线 `|` 分隔：

- `room_ids`
- `purpose`
- `facilities`
- `images`

示例：

```text
居住|办公
```

```text
/images/rooms/a-302-1.jpg|/images/rooms/a-302-2.jpg
```

## 你填完后怎么给我

你可以直接把这些文件改好后告诉我路径，或者把 Excel 导出的 CSV 放回这个 `templates/` 目录。

我会再帮你：

1. 清洗字段
2. 转成项目里的 `src/data/*.ts`
3. 对接到现有页面
4. 检查缺图、缺楼层、缺状态等问题
