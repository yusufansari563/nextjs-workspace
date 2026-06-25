import React from "react";

export default function layout({ children }: { children: React.ReactNode }) {
  const randomNumber = Math.floor(Math.random() * 2); // Generate a random number between 0 and 1
  if (randomNumber === 1) {
    throw new Error("layout error occurred!"); // Throw an error to test the error boundary
  }
  return <div>{children}</div>;
}
