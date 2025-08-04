const fs = require('fs');
const path = require('path');
const marked = require('marked');
const { Document } = require('docx');

/**
 * 文本切割插件主类
 */
class TextSplitter {
  constructor() {
    this.supportedFormats = ['.md', '.docx', '.txt'];
  }

  /**
   * 检查文件格式是否支持
   * @param {string} filePath - 文件路径
   * @returns {boolean} 是否支持
   */
  isSupportedFormat(filePath) {
    const ext = path.extname(filePath).toLowerCase();
    return this.supportedFormats.includes(ext);
  }

  /**
   * 读取文件内容
   * @param {string} filePath - 文件路径
   * @returns {Promise<string>} 文件内容
   */
  async readFile(filePath) {
    if (!this.isSupportedFormat(filePath)) {
      throw new Error(`不支持的文件格式: ${path.extname(filePath)}`);
    }

    const ext = path.extname(filePath).toLowerCase();

    switch (ext) {
      case '.md':
        return this.readMarkdownFile(filePath);
      case '.docx':
        return this.readDocxFile(filePath);
      case '.txt':
        return this.readTxtFile(filePath);
      default:
        throw new Error(`不支持的文件格式: ${ext}`);
    }
  }

  /**
   * 读取Markdown文件
   * @param {string} filePath - 文件路径
   * @returns {Promise<string>} 文件内容
   */
  readMarkdownFile(filePath) {
    return new Promise((resolve, reject) => {
      fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
          reject(err);
          return;
        }
        resolve(data);
      });
    });
  }

  /**
   * 读取DOCX文件
   * @param {string} filePath - 文件路径
   * @returns {Promise<string>} 文件内容
   */
  async readDocxFile(filePath) {
    try {
      const fileBuffer = fs.readFileSync(filePath);
      const doc = new Document(fileBuffer);
      const text = doc.getBody().getText();
      return text;
    } catch (error) {
      throw new Error(`读取DOCX文件失败: ${error.message}`);
    }
  }

  /**
   * 读取TXT文件
   * @param {string} filePath - 文件路径
   * @returns {Promise<string>} 文件内容
   */
  readTxtFile(filePath) {
    return new Promise((resolve, reject) => {
      fs.readFile(filePath, 'utf8', (err, data) => {
        if (err) {
          reject(err);
          return;
        }
        resolve(data);
      });
    });
  }

  /**
   * 切割文本
   * @param {string} text - 要切割的文本
   * @param {object} options - 切割选项
   * @param {number} options.chunkSize - 每段文本的最大长度
   * @param {string[]} options.separators - 切割分隔符
   * @returns {string[]} 切割后的文本数组
   */
  splitText(text, options = {}) {
    const { chunkSize = 1000, separators = ['\n\n', '\n', '. ', ', ', ' '] } = options;

    const chunks = [];
    let currentChunk = '';

    // 简单的贪婪切割算法
    while (text.length > 0) {
      // 尝试找到最佳分隔点
      let splitIndex = -1;

      for (const separator of separators) {
        const index = text.lastIndexOf(separator, chunkSize);
        if (index !== -1) {
          splitIndex = index + separator.length;
          break;
        }
      }

      // 如果没有找到合适的分隔符，就直接按chunkSize切割
      if (splitIndex === -1 || splitIndex > chunkSize) {
        splitIndex = Math.min(chunkSize, text.length);
      }

      currentChunk = text.substring(0, splitIndex);
      chunks.push(currentChunk);
      text = text.substring(splitIndex);
    }

    return chunks;
  }

  /**
   * 处理文件并切割文本
   * @param {string} filePath - 文件路径
   * @param {object} options - 切割选项
   * @returns {Promise<string[]>} 切割后的文本数组
   */
  async processFile(filePath, options = {}) {
    try {
      const text = await this.readFile(filePath);
      return this.splitText(text, options);
    } catch (error) {
      throw new Error(`处理文件失败: ${error.message}`);
    }
  }
}

// 导出插件
module.exports = TextSplitter;