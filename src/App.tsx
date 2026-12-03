import { useEffect, useRef, useState } from "react";
import { projetos, cursos, skills, soft, trajetoria, idiomas, links } from "./data";
import type { Projeto } from "./data";

const Icone = ({ nome, tam = 26 }: { nome: "linkedin" | "github" | "doc" | "mail" | "pin"; tam?: number }) => (
  <svg viewBox="0 0 24 24" width={tam} height={tam} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {nome === "github" && <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />}
    {nome === "linkedin" && <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>}
    {nome === "doc" && <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /></>}
    {nome === "mail" && <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></>}
    {nome === "pin" && <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></>}
  </svg>
);

const asset = (p: string) => import.meta.env.BASE_URL + p;
const titulo = (t: string) => {
  const m = t.match(/^(.*) \((.*)\)$/);
  return { nome: m ? m[1] : t, periodo: m ? m[2] : "" };
};
const tech = (t: string) => {
  const i = t.indexOf(" - ");
  return i < 0 ? [t, ""] : [t.slice(0, i), t.slice(i + 3)];
};

function Carrossel({ onOpen }: { onOpen: (p: Projeto) => void }) {
  const ref = useRef<HTMLUListElement>(null);
  const [atual, setAtual] = useState(0);

  const ir = (n: number) => {
    const el = ref.current;
    if (!el) return;
    const k = Math.max(0, Math.min(projetos.length - 1, n));
    (el.children[k] as HTMLElement).scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  useEffect(() => {
    const el = ref.current!;
    const filhos = Array.from(el.children);
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setAtual(filhos.indexOf(e.target))),
      { root: el, threshold: 0.6 }
    );
    filhos.forEach((c) => io.observe(c));
    return () => io.disconnect();
  }, []);

  return (
    <div className="carrossel">
      <ul
        ref={ref}
        className="trilho"
        tabIndex={0}
        aria-label="Projetos"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); ir(atual + 1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); ir(atual - 1); }
        }}
      >
        {projetos.map((p, i) => {
          const { nome, periodo } = titulo(p.titulo);
          return (
            <li key={p.id} className={"slide" + (i === atual ? " ativo" : "")}>
              <div className="slide-arte">
                {p.img ? <img src={asset(p.img)} alt={`Tela do projeto ${nome}`} loading="lazy" /> : <span aria-hidden="true">KL</span>}
              </div>
              <div className="slide-texto">
                <p className="meta">{periodo}</p>
                <h3>{nome}</h3>
                <p className="onde">{p.empresa}</p>
                <p>{p.descricao}</p>
                <button className="btn" onClick={() => onOpen(p)}>Ver detalhes do projeto</button>
              </div>
            </li>
          );
        })}
      </ul>
      <div className="controles">
        <button className="seta" onClick={() => ir(atual - 1)} disabled={atual === 0} aria-label="Projeto anterior">‹</button>
        <div className="pontos" role="tablist">
          {projetos.map((p, i) => (
            <button key={p.id} role="tab" aria-selected={i === atual} aria-label={titulo(p.titulo).nome} className={i === atual ? "on" : ""} onClick={() => ir(i)} />
          ))}
        </div>
        <button className="seta" onClick={() => ir(atual + 1)} disabled={atual === projetos.length - 1} aria-label="Próximo projeto">›</button>
      </div>
    </div>
  );
}

