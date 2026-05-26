import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type Route = "/" | "/about" | "/services" | "/gallery" | "/contact";

interface RouterCtx {
  path: Route;
  navigate: (to: Route) => void;
}

const Ctx = createContext<RouterCtx>({ path: "/", navigate: () => {} });

const validRoutes: Route[] = ["/", "/about", "/services", "/gallery", "/contact"];

function parseHash(): Route {
  const h = window.location.hash.replace(/^#/, "") as Route;
  return validRoutes.includes(h) ? h : "/";
}

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState<Route>(() =>
    typeof window === "undefined" ? "/" : parseHash()
  );

  useEffect(() => {
    const onHash = () => setPath(parseHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const navigate = (to: Route) => {
    window.location.hash = to;
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  };

  return <Ctx.Provider value={{ path, navigate }}>{children}</Ctx.Provider>;
}

export function useRouter() {
  return useContext(Ctx);
}

export type { Route };
