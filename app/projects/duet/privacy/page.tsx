import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

const title = "Duet Privacy Policy | Next Wave Agentic";
const description =
  "How Duet stores piano practice sessions, handles app updates and lets you delete your data.";
const path = "/projects/duet/privacy";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: "website" },
  twitter: { card: "summary", title, description },
};

export default function DuetPrivacyPage() {
  return (
    <>
      <Header />
      <main className="mx-auto max-w-3xl px-5 pt-28 pb-20 sm:px-8 md:pt-36">
        <article>
          <Link
            href="/projects/duet"
            className="agency-kicker transition-colors hover:text-neon-pink"
          >
            Back to Duet
          </Link>
          <h1 className="mt-5 text-4xl font-semibold sm:text-6xl">
            Duet Privacy Policy
          </h1>
          <p className="mt-4 text-cool-white/75">
            Last updated <time dateTime="2026-12-05">December 5, 2026</time>
          </p>
          <p className="mt-8 text-xl leading-relaxed">
            This policy covers Duet Chord &amp; Scales Companion for iPhone
            and iPad and the Duet web app. You can practice without an account. Your practice library
            stays on your device.
          </p>

          <div className="mt-10 space-y-9 border-t border-muted-indigo pt-9 text-lg leading-relaxed text-cool-white/90 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-cool-white [&_a]:underline [&_a]:underline-offset-4 [&_a]:transition-colors [&_a:hover]:text-neon-pink">
            <section>
              <h2>What Duet saves</h2>
              <p>
                Duet saves session names, chords, scales, hand pairings, the
                selected session, tempo and repeat settings so you can pick up
                where you left off. The mobile app uses local app storage.
                The web app uses your browser’s local storage. Duet does not
                upload your library to our servers or sync it across devices.
              </p>
              <p className="mt-4">
                Duet generates piano sounds on your device. It does not use
                your microphone or record your playing.
              </p>
            </section>

            <section>
              <h2>How to delete your data</h2>
              <p>
                Saved sessions remain available until you delete them or clear
                the stored data. To remove one, open <strong>Sessions</strong>,
                tap the session’s trash icon and confirm deletion.
                To remove all local sessions and settings, delete the app and
                its data from your device or clear site data for the Duet web
                app in your browser. Offloading the app can leave its data on
                your device. Device backups may keep a copy depending
                on your backup settings.
              </p>
            </section>

            <section>
              <h2>App updates and web hosting</h2>
              <p>
                The mobile app checks for updates through Expo over an
                encrypted connection. Expo receives
                your IP address, a random identifier for the app installation,
                platform and version details, and, if an update fails, details
                such as the failed update ID and a short launch error message.
                Expo uses these records to deliver
                updates, measure installations and diagnose failures. These
                checks do not send your practice library.
              </p>
              <p className="mt-4">
                Expo retains launch error text in request logs for three days.
                See{" "}
                <a href="https://docs.expo.dev/eas-update/store-privacy-declarations/">
                  Expo’s update data disclosure
                </a>{" "}
                and <a href="https://expo.dev/privacy">privacy policy</a> for
                details about other records and retention.
              </p>
              <p className="mt-4">
                Apple handles App Store downloads, iCloud backups and
                TestFlight feedback under its own{" "}
                <a href="https://www.apple.com/legal/privacy/">privacy policy</a>.
              </p>
              <p className="mt-4">
                When you open Duet in a browser, the hosting provider receives
                your IP address and browser request details to serve and secure
                the web app.
              </p>
            </section>

            <section>
              <h2>Advertising and tracking</h2>
              <p>
                Duet has no ads and does not track you across apps or websites.
                We do not sell personal information or share it for targeted
                advertising.
              </p>
            </section>

            <section>
              <h2>Questions and privacy requests</h2>
              <p>
                Email <a href="mailto:jay@nwaapps.com">jay@nwaapps.com</a>{" "}
                with questions or to request a review or deletion of support
                correspondence. We use your email address and the information
                you include to respond and follow up. Please leave sensitive
                information out of screenshots.
              </p>
              <p className="mt-4">
                We’ll post any changes to this policy here and update the date
                above.
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
