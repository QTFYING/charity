import { S3Client } from "bun";

// 1. 初始化客户端 (自动读取环境变量 AWS_ACCESS_KEY_ID 等)
const s3 = new S3Client({
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  bucket: "my-app-uploads",
  // endpoint: "https://minio.myserver.com" // 也可以连 MinIO / Cloudflare R2
});

// 2. 上传文件 (直接接收 File 对象或 ArrayBuffer)
export const uploadFile = async (filename: string, data: Blob | ArrayBuffer) => {
  // 这里的 s3.file 只是一个引用，尚未上传
  const s3File = s3.file(filename);

  // 执行上传
  const size = await s3File.write(data);
  return { url: s3File.url, size };
};

// 3. 下载/流式读取
export const getFile = async (filename: string) => {
  const s3File = s3.file(filename);

  // 架构师注意：这里返回的是一个 Lazy 的文件引用
  // 可以直接作为 HTTP Response 返回，Bun 会自动处理流
  return s3File;
};
