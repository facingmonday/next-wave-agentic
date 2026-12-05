import Image from "next/image";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProjectHelpCTA } from "@/components/ProjectHelpCTA";
import { buildProjectMetadata } from "@/lib/project-metadata";
import { SongExamples } from "./SongExamples";

export const metadata = buildProjectMetadata("duet");

export default function DuetPage() {
  return (
    <>
      <Header />
      <main>
        <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 pt-28 pb-16 sm:px-8 md:pt-40 md:pb-24 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="agency-kicker">Piano practice app</p>
            <h1 className="mt-4 text-7xl font-semibold md:text-8xl">Duet</h1>
            <p className="mt-6 max-w-xl text-xl leading-relaxed text-cool-white/90">
              Build your own chord progression. Play the chords with your
              left hand and use the scale on the right to find the melody
              you’d normally sing.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="https://duet-piano-jp-4286.facingmonday.chatgpt.site/"
                className="rounded-full bg-cool-white px-6 py-3 font-semibold text-night-navy transition-transform hover:scale-105"
              >
                Open Duet <span aria-hidden="true">↗</span>
              </a>
              <Link
                href="/projects"
                className="font-medium transition-colors hover:text-neon-pink"
              >
                All projects
              </Link>
            </div>
          </div>
          <Image
            src="/images/duet/practice.png"
            alt="Duet highlighting the E major chord in green and the E major scale in purple, with numbered finger positions"
            width={1024}
            height={680}
            sizes="(min-width: 1280px) 710px, (min-width: 1024px) 56vw, 100vw"
            priority
            className="w-full rounded-2xl border border-cool-white/15 shadow-2xl lg:col-span-3"
          />
        </section>

        <section className="agency-shell">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-2 lg:gap-20">
            <div className="lg:order-last">
              <p className="agency-kicker">Practice by ear</p>
              <h2 className="mt-4 text-4xl font-semibold md:text-5xl">
                Build your own progression
              </h2>
              <ol className="mt-6 list-decimal space-y-5 pl-6 text-lg leading-relaxed text-cool-white/90">
                <li className="pl-2">
                  Open <strong>Sessions</strong>, tap <strong>New session</strong>
                  {" "}and name it after the song you want to practice.
                </li>
                <li className="pl-2">
                  Choose <strong>Fixed right</strong> (on the web, <strong>Same
                  right hand for every step</strong>). Set the right hand to
                  the song’s scale. The editor pictured here uses E major.
                  Choose C major for the songs below.
                </li>
                <li className="pl-2">
                  Pick the first left-hand chord, then tap <strong>Add step</strong>
                  {" "}for each new row, even when a chord repeats. For the first
                  song, enter C major, C major, G major and C major. Use the
                  arrows to reorder steps.
                </li>
                <li className="pl-2">
                  Tap <strong>Save</strong>. Play the chords alone while you
                  sing the tune. Once the changes feel easy, play what you
                  sang with your right hand.
                </li>
              </ol>
            </div>
            <Image
              src="/images/duet/editor.png"
              alt="Session editor with five left-hand chords and a fixed E major scale for the right hand"
              width={1024}
              height={768}
              sizes="(min-width: 1280px) 568px, (min-width: 1024px) 45vw, 100vw"
              className="w-full rounded-2xl"
            />
          </div>
        </section>
        <SongExamples />
        <section id="support" className="mx-auto max-w-7xl border-t border-muted-indigo px-5 py-16 sm:px-8 md:py-24">
          <p className="agency-kicker">Duet support</p>
          <h2 className="mt-4 text-4xl font-semibold">Need help with Duet?</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-cool-white/85">
            To change a chord or scale, tap Edit session and choose a step.
            To hear one hand, tap the speaker above its keyboard. Your sessions
            are saved on this device, so check here before deleting the app.
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-cool-white/85">
            For help, email <a className="underline underline-offset-4" href="mailto:jay@nwaapps.com">jay@nwaapps.com</a>.
            Include your device model, app version and what happened.
          </p>
          <Link className="mt-6 inline-block font-medium underline underline-offset-4 hover:text-neon-pink" href="/projects/duet/privacy">
            Duet privacy policy
          </Link>
        </section>
        <ProjectHelpCTA />
      </main>
      <Footer />
    </>
  );
}
