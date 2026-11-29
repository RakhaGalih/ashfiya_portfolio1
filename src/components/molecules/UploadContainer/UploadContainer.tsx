import React, { useState } from "react";
import styles from "./UploadContainer.module.css";
import { Text } from "../../atoms/display/Text/Text";
import Container from "../../atoms/display/Container/Container";
import { Icon } from "../../atoms/display/Icon/Icon";
import { Spinner } from "../../atoms/display/Spinner/Spinner";
import { VerticalLayout } from "../../atoms/layouts/VerticalLayout/VerticalLayout";
import { Spacer } from "../../atoms/layouts/Spacer/Spacer";

type UploadContainerProps = {
  max?: number;
  isMax: boolean;
  description: string;
  onClick: () => void;
  onDrop?: (files: FileList) => void;
  isLoading?: boolean;
};

export const UploadContainer: React.FC<UploadContainerProps> = ({
  max,
  isMax,
  onClick,
  description,
  onDrop,
  isLoading = false,
}) => {
  const [isDragActive, setIsDragActive] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!isMax) setIsDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragActive(false);
    if (
      !isMax &&
      onDrop &&
      e.dataTransfer.files &&
      e.dataTransfer.files.length > 0
    ) {
      onDrop(e.dataTransfer.files);
    }
  };

  return (
    <div
      className={`${styles.dropArea} ${isMax ? styles.disabled : ""} ${isDragActive ? styles.dragActive : ""}`}
      onClick={!isMax ? onClick : undefined}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <VerticalLayout fullWidth align="center">
        <Container
          backgroundColor={isMax ? "neutral_400" : "primary"}
          borderRadius={50}
          width={50}
          height={50}
          center
        >
          {isLoading ? (
            <Spinner size={30} color="white" />
          ) : (
            <Icon icon="upload" size={30} color="white" />
          )}
        </Container>

        <Spacer height={12} />

        {isLoading ? (
          <Text size="body">Mengompresi...</Text>
        ) : (
          <>
            <Text size="body">
              {isMax
                ? `Maksimal ${max} foto tercapai`
                : "Klik untuk Upload atau drag & drop"}
            </Text>

            <Spacer height={4} />

            <Text size="caption" color={isMax ? "neutral_500" : "neutral_600"}>
              {description}
            </Text>
          </>
        )}
      </VerticalLayout>
    </div>
  );
};
