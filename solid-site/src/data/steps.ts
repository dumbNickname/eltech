import type { CableStep } from "~/components/ProcessCable";

// Four steps each: the sheath (first contact), then L, N and PE. The protective
// earth goes last on purpose: the final check is the one that keeps people safe.

export const HOME_STEPS: CableStep[] = [
  {
    title: "Telefon",
    text: "Dzwonisz i mówisz, co trzeba zrobić i gdzie. Od razu powiem, czy to robota dla mnie i kiedy mam wolny termin.",
  },
  {
    title: "Oględziny i wycena",
    text: "Przyjeżdżam, oglądam budynek albo projekt. Dostajesz cenę na piśmie, rozpisaną na pozycje, i termin.",
  },
  {
    title: "Robota",
    text: "Plan gniazd ustalamy przed pierwszym kuciem. Potem przewody, puszki, rozdzielnica i osprzęt. Sprzątam po sobie.",
  },
  {
    title: "Pomiary i odbiór",
    text: "Mierzę każdy obwód, opisuję rozdzielnicę i zostawiam protokół. Pokazuję, co gdzie jest i co wyłączyć.",
  },
];

export const DEV_STEPS: CableStep[] = [
  {
    title: "Projekt i zakres",
    text: "Przysyłasz projekt branżowy albo rzuty. Mówię, co w nim widzę, i pytam o to, czego brakuje, zanim wycenię.",
  },
  {
    title: "Oferta i harmonogram",
    text: "Cena na lokal albo na budynek, rozpisana na etapy. Terminy wpinam w Twój harmonogram, nie odwrotnie.",
  },
  {
    title: "Wykonanie etapami",
    text: "Rozprowadzenie przed tynkami, rozdzielnice, osprzęt po malowaniu. Ten sam standard w każdym lokalu.",
  },
  {
    title: "Pomiary i dokumentacja",
    text: "Protokoły pomiarów dla każdego lokalu, opisane rozdzielnice i dokumentacja powykonawcza do odbioru.",
  },
];
