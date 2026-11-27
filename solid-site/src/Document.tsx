import type { ParentProps } from "solid-js";
import { HydrationScript } from "@solidjs/web";
import { basePath } from "./utils/base";

export default function Document(props: ParentProps) {
  return (
    <html lang="pl-PL">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0c0d0e" />
        <meta name="color-scheme" content="light" />
        <base href={`${basePath}/`} />
        <link rel="icon" href="favicon.svg" type="image/svg+xml" />
        <link rel="icon" href="favicon-32.png" sizes="32x32" type="image/png" />
        <link rel="apple-touch-icon" href="apple-touch-icon.png" />
        <HydrationScript />
      </head>
      <body>
        <div id="app">{props.children}</div>
      </body>
    </html>
  );
}
