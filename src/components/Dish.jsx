import { useState, useRef, useEffect } from "react";
import { gsap } from "gsap";
import styles from "./Dish.module.css";

function Dish({ dish }) {
  const [expanded, setExpanded] = useState(false);
  const cardRef = useRef(null);
  const imageRef = useRef(null);
  const detailsRef = useRef(null);

  // Putanja slike — sada iz public/
  const imagePath = `./Gd${dish.id}a.png`;

  // Provera da li slika postoji
  const imageExists = (() => {
    try {
      return new URL(imagePath, import.meta.url);
    } catch {
      return false;
    }
  })();

  const toggleExpand = () => {

    // 1) ROTACIJA
    if (!expanded) {
      gsap.to(imageRef.current, {
        rotation: "+=360",
        duration: 1,
        ease: "linear",
        overwrite: "auto",
        onComplete: () => {
          gsap.to(detailsRef.current, {
            height: "auto",
            opacity: 1,
            duration: 0.6,
            ease: "back.out(1.7)"
          });
        }
      });
    } else {
      gsap.to(imageRef.current, {
        rotation: "-=360",
        duration: 1,
        ease: "linear",
        overwrite: "auto",
        onComplete: () => {
          gsap.to(detailsRef.current, {
            height: 0,
            opacity: 0,
            duration: 0.6,
            ease: "back.out(1.7)"
          });
        }
      });
    }

    // 2) EXPAND / COLLAPSE
    if (!expanded) {
      gsap.to(detailsRef.current, {
        height: "auto",
        opacity: 1,
        duration: 0.6,
        ease: "back.out(1.7)"
      });
    } else {
      gsap.to(detailsRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.6,
        ease: "back.out(1.7)"
      });
    }

    // 3) TEK NA KRAJU PROMENI STATE
    setExpanded(!expanded);
  };

  return (
    <div ref={cardRef} className={styles.card} onClick={toggleExpand}>
      {/* Slika ili placeholder */}
      <div className={styles.imageWrapper}>
        {imageExists ? (
          <img
            ref={imageRef}
            src={imagePath}
            alt={dish.tittel}
            className={styles.image}
          />
        ) : (
          <div ref={imageRef} className={styles.placeholder}></div>
        )}
      </div>

      {/* Naslov i kategorija (uvek vidljivo) */}
      <h2 className={styles.title}>{dish.tittel}</h2>
      <p className={styles.category}>{dish.kategori}</p>

      {/* Expandable deo */}
      <div ref={detailsRef} className={styles.details}>
        <p className={styles.price}>{dish.pris}</p>
        <p>
          <strong>Ingredienser:</strong> {dish.ingredienser}
        </p>
      </div>
    </div>
  );
}

export default Dish;
