import { type RouteConfig, index, route } from '@react-router/dev/routes';

export default [
  index('routes/Home.tsx'),
  route('about', 'routes/About.tsx'),
  route('form-data', 'routes/FormData.tsx'),
  // route('redux', 'routes/Redux.tsx'),
  route('*', './routes/Error.tsx'),
] satisfies RouteConfig;
