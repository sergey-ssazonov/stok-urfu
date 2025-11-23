"use client";

import React, { FC, useEffect, useState } from "react";
import Image from "next/image";

const treeImages = [
  "/tree/1.png",
  "/tree/2.png",
  "/tree/3.png",
  "/tree/4.png",
  "/tree/5.png",
  "/tree/6.png",
  "/tree/7.png",
  "/tree/8.png",
  "/tree/9.png",
  "/tree/10.png",
  "/tree/11.png",
  "/tree/12.png",
  "/tree/13.png",
];

const SLIDE_INTERVAL_MS = 1000;

const Tree: FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (treeImages.length === 0) return;

    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % treeImages.length);
    }, SLIDE_INTERVAL_MS);

    return () => clearInterval(id);
  }, []);

  const currentSrc = treeImages[index] ?? treeImages[0];

  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-200  shadow-sm">
      <div className="relative h-64 w-full sm:h-80 md:h-96">
        <Image src={currentSrc} alt="Tree roadmap" fill className="object-contain" priority />
      </div>
    </div>
  );
};

export default Tree;

