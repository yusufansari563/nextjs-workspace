"use client";

import { useRouter } from "next/navigation";
import { startTransition } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  const reload = () => {
    startTransition(() => {
      router.refresh();
      reset();
    });
  };
  return (
    <div style={{ padding: "20px" }}>
      <h2>Product error handler</h2>
      <p>{error.message}</p>
      <button onClick={reload}>Try again</button>
    </div>
  );
}
