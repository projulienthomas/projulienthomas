import Link from 'next/link'

export default function PrivacyPolicy() {
  return (
    <main className="max-w-[46rem] pb-16 sm:pb-24">
      <header className="border-border border-b pt-20 pb-10 sm:pt-28 sm:pb-14">
        <p className="text-muted-foreground font-[family-name:var(--font-geist-mono)] text-xs">
          Mobile app · Legal
        </p>
        <h1 className="mt-5 text-4xl leading-[1.05] font-medium tracking-[-0.045em] text-balance sm:text-5xl">
          Privacy Policy · Choose Your Team
        </h1>
        <p className="text-muted-foreground mt-5 text-sm">
          Last updated: <time dateTime="2026-12-24">December 24, 2026</time>
        </p>
      </header>

      <section
        aria-labelledby="privacy-summary-heading"
        className="border-border border-b py-8 sm:py-10"
      >
        <h2
          id="privacy-summary-heading"
          className="text-xl font-medium tracking-[-0.025em]"
        >
          Your privacy
        </h2>
        <div className="text-muted-foreground mt-4 space-y-4 leading-7 text-pretty">
          <p>
            Choose Your Team has no user accounts, no advertising and no
            analytics. The team draw, the score counter and the history work
            offline.
          </p>
          <p>
            Your games are saved on your phone. The app does not send them to
            the developer. They leave your phone only if you share or export
            them, or if your phone backs up its app data.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="stored-data-heading"
        className="border-border border-b py-8 sm:py-10"
      >
        <h2
          id="stored-data-heading"
          className="text-xl font-medium tracking-[-0.025em]"
        >
          What the app saves on your phone
        </h2>
        <div className="text-muted-foreground mt-4 space-y-4 leading-7 text-pretty">
          <p>The app saves the following in its own storage on your device:</p>
          <ul className="list-disc space-y-2 pl-5">
            <li>
              the score game in progress and your finished games, with the
              scores, rules, dates, playing time and any player or game names
              you type;
            </li>
            <li>the game presets you create;</li>
            <li>
              your settings, such as theme, language, sounds and vibrations;
            </li>
            <li>
              a few technical markers, such as whether you have already played,
              seen an announcement or opened the store’s rating page.
            </li>
          </ul>
          <p>
            Finger positions are used for the draw and are not saved. A draw is
            saved only if you open the score counter with its teams.
          </p>
          <p>
            Finished games stay in the history until you delete them there.
            Uninstalling the app removes its storage from the device. On
            Android, app data may also be included in your device’s own backup,
            depending on your phone’s settings.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="sharing-heading"
        className="border-border border-b py-8 sm:py-10"
      >
        <h2
          id="sharing-heading"
          className="text-xl font-medium tracking-[-0.025em]"
        >
          Sharing a game
        </h2>
        <div className="text-muted-foreground mt-4 space-y-4 leading-7 text-pretty">
          <p>
            You can show a game as a QR code or export games as a file. Both
            contain the names and scores of those games. Anyone who scans the
            code or receives the file can read them. A file goes only where you
            send it from your phone’s share menu.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="permissions-heading"
        className="border-border border-b py-8 sm:py-10"
      >
        <h2
          id="permissions-heading"
          className="text-xl font-medium tracking-[-0.025em]"
        >
          Camera and other permissions
        </h2>
        <div className="text-muted-foreground mt-4 space-y-4 leading-7 text-pretty">
          <p>
            The camera is used only to scan a score QR code shared from another
            phone. The app asks for access when you open the scanner. It does
            not take or save photos or videos. If you refuse, everything else
            still works.
          </p>
          <p>
            The app never records audio. On iPhone, its settings file includes a
            microphone notice because the sound engine that plays the game
            sounds requires that entry.
          </p>
          <p>
            The app also uses vibration and, for the connections described
            below, internet access.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="third-party-heading"
        className="border-border border-b py-8 sm:py-10"
      >
        <h2
          id="third-party-heading"
          className="text-xl font-medium tracking-[-0.025em]"
        >
          Connections and third-party services
        </h2>
        <div className="text-muted-foreground mt-4 space-y-4 leading-7 text-pretty">
          <p>
            When it starts, the app may contact Expo’s update service to check
            for a new version of its code. The request includes your platform,
            the app version and a random identifier created for this
            installation. It may also include the text of a previous crash
            error. As with any internet request, the service receives your IP
            address. Your games and player names are not part of the request.
          </p>
          <p>On Android, QR codes are read with Google’s ML Kit.</p>
          <p>
            If you choose to rate the app, share it or send feedback, the app
            opens your store, share menu or email app. A feedback email is
            prefilled with the app version and your system version, and you can
            edit it before sending.
          </p>
        </div>
      </section>

      <section
        aria-labelledby="children-heading"
        className="border-border border-b py-8 sm:py-10"
      >
        <h2
          id="children-heading"
          className="text-xl font-medium tracking-[-0.025em]"
        >
          Children&apos;s Privacy
        </h2>
        <p className="text-muted-foreground mt-4 leading-7 text-pretty">
          Choose Your Team is suitable for all ages and does not knowingly
          collect any personal information from children.
        </p>
      </section>

      <section
        aria-labelledby="policy-changes-heading"
        className="border-border border-b py-8 sm:py-10"
      >
        <h2
          id="policy-changes-heading"
          className="text-xl font-medium tracking-[-0.025em]"
        >
          Changes to This Policy
        </h2>
        <p className="text-muted-foreground mt-4 leading-7 text-pretty">
          If the app changes in a way that affects privacy, this policy will be
          updated accordingly.
        </p>
      </section>

      <section
        aria-labelledby="privacy-contact-heading"
        className="py-8 sm:py-10"
      >
        <h2
          id="privacy-contact-heading"
          className="text-xl font-medium tracking-[-0.025em]"
        >
          Contact
        </h2>
        <p className="text-muted-foreground mt-4 leading-7 text-pretty">
          If you have any questions about this Privacy Policy, you can contact:
        </p>
        <address className="mt-6 not-italic">
          <p className="font-medium">Julien Thomas</p>
          <a
            href="mailto:contact@hero-app.org"
            className="editorial-underline text-muted-foreground hover:text-foreground mt-1 inline-block"
          >
            contact@hero-app.org
          </a>
        </address>
      </section>

      <nav
        aria-label="Choose Your Team resources"
        className="border-border flex flex-wrap gap-x-7 gap-y-3 border-t pt-8 text-sm"
      >
        <Link href="/choose-your-team/en" className="editorial-underline">
          App overview <span aria-hidden="true">←</span>
        </Link>
        <Link
          href="/choose-your-team/support"
          className="editorial-underline text-muted-foreground hover:text-foreground"
        >
          Support <span aria-hidden="true">→</span>
        </Link>
      </nav>
    </main>
  )
}
