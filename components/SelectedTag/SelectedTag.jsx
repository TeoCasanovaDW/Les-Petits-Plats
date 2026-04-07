import styles from "../SelectedTag/SelectedTag.module.css";
import Image from "next/image";

export default function SelectedTag({
    item,
    selectedItem,
    setSelectedItem,
    removeValue,
}) {

    return (

        <button
            type="button"
            className={styles.tag}
            onClick={() =>
              removeValue(item, selectedItem, setSelectedItem)
            }
          >
            {item} 
            <Image
              src="/images/close_icon.png"
              alt="fermer"
              width={10}
              height={10}
            />
          </button>
    )
}