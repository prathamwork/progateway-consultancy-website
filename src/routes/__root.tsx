import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  HeadContent,
  Link,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouter,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Analytics } from "@vercel/analytics/react";

import appCss from "../styles.css?url";
import { AnalyticsScripts } from "../components/analytics-scripts";
import { PageScrollControl } from "../components/page-scroll-control";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { StickyActions } from "../components/sticky-actions";
import { SITE } from "../lib/site";
import { jsonLd, organizationSchema } from "../lib/seo";

function NotFoundComponent() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="chip mx-auto">404</p>

        <h1 className="mt-4 text-4xl font-bold">Page not found</h1>

        <p className="mt-3 text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>

        <Link
          to="/"
          className="mt-6 inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover"
        >
          Go home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  const router = useRouter();

  useEffect(() => {
    console.error("Root route error:", error);
  }, [error]);

  const handleRetry = async () => {
    await router.invalidate();
    reset();
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-semibold">Something went wrong</h1>

        <p className="mt-2 text-sm text-muted-foreground">
          Please try again or head back home.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={handleRetry}
            className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
          >
            Try again
          </button>

          <a
            href="/"
            className="rounded-full border border-border-strong px-5 py-2.5 text-sm font-semibold hover:bg-muted"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

const TITLE = `${SITE.name} | Tax, Loan & Business Consultant in ${SITE.city}`;

const DESCRIPTION = `${SITE.tagline} in ${SITE.city}, ${SITE.region}. GST, income tax, registrations, loans, investment and insurance support. Call ${SITE.phone}.`;

export const Route = createRootRouteWithContext<{
  queryClient: QueryClient;
}>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        name: "theme-color",
        content: "#394088",
      },
      {
        title: TITLE,
      },
      {
        name: "description",
        content: DESCRIPTION,
      },
      {
        name: "robots",
        content: "index, follow, max-image-preview:large",
      },
      {
        name: "googlebot",
        content: "index, follow, max-image-preview:large",
      },
      {
        name: "author",
        content: SITE.name,
      },

      ...(import.meta.env.VITE_GSC_VERIFICATION
        ? [
            {
              name: "google-site-verification",
              content: import.meta.env.VITE_GSC_VERIFICATION,
            },
          ]
        : []),

      ...(import.meta.env.VITE_BING_SITE_VERIFICATION
        ? [
            {
              name: "msvalidate.01",
              content: import.meta.env.VITE_BING_SITE_VERIFICATION,
            },
          ]
        : []),

      {
        property: "og:site_name",
        content: SITE.name,
      },
      {
        property: "og:type",
        content: "website",
      },
      {
        property: "og:url",
        content: SITE.url,
      },
      {
        property: "og:title",
        content: TITLE,
      },
      {
        property: "og:description",
        content: DESCRIPTION,
      },
      {
        property: "og:image",
        content: SITE.ogImage,
      },
      {
        property: "og:locale",
        content: "en_IN",
      },

      {
        name: "twitter:card",
        content: "summary_large_image",
      },
      {
        name: "twitter:title",
        content: TITLE,
      },
      {
        name: "twitter:description",
        content: DESCRIPTION,
      },
      {
        name: "twitter:image",
        content: SITE.ogImage,
      },

      {
        name: "geo.placename",
        content: SITE.city,
      },
      {
        name: "geo.region",
        content: `IN-${SITE.region}`,
      },
      {
        name: "geo.position",
        content: `${SITE.geo.latitude};${SITE.geo.longitude}`,
      },
    ],

    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      {
        rel: "icon",
        href: "/favicon.ico",
        sizes: "any",
      },
      {
        rel: "apple-touch-icon",
        href: "/apple-touch-icon.png",
      },
      {
        rel: "manifest",
        href: "/site.webmanifest",
      },
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap",
      },
    ],

    scripts: [jsonLd(organizationSchema())],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN">
      <head>
        <HeadContent />
        <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9907316904563204"
     crossorigin="anonymous"></script>
      </head>

      <body>
        <a
          href="#main-content"
          className="sr-only fixed left-4 top-4 z-[100] rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground focus:not-sr-only"
        >
          Skip to main content
        </a>

        {children}

        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex min-h-dvh flex-col">
        <SiteHeader />

        <main id="main-content" className="flex-1" tabIndex={-1}>
          <Outlet />
        </main>

        <SiteFooter />
        <StickyActions />
        <PageScrollControl />
        <AnalyticsScripts />
        <Analytics />
        <SpeedInsights />
      </div>
    </QueryClientProvider>
  );
}
