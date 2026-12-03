import { existsSync } from "node:fs";
import path from "node:path";
import Portfolio from "../components/Portfolio";

export default function Home() {
  const hasProfileImage = existsSync(
    path.join(process.cwd(), "public", "profile.jpg"),
  );
  return <Portfolio hasProfileImage={hasProfileImage} />;
}
