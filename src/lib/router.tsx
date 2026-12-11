import {
  Link as RRLink,
  NavLink as RRNavLink,
  useNavigate as useRRNavigate,
  useLocation as useRRLocation,
  useParams as useRRParams,
  useSearchParams as useRRSearchParams,
} from "react-router-dom";
import { forwardRef, useCallback, type AnchorHTMLAttributes } from "react";

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to: string;
  state?: unknown;
  replace?: boolean;
};

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { to, state, replace, ...rest },
  ref,
) {
  return <RRLink ref={ref} to={to} state={state} replace={replace} {...rest} />;
});

export const NavLink = RRNavLink;

export function useNavigate() {
  const navigate = useRRNavigate();
  return useCallback(
    (to: string | number, options?: { replace?: boolean }) => {
      if (typeof to === "number") {
        navigate(to);
        return;
      }
      navigate(to, { replace: options?.replace ?? false });
    },
    [navigate],
  );
}

export function useLocation() {
  return useRRLocation();
}

export function useParams<T extends Record<string, string>>(): Partial<T> {
  return useRRParams() as Partial<T>;
}

export function useSearchParams(): [
  URLSearchParams,
  (next: Record<string, string> | URLSearchParams) => void,
] {
  const [params, setRRParams] = useRRSearchParams();
  const setParams = useCallback(
    (next: Record<string, string> | URLSearchParams) => {
      setRRParams(next);
    },
    [setRRParams],
  );
  return [params, setParams];
}
