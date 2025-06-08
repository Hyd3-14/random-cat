import { connection } from "next/server";
import { fetchImage } from "./fetch-image";

export default async function Home() {
  //           ^^^^^(1) asyncキーワードを追加
  // (2) ビルド時にfetchImageの結果が固定されないようにする
  await connection();
  const image = await fetchImage();
  console.log("Home: 画像情報を取得しました", image);
  return <div>猫画像予定地</div>;
}
