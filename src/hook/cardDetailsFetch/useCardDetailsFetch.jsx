"use client";

import { useEffect, useState } from "react";

const useCardDetailsFetch = (id) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProductDetails = async () => {
    if (!id) return;

    try {
      setLoading(true);
      setError(null);

      const res = await fetch(`/api/products?id=${id}`);

      if (!res.ok) {
        throw new Error("Failed to fetch product details");
      }

      const data = await res.json();
      setProduct(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductDetails();
  }, [id]);

  return { product, loading, error, refresh: fetchProductDetails };
};

export default useCardDetailsFetch;
