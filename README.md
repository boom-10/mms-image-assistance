# MMS Image Assistance

一个专为 MMS（多媒体消息服务）图像处理设计的 VS Code 扩展。

## 功能特性

### 🖼️ 图像分析
- 分析当前打开的图像文件
- 显示文件大小、类型和路径信息
- 支持多种图像格式：JPG、PNG、GIF、BMP、WebP、SVG

### ⚡ 图像优化建议
- 提供针对性的图像优化建议
- 根据图像类型推荐最佳格式
- 包含现代图像格式建议（WebP、AVIF）

### 📝 元数据生成
- 自动生成图像 HTML 元数据模板
- 包含最佳实践属性（alt、loading、decoding）
- 支持响应式图像配置

## 使用方法

### 1. 启动扩展
在 VS Code 中按 `Ctrl+Shift+P`（Windows/Linux）或 `Cmd+Shift+P`（macOS），然后输入以下命令：

### 2. 可用命令

#### MMS: Hello World
- **命令**: `mmsImage.helloWorld`
- **描述**: 显示欢迎消息

#### MMS: 分析图像
- **命令**: `mmsImage.analyzeImage`
- **描述**: 分析当前打开的图像文件
- **要求**: 必须先打开一个图像文件

#### MMS: 优化图像
- **命令**: `mmsImage.optimizeImage`
- **描述**: 提供图像优化建议
- **要求**: 必须先打开一个图像文件

#### MMS: 生成图像元数据
- **命令**: `mmsImage.generateMetadata`
- **描述**: 生成图像的 HTML 元数据模板
- **要求**: 必须先打开一个图像文件

## 支持的图像格式

- **JPG/JPEG**: 适合照片和复杂图像
- **PNG**: 适合图标和需要透明度的图像
- **GIF**: 适合简单动画
- **BMP**: 位图格式
- **WebP**: 现代高效格式
- **SVG**: 矢量图像格式

## 开发环境设置

### 前提条件
- Node.js 18.12 或更高版本
- VS Code

### 安装依赖
```bash
npm install
```

### 编译扩展
```bash
npm run compile
```

### 在开发模式下运行
1. 在 VS Code 中按 `F5` 启动扩展开发宿主
2. 在新窗口中测试扩展功能

## 故障排除

### 找不到命令
如果找不到 MMS 相关命令，请确保：
1. 扩展已正确编译
2. 在扩展开发宿主中运行
3. 使用完整的命令名称（如 "MMS: 分析图像"）

### 编译错误
如果遇到编译错误，请检查：
1. Node.js 版本是否符合要求
2. TypeScript 是否正确安装
3. 所有依赖是否已安装

## 贡献

欢迎提交 Issue 和 Pull Request 来改进这个扩展！

## 许可证

MIT License
