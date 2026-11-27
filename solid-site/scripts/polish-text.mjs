// Polish typesetting rules, applied to the built HTML by polish-html.mjs (and
// usable from other build scripts). A non-breaking space (U+00A0) keeps:
// - a one-letter word with the next word: "w domu", "i okolice", "z projektem"
// - a number with its unit: "230 V", "50 Hz", "30 mA", "5 lat"
// - "nr", "ul.", "tel." with what follows.
const NBSP = "\u00a0";

const ONE_LETTER = /(^|[\s(„"«])([aiouwzAIOUWZ]) +/g;
const UNIT = /(\d) +(V|kV|Hz|A|mA|kW|kWh|W|MΩ|Ω|ms|mm²|mm|cm|m²|m|km|zł|lat|lata|r\.|h|min|dni|%)(?=$|[\s.,;:!?)”"])/g;
const ABBR = /(^|\s)(nr|ul\.|tel\.|pon\.|sob\.|ok\.) +/g;

export function polishText(text) {
  // Applied twice so chains of one-letter words ("i w domu") all bind.
  return text
    .replace(ONE_LETTER, (_, before, word) => before + word + NBSP)
    .replace(ONE_LETTER, (_, before, word) => before + word + NBSP)
    .replace(UNIT, (_, n, unit) => n + NBSP + unit)
    .replace(ABBR, (_, before, word) => before + word + NBSP);
}
