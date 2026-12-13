import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";

import { elements, families, IPT_VERSION, products, type Element, type Product } from "@/data/ipt";
import {
  BUILD_STORAGE_KEY,
  buildBrief,
  compareGenomes,
  familyCounts,
  guessChoices,
  shuffle,
  starterElementIds,
  starters,
} from "@/lib/genome";
import { cn } from "@/lib/utils";

import { Reveal, SectionHeading, SITE, TextLink } from "./primitives";

const MODES = [
  ["discover", "کشف"],
  ["compare", "مقایسه"],
  ["guess", "حدس بزن"],
  ["build", "بساز"],
] as const;
type Mode = (typeof MODES)[number][0];

const MODE_CONTEXT: Record<Mode, string> = {
  discover: "عناصر سازنده یک محصول دیجیتال را مشاهده کنید و با ساختار بنیادی آن آشنا شوید.",
  compare: "دو محصول را از منظر قابلیت‌های مشترک و متمایز بررسی کنید.",
  guess: "از روی ترکیب عناصر، تلاش کنید محصول موردنظر را شناسایی کنید.",
  build: "قابلیت‌های مختلف را کنار یکدیگر قرار دهید و ترکیب اولیه یک محصول تازه را تصور کنید.",
};

const familyById = new Map(families.map((f) => [f.id, f]));
const usableProducts = products.filter((p) => p.usable);
const productById = new Map(products.map((p) => [p.id, p]));
// Rows 8 and 9 are the extension block, set apart from the main table by a spacer row.
const gridRow = (row: number) => (row > 7 ? row + 1 : row);

type TileState = "idle" | "primary" | "secondary" | "common" | "selected";

function FamilyBars({ ids }: { ids: string[] }) {
  const rows = familyCounts(ids);
  if (!rows.length) return <p className="text-sm text-muted-foreground">هنوز داده‌ای برای خلاصه خانواده وجود ندارد.</p>;
  return (
    <div className="grid gap-1.5">
      {rows.map(({ family, count }) => (
        <div key={family} className="grid grid-cols-[minmax(0,7.5rem)_1fr_auto] items-center gap-2 text-xs">
          <span className="truncate text-muted-foreground">{familyById.get(family)?.nameFa ?? family}</span>
          <span className="h-1.5 overflow-hidden rounded-full bg-foreground/10">
            <i
              className="block h-full rounded-full transition-[width] duration-700"
              style={{ width: `${(count / ids.length) * 100}%`, background: familyById.get(family)?.color }}
            />
          </span>
          <b dir="ltr">{count}</b>
        </div>
      ))}
    </div>
  );
}

function GenomeStrip({ ids, second }: { ids: string[]; second?: string[] }) {
  const on = new Set(ids);
  const other = new Set(second ?? []);
  return (
    <div className="genome-strip my-4" aria-hidden="true">
      {elements.map((e) => (
        <i
          key={e.id}
          data-on={on.has(e.id) ? "true" : other.has(e.id) ? "second" : "false"}
          style={{ "--fam": familyById.get(e.family)?.color } as CSSProperties}
        />
      ))}
    </div>
  );
}

