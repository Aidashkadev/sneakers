export const formatPrice = (price) => {
  return new Intl.NumberFormat("ru-RU").format(price) + " сом";
};

export const filterSneakers = (items, searchQuery, selectedBrand) => {
  return items.filter((item) => {
    const matchesSearch = item.name
      ?.toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesBrand =
      selectedBrand === "All" || item.brand === selectedBrand;
    return matchesSearch && matchesBrand;
  });
};

export const getBrands = (items) => {
  const brands = items.map((item) => item.brand);
  return ["All", ...new Set(brands)];
};