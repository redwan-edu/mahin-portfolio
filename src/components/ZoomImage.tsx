"use client";

import Image from "next/image";
import { useRef } from "react";

/** A framed certificate image that opens full size in a dialog. */
export default function ZoomImage({ src, alt, width, height, label }: { src: string; alt: string; width: number; height: number; label: string }) {
  const dlg = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button type="button" className="frame" onClick={() => dlg.current?.showModal()} aria-label={`View ${label} full size`}>
        <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 900px) 92vw, 46vw" />
        <span className="zoom-chip" aria-hidden="true">View full size</span>
      </button>
      <dialog ref={dlg} className="lightbox" onClick={(e) => e.target === dlg.current && dlg.current?.close()} aria-label={label}>
        <Image src={src} alt={alt} width={width} height={height} sizes="92vw" />
        <button type="button" className="lb-close" onClick={() => dlg.current?.close()}>Close</button>
      </dialog>
    </>
  );
}
