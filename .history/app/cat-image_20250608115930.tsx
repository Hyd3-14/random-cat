"use client"; // (1) use clientを指定

import { useState } from "react";
import { fetchImage } from "./fetch-image";

type CatImageProps = {
  url: string;
};

// 画像を表示するコンポーネント
export function CatImage({ url }: CatImageProps) {
  const [imageUrl, setImageUrl] = useState(url);
  return (
    <div>
      <img src={url} />
    </div>
  );
}
