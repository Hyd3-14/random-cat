"use client";

import { useState } from "react";
import { fetchImage } from "./fetch-image";

type CatImageProps = {
  url: string;
};

// 画像を表示するコンポーネント
export function CatImage({ url }: CatImageProps) {
  return (
    <div>
      <img src={url} />
    </div>
  );
}
