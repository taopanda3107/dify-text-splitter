const TextSplitter = require('./index');
const path = require('path');

// 创建文本切割器实例
const splitter = new TextSplitter();

// 示例：处理不同格式的文件
async function processExampleFiles() {
  try {
    // 处理Markdown文件
    const mdFilePath = path.join(__dirname, 'example.md');
    console.log(`处理Markdown文件: ${mdFilePath}`);
    const mdChunks = await splitter.processFile(mdFilePath, {
      chunkSize: 500, // 每段最大500个字符
      separators: ['\n\n', '\n', '. ', ', ', ' '] // 优先按段落分割
    });
    console.log(`Markdown文件切割结果 (${mdChunks.length}段):`);
    mdChunks.forEach((chunk, index) => {
      console.log(`
--- 第 ${index + 1} 段 ---
`);
      console.log(chunk.substring(0, 100) + (chunk.length > 100 ? '...' : ''));
    });

    // 处理DOCX文件
    const docxFilePath = path.join(__dirname, 'example.docx');
    console.log(`
处理DOCX文件: ${docxFilePath}`);
    try {
      const docxChunks = await splitter.processFile(docxFilePath, {
        chunkSize: 500
      });
      console.log(`DOCX文件切割结果 (${docxChunks.length}段):`);
      docxChunks.forEach((chunk, index) => {
        console.log(`
--- 第 ${index + 1} 段 ---
`);
        console.log(chunk.substring(0, 100) + (chunk.length > 100 ? '...' : ''));
      });
    } catch (error) {
      console.log(`DOCX文件处理失败: ${error.message}`);
      console.log('提示: 请确保example.docx文件存在于当前目录');
    }

    // 处理TXT文件
    const txtFilePath = path.join(__dirname, 'example.txt');
    console.log(`
处理TXT文件: ${txtFilePath}`);
    try {
      const txtChunks = await splitter.processFile(txtFilePath, {
        chunkSize: 500
      });
      console.log(`TXT文件切割结果 (${txtChunks.length}段):`);
      txtChunks.forEach((chunk, index) => {
        console.log(`
--- 第 ${index + 1} 段 ---
`);
        console.log(chunk.substring(0, 100) + (chunk.length > 100 ? '...' : ''));
      });
    } catch (error) {
      console.log(`TXT文件处理失败: ${error.message}`);
      console.log('提示: 请确保example.txt文件存在于当前目录');
    }
  } catch (error) {
    console.error('处理文件时出错:', error);
  }
}

// 运行示例
processExampleFiles();