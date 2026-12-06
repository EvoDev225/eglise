import config, { lienWhatsApp } from '../config.js'
import { useDemande } from '../demande.jsx'
import { useMaintenant } from '../temps.js'
import { BadgeDemo, Coeur, Fleche, Fleur, IconeLieu, IconeMessage, IconeTel, Label, Lignes, Logo, Reveal } from './ui.jsx'

const indexListe = (jour) => (jour + 6) % 7 // la liste des horaires commence au lundi

export function Infos() {
  const f = config.infos
  const maintenant = useMaintenant()
  const heure = maintenant.getHours() + maintenant.getMinutes() / 60
  const ouvert = (f.ouverture[maintenant.getDay()] || []).some(([a, b]) => heure >= a && heure < b)
  const aujourdhui = indexListe(maintenant.getDay())

  return (
    <section id="infos" className="bg-lin py-20 md:py-28" aria-labelledby="titre-infos">
      <div className="conteneur">
        <Reveal>
          <Label>{f.label}</Label>
        </Reveal>
        <Lignes id="titre-infos" lignes={f.titre} className="t-titre mt-4 text-[clamp(44px,11vw,64px)] text-terre md:text-[clamp(64px,6vw,96px)]" classeItalique="text-argile" />

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-[1fr_1.1fr]">
          <Reveal className="rounded-[28px] border border-sable bg-creme p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="t-titre text-[30px] text-terre">{f.secretariat}</h3>
              <p className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-[12.5px] font-extrabold ${ouvert ? 'bg-olive text-lin' : 'bg-sable text-brun'}`}>
                <span className={`h-2 w-2 rounded-full ${ouvert ? 'respire bg-lin' : 'bg-brun/60'}`} />
                {ouvert ? f.ouvert : f.ferme}
              </p>
            </div>
            <ul className="mt-6">
              {f.horaires.map((h, i) => (
                <li
                  key={h.jour}
                  className={`flex justify-between gap-4 rounded-[12px] px-3 py-2.5 text-[15px] ${i === aujourdhui ? 'bg-argile font-extrabold text-lin' : 'border-b border-sable/80 font-semibold text-terre'}`}
                >
                  <span>{h.jour}</span>
                  <span className="text-right">{h.heures}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08} className="sur-sombre relative flex flex-col overflow-hidden rounded-[28px] bg-argile p-6 text-lin md:p-8">
            <Fleur className="absolute -right-10 -bottom-10 h-56 w-56 text-lin/10" />
            <p className="t-label text-[11.5px] text-sable">{config.contact.ville}</p>
            <h3 className="t-titre mt-3 text-[clamp(36px,9vw,48px)] md:text-[56px]">{config.contact.adresse}</h3>
            <p className="mt-4 flex items-start gap-2 text-[15.5px] font-semibold text-lin/90">
              <IconeLieu size={18} className="mt-0.5 flex-none" />
              {config.contact.repere}
            </p>
            <p className="mt-2 text-[15px] text-lin/80">{f.parking}</p>
            <div className="relative mt-8 flex flex-wrap gap-3 lg:mt-auto lg:pt-10">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Riviera+4+Cocody+Abidjan"
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-lin text-argile hover:bg-white"
              >
                {f.plan}
                <Fleche size={16} />
              </a>
              <a href={`tel:${config.contact.telephoneLien}`} className="btn btn-verre whitespace-nowrap">
                <IconeTel size={17} />
                {config.contact.telephone}
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

export function Fin() {
  const f = config.fin
  const { allerAuxDons } = useDemande()
  return (
    <section id="contact" className="relative overflow-hidden bg-sable py-20 md:py-28" aria-labelledby="titre-fin">
      <Fleur className="absolute top-10 -left-12 h-44 w-44 text-braise/15 md:h-64 md:w-64" />
      <Fleur className="absolute -right-8 bottom-6 h-32 w-32 rotate-12 text-braise/20" />
      <div className="conteneur relative text-center">
        <Lignes id="titre-fin" lignes={f.titre} className="t-titre text-[clamp(48px,12vw,72px)] text-terre md:text-[clamp(80px,8vw,136px)]" classeItalique="text-braise" />
        <Reveal as="p" delay={0.15} className="mx-auto mt-6 max-w-[480px] text-[17px] leading-[1.6] text-brun">
          {f.texte}
        </Reveal>
        <Reveal delay={0.2} className="mt-9 flex flex-wrap justify-center gap-3">
          <a href={lienWhatsApp(f.message)} target="_blank" rel="noopener noreferrer" className="btn btn-argile">
            <IconeMessage size={17} />
            Écrire sur WhatsApp
          </a>
          <button type="button" onClick={() => allerAuxDons('don')} className="btn btn-braise">
            <Coeur size={16} />
            {config.boutonDon}
          </button>
        </Reveal>
      </div>
    </section>
  )
}

export function Footer() {
  const f = config.footer
  return (
    <footer className="sur-sombre bg-ebene pb-[100px] text-lin lg:pb-0">
      <div className="h-[10px] bg-olive" aria-hidden="true" />
      <div className="conteneur pt-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          <div className="col-span-2 md:col-span-1">
            <span className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-t-full rounded-b-[10px] bg-argile">
                <Logo className="h-8 w-8" />
              </span>
              <span className="t-titre text-[22px] leading-[1.05]">
                Notre-Dame <span className="t-italique">des</span>
                <br />
                Flamboyants
              </span>
            </span>
            <p className="mt-5 max-w-[340px] text-[14.5px] leading-[1.65] text-lin/65">{f.texte}</p>
          </div>
          {f.colonnes.map((col) => (
            <div key={col.titre}>
              <p className="t-label text-[11.5px] text-or">{col.titre}</p>
              <ul className="mt-4 flex flex-col gap-2.5 text-[14.5px] text-lin/75">
                {col.liens.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-2 md:col-span-1">
            <p className="t-label text-[11.5px] text-or">Contact</p>
            <ul className="mt-4 flex flex-col gap-2.5 text-[14.5px] text-lin/75">
              <li>{config.contact.adresse}</li>
              <li>{config.contact.ville}</li>
              <li>
                <a href={`tel:${config.contact.telephoneLien}`} className="hover:text-or">
                  {config.contact.telephone}
                </a>
              </li>
              <li className="break-words">{config.contact.email}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* mot-symbole, taille calée sur la largeur du conteneur */}
      <div className="conteneur mt-14 overflow-hidden [container-type:inline-size]" aria-hidden="true">
        <p className="t-titre text-center text-[7.6cqw] leading-[1] sm:text-[8cqw] lg:text-[9.1cqw] whitespace-nowrap text-argile select-none">
          Notre-Dame <span className="t-italique text-caramel">des Flamboyants</span>
        </p>
      </div>

      <div className="conteneur mt-8 flex flex-col gap-3 border-t border-lin/12 py-6 text-[12.5px] font-semibold text-lin/55 md:flex-row md:items-center md:justify-between">
        <span>
          © {new Date().getFullYear()} {config.marque.nom} · {f.mentions}
        </span>
        <BadgeDemo texte={config.demo} className="self-start border-or/50 text-or md:self-auto" />
      </div>
    </footer>
  )
}

// Barre fixe en bas sur téléphone
export function Flottants() {
  const { allerAuxDons } = useDemande()
  return (
    <div className="sur-sombre fixed inset-x-0 bottom-0 z-30 rounded-t-[22px] bg-ebene px-3 pt-2 pb-[max(10px,env(safe-area-inset-bottom))] shadow-[0_-12px_30px_-16px_rgb(34_24_15/0.8)] lg:hidden">
      <p className="mb-2 flex items-center justify-center gap-2 text-[10.5px] font-extrabold tracking-[0.14em] text-or uppercase">
        <span className="respire h-1.5 w-1.5 rounded-full bg-or" aria-hidden="true" />
        {config.demo}
      </p>
      <div className="grid grid-cols-[auto_1fr] gap-2.5">
        <a href={`tel:${config.contact.telephoneLien}`} className="flex items-center justify-center gap-2 rounded-full border-2 border-lin/60 px-5 py-3 text-[14px] font-extrabold text-lin">
          <IconeTel size={16} />
          Appeler
        </a>
        <button type="button" onClick={() => allerAuxDons('don')} className="flex items-center justify-center gap-2 rounded-full bg-braise px-4 py-3 text-[14px] font-extrabold text-lin">
          <Coeur size={15} />
          {config.boutonDon}
        </button>
      </div>
    </div>
  )
}
