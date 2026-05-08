import { useEffect, useState } from "react";
import { createClient } from "../supabase/client";

export default function getUser() {
  const [user, setUser] = useState<object | null>(null);

  useEffect(() => {
    const getUser = async () => {
      const supabase = createClient();
      const { data, error } = await supabase.auth.getUser();

      if (error) {
        console.error(error);
        return;
      }

      if (data?.user) {
        setUser(data.user);
      }
    };

    getUser();
  }, []);

  return user;
}
