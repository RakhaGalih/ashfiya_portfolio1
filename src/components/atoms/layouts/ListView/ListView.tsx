import React from "react";
import styles from "./ListView.module.css";

export type ListViewProps<T> = {
  data: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  keyExtractor?: (item: T, index: number) => string;
  direction?: "vertical" | "horizontal";
  className?: string;
};

export function ListView<T>({
  data,
  renderItem,
  keyExtractor,
  direction = "vertical",
  className,
}: ListViewProps<T>) {
  return (
    <div
      className={`${styles.listView} ${styles[direction]} ${className ?? ""}`}
    >
      {data.map((item, index) => {
        const key =
          keyExtractor?.(item, index) ?? index.toString();

        return (
          <div key={key} className={styles.item}>
            {renderItem(item, index)}
          </div>
        );
      })}
    </div>
  );
}
