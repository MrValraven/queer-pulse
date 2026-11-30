import { useMemo } from "react";
import { routes } from "../../../app/routeMap";
import { Button, Outro } from "../../../shared/components/ui";
import { Translation } from "../../../shared/i18n/Translation";
import { useTranslation } from "../../../shared/i18n/useTranslation";
import { PageMeta } from "../../../shared/seo";
import {
  AboutHero,
  Principles,
  type PrincipleView,
} from "../CinemaAboutSections";
import { CinemaShell } from "../CinemaShell";
import {
  LIVE_ABOUT_HOW_KEYS,
  LIVE_ABOUT_PRINCIPLE_KEYS,
  type LiveAboutCardKeys,
} from "./legal/liveInfo.data";

function toPrincipleViews(
  cards: readonly LiveAboutCardKeys[],
): PrincipleView[] {
  return cards.map((card) => ({
    num: card.num,
    title: <Translation i18nKey={card.titleKey} components={{ em: <em /> }} />,
    body: <Translation i18nKey={card.bodyKey} components={{ em: <em /> }} />,
  }));
}

/** The About page in live mode: what Cinema is, five principles, how a film
 *  arrives, and a way to browse or submit. Nothing about money, a deed, a
 *  council or a ledger. */
export function LiveCinemaAboutPage() {
  const { t } = useTranslation();
  const principleViews = useMemo(
    () => toPrincipleViews(LIVE_ABOUT_PRINCIPLE_KEYS),
    [],
  );
  const howViews = useMemo(() => toPrincipleViews(LIVE_ABOUT_HOW_KEYS), []);

  return (
    <CinemaShell>
      <PageMeta
        title={t("cinema:live.about.metaTitle")}
        description={t("cinema:live.about.hero.sub")}
        noIndex
      />
      <AboutHero
        eyebrowKey="cinema:live.about.hero.eyebrow"
        titleKey="cinema:live.about.hero.title"
        subKey="cinema:live.about.hero.sub"
      />
      <Principles
        items={principleViews}
        titleKey="cinema:live.about.principles.title"
      />
      <Principles items={howViews} titleKey="cinema:live.about.how.title" />
      <Outro
        title={
          <Translation
            i18nKey="cinema:live.about.outro.title"
            components={{ em: <em /> }}
          />
        }
        sub={t("cinema:live.about.outro.sub")}
      >
        <Button size="lg" to={routes.cinemaBrowse}>
          {t("cinema:live.about.outro.browseCta")}
        </Button>
        <Button size="lg" variant="ghost-dark" to={routes.cinemaSubmit}>
          {t("cinema:live.about.outro.submitCta")}
        </Button>
      </Outro>
    </CinemaShell>
  );
}
