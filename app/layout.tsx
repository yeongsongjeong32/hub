import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "모아 | 나만의 링크 허브",
  description: "자주 찾는 공식 콘텐츠 서비스를 한곳에 모아보세요.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ko"><body>{children}</body></html>;
}
