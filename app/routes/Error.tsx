import type { Route } from '../+types/root';

export const loader = () => {
  throw new Response('Not Found', { status: 404 });
};

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
  // const error = useRouteError(); {
  console.log('error', error);
  // console.log('isRouteErrorResponse(error)', isRouteErrorResponse(error))
  return <div className=' bg-amber-950 min-h-screen text-white'>Not fount</div>;
}
