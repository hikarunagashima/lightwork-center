import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// サイト作り直しのため全ページを閉鎖中（2026-12-29 光さん指示）。
// 再公開するときは、このファイルを閉鎖前のコミット 25637d1 の内容に戻す。
const CLOSED_PAGE = `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>準備中</title>
<style>
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; background: #f7f4ee; color: #2b2925; font-family: "Hiragino Mincho ProN", "Yu Mincho", serif; }
  p { margin: 0; padding: 2rem; line-height: 2; letter-spacing: 0.08em; text-align: center; }
</style>
</head>
<body><main><p>ただいま、サイトを作り直しています。</p></main></body>
</html>`;

// トップは再公開するので 503（一時休止）。旧ページは戻さないので 410（廃止）で検索結果から外す。
export function middleware(request: NextRequest): NextResponse {
  const status = request.nextUrl.pathname === "/" ? 503 : 410;
  return new NextResponse(CLOSED_PAGE, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex",
    },
  });
}

// Google Search Console の所有権確認ファイルだけは通す（再公開後も使うため）。
export const config = {
  matcher: ["/((?!google1b2b2836b4034c7f\\.html$).*)"],
};
