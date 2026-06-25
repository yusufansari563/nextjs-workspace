import Link from "next/link";
import React from "react";

export default function page() {
  return (
    <div>
      <div>Content Page</div>
      <Link href="/product">Go to Product</Link>
    </div>
  );
}
