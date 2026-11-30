import { useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import { Button, Collapse } from "../../shared/components/ui";
import { Translation } from "../../shared/i18n/Translation";
import { useTranslation } from "../../shared/i18n/useTranslation";
import { routes } from "../../app/routeMap";
import type { FaqItem as FaqItemT, RightsSection } from "./cinemaRights.data";
import { contact } from "./cinemaRights.data";
import styles from "./CinemaRightsPage.module.css";

interface FaqItemProps {
  item: FaqItemT;
}

export function FaqItem({ item }: FaqItemProps) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`${styles.faqItem} ${open ? styles.faqItemOpen : ""}`}>
      <button
        type="button"
        className={styles.faqQ}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {item.q}
        <span className={styles.faqChevron}>
          <FiChevronDown aria-hidden />
        </span>
      </button>
      <Collapse isOpen={open}>
        <div className={styles.faqA}>{item.a}</div>
      </Collapse>
    </div>
  );
}

export function FaqSection({ section }: { section: RightsSection }) {
  return (
    <section id={section.id} className={styles.faqSection}>
      <div className={styles.faqHead}>
        <Translation i18nKey={section.titleKey} components={{ em: <em /> }} />
      </div>
      {section.items.map((item) => (
        <FaqItem key={item.q} item={item} />
      ))}
    </section>
  );
}

export function ContactBlock() {
  const { t } = useTranslation();
  return (
    <section id={contact.id} className={styles.contactCard}>
      <div className={styles.contactTitle}>{contact.title}</div>
      <div className={styles.contactBody}>{contact.body}</div>
      <div className={styles.contactActions}>
        <Button to={routes.contact}>
          {t("cinema:rights.contact.contactTeamCta")}
        </Button>
        <Button variant="ghost-dark" to={routes.cinemaSubmit}>
          {t("cinema:rights.contact.submitCta")}
        </Button>
      </div>
    </section>
  );
}
