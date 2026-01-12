"use client";

import { useEffect } from "react";

export default function ErrorSuppressor() {
  useEffect(() => {
    // MetaMask 등 브라우저 확장 프로그램의 ethereum 속성 오류 억제
    const originalError = console.error;
    console.error = (...args: any[]) => {
      // ethereum 관련 오류는 무시
      if (
        args.some(
          (arg) =>
            typeof arg === "string" &&
            (arg.includes("ethereum") || arg.includes("Cannot set property"))
        )
      ) {
        return;
      }
      originalError.apply(console, args);
    };

    return () => {
      console.error = originalError;
    };
  }, []);

  return null;
}
