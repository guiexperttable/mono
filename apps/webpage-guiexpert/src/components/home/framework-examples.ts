/**
 * The first example of every framework – ONE list for the home page tabs ("Get started", code-tabs.astro) and the
 * get-started guides (/getstarted/<framework>/, components/getstarted/guide.astro). Both show the same file from
 * training-examples/home/ with the same install command, so they cannot drift apart (prompt 030, stage D).
 */
export interface FrameworkExample {
  id: string;
  label: string;
  icon: string;
  /** the example below training-examples/, as `<Snippet file>` takes it */
  file: string;
  /** file name shown above the code */
  title: string;
  install: string;
  /** the get-started guide */
  guide: string;
  /** the training chapter of the framework */
  chapter: string;
  /** shown as a tab on the home page */
  homeTab: boolean;
}

export const FRAMEWORK_EXAMPLES: FrameworkExample[] = [
  { id: "react", label: "React", icon: "frameworks/react", file: "examples/home/react.tsx", title: "OrderTable.tsx",
    install: "npm i @guiexpert/table @guiexpert/react-table", guide: "/getstarted/react/", chapter: "/training/react/",
    homeTab: true },
  { id: "angular", label: "Angular", icon: "frameworks/angular", file: "examples/home/angular.ts", title: "order-table.component.ts",
    install: "npm i @guiexpert/table @guiexpert/angular-table@22   # major = your Angular major (14 – 22)",
    guide: "/getstarted/angular/", chapter: "/training/angular/", homeTab: true },
  { id: "vue", label: "Vue", icon: "frameworks/vue", file: "examples/home/vue.vue", title: "OrderTable.vue",
    install: "npm i @guiexpert/table @guiexpert/vue3-table", guide: "/getstarted/vue/", chapter: "/training/vue/",
    homeTab: true },
  { id: "svelte", label: "Svelte", icon: "frameworks/svelte", file: "examples/home/svelte.svelte", title: "OrderTable.svelte",
    install: "npm i @guiexpert/table @guiexpert/svelte-table", guide: "/getstarted/svelte/",
    chapter: "/training/one-model-every-framework/", homeTab: true },
  { id: "wc", label: "Web Component", icon: "frameworks/lit", file: "examples/home/web-component.ts", title: "main.ts",
    install: "npm i @guiexpert/table @guiexpert/webcomponent-table", guide: "/getstarted/webcomponent/",
    chapter: "/training/web-component-and-cdn/", homeTab: true },
  { id: "ts", label: "TypeScript", icon: "frameworks/js", file: "examples/home/typescript.ts", title: "main.ts",
    install: "npm i @guiexpert/table", guide: "/getstarted/plainjs/", chapter: "/training/first-table/", homeTab: true },
  // no tab on the home page (it works like React) – but its own guide
  { id: "preact", label: "Preact", icon: "frameworks/preact", file: "examples/home/preact.tsx", title: "OrderTable.tsx",
    install: "npm i @guiexpert/table @guiexpert/preact-table", guide: "/getstarted/preact/",
    chapter: "/training/one-model-every-framework/", homeTab: false }
];

export function getFrameworkExample(id: string): FrameworkExample {
  const example = FRAMEWORK_EXAMPLES.find(e => e.id === id);
  if (!example) throw new Error(`framework-examples: unknown framework "${id}"`);
  return example;
}
