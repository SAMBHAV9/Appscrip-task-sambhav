import Image from "next/image";
import styles from "../styles/plp.module.css";

export default function ProductCard({ product }) {
  return (
    <div className={styles.card}>
      <div className={styles.imgWrapper}>
        <Image
          src={product.image}
          alt={product.title}
          fill
          sizes="300px"
          className={styles.productImage}
        />
      </div>

      <h2 className={styles.productTitle}>{product.title}</h2>

      <p className={styles.price}>
        ₹ {(product.price * 83).toFixed(0)}
      </p>
    </div>
  );
}