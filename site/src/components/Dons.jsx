import { AnimatePresence, motion } from 'framer-motion'
import config, { lienWhatsApp } from '../config.js'
import { useDemande } from '../demande.jsx'
import { Bougie, Coeur, IconeCoche, IconeMessage, Label, Lignes, Reveal, ease } from './ui.jsx'

const f = config.dons

// Lignes du récapitulatif (et du message WhatsApp) selon l'onglet
function lignesRecap(d) {
  if (d.onglet === 'don') {
    const cause = f.causes.find((c) => c.id === d.cause)
    return [
      ['Je soutiens', cause?.nom],
      ['Fréquence', d.frequence],
      ['Moyen', d.moyen],
      ['Prénom', d.prenom.trim()],
    ]
  }
  return [
    ['Intention', d.intention],
    ['Pour', d.pourQui.trim()],
    ['Quand', d.quand],
    ['Prénom', d.prenom.trim()],
  ]
}

const estComplet = (d) => lignesRecap(d).every(([, v]) => !!v)

function message(d) {
  const lignes = lignesRecap(d)
    .filter(([, v]) => v)
    .map(([k, v]) => `• ${k} : ${v}`)
  return [f.intro[d.onglet], '', ...lignes, '', f.fin].join('\n')
}

function Etape({ n, titre, children }) {
  return (
    <fieldset className="min-w-0 border-t border-sable pt-6 first:border-t-0 first:pt-0">
      <legend className="flex items-center gap-3 text-[17px] font-extrabold text-terre">
        <span className="t-titre grid h-9 w-9 place-items-center rounded-full bg-argile text-[18px] text-lin">{n}</span>
        {titre}
      </legend>
      <div className="mt-4">{children}</div>
    </fieldset>
  )
}

function Puces({ options, valeur, onChoix }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((o) => (
        <button key={o} type="button" className="puce" aria-pressed={valeur === o} onClick={() => onChoix(valeur === o ? null : o)}>
          {o}
        </button>
      ))}
    </div>
  )
}

