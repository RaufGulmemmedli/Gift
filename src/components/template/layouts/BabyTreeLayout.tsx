"use client";

import type { CSSProperties } from "react";
import type { SiteRenderContext } from "@/components/template/site-render-context";
import { SectionWrap } from "@/components/template/SectionWrap";
import { ET, sel, SERIF, HAND, SANS } from "@/components/template/layouts/_shared";

const BG =
  "radial-gradient(700px 440px at 50% -6%,rgba(201,176,122,.14),transparent 60%),linear-gradient(180deg,#15120B,#1B1810 32%,#211B11)";
const GOLD = "#C9B07A";
const GOLD2 = "#A88E54";
const CREAM = "#F4ECD2";
const CREAM2 = "#FBF6E4";
const MUTED = "#A89878";
const LINE = "rgba(201,176,122,.22)";
const LINE2 = "rgba(201,176,122,.46)";

interface NodeData {
  name: string;
  year: string;
  idx: number;
}

function TreeNode({
  ctx,
  node,
  small,
}: {
  ctx: SiteRenderContext;
  node: NodeData;
  small?: boolean;
}) {
  const img = ctx.content.gallery.images[node.idx];
  return (
    <div
      style={{
        width: small ? 84 : 96,
        border: `1px solid ${LINE2}`,
        borderRadius: 4,
        background: "#fff",
        padding: "5px 5px 8px",
        boxShadow: "0 8px 18px -8px rgba(0,0,0,.6)",
      }}
    >
      <div
        onClick={(e) => {
          if (ctx.editable) {
            e.stopPropagation();
            ctx.triggerUpload("gallery-replace", node.idx);
          }
        }}
        style={{
          aspectRatio: "1",
          borderRadius: 2,
          display: "grid",
          placeItems: "center",
          color: "#9a8868",
          fontSize: 13,
          filter: "sepia(.25)",
          overflow: "hidden",
          cursor: ctx.editable ? "pointer" : "default",
          background:
            "repeating-linear-gradient(135deg,rgba(120,95,55,.1) 0 5px,#efe6d2 5px 10px)",
        }}
      >
        {img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={img} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        ) : (
          "＋"
        )}
      </div>
      <div
        style={{
          fontFamily: SERIF,
          fontWeight: 600,
          fontSize: 13,
          color: "#42351f",
          marginTop: 5,
          lineHeight: 1.1,
        }}
      >
        {node.name}
      </div>
      <div style={{ fontSize: 9, letterSpacing: 1, color: "#8a7650", marginTop: 1 }}>
        {node.year}
      </div>
    </div>
  );
}

const Amp = () => (
  <div style={{ fontFamily: HAND, fontSize: 22, color: GOLD }}>&amp;</div>
);

const Connect = () => (
  <div style={{ width: 1, height: 26, background: LINE2, margin: "0 auto" }} />
);

function Branch({ drops }: { drops: number[] }) {
  return (
    <div style={{ position: "relative", width: "100%", height: 24 }}>
      <div
        style={{
          position: "absolute",
          top: 0,
          left: "18%",
          right: "18%",
          height: 1,
          background: LINE2,
        }}
      />
      {drops.map((d, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            top: 0,
            left: `${d}%`,
            width: 1,
            height: 24,
            background: LINE2,
          }}
        />
      ))}
    </div>
  );
}

const STAT_DATA: [string, string][] = [
  ["88", "il"],
  ["4", "nəsil"],
  ["23", "üzv"],
];

const eyebrowStyle: CSSProperties = {
  fontSize: 10.5,
  letterSpacing: 4,
  textTransform: "uppercase",
  color: GOLD2,
  marginBottom: 8,
};
const h2Style: CSSProperties = {
  fontFamily: SERIF,
  fontWeight: 600,
  fontSize: 26,
  color: CREAM2,
};

