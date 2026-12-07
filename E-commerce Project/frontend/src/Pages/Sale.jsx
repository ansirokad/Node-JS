import Catalog from "./Catalog";

export default function Sale({ data = [] }) {
  const all = Array.isArray(data) ? data : Object.values(data || {}).flat();
  const saleProducts = all.filter((p) => p.oldPrice && p.oldPrice > p.price);

  return (
    <Catalog
      title="SALE"
      data={saleProducts}
      emptyText="Haju koi sale product nathi."
    />
  );
}