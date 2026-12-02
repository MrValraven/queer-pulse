import { FiFilm } from "react-icons/fi";
import styles from "./SearchFilmPoster.module.css";

/** A film hit's 2:3 poster. Without a poster it shows the film icon on a
 *  token background. The title sits right beside it, so the image is
 *  decorative (`alt=""`). */
export function SearchFilmPoster({
  posterUrl,
  size,
}: {
  posterUrl: string | undefined;
  size: "card" | "row";
}) {
  const sizeClass = size === "card" ? styles.card : styles.row;
  const posterTile = (
    <span className={`${styles.poster} ${sizeClass}`}>
      {posterUrl ? (
        <img
          className={styles.image}
          src={posterUrl}
          alt=""
          loading="lazy"
          decoding="async"
        />
      ) : (
        <FiFilm aria-hidden />
      )}
    </span>
  );
  // The 22px row poster sits centred in a 34px slot, the width of the other
  // rows' avatar and icon, so the title text lines up down the list.
  return size === "row" ? (
    <span className={styles.rowSlot}>{posterTile}</span>
  ) : (
    posterTile
  );
}
