import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import Dish from "./Dish";
import styles from "./Menu.module.css";

function Menu({ dishes }) {
  const gridRef = useRef(null);

  useEffect(() => {
    if (!gridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        gridRef.current.children,
        { opacity: 0, y: 0, x: 0, 
          
         },
        {
          
          opacity: 1,
          y: 20,
          x: 0,
         
          stagger: 0.1,
          ease: "power2.out",
          duration: 2,
        }
      );
    }, gridRef);

    return () => ctx.revert(); // čisti animaciju
  }, [dishes]);

  return (
    <div ref={gridRef} className={styles.grid}>
      {dishes && dishes.length > 0 ? (
        dishes.map((dish) => <Dish key={dish.id} dish={dish} />)
      ) : (
        <p>Ingen retter tilgjengelig...</p>
      )}
    </div>
  );
}

export default Menu;
