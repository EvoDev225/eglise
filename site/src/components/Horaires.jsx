import config, { lienWhatsApp } from '../config.js'
import { useDemande } from '../demande.jsx'
import { useMaintenant } from '../temps.js'
import { Bougie, Fleche, IconeMessage, Label, Lignes, Reveal } from './ui.jsx'

// Panneau argile des horaires (messes, confessions, adoration), avec la statue en fondu à droite
export default function Horaires() {
  const f = config.horaires
  const jour = useMaintenant().getDay()
  const { allerAuxDons } = useDemande()

  return (
    <section id="horaires" className="sur-sombre relative overflow-hidden bg-argile text-lin" aria-labelledby="titre-horaires">
      {/* statue en fondu */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-[70%] opacity-35 md:w-[44%] md:opacity-60 lg:w-[34%]" aria-hidden="true">
        <img
          src={f.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover mix-blend-luminosity [mask-image:linear-gradient(to_left,black_35%,transparent)]"
          style={{ objectPosition: '50% 20%' }}
        />
      </div>

      <div className="conteneur relative py-16 md:py-24">
        <div className="max-w-[880px]">
          <Reveal>
            <Label clair>{f.label}</Label>
          </Reveal>
          <Lignes id="titre-horaires" lignes={['Venir', 'prier']} className="t-titre mt-4 text-[clamp(44px,11vw,64px)] md:text-[clamp(64px,6vw,96px)]" classeItalique="text-sable" />

          <div className="mt-10 grid grid-cols-1 gap-x-12 gap-y-9 md:mt-14 md:grid-cols-2">
            {f.blocs.map((b, i) => (
              <Reveal key={b.titre} delay={(i % 2) * 0.08} className="border-t border-lin/30 pt-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="t-titre min-w-0 text-[28px] md:text-[32px]">{b.titre}</h3>
                  {b.lignes.some((l) => l.jours.includes(jour)) && (
                    <span className="mt-2 flex-none rounded-full bg-or px-2.5 py-1 text-[11px] font-extrabold tracking-[0.1em] text-ebene uppercase">{f.aujourdhui}</span>
                  )}
                </div>
                <ul className="mt-3 flex flex-col gap-1.5">
                  {b.lignes.map((l) => {
                    const actif = l.jours.includes(jour)
                    return (
                      <li
                        key={l.quand + l.heures}
                        className={`-mx-3 flex flex-wrap items-baseline gap-x-2 rounded-[12px] px-3 py-1.5 text-[16px] ${actif ? 'bg-lin/12' : ''}`}
                      >
                        <span className="flex items-center gap-2 font-extrabold">
                          {actif && <span className="respire h-2 w-2 flex-none rounded-full bg-or" aria-hidden="true" />}
                          {l.quand}
                        </span>
                        <span className="text-lin/85">{l.heures}</span>
                      </li>
                    )
                  })}
                </ul>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="mt-11 flex flex-wrap gap-3">
            <button type="button" onClick={() => allerAuxDons('messe')} className="btn max-w-full bg-lin text-argile whitespace-normal hover:bg-white">
              <Bougie size={17} />
              {f.boutonIntention}
            </button>
            <a href={lienWhatsApp(f.messagePretre)} target="_blank" rel="noopener noreferrer" className="btn btn-verre">
              <IconeMessage size={17} />
              {f.boutonPretre}
              <Fleche size={16} />
            </a>
          </Reveal>
        </div>
      </div>
      {/* liseré olive, comme un ruban liturgique */}
      <div className="h-[10px] bg-olive" aria-hidden="true" />
    </section>
  )
}
