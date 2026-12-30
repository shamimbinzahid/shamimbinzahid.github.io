import { Anaheim, Google_Sans_Code, Recursive } from "next/font/google";
import "./globals.css";
import Script from "next/script";
import DarkModeToggle from "./components/DarkModeToggle";
import GotoTopFAB from "./components/GotoTopFAB";
import { PageShell } from "./components/PageShell";

const displayFont = Recursive({
  subsets: ["latin"],
  variable: "--font-display",
});

export const metadata = {
  title: "Shamim Bin Zahid",
  description: "Product, Usability, Engineering, Design",
};

const isProduction = process.env.NODE_ENV === "production";

const GoogleAnalytics = () => {
  return (
    <>
      <Script
        strategy="afterInteractive"
        src="https://www.googletagmanager.com/gtag/js?id=G-9RRRYEHJBK"
      />
      <Script id="ga-id" strategy="afterInteractive">
        {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-9RRRYEHJBK');
          `}
      </Script>
    </>
  );
};

const Clarity = () => {
  return (
    <Script type="text/javascript" strategy="afterInteractive" id="clarity">
      {`(function(c,l,a,r,i,t,y){
          c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
          t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
          y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
      })(window, document, "clarity", "script", "toorfi6hfi");`}
    </Script>
  );
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${displayFont.variable}`}>
      <head>
        <link rel="icon" href="/shamim.ico" type="image/jpeg" sizes="32x32" />
        <meta name="google-site-verification" content="LBVaADvhEAQ71RT5noFGfqymwq9No4ZYCQNRUMZ-KcA" />
      </head>
      <body className={`${displayFont.className}`}>
        <DarkModeToggle /> 
        <GotoTopFAB />
        <PageShell
          outerClassName="bg-amber-100/10"
          articleClassName="max-w-4xl gap-8 text-font-main text-start p-4"
        >
          {children}
        </PageShell>
        {isProduction && (
          <>
            <GoogleAnalytics />
            <Clarity />
          </>
        )}
      </body>
    </html>
  );
}
