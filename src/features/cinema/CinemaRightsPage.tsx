import { Reveal } from "../../shared/components/ui";
import { useCinemaSource } from "./api/useCinemaSource";
import { LiveCinemaRightsPage } from "./live/LiveCinemaRightsPage";
import { CinemaShell } from "./CinemaShell";
import { RightsHero } from "./RightsHero";
import { RightsSideNav } from "./RightsSideNav";
import { RightsContractCard } from "./RightsContractCard";
import { RightsFaq } from "./RightsFaq";
import styles from "./CinemaRightsPage.module.css";

/** The showcase keeps the full mock page; live renders the live Rights page. */
export function CinemaRightsPage() {
  const { capabilities } = useCinemaSource();
  if (!capabilities.hasShowcasePages) return <LiveCinemaRightsPage />;
  return <DemoCinemaRightsPage />;
}

export function DemoCinemaRightsPage() {
  return (
    <CinemaShell>
      <RightsHero />
      <section className={styles.body}>
        <div className={`wrap ${styles.bodyGrid}`}>
          <RightsSideNav />
          <div>
            <Reveal>
              <RightsContractCard />
            </Reveal>
            <RightsFaq />
          </div>
        </div>
      </section>
    </CinemaShell>
  );
}
