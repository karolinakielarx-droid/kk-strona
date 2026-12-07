import type { CaseSlug } from "@/lib/config";
import type { Locale } from "@/lib/i18n";
import type { ComponentType } from "react";

import EnChemence from "@/components/pages/en/work/chemence";
import EnDeer from "@/components/pages/en/work/deer-design";
import EnFt from "@/components/pages/en/work/ft-alternatives";
import EnKtis from "@/components/pages/en/work/ktis";
import EnMonsoon from "@/components/pages/en/work/monsoon";
import EnPartners from "@/components/pages/en/work/partners";
import EnRapala from "@/components/pages/en/work/rapala";
import EnZielony from "@/components/pages/en/work/zielony-parapet";
import PlChemence from "@/components/pages/pl/work/chemence";
import PlDeer from "@/components/pages/pl/work/deer-design";
import PlFt from "@/components/pages/pl/work/ft-alternatives";
import PlKtis from "@/components/pages/pl/work/ktis";
import PlMonsoon from "@/components/pages/pl/work/monsoon";
import PlPartners from "@/components/pages/pl/work/partners";
import PlRapala from "@/components/pages/pl/work/rapala";
import PlZielony from "@/components/pages/pl/work/zielony-parapet";

const map: Record<Locale, Record<CaseSlug, ComponentType>> = {
  en: {
    chemence: EnChemence,
    "deer-design": EnDeer,
    "ft-alternatives": EnFt,
    ktis: EnKtis,
    monsoon: EnMonsoon,
    partners: EnPartners,
    rapala: EnRapala,
    "zielony-parapet": EnZielony,
  },
  pl: {
    chemence: PlChemence,
    "deer-design": PlDeer,
    "ft-alternatives": PlFt,
    ktis: PlKtis,
    monsoon: PlMonsoon,
    partners: PlPartners,
    rapala: PlRapala,
    "zielony-parapet": PlZielony,
  },
};

export function CaseStudyPage({
  locale,
  slug,
}: {
  locale: Locale;
  slug: CaseSlug;
}) {
  const Comp = map[locale][slug];
  return <Comp />;
}
