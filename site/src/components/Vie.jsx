import config from '../config.js'
import { Compteur, Fleche, Label, Lignes, PhotoArche, Reveal } from './ui.jsx'

export default function Vie() {
  const v = config.vie
  return (
    <section id="paroisse" className="bg-creme py-20 md:py-28" aria-labelledby="titre-vie">
      <div className="conteneur">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <div>
            <Reveal>
              <Label>{v.label}</Label>
            </Reveal>
            <Lignes id="titre-vie" lignes={v.titre} className="t-titre mt-4 text-[clamp(44px,11vw,64px)] text-terre md:text-[clamp(64px,6vw,96px)]" classeItalique="text-argile" />
          </div>
          <Reveal as="p" delay={0.1} className="max-w-[480px] text-[17px] leading-[1.65] text-brun lg:justify-self-end">
            {v.texte}
          </Reveal>
        </div>

        <ul className="mt-14 grid grid-cols-1 gap-12 md:mt-20 md:grid-cols-3 md:gap-8 lg:gap-12">
          {v.cartes.map((c, i) => (
            <li key={c.titre} className="flex flex-col">
              <PhotoArche src={c.image} alt={c.alt} delai={i * 0.12} className="aspect-[4/5] w-full shadow-[var(--ombre-douce)]" />
              <Reveal delay={0.1 + i * 0.08} className="flex flex-1 flex-col pt-7 text-center">
                <h3 className="t-titre text-[34px] text-terre">{c.titre}</h3>
                <p className="mx-auto mt-3 max-w-[360px] text-[15.5px] leading-[1.65] text-brun">{c.texte}</p>
                <a href={c.lien} className="btn btn-contour mx-auto mt-6 text-[14px] text-argile">
                  {c.bouton}
                  <Fleche size={16} />
                </a>
              </Reveal>
            </li>
          ))}
        </ul>

        {/* quelques chiffres */}
        <Reveal className="mt-20 grid grid-cols-2 overflow-hidden rounded-[28px] border border-sable bg-lin md:mt-24 md:grid-cols-4">
          {v.chiffres.map((c, i) => (
            <div key={c.label} className={`px-6 py-8 md:px-8 md:py-10 ${i % 2 ? 'border-l border-sable' : ''} ${i > 1 ? 'border-t border-sable md:border-t-0' : ''} ${i === 2 ? 'md:border-l' : ''}`}>
              <Compteur valeur={c.valeur} brut={c.brut} className="t-titre block text-[46px] leading-none text-argile md:text-[60px]" />
              <p className="mt-3 text-[14.5px] font-semibold text-brun">{c.label}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