export default function Dons() {
  const { demande: d, choisir } = useDemande()
  const ok = estComplet(d)
  const recap = lignesRecap(d)
  const faits = recap.filter(([, v]) => v).length

  return (
    <section id="dons" className="relative overflow-hidden bg-creme py-20 md:py-28" aria-labelledby="titre-dons">
      <div className="conteneur">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div>
            <Reveal>
              <Label>{f.label}</Label>
            </Reveal>
            <Lignes id="titre-dons" lignes={f.titre} className="t-titre mt-4 text-[clamp(42px,10.5vw,64px)] text-terre md:text-[clamp(64px,6vw,96px)]" classeItalique="text-braise" />
          </div>
          <Reveal as="p" delay={0.1} className="max-w-[460px] text-[17px] leading-[1.65] text-brun lg:justify-self-end">
            {f.texte}
          </Reveal>
        </div>

        {/* onglets */}
        <div className="mt-10 grid w-full grid-cols-2 rounded-full sm:inline-grid sm:w-auto border border-sable bg-lin p-1.5 md:mt-14" role="tablist" aria-label="Type de demande">
          {['don', 'messe'].map((o) => (
            <button
              key={o}
              type="button"
              role="tab"
              aria-selected={d.onglet === o}
              onClick={() => choisir('onglet', o)}
              className={`flex items-center justify-center gap-2 rounded-full px-4 py-3 text-[14.5px] font-extrabold whitespace-nowrap transition-colors md:px-7 md:text-[15.5px] ${d.onglet === o ? 'bg-argile text-lin' : 'text-terre hover:bg-sable/60'}`}
            >
              {o === 'don' ? <Coeur size={15} /> : <Bougie size={16} />}
              <span className="sm:hidden">{f.ongletsCourts[o]}</span>
              <span className="hidden sm:inline">{f.onglets[o]}</span>
            </button>
          ))}
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_380px] lg:items-start">
          <div className="min-w-0 rounded-[28px] border border-sable bg-lin p-5 shadow-[var(--ombre-douce)] md:p-9">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={d.onglet}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.35, ease }}
                className="flex flex-col gap-7"
              >
                {d.onglet === 'don' ? (
                  <>
                    <Etape n={1} titre="Ce que je soutiens">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {f.causes.map((c) => {
                          const actif = d.cause === c.id
                          return (
                            <button
                              key={c.id}
                              type="button"
                              aria-pressed={actif}
                              onClick={() => choisir('cause', actif ? null : c.id)}
                              className={`group flex gap-4 rounded-[20px] border-2 p-3 text-left transition-colors ${actif ? 'border-argile bg-sable/50' : 'border-sable bg-creme hover:border-caramel'}`}
                            >
                              <img src={c.image} alt="" loading="lazy" className="arche h-[92px] w-[70px] flex-none object-cover" />
                              <span className="flex min-w-0 flex-1 flex-col">
                                <span className="flex items-start justify-between gap-2">
                                  <span className="text-[15.5px] leading-snug font-extrabold text-terre">{c.nom}</span>
                                  <span className={`grid h-6 w-6 flex-none place-items-center rounded-full border-2 ${actif ? 'border-argile bg-argile text-lin' : 'border-sable text-transparent'}`}>
                                    <IconeCoche size={12} />
                                  </span>
                                </span>
                                <span className="mt-1 text-[13.5px] leading-[1.45] text-brun">{c.texte}</span>
                                {c.jauge && (
                                  <span className="mt-2.5 block">
                                    <span className="block h-2 overflow-hidden rounded-full bg-sable">
                                      <motion.span
                                        className="block h-full rounded-full bg-olive"
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${c.jauge}%` }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 1.4, ease }}
                                      />
                                    </span>
                                    <span className="mt-1 block text-[12.5px] font-bold text-olive">
                                      {c.jauge}&nbsp;% {c.jaugeLabel}
                                    </span>
                                  </span>
                                )}
                              </span>
                            </button>
                          )
                        })}
                      </div>
                    </Etape>
                    <Etape n={2} titre="À quel rythme">
                      <Puces options={f.frequences} valeur={d.frequence} onChoix={(v) => choisir('frequence', v)} />
                    </Etape>
                    <Etape n={3} titre="Comment">
                      <Puces options={f.moyens} valeur={d.moyen} onChoix={(v) => choisir('moyen', v)} />
                      <p className="mt-3 text-[13.5px] font-semibold text-brun">{f.montant}</p>
                    </Etape>
                  </>
                ) : (
                  <>
                    <Etape n={1} titre="L’intention">
                      <Puces options={f.intentions} valeur={d.intention} onChoix={(v) => choisir('intention', v)} />
                    </Etape>
                    <Etape n={2} titre="Pour qui priez-vous ?">
                      <label htmlFor="pour-qui" className="sr-only">Pour qui priez-vous ?</label>
                      <textarea
                        id="pour-qui"
                        rows={3}
                        className="champ resize-none"
                        placeholder="Par exemple : pour ma mère qui est malade, pour toute la famille…"
                        value={d.pourQui}
                        onChange={(e) => choisir('pourQui', e.target.value)}
                      />
                    </Etape>
                    <Etape n={3} titre="Quand">
                      <Puces options={f.quand} valeur={d.quand} onChoix={(v) => choisir('quand', v)} />
                    </Etape>
                  </>
                )}
                <Etape n={4} titre="Votre prénom">
                  <label htmlFor="prenom" className="sr-only">Votre prénom</label>
                  <input
                    id="prenom"
                    type="text"
                    autoComplete="given-name"
                    className="champ max-w-[360px]"
                    placeholder="Votre prénom"
                    value={d.prenom}
                    onChange={(e) => choisir('prenom', e.target.value)}
                  />
                </Etape>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* récapitulatif */}
          <aside className="sur-sombre rounded-[28px] bg-ebene p-6 text-lin md:p-8 lg:sticky lg:top-[126px]" aria-live="polite">
            <p className="t-label text-[11.5px] text-or">{d.onglet === 'don' ? 'Mon don' : 'Ma messe'}</p>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-lin/15">
              <motion.div className="h-full rounded-full bg-or" animate={{ width: `${(faits / recap.length) * 100}%` }} transition={{ duration: 0.5, ease }} />
            </div>
            <dl className="mt-6 flex flex-col gap-3.5">
              {recap.map(([k, v]) => (
                <div key={k} className="flex items-baseline justify-between gap-4 border-b border-lin/12 pb-3 text-[15px]">
                  <dt className="text-lin/60">{k}</dt>
                  <dd className={`text-right font-bold ${v ? 'text-lin' : 'text-lin/35'}`}>{v ? (v.length > 60 ? v.slice(0, 60) + '…' : v) : '—'}</dd>
                </div>
              ))}
            </dl>
            <a
              href={ok ? lienWhatsApp(message(d)) : undefined}
              target="_blank"
              rel="noopener noreferrer"
              aria-disabled={!ok}
              className={`btn mt-7 w-full ${ok ? 'btn-braise' : 'pointer-events-none cursor-not-allowed bg-lin/10 text-lin/50'}`}
            >
              <IconeMessage size={17} />
              {ok ? f.bouton : f.incomplet}
            </a>
            <p className="mt-4 text-[13px] leading-[1.5] text-lin/60">{f.note}</p>
          </aside>
        </div>
      </div>
    </section>
  )
}
