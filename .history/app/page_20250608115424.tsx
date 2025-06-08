import { CatImage } from "./cat-image";
import { fetchImage } from "./fetch-image";

export default async function Home() {
  const image = await fetchImage();
  return <div>猫画像予定地</div>;
}
