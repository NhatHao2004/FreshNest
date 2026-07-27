import { useState, useEffect } from "react";

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Wire up Firebase auth listener
    setLoading(false);
  }, []);

  return { user, loading };
};
