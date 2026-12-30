export const BLOG_PAGE_SIZE = 15;

export function getPagePath(page: number) {
  return page === 1 ? "/blog" : `/blog/${page}`;
}

function getPageNumbers(page: number, totalPages: number) {
  if (totalPages <= 5) return Array.from({ length: totalPages }, (_, index) => index + 1);
  if (page <= 3) return [1, 2, 3, 4, null, totalPages];
  if (page >= totalPages - 2) {
    return [1, null, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
  }
  return [1, null, page - 1, page, page + 1, null, totalPages];
}

export function getPaginationItems(page: number, totalPages: number) {
  return (["previous", ...getPageNumbers(page, totalPages), "next"] as const).map((item) => {
    if (item === null) return { kind: "ellipsis" } as const;

    const target =
      item === "previous"
        ? Math.max(1, page - 1)
        : item === "next"
          ? Math.min(totalPages, page + 1)
          : item;

    return {
      kind: typeof item === "number" ? "number" : item,
      page: target,
      current: typeof item === "number" && target === page,
      disabled: typeof item !== "number" && target === page,
    };
  });
}
