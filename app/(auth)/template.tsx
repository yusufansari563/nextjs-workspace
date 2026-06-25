"use client";
import React, { useState } from "react";
import "./authgroup.css";

export default function Layout({ children } : {children: React.ReactNode}) {
  const [isGuest, setIsGuest] = useState(false);
  return (
    <>
      <header> auth header</header>
      {isGuest && <div id="user">User is Guest</div>}
      <button  type="button" onClick={()=> setIsGuest(true)}>
        Click to Guest Login
      </button>
      <div>{children}</div>
      <footer> auth footer</footer>
    </>
  );
}
