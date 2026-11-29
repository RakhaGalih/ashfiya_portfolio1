import { HorizontalLayout } from "../../atoms/layouts/HorizontalLayout/HorizontalLayout";
import { IconButton } from "../IconButton/IconButton";
import { ClickableText } from "../../atoms/controls/ClickableText/ClickableText";

export interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export const Pagination = ({ page, totalPages, onPageChange }: PaginationProps) => {
  if (totalPages <= 1) return null;

  return (
    <HorizontalLayout
      align="center"
      justify="center"
      gap={8}
      mainAxisSize="max"
    >
      <IconButton
        icon="chevronLeft"
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
      />

      {Array.from({ length: totalPages }, (_, index) => index + 1).map(
        (pageNumber) => (
          <ClickableText
            key={pageNumber}
            onClick={() => onPageChange(pageNumber)}
            color={page === pageNumber ? "primary" : "dark"}
            style={{
              cursor: "pointer",
              fontWeight: page === pageNumber ? 700 : 400,
            }}
          >
            {pageNumber}
          </ClickableText>
        ),
      )}

      <IconButton
        icon="chevronRight"
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
      />
    </HorizontalLayout>
  );
};
