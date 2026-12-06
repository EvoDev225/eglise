import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import config, { lienWhatsApp } from '../config.js'
import { Coeur, Fleche, IconeHorloge, IconeLieu, IconeMessage, IconePlus, Label, Lignes, Reveal, ease } from './ui.jsx'

const message = (e, aide) =>
  `Bonjour, ${aide ? 'je souhaite donner un coup de main pour' : 'je souhaite participer à'} « ${e.titre} » (${e.jourSemaine.toLowerCase()} ${e.jour} ${e.mois}, ${e.heure}). Pouvez-vous me dire comment faire ?`

function Boutons({ e, clair = false }) {
  const a = config.agenda
  return (
    <div className="flex flex-wrap gap-2.5">
      <a href={lienWhatsApp(message(e))} target="_blank" rel="noopener noreferrer" className="btn btn-braise px-5 py-[11px] text-[14px]">
        <IconeMessage size={16} />
        {a.participer}
      </a>
      {e.aide && (
        <a
          href={lienWhatsApp(message(e, true))}
          target="_blank"
          rel="noopener noreferrer"
          className={`btn btn-contour px-5 py-[9px] text-[14px] ${clair ? 'text-lin' : 'text-olive'}`}
        >
          <Coeur size={14} />
          {a.aider}
        </a>
      )}
    </div>
  )
}

function DateBloc({ e, grand = false }) {
  return (
    <span className={`flex flex-none flex-col items-center justify-center rounded-t-full rounded-b-[14px] bg-argile text-lin ${grand ? 'h-[92px] w-[74px]' : 'h-[74px] w-[60px]'}`}>
      <span className={`t-titre leading-none ${grand ? 'mt-2 text-[36px]' : 'mt-1.5 text-[28px]'}`}>{e.jour}</span>
      <span className="mt-1 text-[11.5px] font-extrabold tracking-[0.08em] uppercase">{e.mois}</span>
    </span>
  )
}

export default function Agenda() {
  const a = config.agenda
  const [filtre, setFiltre] = useState('tout')
  const [ouvert, setOuvert] = useState(null)
  const liste = a.evenements.filter((e) => filtre === 'tout' || e.type === filtre)
  const vedette = liste.find((e) => e.une) || liste[0]
  const autres = liste.filter((e) => e !== vedette)
  const type = (id) => a.filtres.find((f) => f.id === id)?.label

  return (
    <section id="agenda" className="bg-lin py-20 md:py-28" aria-labelledby="titre-agenda">
      <div className="conteneur">
        <div className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Reveal>
              <Label>{a.label}</Label>
            </Reveal>
            <Lignes id="titre-agenda" lignes={a.titre} className="t-titre mt-4 text-[clamp(44px,11vw,64px)] text-terre md:text-[clamp(64px,6vw,96px)]" classeItalique="text-argile" />
          </div>
          <Reveal as="p" delay={0.1} className="max-w-[420px] text-[16.5px] leading-[1.65] text-brun">
            {a.texte}
          </Reveal>
        </div>

        <div className="sans-barre -mx-[var(--gouttiere)] mt-10 flex gap-2 overflow-x-auto px-[var(--gouttiere)] pb-1" role="group" aria-label="Filtrer les événements">
          {a.filtres.map((f) => (
            <button key={f.id} type="button" className="puce flex-none" aria-pressed={filtre === f.id} onClick={() => { setFiltre(f.id); setOuvert(null) }}>
              {f.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
          {/* événement à la une */}
          <AnimatePresence mode="wait">
            {vedette && (
              <motion.article
                key={vedette.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease }}
                className="sur-sombre relative flex min-h-[520px] flex-col justify-end overflow-hidden rounded-[28px] bg-ebene text-lin shadow-[var(--ombre-douce)] lg:min-h-[600px]"
              >
                <img src={vedette.image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(34_24_15/0.95)_0%,rgb(34_24_15/0.6)_50%,rgb(34_24_15/0.1)_100%)]" />
                <span className="absolute top-5 left-5 rounded-full bg-or px-3 py-1 text-[11.5px] font-extrabold tracking-[0.12em] text-ebene uppercase">À la une</span>
                <div className="relative p-6 md:p-9">
                  <div className="flex items-end gap-5">
                    <DateBloc e={vedette} grand />
                    <div>
                      <p className="t-label text-[11.5px] text-or">{type(vedette.type)}</p>
                      <h3 className="t-titre mt-2 text-[32px] md:text-[42px]">{vedette.titre}</h3>
                    </div>
                  </div>
                  <p className="mt-5 max-w-[520px] text-[16px] leading-[1.6] text-lin/85">{vedette.texte}</p>
                  <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[14.5px] font-bold text-lin/80">
                    <span className="flex items-center gap-2"><IconeHorloge size={16} />{vedette.jourSemaine} · {vedette.heure}</span>
                    <span className="flex items-center gap-2"><IconeLieu size={16} />{vedette.lieu}</span>
                  </p>
                  <div className="mt-6">
                    <Boutons e={vedette} clair />
                  </div>
                </div>
              </motion.article>
            )}
          </AnimatePresence>

          {/* les autres dates */}
          <motion.ul layout className="flex flex-col gap-3">
            <AnimatePresence mode="popLayout" initial={false}>
              {autres.map((e) => {
                const actif = ouvert === e.id
                return (
                  <motion.li
                    layout
                    key={e.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.4, ease }}
                    className={`rounded-[22px] border bg-creme transition-colors ${actif ? 'border-argile' : 'border-sable hover:border-caramel'}`}
                  >
                    <button
                      type="button"
                      className="flex w-full items-center gap-4 p-3.5 pr-5 text-left md:gap-5"
                      aria-expanded={actif}
                      onClick={() => setOuvert(actif ? null : e.id)}
                    >
                      <DateBloc e={e} />
                      <span className="min-w-0 flex-1">
                        <span className="t-label block text-[11px] text-argile">{type(e.type)} · {e.heure}</span>
                        <span className="t-titre mt-1 block text-[21px] leading-[1.15] text-terre md:text-[24px]">{e.titre}</span>
                      </span>
                      <span className={`grid h-9 w-9 flex-none place-items-center rounded-full border-2 transition-colors ${actif ? 'border-argile bg-argile text-lin' : 'border-sable text-argile'}`}>
                        <IconePlus size={14} className={`transition-transform duration-300 ${actif ? 'rotate-45' : ''}`} />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {actif && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35, ease }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-5 md:pl-[94px]">
                            <p className="text-[15.5px] leading-[1.6] text-brun">{e.texte}</p>
                            <p className="mt-2 flex items-center gap-2 text-[14px] font-bold text-brun">
                              <IconeLieu size={15} />
                              {e.jourSemaine} · {e.lieu}
                            </p>
                            <div className="mt-4">
                              <Boutons e={e} />
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.li>
                )
              })}
            </AnimatePresence>
            {!autres.length && (
              <li className="rounded-[22px] border border-dashed border-sable p-6 text-[15px] text-brun">
                D’autres rendez-vous arrivent bientôt.{' '}
                <button type="button" onClick={() => setFiltre('tout')} className="font-bold text-argile underline underline-offset-4">
                  Voir tout l’agenda
                </button>
                <Fleche size={14} className="ml-1 inline" />
              </li>
            )}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
