import type { CSSProperties } from "react";

/** Posição na cascata: cada item espera (i × passo) antes de entrar. */
export const ri = (i: number): CSSProperties => ({ ["--i" as string]: i });
