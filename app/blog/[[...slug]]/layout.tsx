import Link from "next/link";
import React from "react";
import "./style.css";

export default function layout({ children }: { children: React.ReactNode }) {

  return (
    <>
      <header>
        Header Content Slug Link :
        <Link href="/blog/first-post">
          <button>/blog/first-post</button>
        </Link>
        slug Link :
        <Link href="/blog/second-post">
          <button>/blog/second-post</button>
        </Link>
        slug with search :
        <Link href="/blog/third-post?search=test">
          <button> /blog/third-post?search=test</button>
        </Link>
        error boundary on page: 
        <Link href="/blog/fourth-post?page=1">
          <button> /blog/fourth-post?page=1</button>
        </Link>
        <Link href="/blog/fifth-post">
          <button> /blog/fifth-post</button>
        </Link>
        <Link href="/blog/fifth-post?page=1001">
          <button> /blog/fifth-post?page=1001</button>
        </Link>
      </header>
      <div>{children}</div>
    </>
  );
}
