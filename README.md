# Dify 文本切割插件

一个支持 MD、DOCX 和 TXT 格式的文本切割插件，专为 Dify 平台设计。

## 功能特点

- 支持多种文件格式：Markdown (.md)、Word (.docx) 和纯文本 (.txt)
- 智能文本切割算法，优先按自然分隔符分割
- 可自定义切割大小和分隔符优先级
- 易于集成到 Dify 平台或其他 Node.js 项目

## 安装

```bash
# 安装依赖
npm install dify-text-splitter
```

## 使用方法

```javascript
const TextSplitter = require('dify-text-splitter');
const splitter = new TextSplitter();

// 处理文件并切割文本
async function processFile() {
  try {
    const chunks = await splitter.processFile('path/to/your/file.md', {
      chunkSize: 1000,  // 每段最大字符数
      separators: ['\n\n', '\n', '. ', ', ', ' ']  // 分割优先级
    });
    console.log(`切割完成，共 ${chunks.length} 段`);
    console.log(chunks);
  } catch (error) {
    console.error('处理失败:', error);
  }
}

processFile();
```

## API 文档

### TextSplitter 类

#### 构造函数
```javascript
new TextSplitter();
```

#### 方法

##### isSupportedFormat(filePath)
检查文件格式是否支持
- `filePath`: 文件路径
- 返回: 布尔值

##### readFile(filePath)
读取文件内容
- `filePath`: 文件路径
- 返回: Promise<string> 文件内容

##### splitText(text, options)
切割文本
- `text`: 要切割的文本
- `options`: 切割选项
  - `chunkSize`: 每段文本的最大长度，默认 1000
  - `separators`: 切割分隔符数组，默认 ['\n\n', '\n', '. ', ', ', ' ']
- 返回: 字符串数组

##### processFile(filePath, options)
处理文件并切割文本
- `filePath`: 文件路径
- `options`: 切割选项
- 返回: Promise<string[]> 切割后的文本数组

## 项目结构

```
dify-text-splitter/
├── index.js         # 插件主文件
├── example.js       # 使用示例
├── package.json     # 项目配置
└── README.md        # 项目文档
```

## 贡献

欢迎提交 Issues 和 Pull Requests 来改进这个插件。

## 许可证

MIT 许可证

## 后续计划

1. 添加更多文件格式支持（如 PDF、HTML 等）
2. 优化切割算法，提高文本分割的智能性
3. 添加自定义切割规则支持

## 联系

如有问题或建议，请联系 [开发者]。