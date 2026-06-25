import React from "react";

export default function Layout({ children, aside, content, footer }:{
    children: React.ReactNode;
    aside: React.ReactNode;
    content: React.ReactNode;
    footer: React.ReactNode;
}) {
  return <div>
    <h1>Product Layout</h1>
    <div style={{ marginTop: "20px" }}>
          {children}
        </div>
    <div style={{ display: "flex", gap: "20px" }}>
      <div style={{ flex: 1, border: "1px solid black", padding: "10px" }}>
        {aside}
      </div>
      <div style={{ flex: 2, border: "1px solid black", padding: "10px" }}>
        {content}
        
      </div>
    </div>
    <div style={{ border: "1px solid black", padding: "10px", marginTop: "20px" }}>
      {footer}
    </div>
  </div>;
}
