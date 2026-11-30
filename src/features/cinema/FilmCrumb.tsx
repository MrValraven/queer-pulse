import { Fragment } from "react";
import { Link } from "react-router-dom";
import { FiArrowLeft, FiChevronRight } from "react-icons/fi";
import styles from "./FilmPage.module.css";

export function FilmCrumb(props: {
  trail: { label: string; to: string }[];
  current: string;
  backTo: string;
  backLabel: string;
}) {
  const { trail, current, backTo, backLabel } = props;
  return (
    <section>
      <div className="wrap">
        <div className={styles.crumbRow}>
          <div className={styles.crumbTrail}>
            {trail.map((step) => (
              <Fragment key={step.to}>
                <Link to={step.to}>{step.label}</Link>
                <span className={styles.sep} aria-hidden>
                  <FiChevronRight />
                </span>
              </Fragment>
            ))}
            <span className={styles.cur}>{current}</span>
          </div>
          <Link to={backTo} className={styles.crumbBack}>
            <FiArrowLeft aria-hidden /> {backLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
