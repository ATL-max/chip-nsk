import { cn } from "../utils/cn";
import { LOGO_BOTTOM, LOGO_MOTTO, LOGO_TOP } from "./logoPaths";

/* Геометрия перерисована в вектор по фирменному логотипу (поле 734×734) */
export const GEAR =
  "M323 75H410L423 123C452 131 472 139 498 155L545 132L603 190L580 237C595 262 603 283 608 310L660 328V408L608 422C602 452 592 475 578 497L601 545L543 603L500 579C475 594 452 602 423 610L406 659H325L311 611C282 604 261 594 236 578L188 601L130 544L156 498C141 473 131 450 124 424L74 407V325L123 312C130 283 140 262 155 237L132 188L189 130L233 156C259 140 281 132 309 125Z";

export const BULL =
  "M264 360C263 352 265 345 266 338L268 305C268 291 274 281 286 278C292 276 297 279 305 280C322 282 340 284 352 283C368 282 386 280 402 278C410 274 420 271 430 272C436 273 440 277 445 277C449 275 454 274 457 277C460 282 466 284 468 291C470 298 476 305 479 311C480 315 476 317 470 319C465 320 460 316 454 319C449 322 444 318 441 320C434 324 432 330 431 335C428 346 420 352 411 357L409 372L410 391L412 397H400L397 392L399 383L394 366L392 372L394 383L397 397H382L381 392L385 383L383 364V350C378 346 370 346 362 350L343 356L342 360C339 361 337 357 333 355C325 352 315 348 308 342C306 350 304 358 304 367C304 378 310 386 316 393L319 398H303L301 391C298 384 293 375 288 361C284 370 279 381 280 387L284 398H269L267 394L268 385C266 378 269 368 270 358C272 350 275 343 275 342C274 338 271 330 271 329C270 336 270 345 268 352C269 358 268 362 266 363C265 363 264 362 264 360Z";

const GROUND = "M248 403Q371 378 494 401L493 408Q371 388 250 410Z";

function BurgerIcon({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <path d="M-42 357C-42 323 42 323 42 357Z" />
      <rect x="-42" y="362" width="84" height="10" rx="5" />
      <path d="M-42 377H42C42 388 36 391 28 391H-28C-36 391 -42 388 -42 377Z" />
    </g>
  );
}

/** Полный фирменный логотип: шестерня, бык, «Мы верим в мясо» */
export function BrandLogo({
  className,
  title = "Фабрика Бургеров — мы верим в мясо",
}: {
  className?: string;
  title?: string;
}) {
  return (
    <svg viewBox="64 65 606 604" className={cn("block", className)} role="img" aria-label={title}>
      <path d={GEAR} fill="#1e1e1e" stroke="#fff" strokeWidth="8" strokeLinejoin="miter" />
      <circle cx="368.5" cy="366" r="149" fill="none" stroke="#fff" strokeWidth="8" />
      <g fill="#fff">
        <path d={BULL} />
        <path d={GROUND} />
        <path d={LOGO_TOP} />
        <path d={LOGO_BOTTOM} />
        <path d={LOGO_MOTTO} />
        <BurgerIcon x={143.5} />
        <BurgerIcon x={590.5} />
      </g>
    </svg>
  );
}

/** Силуэт быка — фирменный знак, цвет берётся из currentColor */
export function Bull({ className }: { className?: string }) {
  return (
    <svg viewBox="262 268 220 132" className={cn("block shrink-0", className)} fill="currentColor" aria-hidden="true">
      <path d={BULL} />
    </svg>
  );
}
