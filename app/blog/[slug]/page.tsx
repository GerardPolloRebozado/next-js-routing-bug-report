import Image from "next/image";
import { ViewTransition as ViewTransition } from "react";
import type { Metadata } from "next";

export default async function BlogPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;



  return (
    <p>This is a HTML blog post. Slug: {slug}</p>
  );
}
