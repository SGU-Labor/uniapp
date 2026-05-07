/**
 * 根据 DWMC 字段判断部门类型
 * @param {Object} record - 包含 DWMC 字段的记录对象
 * @returns {number} 返回类型编号：0-学生工作部，1-总务后勤部，2-学院
 */
function getDepartmentType(record) {
  if (!record || !record.DWMC) {
    return -1; // 无效数据返回-1
  }

  const dwmc = record.DWMC;

  if (dwmc.includes("学生工作部")) {
    return 0;
  } else if (dwmc.includes("总务后勤部")) {
    return 1;
  } else if (dwmc.includes("学院")) {
    return 2;
  }

  return -1; // 未匹配到任何类型返回-1
}

module.exports = {
  getDepartmentType,
};
