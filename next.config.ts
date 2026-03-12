import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
    // @ts-ignore: 型定義エラーが出る場合は無視してOK
    turbopack: {
        // 現在のディレクトリ（my-todo-app）を絶対パスで指定
        root: path.resolve(__dirname),
    },
};

export default nextConfig;
