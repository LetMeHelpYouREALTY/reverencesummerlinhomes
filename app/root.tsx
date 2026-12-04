import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router'
import type { LinksFunction, MetaFunction } from 'react-router'
import { config } from '~/lib/config'
import { getRealScoutWidgetScriptUrl } from '~/lib/mcp'
import './app.css'

export const links: LinksFunction = () => [
  // Preconnect to external origins for faster resource loading (critical path)
  { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
  {
    rel: 'preconnect',
    href: 'https://fonts.gstatic.com',
    crossOrigin: 'anonymous',
  },
  { rel: 'preconnect', href: 'https://www.googletagmanager.com' },
  { rel: 'dns-prefetch', href: 'https://www.google-analytics.com' },
  // Load fonts asynchronously with font-display: swap (already in URL)
  // Using only essential font weights to reduce payload (400, 600, 700)
  {
    rel: 'stylesheet',
    href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Playfair+Display:wght@400;600;700&display=swap',
  },
  { rel: 'icon', href: '/favicon.ico' },
  { rel: 'apple-touch-icon', href: '/favicon.ico' },
]

export const meta: MetaFunction = () => [
  // Basic meta tags
  { title: config.seo.siteName },
  { name: 'description', content: config.seo.description },
  { name: 'keywords', content: config.seo.keywords.join(', ') },
  { name: 'author', content: config.agent.name },
  { name: 'robots', content: 'index, follow' },
  { name: 'language', content: 'en-US' },
  { name: 'revisit-after', content: '7 days' },

  // Open Graph meta tags
  { property: 'og:type', content: 'website' },
  { property: 'og:site_name', content: config.seo.siteName },
  { property: 'og:title', content: config.seo.siteName },
  { property: 'og:description', content: config.seo.description },
  { property: 'og:url', content: config.seo.siteUrl },
  // Note: Using PNG for better compatibility. SVG works for Facebook but PNG is universally supported
  {
    property: 'og:image',
    content: `${config.seo.siteUrl}/images/og-image.png`,
  },
  { property: 'og:image:width', content: '1200' },
  { property: 'og:image:height', content: '630' },
  {
    property: 'og:image:alt',
    content: `${config.agent.name} - Las Vegas Real Estate Expert`,
  },
  { property: 'og:locale', content: 'en_US' },

  // Twitter Card meta tags
  // Note: Twitter requires PNG, JPG, WEBP, or GIF - SVG is NOT supported
  { name: 'twitter:card', content: 'summary_large_image' },
  { name: 'twitter:site', content: '@drjanduffy' },
  { name: 'twitter:creator', content: '@drjanduffy' },
  { name: 'twitter:title', content: config.seo.siteName },
  { name: 'twitter:description', content: config.seo.description },
  {
    name: 'twitter:image',
    content: `${config.seo.siteUrl}/images/twitter-image.png`,
  },
  {
    name: 'twitter:image:alt',
    content: `${config.agent.name} - Las Vegas Real Estate Expert`,
  },

  // Additional SEO meta tags
  { name: 'geo.region', content: 'US-NV' },
  { name: 'geo.placename', content: 'Las Vegas' },
  { name: 'geo.position', content: '36.1699;-115.1398' },
  { name: 'ICBM', content: '36.1699, -115.1398' },

  // Business/Local SEO
  {
    name: 'business:contact_data:street_address',
    content: config.agent.office.address,
  },
  { name: 'business:contact_data:locality', content: config.agent.office.city },
  { name: 'business:contact_data:region', content: config.agent.office.state },
  {
    name: 'business:contact_data:postal_code',
    content: config.agent.office.zip,
  },
  { name: 'business:contact_data:country_name', content: 'United States' },
]

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* Google Search Console verification — set GOOGLE_SITE_VERIFICATION in Vercel env */}
        {process.env['GOOGLE_SITE_VERIFICATION'] && (
          <meta
            name="google-site-verification"
            content={process.env['GOOGLE_SITE_VERIFICATION']}
          />
        )}
        <Meta />
        <Links />

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'RealEstateAgent',
              name: config.agent.name,
              description: config.seo.description,
              url: config.seo.siteUrl,
              telephone: config.contact.phone,
              email: config.contact.email,
              address: {
                '@type': 'PostalAddress',
                streetAddress: config.agent.office.address,
                addressLocality: config.agent.office.city,
                addressRegion: config.agent.office.state,
                postalCode: config.agent.office.zip,
                addressCountry: 'US',
              },
              areaServed: [
                {
                  '@type': 'Place',
                  name: 'Reverence Summerlin',
                  address: {
                    '@type': 'PostalAddress',
                    streetAddress: config.agent.office.address,
                    addressLocality: config.agent.office.city,
                    addressRegion: config.agent.office.state,
                    postalCode: config.agent.office.zip,
                    addressCountry: 'US',
                  },
                },
                {
                  '@type': 'Place',
                  name: 'Monument at Reverence',
                  address: {
                    '@type': 'PostalAddress',
                    addressLocality: 'Las Vegas',
                    addressRegion: 'NV',
                    postalCode: '89134',
                    addressCountry: 'US',
                  },
                },
                {
                  '@type': 'City',
                  name: 'Summerlin',
                  containedInPlace: {
                    '@type': 'State',
                    name: 'Nevada',
                  },
                },
              ],
              hasCredential: [
                {
                  '@type': 'EducationalOccupationalCredential',
                  name: 'Certified Summerlin Specialist',
                },
                {
                  '@type': 'EducationalOccupationalCredential',
                  name: 'Featured Pulte Homes Agent',
                },
              ],
              knowsAbout: [
                'Reverence Summerlin Real Estate',
                'Monument at Reverence',
                'Pulte Homes Las Vegas',
                'Summerlin West Real Estate',
                'Las Vegas Real Estate',
                'New Construction',
                'Home Buying',
                'Home Selling',
                'Relocation Services',
              ],
              image: `${config.seo.siteUrl}/images/dr-jan-duffy.svg`,
              sameAs: [
                config.social.facebook,
                config.social.instagram,
                config.social.linkedin,
                config.social.youtube,
              ],
            }),
          }}
        />

        {/* RealScout Office Listings Widget Script - Load once for all widgets */}
        {/* Script URL is managed via MCP configuration */}
        <script src={getRealScoutWidgetScriptUrl()} type="module" async />

        {/* RealScout Widget Styles */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
              /* Office Listings Widget Styles */
              realscout-office-listings {
                --rs-listing-divider-color: #0e64c8;
                width: 100%;
              }
              
              /* Ensure widget is responsive */
              realscout-office-listings * {
                box-sizing: border-box;
              }
              
              /* Advanced Search Widget Styles */
              realscout-advanced-search {
                --rs-as-button-text-color: #ffffff;
                --rs-as-background-color: #ffffff;
                --rs-as-button-color: #e85d04;
                --rs-as-widget-width: 100% !important;
              }
              
              /* Ensure advanced search widget is responsive */
              realscout-advanced-search * {
                box-sizing: border-box;
              }
              
              @media (max-width: 768px) {
                realscout-advanced-search {
                  --rs-as-widget-width: 100% !important;
                }
              }
              
              /* Home Value Widget Styles - RealScout Configuration */
              realscout-home-value {
                --rs-hvw-background-color: #ffffff;
                --rs-hvw-title-color: #000000;
                --rs-hvw-subtitle-color: rgba(28, 30, 38, 0.5);
                --rs-hvw-primary-button-text-color: #ffffff;
                --rs-hvw-primary-button-color: rgb(35, 93, 137);
                --rs-hvw-secondary-button-text-color: rgb(35, 93, 137);
                --rs-hvw-secondary-button-color: #ffffff;
                --rs-hvw-widget-width: auto;
              }
              
              /* Ensure home value widget is responsive */
              realscout-home-value * {
                box-sizing: border-box;
              }
            `,
          }}
        />

        {/* Google Analytics - Deferred to improve LCP and reduce main thread blocking */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              // Defer Google Analytics loading until after page interactive (reduces TBT)
              if ('requestIdleCallback' in window) {
                // Use requestIdleCallback if available (Chrome, Edge)
                requestIdleCallback(function() {
                  loadGoogleAnalytics();
                }, { timeout: 2000 });
              } else {
                // Fallback: load after page load event
                window.addEventListener('load', function() {
                  setTimeout(loadGoogleAnalytics, 1000);
                });
              }
              
              function loadGoogleAnalytics() {
                // Load Google Tag Manager asynchronously
                var script = document.createElement('script');
                script.async = true;
                script.defer = true;
                script.src = 'https://www.googletagmanager.com/gtag/js?id=G-9HKNXWWHTR';
                document.head.appendChild(script);
                
                script.onload = function() {
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', 'G-9HKNXWWHTR', {
                    'send_page_view': false,
                    'anonymize_ip': true,
                    'transport_type': 'beacon'
                  });
                  // Send pageview manually after initialization
                  gtag('event', 'page_view', {
                    'send_to': 'G-9HKNXWWHTR'
                  });
                };
              }
            `,
          }}
        />
        {/* Google Ads Tag — inert until NEXT_PUBLIC_GOOGLE_TAG_ID is set */}
        {process.env['NEXT_PUBLIC_GOOGLE_TAG_ID'] && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${process.env['NEXT_PUBLIC_GOOGLE_TAG_ID']}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  function gtag(){dataLayer.push(arguments);}
                  gtag('js', new Date());
                  gtag('config', '${process.env['NEXT_PUBLIC_GOOGLE_TAG_ID']}');
                `,
              }}
            />
          </>
        )}
              <script
          id="fub-widget-tracker"
          dangerouslySetInnerHTML={{
            __html: `(function(w,i,d,g,e,t){w["WidgetTrackerObject"]=g;(w[g]=w[g]||function() {(w[g].q=w[g].q||[]).push(arguments);}),(w[g].ds=1*new Date());(e="script"), (t=d.createElement(e)),(e=d.getElementsByTagName(e)[0]);t.async=1;t.src=i; e.parentNode.insertBefore(t,e);}) (window,"https://widgetbe.com/agent",document,"widgetTracker"); window.widgetTracker("create", "WT-XQHVYQWW"); window.widgetTracker("send", "pageview");`,
          }}
        />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
        <script defer src="/_vercel/insights/script.js"></script>
        <script defer src="/_vercel/speed-insights/script.js"></script>
      </body>
    </html>
  )
}

export default function App() {
  return <Outlet />
}
