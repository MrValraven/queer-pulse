import { Reveal } from "../../shared/components/ui";
import { useDemoMode } from "../../app/providers/DemoModeProvider";
import { LiveCinemaRightsPage } from "./live/LiveCinemaRightsPage";
import { CinemaShell } from "./CinemaShell";
import { RightsHero } from "./RightsHero";
import { RightsSideNav } from "./RightsSideNav";
import { RightsContractCard } from "./RightsContractCard";
import { RightsFaq } from "./RightsFaq";
import styles from "./CinemaRightsPage.module.css";

/** Demo keeps the full mock page; live renders the live Rights page. */
export function CinemaRightsPage() {
  const { demoMode } = useDemoMode();
  if (!demoMode) return <LiveCinemaRightsPage />;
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
