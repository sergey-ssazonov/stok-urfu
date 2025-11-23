"use client";

import React, { FC } from "react";
import type { LoadingOverlayProps } from "./test";

const LoadingOverlay: FC<LoadingOverlayProps> = ({ visible, phrase }) => {
  if (!visible) return null;

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-white/95 text-center">
      <div className="border-t-primary-green h-10 w-10 animate-spin rounded-full border-2 border-slate-300" />
      <p className="text-sm font-medium text-slate-800">{phrase}</p>
      <p className="text-xs text-slate-500">Это может занять несколько секунд...</p>
    </div>
  );
};

export default LoadingOverlay;