export function PeriodicLab() {
  const [mode, setMode] = useState<Mode>("discover");
  const [firstId, setFirstId] = useState("instagram");
  const [secondId, setSecondId] = useState("telegram");
  const [group, setGroup] = useState<Product["type"]>("external");
  const [inspectedId, setInspectedId] = useState<string | null>(null);
  const [buildIds, setBuildIds] = useState<string[]>([]);
  const [guessPool, setGuessPool] = useState<Product[]>(usableProducts);
  const [guessIndex, setGuessIndex] = useState(0);
  const [choices, setChoices] = useState<Product[]>(usableProducts.slice(0, 5));
  const [guessChoiceId, setGuessChoiceId] = useState(usableProducts[0]?.id ?? "");
  const [guessResult, setGuessResult] = useState("");
  const [view, setView] = useState<"table" | "list">("table");
  const [filter, setFilter] = useState("");
  const boardRef = useRef<HTMLDivElement>(null);

  // Saved combination and the shuffled quiz order exist only in the browser.
  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(BUILD_STORAGE_KEY) ?? "[]");
      if (Array.isArray(saved)) setBuildIds(saved.filter((x): x is string => typeof x === "string"));
    } catch {
      /* nothing saved */
    }
    const pool = shuffle(usableProducts);
    setGuessPool(pool);
    const firstAnswer = pool[0];
    if (firstAnswer) {
      const opts = guessChoices(pool, firstAnswer.id);
      setChoices(opts);
      setGuessChoiceId(opts[0]?.id ?? "");
    }
  }, []);

  const saveBuild = (ids: string[]) => {
    setBuildIds(ids);
    try {
      localStorage.setItem(BUILD_STORAGE_KEY, JSON.stringify(ids));
    } catch {
      /* storage unavailable */
    }
  };

  const first = productById.get(firstId) ?? products[0];
  const second = productById.get(secondId) ?? products[1];
  const guessProduct = guessPool.length ? guessPool[guessIndex % guessPool.length] : undefined;
  const canCompare = Boolean(first?.usable && second?.usable);
  const comparison = useMemo(
    () => compareGenomes(first?.elementIds ?? [], second?.elementIds ?? []),
    [first, second],
  );

  const activeIds =
    mode === "build" ? buildIds : mode === "guess" ? (guessProduct?.elementIds ?? []) : (first?.elementIds ?? []);

  const stateOf = (id: string): TileState => {
    if (mode === "compare") {
      if (!canCompare) return "idle";
      if (comparison.common.includes(id)) return "common";
      if (comparison.onlyFirst.includes(id)) return "primary";
      if (comparison.onlySecond.includes(id)) return "secondary";
      return "idle";
    }
    if (mode === "build") return buildIds.includes(id) ? "selected" : "idle";
    if (mode === "guess") return guessProduct?.elementIds.includes(id) ? "selected" : "idle";
    return first?.usable && first.elementIds.includes(id) ? "primary" : "idle";
  };

  const selectProduct = (id: string) => {
    setFirstId(id);
    if (id === secondId) setSecondId(usableProducts.find((p) => p.id !== id)?.id ?? id);
    if (mode === "guess" || mode === "build") setMode("discover");
  };

  const selectElement = (id: string) => {
    setInspectedId(id);
    if (mode === "build") saveBuild(buildIds.includes(id) ? buildIds.filter((x) => x !== id) : [...buildIds, id]);
  };

  const nextGuess = () => {
    if (!guessPool.length) return;
    const next = (guessIndex + 1) % guessPool.length;
    const answer = guessPool[next];
    setGuessIndex(next);
    setGuessResult("");
    if (answer) {
      const opts = guessChoices(guessPool, answer.id);
      setChoices(opts);
      setGuessChoiceId(opts[0]?.id ?? "");
    }
  };

  const exportBuild = () => {
    const blob = new Blob([JSON.stringify(buildBrief(buildIds, IPT_VERSION), null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "dnacomm-product-brief.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const inspected = elements.find((e) => e.id === inspectedId);
  const query = filter.trim().toLocaleLowerCase("fa");
  const listed = elements.filter(
    (e) => !query || `${e.symbol} ${e.nameFa} ${e.nameEn} ${e.id}`.toLocaleLowerCase("fa").includes(query),
  );

  // Inspector copy follows the live site for each mode.
  let title = first?.nameFa ?? "";
  let description = first?.description ?? "";
  let note = "";
  let count = first?.usable ? first.elementIds.length : 0;
  let countLabel = first?.usable ? "عنصر در نگاشت فعلی" : "نگاشت در انتظار داده";
  if (mode === "compare") {
    title = `${first?.nameFa ?? ""} × ${second?.nameFa ?? ""}`;
    description = canCompare ? "خلاصه اشتراک و تفاوت دو نگاشت." : "مقایسه فقط با نگاشت معتبر فعال است.";
    count = canCompare ? comparison.common.length : 0;
    countLabel = "عنصر مشترک";
  } else if (mode === "build") {
    title = "ژنوم محلی شما";
    description = "انتخاب‌ها فقط در همین مرورگر ذخیره می‌شوند.";
    count = buildIds.length;
    countLabel = "عنصر انتخاب‌شده";
  } else if (mode === "guess") {
    title = "ترکیب ناشناس";
    description = "بر پایه نگاشت مستند محصولات جهانی.";
    count = guessProduct?.elementIds.length ?? 0;
    countLabel = "عنصر در ترکیب ناشناس";
  } else if (first?.usable) {
    note = "نگاشت فعلی پیشنهادی است و ممکن است بازبینی شود.";
  } else {
    note = "نگاشت هنوز تکمیل نشده؛ اثر انگشت ساختگی نمایش داده نمی‌شود.";
  }
  const showFingerprint =
    mode === "build" || mode === "guess" || (mode === "compare" && canCompare) || (mode === "discover" && first?.usable);

  const chip =
    "rounded-full border border-border px-3.5 py-1.5 text-sm transition-all duration-300 hover:border-primary-glow aria-pressed:border-primary-glow aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:shadow-[var(--shadow-glow)]";
  const button =
    "rounded-lg border border-border bg-card/60 px-3.5 py-2 text-sm font-semibold transition-colors hover:border-primary-glow";

  return (
    <section id="periodic-table" className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          kicker="INTERNET PERIODIC TABLE"
          title="جهان دیجیتال از چه ساخته شده است؟"
          lead="محصولاتی با ظاهر و مأموریت متفاوت، از ترکیب قابلیت‌های بنیادی مشترکی ساخته می‌شوند."
          action={<TextLink href={`${SITE}/discovery`}>آزمایشگاه کامل ←</TextLink>}
        />

        <Reveal className="glass rounded-3xl p-4 shadow-[var(--shadow-deep)] sm:p-6">
          {/* toolbar */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <div role="group" aria-label="حالت تجربه" className="flex rounded-xl border border-border bg-background/60 p-1">
              {MODES.map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={mode === id}
                  onClick={() => setMode(id)}
                  className="rounded-lg px-3.5 py-2 text-sm font-bold text-muted-foreground transition-all duration-300 aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-pressed:shadow-[var(--shadow-glow)] sm:px-5"
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="min-w-0 flex-1 basis-64 text-sm leading-7 text-muted-foreground">{MODE_CONTEXT[mode]}</p>
            {mode === "compare" ? (
              <label className="flex items-center gap-2 text-sm">
                مقایسه با
                <select
                  value={secondId}
                  onChange={(e) => setSecondId(e.target.value)}
                  className="rounded-lg border border-input bg-background px-3 py-2 text-sm"
                >
                  {usableProducts.map((p) => (
                    <option key={p.id} value={p.id} disabled={p.id === firstId}>
                      {p.nameFa}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
            {mode === "build" ? (
              <button type="button" className={button} onClick={() => saveBuild([])}>
                پاک کردن ترکیب
              </button>
            ) : null}
          </div>

          {/* product bar */}
          <div aria-label="انتخاب محصول" className="mt-5 grid gap-3 border-t border-border pt-5">
            <div role="group" aria-label="گروه محصولات" className="flex gap-2">
              {(
                [
                  ["external", "جهان دیجیتال"],
                  ["internal", "جهان DNAcomm"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={group === id}
                  onClick={() => setGroup(id)}
                  className="border-b-2 border-transparent px-1 pb-1 text-sm font-bold text-muted-foreground transition-colors aria-pressed:border-primary-glow aria-pressed:text-foreground"
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {products
                .filter((p) => p.type === group)
                .map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    title={p.nameFa}
                    aria-pressed={p.id === firstId}
                    onClick={() => selectProduct(p.id)}
                    className={chip}
                  >
                    {p.nameFa}
                  </button>
                ))}
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_19rem]">
            {/* table / list */}
            <div className="min-w-0">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <div role="group" aria-label="شیوه نمایش عناصر" className="flex rounded-lg border border-border p-0.5 text-sm">
                  {(
                    [
                      ["table", "جدول"],
                      ["list", "فهرست"],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={view === id}
                      onClick={() => setView(id)}
                      className="rounded-md px-3 py-1 text-muted-foreground aria-pressed:bg-accent aria-pressed:text-foreground"
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                  {mode === "compare" ? (
                    <>
                      <span className="flex items-center gap-1.5"><i className="size-3 rounded-sm bg-[oklch(0.72_0.13_190)]" />مشترک</span>
                      <span className="flex items-center gap-1.5"><i className="size-3 rounded-sm bg-primary" />فقط {first?.nameFa}</span>
                      <span className="flex items-center gap-1.5"><i className="size-3 rounded-sm bg-cream" />فقط {second?.nameFa}</span>
                    </>
                  ) : (
                    <>
                      <span className="flex items-center gap-1.5">
                        <i className="size-3 rounded-sm bg-primary" />
                        {mode === "discover" ? "در شناسنامه فعلی" : "انتخاب‌شده"}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <i className="size-3 rounded-sm border border-foreground/40" />
                        خارج از انتخاب؛ نه الزاماً فاقد قابلیت
                      </span>
                    </>
                  )}
                </div>
              </div>

              {view === "table" ? (
                <>
                  <div
                    className="overflow-x-auto pb-3 lg:overflow-visible"
                    tabIndex={0}
                    aria-label="جدول تناوبی اینترنت؛ برای مشاهده همه ستون‌ها به طرفین پیمایش کنید"
                  >
                    <div
                      className="ipt-stage"
                      onPointerMove={(e) => {
                        const el = boardRef.current;
                        if (!el || e.pointerType !== "mouse") return;
                        const r = e.currentTarget.getBoundingClientRect();
                        el.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 10}deg`);
                        el.style.setProperty("--rx", `${(0.5 - (e.clientY - r.top) / r.height) * 8}deg`);
                      }}
                      onPointerLeave={() => {
                        boardRef.current?.style.setProperty("--ry", "0deg");
                        boardRef.current?.style.setProperty("--rx", "0deg");
                      }}
                    >
                      <div ref={boardRef} className="ipt-board" role="grid" aria-label="۱۰۲ عنصر اینترنت" dir="ltr">
                        <div
                          aria-hidden="true"
                          className="flex flex-col items-center justify-center text-center"
                          style={{ gridRow: "1 / 4", gridColumn: "3 / 13" }}
                        >
                          <strong className="text-lg font-extrabold tracking-wide sm:text-2xl">Internet Periodic Table</strong>
                          <span className="mt-1 text-xs tracking-[0.2em] text-muted-foreground">102 ELEMENTS / RESEARCH DRAFT</span>
                        </div>
                        <div aria-hidden="true" style={{ gridRow: 8, gridColumn: "1 / -1", height: "0.75rem" }} />
                        {elements.map((e: Element) => {
                          const state = stateOf(e.id);
                          return (
                            <button
                              key={e.id}
                              type="button"
                              role="gridcell"
                              className="el-tile"
                              data-state={state}
                              data-inspected={inspectedId === e.id}
                              aria-pressed={state !== "idle"}
                              aria-label={`${e.nameFa}، ${e.nameEn}، ${e.id}`}
                              onClick={() => selectElement(e.id)}
                              style={
                                {
                                  gridRow: gridRow(e.row),
                                  gridColumn: e.col,
                                  "--fam": familyById.get(e.family)?.color,
                                  "--i": e.col + e.row,
                                } as CSSProperties
                              }
                            >
                              <span className="el-num" aria-hidden="true">{e.id.slice(4)}</span>
                              {state !== "idle" ? <span className="el-check" aria-hidden="true">✓</span> : null}
                              <strong className="el-sym">{e.symbol}</strong>
                              <small className="el-name" dir="rtl">{e.shortFa}</small>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground lg:hidden">
                    در موبایل میان نمای جدول و فهرست جابه‌جا شوید. کشیدن افقی فقط جدول را جابه‌جا می‌کند.
                  </p>
                </>
              ) : (
                <div>
                  <label className="grid gap-1.5 text-sm">
                    جست‌وجوی عنصر
                    <input
                      type="search"
                      value={filter}
                      onChange={(e) => setFilter(e.target.value)}
                      className="rounded-lg border border-input bg-background px-3 py-2"
                    />
                  </label>
                  <ul className="mt-3 grid max-h-[28rem] gap-1.5 overflow-y-auto pe-1 sm:grid-cols-2 xl:grid-cols-3">
                    {listed.map((e) => {
                      const state = stateOf(e.id);
                      return (
                        <li key={e.id}>
                          <button
                            type="button"
                            aria-pressed={state !== "idle"}
                            onClick={() => selectElement(e.id)}
                            className={cn(
                              "grid w-full grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-2 rounded-lg border border-border px-2.5 py-2 text-start text-sm transition-colors hover:border-primary-glow",
                              state !== "idle" && "border-primary-glow bg-primary/25",
                              inspectedId === e.id && "ring-2 ring-cream",
                            )}
                          >
                            <strong dir="ltr" className="text-base">{e.symbol}</strong>
                            <span className="truncate">{e.nameFa}</span>
                            <span dir="ltr" className="text-[0.65rem] text-muted-foreground">{e.id}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>

            {/* inspector */}
            <aside className="rounded-2xl border border-border bg-background/60 p-5" aria-live="polite">
              <span className="text-xs font-bold text-primary-glow">
                {mode === "build" ? "ترکیب محلی" : mode === "guess" ? "حدس بزن" : "ژنتیک دیجیتال محصول"}
              </span>
              <h3 className="mt-1 text-xl font-extrabold">{title}</h3>
              {description ? <p className="mt-2 text-sm leading-7 text-muted-foreground">{description}</p> : null}
              {note ? <p className="mt-2 text-xs leading-6 text-muted-foreground">{note}</p> : null}
              <div className="mt-4 flex items-baseline gap-2">
                <span key={`${mode}-${count}`} className="fade-up text-5xl font-black text-gradient" dir="ltr">{count}</span>
                <span className="text-sm text-muted-foreground">{countLabel}</span>
              </div>
              {showFingerprint ? (
                <GenomeStrip
                  ids={mode === "compare" ? (first?.elementIds ?? []) : activeIds}
                  {...(mode === "compare" && second ? { second: second.elementIds } : {})}
                />
              ) : (
                <p className="my-3 text-xs text-muted-foreground">اثر انگشت دیجیتال پس از تکمیل نگاشت نمایش داده می‌شود.</p>
              )}

              {mode === "discover" && first ? (
                <a
                  href={first.type === "internal" ? `${SITE}/apps/${first.id}` : `${SITE}/discovery?product=${first.id}`}
                  className={cn(button, "mb-4 block text-center")}
                >
                  {first.type === "internal" ? "جزئیات محصول و ژنوم ←" : "ادامه کشف در جدول ←"}
                </a>
              ) : null}

              {mode === "compare" ? (
                canCompare ? (
                  <div className="grid gap-4">
                    {(
                      [
                        ["مشترک", comparison.common],
                        [first?.nameFa ?? "", first?.elementIds ?? []],
                        [second?.nameFa ?? "", second?.elementIds ?? []],
                      ] as const
                    ).map(([label, ids]) => (
                      <section key={label}>
                        <div className="mb-1.5 flex items-baseline justify-between gap-2 text-sm">
                          <strong>{label}</strong>
                          <span className="text-xs text-muted-foreground">
                            {ids.length} عنصر / {familyCounts([...ids]).length} خانواده
                          </span>
                        </div>
                        <FamilyBars ids={[...ids]} />
                      </section>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">برای مقایسه، دو محصول با نگاشت معتبر انتخاب کنید.</p>
                )
              ) : (
                <details className="rounded-lg border border-border p-3">
                  <summary className="text-sm font-bold">ترکیب خانواده‌ها</summary>
                  <div className="mt-3">
                    <FamilyBars ids={showFingerprint ? activeIds : []} />
                  </div>
                </details>
              )}

              {mode === "guess" ? (
                <div className="mt-4 grid gap-3">
                  <label className="grid gap-1.5 text-sm">
                    این ژنوم متعلق به کدام محصول است؟
                    <select
                      value={guessChoiceId}
                      onChange={(e) => setGuessChoiceId(e.target.value)}
                      className="rounded-lg border border-input bg-background px-3 py-2"
                    >
                      {choices.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.nameFa}
                        </option>
                      ))}
                    </select>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      className={cn(button, "border-primary-glow bg-primary text-primary-foreground")}
                      onClick={() => {
                        if (!guessProduct) return;
                        setGuessResult(
                          guessChoiceId === guessProduct.id
                            ? `درست است: ${guessProduct.nameFa}`
                            : `پاسخ نمونه: ${guessProduct.nameFa}`,
                        );
                      }}
                    >
                      بررسی پاسخ
                    </button>
                    <button type="button" className={button} onClick={nextGuess}>
                      ترکیب بعدی
                    </button>
                  </div>
                  <p role="status" className="min-h-6 text-sm font-bold text-primary-glow">{guessResult}</p>
                </div>
              ) : null}

              {mode === "build" ? (
                <div className="mt-4 grid gap-3">
                  <p className="text-xs text-muted-foreground">قالب‌های راهنما بر پایه ترکیب ماژول‌های مستند:</p>
                  <div className="flex flex-wrap gap-2">
                    {starters.map((s) => (
                      <button
                        key={s.id}
                        type="button"
                        className={button}
                        onClick={() => saveBuild([...new Set([...buildIds, ...starterElementIds(s.id)])])}
                      >
                        {s.labelFa}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className={cn(button, "border-primary-glow bg-primary text-primary-foreground")}
                    onClick={exportBuild}
                  >
                    دریافت فایل ترکیب
                  </button>
                  <p className="text-xs text-muted-foreground">انتخاب‌ها فقط در همین مرورگر ذخیره می‌شوند.</p>
                </div>
              ) : null}

              <div className="mt-5 border-t border-border pt-4">
                {inspected ? (
                  <div key={inspected.id} className="fade-up">
                    <span className="text-xs text-muted-foreground" dir="ltr">{inspected.id}</span>
                    <h3 className="mt-1 text-lg font-extrabold">
                      <bdi dir="ltr">{inspected.symbol}</bdi> — {inspected.nameFa}
                    </h3>
                    <p className="mt-1 text-xs text-primary-glow">{familyById.get(inspected.family)?.nameFa}</p>
                    <p className="mt-2 text-sm leading-7 text-muted-foreground">{inspected.definitionFa}</p>
                    <TextLink href={`${SITE}/elements/${inspected.id}`} className="mt-3">
                      صفحه کامل عنصر ←
                    </TextLink>
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">برای مشاهده تعریف، یک عنصر را انتخاب کنید.</p>
                )}
              </div>
            </aside>
          </div>

          <p className="mt-5 text-xs leading-6 text-muted-foreground">
            چارچوب پژوهشی DNAcomm؛ نگاشت محصولات با تکامل پژوهش بازبینی می‌شود و شباهت عناصر به‌معنی برابری معماری نیست.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
