"use client";

import type { SiteContent, TimelineEvent } from "@/lib/site-content";
import { readFileAsDataUrl } from "@/lib/site-content";
import {
  THEMES,
  resolveColors,
  type ThemeId,
  type CustomColors,
} from "@/lib/themes";
import type { SiteSection } from "@/components/template/LoveSiteView";

interface EditorInspectorProps {
  content: SiteContent;
  selectedSection: SiteSection | null;
  onChange: (content: SiteContent) => void;
}

const SECTION_LABELS: Record<SiteSection, string> = {
  cover: "Örtük",
  counter: "Cütlük & tarix",
  letter: "Sevgi məktubu",
  gallery: "Foto qalereya",
  video: "Video mesaj",
  timeline: "Xatirələr",
  map: "Xəritə",
  final: "Son mesaj",
};

export default function EditorInspector({
  content,
  selectedSection,
  onChange,
}: EditorInspectorProps) {
  const patch = (partial: Partial<SiteContent>) =>
    onChange({ ...content, ...partial });

  const patchNested = <K extends keyof SiteContent>(
    key: K,
    value: Partial<SiteContent[K]>
  ) => {
    onChange({
      ...content,
      [key]: { ...(content[key] as object), ...value },
    });
  };

  const inputClass =
    "mt-1 w-full rounded-lg border border-rose-200 bg-white px-3 py-2 text-sm dark:border-rose-900/30 dark:bg-gray-700";

  const fileInputClass =
    "mt-1 block w-full cursor-pointer text-xs text-gray-500 file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-gradient-to-r file:from-rose-500 file:to-rose-600 file:px-4 file:py-2 file:text-xs file:font-semibold file:text-white file:shadow-sm hover:file:from-rose-600 hover:file:to-rose-700";

  const dateClass = `${inputClass} cursor-pointer accent-rose-600 [color-scheme:light] dark:[color-scheme:dark] [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:rounded [&::-webkit-calendar-picker-indicator]:opacity-70 hover:[&::-webkit-calendar-picker-indicator]:opacity-100`;

  const resolved = resolveColors(content.theme, content.colors);

  const setColor = (key: keyof CustomColors, value: string) => {
    patch({
      colors: {
        ...(content.colors || {}),
        [key]: value,
      },
    });
  };

  const colorFields: { key: keyof CustomColors; label: string }[] = [
    { key: "accent", label: "Vurğu (accent)" },
    { key: "bg", label: "Fon" },
    { key: "fg", label: "Mətn" },
    { key: "soft", label: "Yumşaq fon" },
    { key: "muted", label: "İkinci mətn" },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-sm font-bold text-gray-900">🎨 Rəng palitrası</h3>
        <div className="mt-2 grid grid-cols-2 gap-1 max-h-28 overflow-y-auto">
          {(Object.keys(THEMES) as ThemeId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => patch({ theme: id, colors: null })}
              className={`flex items-center gap-1.5 rounded border px-2 py-1 text-[10px] ${
                content.theme === id && !content.colors
                  ? "border-rose-500 bg-rose-50"
                  : "border-gray-200"
              }`}
            >
              <span
                className="h-3 w-3 rounded-full"
                style={{ background: THEMES[id].accent }}
              />
              {THEMES[id].name}
            </button>
          ))}
        </div>
        <p className="mt-3 text-[10px] font-semibold text-gray-600">
          Öz rənglərin (dəyişəndə palitra üstünə yazılır)
        </p>
        <div className="mt-2 space-y-2">
          {colorFields.map(({ key, label }) => (
            <div key={key} className="flex items-center gap-2">
              <input
                type="color"
                value={
                  (content.colors?.[key] as string) ||
                  resolved[key]
                }
                onChange={(e) => setColor(key, e.target.value)}
                className="h-8 w-10 cursor-pointer rounded border border-gray-200"
              />
              <label className="flex-1 text-[10px] text-gray-600">{label}</label>
            </div>
          ))}
        </div>
        {content.colors && (
          <button
            type="button"
            onClick={() => patch({ colors: null })}
            className="mt-2 w-full rounded-lg border border-gray-200 py-1.5 text-xs text-gray-600 hover:bg-gray-50"
          >
            Rəngləri sıfırla (standart palitraya qayıt)
          </button>
        )}
      </div>

      <div className="rounded-lg bg-rose-50/80 px-3 py-2 text-xs text-rose-700">
        {selectedSection ? (
          <>
            Redaktə: <b>{SECTION_LABELS[selectedSection]}</b>
            <br />
            <span className="text-rose-500">
              Şablonda sahəyə klikləyib birbaşa də dəyişə bilərsiniz.
            </span>
          </>
        ) : (
          "Şablonda istənilən bölməyə klikləyin — panel yenilənəcək."
        )}
      </div>

      {(selectedSection === "cover" || selectedSection === null) && (
        <fieldset className="space-y-3">
          <legend className="text-sm font-bold text-gray-800">🖼 Örtük</legend>
          <label className="block text-xs text-gray-500">Kiçik başlıq</label>
          <input
            className={inputClass}
            value={content.cover.kicker}
            onChange={(e) => patchNested("cover", { kicker: e.target.value })}
          />
          <label className="block text-xs text-gray-500">Başlıq</label>
          <input
            className={inputClass}
            value={content.cover.title}
            onChange={(e) => patchNested("cover", { title: e.target.value })}
          />
          <label className="block text-xs text-gray-500">Örtük şəkli</label>
          <input
            type="file"
            accept="image/*"
            className={fileInputClass}
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (f) patchNested("cover", { image: await readFileAsDataUrl(f) });
            }}
          />
        </fieldset>
      )}

      {(selectedSection === "counter" || selectedSection === null) && (
        <fieldset className="space-y-3">
          <legend className="text-sm font-bold text-gray-800">💑 Cütlük</legend>
          <label className="block text-xs text-gray-500">Sənin adın</label>
          <input
            className={inputClass}
            value={content.couple.partnerA}
            onChange={(e) =>
              patchNested("couple", { partnerA: e.target.value })
            }
          />
          <label className="block text-xs text-gray-500">Sevgilinin adı</label>
          <input
            className={inputClass}
            value={content.couple.partnerB}
            onChange={(e) =>
              patchNested("couple", { partnerB: e.target.value })
            }
          />
          <label className="block text-xs text-gray-500">Tanışlıq tarixi</label>
          <input
            type="date"
            className={dateClass}
            value={content.couple.startDate}
            onChange={(e) =>
              patchNested("couple", { startDate: e.target.value })
            }
          />
        </fieldset>
      )}

      {selectedSection === "letter" && (
        <fieldset className="space-y-3">
          <legend className="text-sm font-bold text-gray-800">💌 Məktub</legend>
          <input
            className={inputClass}
            value={content.letter.title}
            onChange={(e) => patchNested("letter", { title: e.target.value })}
            placeholder="Başlıq"
          />
          <textarea
            className={inputClass}
            rows={5}
            value={content.letter.body}
            onChange={(e) => patchNested("letter", { body: e.target.value })}
            placeholder="Mətn..."
          />
        </fieldset>
      )}

      {selectedSection === "gallery" && (
        <fieldset className="space-y-3">
          <legend className="text-sm font-bold text-gray-800">📸 Qalereya</legend>
          <input
            className={inputClass}
            value={content.gallery.title}
            onChange={(e) => patchNested("gallery", { title: e.target.value })}
          />
          <input
            type="file"
            accept="image/*"
            multiple
            className={fileInputClass}
            onChange={async (e) => {
              const files = [...(e.target.files || [])];
              const urls = await Promise.all(files.map(readFileAsDataUrl));
              patchNested("gallery", {
                images: [...content.gallery.images, ...urls],
              });
            }}
          />
          <div className="grid grid-cols-3 gap-1">
            {content.gallery.images.map((src, i) => (
              <div key={i} className="relative aspect-square overflow-hidden rounded">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => {
                    const images = content.gallery.images.filter(
                      (_, j) => j !== i
                    );
                    patchNested("gallery", { images });
                  }}
                  className="absolute right-0.5 top-0.5 rounded-full bg-black/60 px-1.5 text-[10px] text-white"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </fieldset>
      )}

      {selectedSection === "video" && (
        <fieldset className="space-y-3">
          <legend className="text-sm font-bold text-gray-800">🎬 Video</legend>
          <input
            className={inputClass}
            value={content.video.title}
            onChange={(e) => patchNested("video", { title: e.target.value })}
          />
          <input
            type="file"
            accept="video/*"
            className={fileInputClass}
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (f) patchNested("video", { url: await readFileAsDataUrl(f) });
            }}
          />
        </fieldset>
      )}

      {selectedSection === "timeline" && (
        <fieldset className="space-y-3">
          <legend className="text-sm font-bold text-gray-800">📅 Xatirələr</legend>
          <input
            className={inputClass}
            value={content.timeline.title}
            onChange={(e) => patchNested("timeline", { title: e.target.value })}
          />
          {content.timeline.events.map((ev, i) => (
            <div
              key={i}
              className="rounded-lg border border-gray-100 bg-gray-50 p-2 text-xs"
            >
              <button
                type="button"
                className="float-right text-gray-400 hover:text-red-500"
                onClick={() => {
                  const events = content.timeline.events.filter(
                    (_, j) => j !== i
                  );
                  patchNested("timeline", { events });
                }}
              >
                sil
              </button>
              <input
                className={inputClass}
                value={ev.date}
                onChange={(e) => {
                  const events = [...content.timeline.events];
                  events[i] = { ...ev, date: e.target.value };
                  patchNested("timeline", { events });
                }}
                placeholder="Tarix"
              />
              <input
                className={`${inputClass} mt-1`}
                value={ev.title}
                onChange={(e) => {
                  const events = [...content.timeline.events];
                  events[i] = { ...ev, title: e.target.value };
                  patchNested("timeline", { events });
                }}
                placeholder="Başlıq"
              />
              <input
                className={`${inputClass} mt-1`}
                value={ev.desc}
                onChange={(e) => {
                  const events = [...content.timeline.events];
                  events[i] = { ...ev, desc: e.target.value };
                  patchNested("timeline", { events });
                }}
                placeholder="Təsvir"
              />
            </div>
          ))}
          <button
            type="button"
            className="w-full rounded-lg border-2 border-dashed border-rose-200 py-2 text-sm text-rose-600"
            onClick={() => {
              const events: TimelineEvent[] = [
                ...content.timeline.events,
                { date: "Yeni tarix", title: "Yeni xatirə", desc: "..." },
              ];
              patchNested("timeline", { events });
            }}
          >
            + Xatirə əlavə et
          </button>
        </fieldset>
      )}

      {selectedSection === "map" && (
        <fieldset className="space-y-3">
          <legend className="text-sm font-bold text-gray-800">📍 Xəritə</legend>
          <input
            className={inputClass}
            value={content.map.label}
            onChange={(e) => patchNested("map", { label: e.target.value })}
          />
          <input
            type="number"
            step="0.0001"
            className={inputClass}
            value={content.map.lat}
            onChange={(e) =>
              patchNested("map", { lat: parseFloat(e.target.value) })
            }
            placeholder="En (lat)"
          />
          <input
            type="number"
            step="0.0001"
            className={inputClass}
            value={content.map.lng}
            onChange={(e) =>
              patchNested("map", { lng: parseFloat(e.target.value) })
            }
            placeholder="Uzunluq (lng)"
          />
        </fieldset>
      )}

      {selectedSection === "final" && (
        <fieldset className="space-y-3">
          <legend className="text-sm font-bold text-gray-800">💌 Son mesaj</legend>
          <textarea
            className={inputClass}
            rows={3}
            value={content.final.message}
            onChange={(e) => patchNested("final", { message: e.target.value })}
          />
        </fieldset>
      )}

      <fieldset className="space-y-2">
        <legend className="text-sm font-bold text-gray-800">🎵 Musiqi</legend>
        <select
          className={inputClass}
          value={content.music.trackId}
          onChange={(e) => patchNested("music", { trackId: e.target.value })}
        >
          <option value="ambient-1">Romantik Piano</option>
          <option value="ambient-2">Akustik</option>
          <option value="none">Musiqisiz</option>
        </select>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={content.music.autoplay}
            onChange={(e) =>
              patchNested("music", { autoplay: e.target.checked })
            }
            className="accent-rose-600"
          />
          Səhifə açılanda çal
        </label>
      </fieldset>
    </div>
  );
}
