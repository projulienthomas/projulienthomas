import Image from 'next/image'
import { sectionLabelClassName, VirtualdrumNav } from './shared'
import icon from './icon.png'

const features = [
  {
    title: 'Real drum sounds',
    body: 'Sampled acoustic kit with several velocity layers, plus real brushes for country and jazz grooves.',
  },
  {
    title: '38 grooves, 9 styles',
    body: 'Rock, pop, blues, funk, metal, reggae, jazz, latin and country, in 4/4, 3/4, 6/8 and 12/8. Plus a plain metronome.',
  },
  {
    title: 'Tempo that feels right',
    body: 'Tap tempo, 40 to 240 BPM, and a gentle vibration when the slider lands on the groove’s suggested tempo.',
  },
  {
    title: 'Fills and count-in',
    body: 'An automatic fill every 4 or 8 bars, and a bar of clicks before the groove starts.',
  },
  {
    title: 'Mix it to your amp',
    body: 'Master volume and a three-band equalizer (bass, middle, treble).',
  },
  {
    title: 'Offline, private, free',
    body: 'No account, no ads, no tracking. The screen stays awake while the drums play.',
  },
]

export default function VirtualdrumLanding() {
  return (
    <main className="pb-16 sm:pb-24">
      <header className="border-border border-b pt-20 pb-12 sm:pt-28 sm:pb-16">
        <Image
          src={icon}
          alt=""
          width={88}
          height={88}
          className="rounded-[22%]"
          priority
        />
        <p className={`${sectionLabelClassName} mt-8`}>Mobile app · iPhone</p>
        <h1 className="mt-5 max-w-[44rem] text-4xl leading-[1.02] font-medium tracking-[-0.05em] text-balance sm:text-6xl">
          virtualdrum
        </h1>
        <p className="text-muted-foreground mt-6 max-w-[38rem] text-lg leading-8 text-pretty">
          A drum machine to play along with. Pick a groove, set the tempo, press
          play and practice your guitar with a real-sounding drummer.
        </p>
        <p className="text-muted-foreground mt-4 max-w-[38rem] text-base leading-7 text-pretty">
          Coming soon to the App Store.
        </p>
      </header>

      <section
        aria-labelledby="features-heading"
        className="border-border border-b py-10 sm:py-12"
      >
        <h2 id="features-heading" className={sectionLabelClassName}>
          Features
        </h2>
        <ul className="mt-8 grid gap-8 sm:grid-cols-2">
          {features.map((feature) => (
            <li key={feature.title} className="max-w-[28rem]">
              <h3 className="text-lg font-medium tracking-[-0.02em]">
                {feature.title}
              </h3>
              <p className="text-muted-foreground mt-3 text-sm leading-6">
                {feature.body}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <div className="pt-0">
        <VirtualdrumNav current="/virtualdrum" />
      </div>
    </main>
  )
}
