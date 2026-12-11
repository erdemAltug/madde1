import type { Process, ProcessCategory } from "./types";
import { pasaportAlma } from "./data/pasaport-alma";
import { kimlikKartiYenileme } from "./data/kimlik-karti-yenileme";
import { ehliyetYenileme } from "./data/ehliyet-yenileme";
import { issizlikMaasi } from "./data/issizlik-maasi";
import { tapuDevri } from "./data/tapu-devri";
import { tuketiciHakemHeyeti } from "./data/tuketici-hakem-heyeti";
import { kiraArtisi } from "./data/kira-artisi";
import { depozitoIadesi } from "./data/depozito-iadesi";
import { istenCikarilma } from "./data/isten-cikarilma";
import { icraItirazi } from "./data/icra-itirazi";
import { verasetMiras } from "./data/veraset-miras";
import { anlasmaliBosanma } from "./data/anlasmali-bosanma";
import { trafikCezasiItiraz } from "./data/trafik-cezasi-itiraz";
import { bedelliAskerlik } from "./data/bedelli-askerlik";
import { kiraciTahliyesi } from "./data/kiraci-tahliyesi";
import { ikinciElArac } from "./data/ikinci-el-arac";
import { emeklilik } from "./data/emeklilik";
import { sahisSirketi } from "./data/sahis-sirketi";
import { arabuluculuk } from "./data/arabuluculuk";
import { nikah } from "./data/nikah";

/** Tüm süreçler. Yeni süreç: data/ altına dosya ekle, buraya kaydet. */
const ALL: Process[] = [pasaportAlma, kimlikKartiYenileme, ehliyetYenileme, issizlikMaasi, tapuDevri, kiraArtisi, depozitoIadesi, tuketiciHakemHeyeti, istenCikarilma, icraItirazi, verasetMiras, anlasmaliBosanma, trafikCezasiItiraz, bedelliAskerlik, kiraciTahliyesi, ikinciElArac, emeklilik, sahisSirketi, arabuluculuk, nikah];

export const PROCESSES = ALL.filter((p) => p.status === "yayinda");

export function getProcess(slug: string): Process | undefined {
  return PROCESSES.find((p) => p.slug === slug);
}

export const CATEGORY_LABEL: Record<ProcessCategory, string> = {
  "kimlik-seyahat": "Kimlik ve seyahat",
  konut: "Kira ve konut",
  is: "İş ve çalışma hayatı",
  gayrimenkul: "Tapu ve gayrimenkul",
  arac: "Araç ve trafik",
  "aile-miras": "Aile ve miras",
  "borc-icra": "Borç ve icra",
  tuketici: "Tüketici",
  sgk: "SGK ve emeklilik",
  "is-kurma": "İş kurma ve vergi",
  askerlik: "Askerlik",
  uyusmazlik: "Uyuşmazlık ve arabuluculuk",
};

export function processPath(slug: string): string {
  return `/surec/${slug}`;
}