export function BabyTreeLayout({ ctx }: { ctx: SiteRenderContext }) {
  const c = ctx.content;
  const compact = ctx.compact;

  const gen1: NodeData[] = [
    { name: "Həsən baba", year: "1938", idx: 0 },
    { name: "Zəhra nənə", year: "1942", idx: 1 },
  ];
  const gen2: NodeData[] = [
    { name: "Elxan ata", year: "1968", idx: 2 },
    { name: "Sevda ana", year: "1972", idx: 3 },
    { name: "Vüqar əmi", year: "1965", idx: 4 },
  ];
  const gen3: NodeData[] = [
    { name: "Aysel", year: "1996", idx: 5 },
    { name: "Murad", year: "1999", idx: 6 },
    { name: "Nuray", year: "2025", idx: 7 },
  ];

  return (
    <div style={{ fontFamily: SANS, color: CREAM, background: BG }}>
      <div style={{ maxWidth: 440, margin: "0 auto", padding: "0 18px 50px" }}>
        <div
          style={{
            border: `1px solid ${LINE}`,
            borderRadius: 4,
            position: "relative",
            background:
              "radial-gradient(120% 80% at 50% 0,rgba(201,176,122,.08),transparent 60%),repeating-linear-gradient(0deg,rgba(201,176,122,.025) 0 2px,transparent 2px 5px),linear-gradient(180deg,#211B12,#1A150D)",
            boxShadow: "inset 0 0 60px rgba(0,0,0,.5)",
          }}
        >
          {/* COVER */}
          <SectionWrap
            id="cover"
            editable={ctx.editable}
            selected={sel(ctx, "cover")}
            onSelect={ctx.onSectionSelect}
            label="Örtük"
            className="text-center"
            style={{ padding: compact ? "42px 22px 30px" : "58px 22px 40px" }}
          >
            <div
              style={{
                width: 96,
                height: 96,
                margin: "0 auto 18px",
                border: `1px solid ${LINE2}`,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                fontSize: 40,
                background: "rgba(26,21,13,.5)",
                boxShadow: "inset 0 0 30px rgba(201,176,122,.14)",
              }}
            >
              🌳
            </div>
            <ET
              ctx={ctx}
              field={["cover", "kicker"]}
              value={c.cover.kicker}
              style={{ fontFamily: HAND, fontSize: 24, color: GOLD }}
            />
            <ET
              ctx={ctx}
              tag="h1"
              field={["cover", "title"]}
              value={c.cover.title}
              style={{
                fontFamily: SERIF,
                fontWeight: 700,
                fontSize: compact ? 32 : 40,
                color: CREAM2,
                lineHeight: 1,
                marginTop: 4,
                letterSpacing: 0.5,
              }}
            />
            <div
              style={{
                fontFamily: SERIF,
                fontStyle: "italic",
                fontSize: 17,
                color: GOLD2,
                marginTop: 10,
              }}
            >
              {c.couple.partnerA} nəsli
            </div>
            <div
              style={{
                fontSize: 10,
                letterSpacing: 4,
                textTransform: "uppercase",
                color: MUTED,
                marginTop: 14,
              }}
            >
              Anno · nəsildən-nəslə
            </div>
          </SectionWrap>

          {/* GALLERY — family tree */}
          <SectionWrap
            id="gallery"
            editable={ctx.editable}
            selected={sel(ctx, "gallery")}
            onSelect={ctx.onSectionSelect}
            label="Şəcərə"
            className="text-center"
            style={{ padding: "38px 20px" }}
          >
            <div style={eyebrowStyle}>Nəsil ağacı</div>
            <ET
              ctx={ctx}
              tag="h2"
              field={["gallery", "title"]}
              value={c.gallery.title}
              style={h2Style}
            />
            <p style={{ fontSize: 13.5, lineHeight: 1.7, color: MUTED, maxWidth: 330, margin: "14px auto 0" }}>
              Hər kart üçün köhnə bir foto əlavə et — keçmişdən bu günə.
            </p>

            <div
              style={{
                marginTop: 22,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <div style={{ display: "flex", justifyContent: "center", gap: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <TreeNode ctx={ctx} node={gen1[0]} />
                  <Amp />
                  <TreeNode ctx={ctx} node={gen1[1]} />
                </div>
              </div>
              <Connect />

              <Branch drops={[30, 70]} />
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: 14,
                  flexWrap: "wrap",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <TreeNode ctx={ctx} node={gen2[0]} small />
                  <Amp />
                  <TreeNode ctx={ctx} node={gen2[1]} small />
                </div>
                <TreeNode ctx={ctx} node={gen2[2]} small />
              </div>
              <Connect />

              <Branch drops={[25, 50, 75]} />
              <div style={{ display: "flex", justifyContent: "center", gap: 10 }}>
                {gen3.map((n) => (
                  <TreeNode key={n.name} ctx={ctx} node={n} small />
                ))}
              </div>
            </div>
          </SectionWrap>

          {/* LETTER — family story */}
          <SectionWrap
            id="letter"
            editable={ctx.editable}
            selected={sel(ctx, "letter")}
            onSelect={ctx.onSectionSelect}
            label="Hekayə"
            className="text-center"
            style={{ padding: "38px 20px" }}
          >
            <div style={eyebrowStyle}>Nəsildən-nəslə</div>
            <ET ctx={ctx} tag="h2" field={["letter", "title"]} value={c.letter.title} style={h2Style} />
            <div style={{ margin: "20px auto 0", maxWidth: 360, textAlign: "left" }}>
              <ET
                ctx={ctx}
                tag="p"
                field={["letter", "body"]}
                value={c.letter.body}
                style={{
                  fontFamily: SERIF,
                  fontSize: 18,
                  lineHeight: 1.7,
                  color: CREAM,
                }}
              />
            </div>
          </SectionWrap>

          {/* COUNTER — heritage stats */}
          <SectionWrap
            id="counter"
            editable={ctx.editable}
            selected={sel(ctx, "counter")}
            onSelect={ctx.onSectionSelect}
            label="Sayğac"
            className="text-center"
            style={{ padding: "38px 20px" }}
          >
            <div style={eyebrowStyle}>Miras</div>
            <h2 style={h2Style}>Rəqəmlərlə nəslimiz</h2>
            <div style={{ display: "flex", justifyContent: "center", marginTop: 22 }}>
              {STAT_DATA.map(([n, l], i) => (
                <div
                  key={l}
                  style={{
                    flex: 1,
                    maxWidth: 110,
                    padding: "0 8px",
                    borderRight: i < STAT_DATA.length - 1 ? `1px solid ${LINE}` : "none",
                  }}
                >
                  <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 30, color: GOLD }}>
                    {n}
                  </div>
                  <div
                    style={{
                      fontSize: 10,
                      letterSpacing: 1.5,
                      textTransform: "uppercase",
                      color: MUTED,
                      marginTop: 4,
                    }}
                  >
                    {l}
                  </div>
                </div>
              ))}
            </div>
          </SectionWrap>

          {/* FINAL */}
          <SectionWrap
            id="final"
            editable={ctx.editable}
            selected={sel(ctx, "final")}
            onSelect={ctx.onSectionSelect}
            label="Son mesaj"
            className="text-center"
            style={{ padding: "36px 22px 12px" }}
          >
            <ET
              ctx={ctx}
              tag="p"
              field={["final", "message"]}
              value={c.final.message}
              style={{ fontFamily: HAND, fontSize: 25, color: GOLD }}
            />
            {!ctx.editable && (
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: 2,
                  textTransform: "uppercase",
                  color: MUTED,
                  marginTop: 14,
                  opacity: 0.7,
                }}
              >
                LoveGift.az · {c.couple.partnerA} · 2026
              </div>
            )}
          </SectionWrap>
        </div>
      </div>
    </div>
  );
}
