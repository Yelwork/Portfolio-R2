/**
 * GitHub Pages is a static host: there is no server to check a password cookie,
 * so server-side page protection is disabled and every page is built statically.
 * Keep `protectedRoutes` in once-ui.config.ts empty.
 */
export async function canViewPath(_path: string): Promise<boolean> {
  return true;
}