function Detalhe({ p, onClose }: { p: Projeto | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [ultimo, setUltimo] = useState<Projeto | null>(null);
  useEffect(() => {
    if (p) { setUltimo(p); ref.current?.showModal(); } else ref.current?.close();
  }, [p]);
  const d = p ?? ultimo;
  return (
    <dialog ref={ref} className="detalhe" onClose={onClose} onClick={(e) => e.target === ref.current && onClose()}>
      {d && (
        <article>
          <header className="d-topo">
            <button className="fechar" onClick={onClose} aria-label="Fechar">×</button>
            <p className="meta">{titulo(d.titulo).periodo} | {d.empresa}</p>
            <h3>{titulo(d.titulo).nome}</h3>
          </header>
          <div className="d-corpo">
            <section><h4>O problema</h4><p>{d.problema}</p></section>
            <section><h4>A solução</h4><p>{d.solucao}</p></section>
            <section>
              <h4>Hard skills</h4>
              <ul className="itens">{d.tecnologias.map((t) => <li key={t}>{tech(t)[0]}</li>)}</ul>
            </section>
            {d.soft && d.soft.length > 0 && (
              <section>
                <h4>Soft skills</h4>
                <dl className="uso">{d.soft.map((s) => <div key={s.nome}><dt>{s.nome}</dt><dd>{s.situacao}</dd></div>)}</dl>
              </section>
            )}
            <section><h4>Minha contribuição</h4><p>{d.contribuicoes}</p></section>
            <a className="btn" href={d.link} target="_blank" rel="noreferrer">Ver no GitHub</a>
          </div>
        </article>
      )}
    </dialog>
  );
}

export default function App() {
  const [aberto, setAberto] = useState<Projeto | null>(null);
  return (
    <>
      <header className="topo">
        <a href="#inicio" className="marca">Mariana Neves</a>
        <nav aria-label="Principal">
          <a href="#sobre">Sobre</a><a href="#projetos">Projetos</a><a href="#skills">Skills</a><a href="#formacao">Formação</a><a href="#contato">Contato</a>
        </nav>
      </header>

      <main>
        <section id="inicio" className="hero">
          <div className="hero-texto">
            <h1><span>Mariana</span> <span>Neves</span> <span>de Souza</span></h1>
            <p className="lede">

            </p>
            <div className="acoes">
              <a className="btn" href="#projetos">Ver projetos</a>
              <a className="btn sec" href={asset(links.curriculo)} target="_blank" rel="noreferrer">Abrir currículo</a>
            </div>
          </div>
          <figure className="arco"><img src={asset("imagens/eu.jpg")} alt="Retrato de Mariana Neves de Souza" /></figure>
        </section>

        <section id="sobre" className="bloco sobre">
          <h2>Sobre mim</h2>
          <div className="duas">
            <div className="prosa">
              <p>Meu nome é Mariana, sou estudante de Desenvolvimento de Software e desenvolvedora Full Stack em formação. Escolhi a tecnologia como área de carreira por gostar de criar, explorar novas possibilidades e transformar ideias em soluções que realmente possam ser utilizadas.</p>
              <p>Durante minha formação, venho desenvolvendo conhecimentos em diferentes etapas do desenvolvimento de software, do front-end ao back-end, sempre buscando entender não apenas como uma aplicação funciona, mas também como torná-la mais eficiente, organizada e fácil de utilizar.</p>
              <p>Sou uma pessoa curiosa, dedicada e que gosta de aprender na prática. Estou constantemente buscando novos conhecimentos e desafios que me ajudem a evoluir profissionalmente.</p>
              <p>Neste momento, busco uma oportunidade na área de tecnologia onde possa aplicar o que venho aprendendo, adquirir experiência com projetos reais e fazer parte de uma equipe na qual eu possa contribuir, aprender e crescer como desenvolvedora Full Stack.</p>
              <p className="idiomas">Idiomas: Espanhol intermediário, Francês intermediário e Inglês intermediário.</p>
            </div>
            <ol className="linha">
              {trajetoria.map((t) => (
                <li key={t.titulo}>
                  <time>{t.quando}</time>
                  <strong>{t.titulo}</strong>
                  <span>{t.onde}</span>
                  {t.texto && <p>{t.texto}</p>}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="projetos" className="projetos">
          <div className="projetos-topo">
            <h2>Projetos</h2>
          </div>
          <Carrossel onOpen={setAberto} />
        </section>

        <section id="skills" className="bloco">
          <h2>Skills</h2>
          <div className="duas">
            <div>
              <h3>Hard skills</h3>
              {skills.map((g) => (
                <div className="grupo" key={g.grupo}>
                  <h4>{g.grupo}</h4>
                  <ul className="itens">{g.itens.map((i) => <li key={i}>{i}</li>)}</ul>
                </div>
              ))}
            </div>
            <div>
              <h3>Soft skills</h3>
              <dl className="soft">
                {soft.map((s) => <div key={s.nome}><dt>{s.nome}</dt><dd>{s.desc}</dd></div>)}
              </dl>
            </div>
          </div>
        </section>

        <section id="formacao" className="bloco">
          <h2>Formação e certificados</h2>
          <ul className="certs">
            {cursos.map((c) => (
              <li key={c.id}>
                <div><strong>{c.titulo}</strong></div>
                <a href={asset(c.link)} target="_blank" rel="noreferrer">Abrir certificado</a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer id="contato" className="contato">
        <h2>Vamos conversar?</h2>
        <p className="redes">
          <a href={`mailto:${links.email}`} aria-label="E-mail" title={links.email}><Icone nome="mail" tam={30} /></a>
          <a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn"><Icone nome="linkedin" tam={30} /></a>
          <a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><Icone nome="github" tam={30} /></a>
          <a href={asset(links.curriculo)} target="_blank" rel="noreferrer" aria-label="Currículo em PDF" title="Currículo em PDF"><Icone nome="doc" tam={30} /></a>
        </p>
        <small className="local"><Icone nome="pin" tam={14} /> São José dos Campos, SP</small>
      </footer>
      <Detalhe p={aberto} onClose={() => setAberto(null)} />
    </>
  );
}
