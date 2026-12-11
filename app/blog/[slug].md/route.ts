import { NextRequest } from "next/server";

export async function GET(request: NextRequest, { params }: { params: Promise<{ slug?: string }> }) {
  const { slug } = await params;


  return new Response(
    `This is a markdown blog post, slug: ${slug}`, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "X-Robots-Tag": "noindex",
    },
  });
}
