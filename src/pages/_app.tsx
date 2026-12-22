import { Layout } from "@/components/Layout";
import { ScheduleProvider } from "@/contexts/ScheduleContext";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Chakra_Petch, JetBrains_Mono } from "next/font/google";

const chakraPetch = Chakra_Petch({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
});

export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <style jsx global>{`
        :root {
          --font-chakra-petch: ${chakraPetch.style.fontFamily};
          --font-jetbrains-mono: ${jetbrainsMono.style.fontFamily};
        }
      `}</style>
      <ScheduleProvider>
      <Layout>
        <Component {...pageProps} />
      </Layout>
      </ScheduleProvider>
    </>
  );
}
