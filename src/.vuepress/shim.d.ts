declare module "*.vue" {
  import type { ComponentOptions } from "vue";
  const component: ComponentOptions;
  export default component;
}

declare module "@internal/themePlumeData" {
  export const themeData: { locales?: Record<string, unknown> };
}
