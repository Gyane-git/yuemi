import path from "path";
import fs from "fs";

const isProd = process.env.NODE_ENV === "production";
const PROD_UPLOAD_DIR = "/var/www/yuemi/uploads";
const DEV_UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

function resolveUploadBaseDir() {
  if (process.env.UPLOAD_DIR) {
    return process.env.UPLOAD_DIR;
  }

  if (!isProd) {
    return DEV_UPLOAD_DIR;
  }

  return fs.existsSync(PROD_UPLOAD_DIR) ? PROD_UPLOAD_DIR : DEV_UPLOAD_DIR;
}

// 🔥 Auto-switch base dir
export const UPLOAD_BASE_DIR = resolveUploadBaseDir();

export const GET_UPLOAD_BASE_DIR = isProd
  ? process.env.GET_UPLOAD_BASE_DIR || "/var/www/yuemi"
  : process.cwd();

export function getProductImageDir(productCode: string) {
  return path.join(
    UPLOAD_BASE_DIR,
    "products",
    productCode,
    "images"
  );
}

export function urlToFilePath(imageUrl: string) {
  const relativePath = imageUrl
    .replace(/^\/+/, "")
    .replace(/^uploads\//, "");

  return path.join(UPLOAD_BASE_DIR, relativePath);
}

export function getCategoryImageDir() {
  return path.join(UPLOAD_BASE_DIR, "categories");
}

export function getPublicImageUrl(
  productCode: string,
  fileName: string
) {
  return `/uploads/products/${productCode}/images/${fileName}`;
}
