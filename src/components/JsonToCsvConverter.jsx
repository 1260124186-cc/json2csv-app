/**
 * 将值转换为 CSV 格式的字符串
 * @param {any} value - 要转换的值
 * @returns {string} CSV 格式的字符串
 */
const escapeCsvValue = (value) => {
  // 处理 null 和 undefined
  if (value === null || value === undefined) {
    return '';
  }

  // 处理对象和数组：序列化为 JSON 字符串
  if (typeof value === 'object') {
    value = JSON.stringify(value);
  }

  // 转换为字符串
  const stringValue = String(value);

  // 如果包含逗号、引号、换行符或回车符，需要转义
  if (stringValue.includes(',') ||
      stringValue.includes('"') ||
      stringValue.includes('\n') ||
      stringValue.includes('\r')) {
    // 将双引号转义为两个双引号，然后用双引号包裹整个值
    return `"${stringValue.replace(/"/g, '""')}"`;
  }

  return stringValue;
};

/**
 * 将 JSON 数据转换为 CSV 格式
 * @param {Array|Object} json - JSON 数据（数组或单个对象）
 * @returns {string} CSV 格式的字符串
 */
export const jsonToCsv = (json) => {
  // 处理单个对象：转换为数组
  let dataArray;
  if (Array.isArray(json)) {
    dataArray = json;
  } else if (typeof json === 'object' && json !== null) {
    dataArray = [json];
  } else {
    throw new Error('JSON must be an array or an object');
  }

  // 处理空数组
  if (dataArray.length === 0) {
    return '';
  }

  // 收集所有可能的表头（处理不同对象可能有不同字段的情况）
  const headers = Array.from(
    new Set(dataArray.flatMap(item => {
      if (typeof item !== 'object' || item === null) {
        throw new Error('Each item in the array must be an object');
      }
      return Object.keys(item);
    }))
  );

  // 如果没有表头，返回空字符串
  if (headers.length === 0) {
    return '';
  }

  // 构建 CSV 内容
  const csvRows = [
    // 表头行
    headers.map(header => escapeCsvValue(header)).join(','),
    // 数据行
    ...dataArray.map(item => {
      return headers.map(header => {
        const value = item[header];
        return escapeCsvValue(value);
      }).join(',');
    })
  ];

  return csvRows.join('\n');
};
