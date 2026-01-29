import { beforeAll, describe, expect, spyOn, test } from "bun:test";

// 1. 模拟业务逻辑
const database = {
  save: (val: number) => {
    console.log("Saving to DB...", val);
    return true;
  }
};

const add = (a: number, b: number) => {
  const result = a + b;
  database.save(result);
  return result;
};

describe("Calculator Logic", () => {
  // 2. 生命周期钩子
  beforeAll(() => {
    console.log("Starting tests...");
  });

  test("should add two numbers correctly", () => {
    expect(add(2, 3)).toBe(5);
  });

  // 3. Mock 与 Spy (架构师重点)
  // 测试副作用（Side Effects）时必用
  test("should call database save", () => {
    // 监听 database.save 方法
    const saveSpy = spyOn(database, "save");

    add(10, 20);

    // 断言该方法被调用过
    expect(saveSpy).toHaveBeenCalled();
    // 断言调用的参数
    expect(saveSpy).toHaveBeenCalledWith(30);

    // 清理 Spy
    saveSpy.mockRestore();
  });
});