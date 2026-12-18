import { useEffect, useRef, useState } from 'react';

// Objeto central com os dados do salão — basta editar aqui para reutilizar em outro projeto
const SITE = {
  nome: 'Dri Estetic Hair',
  bairro: 'Tibery',
  cidade: 'Uberlândia, MG',
  endereco: 'R. Londres, 305, Tibery, Uberlândia - MG',
  mapaUrl: 'https://www.google.com/maps/search/?api=1&query=Dri+Estetic+Hair+Uberlandia',
  whatsapp: '5534991999554',
  instagram: 'dri_estetichair',
  horarios: [
    ['Terça', 'a partir das 8h'],
    ['Demais dias', 'agende pelo WhatsApp'],
  ],
  avaliacao: { nota: 4.7, total: 98 },
  especialidades: ['Liso personalizado', 'Terapia capilar com ozônio', 'Tricoscopia'],
  fotos: [],
  cores: { escuro: '#14110F', claro: '#F4EFE8', destaque: '#B8975A' },
};

const OPCOES_DIA = ['Hoje', 'Amanhã', 'Esta semana'];
const OPCOES_PERIODO = ['Manhã', 'Tarde', 'Noite'];

const formatarNota = (nota) => nota.toFixed(1).replace('.', ',');

export default function App() {
  const [servicoDesejado, setServicoDesejado] = useState('');
  const [diaSelecionado, setDiaSelecionado] = useState(OPCOES_DIA[0]);
  const [periodoSelecionado, setPeriodoSelecionado] = useState(OPCOES_PERIODO[0]);
  const [mostrarBotaoFlutuante, setMostrarBotaoFlutuante] = useState(true);
  const [progressoRolagem, setProgressoRolagem] = useState(0);

  const faixaTextoRef = useRef(null);
  const blocoAgendamentoRef = useRef(null);
  const luzMouseRef = useRef(null);

  const estiloCores = {
    '--cor-escuro': SITE.cores.escuro,
    '--cor-claro': SITE.cores.claro,
    '--cor-destaque': SITE.cores.destaque,
  };

  // Revela seções ao rolar com IntersectionObserver
  useEffect(() => {
    const elementos = document.querySelectorAll('[data-revelar]');
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add('visivel');
            observador.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    elementos.forEach((el) => observador.observe(el));
    return () => observador.disconnect();
  }, []);

  // Esconde o botão flutuante de WhatsApp no celular quando o bloco de pedir horário aparece
  useEffect(() => {
    const alvo = blocoAgendamentoRef.current;
    if (!alvo) return undefined;

    const observador = new IntersectionObserver(
      ([entrada]) => {
        setMostrarBotaoFlutuante(!entrada.isIntersecting);
      },
      { threshold: 0.12 }
    );

    observador.observe(alvo);
    return () => observador.disconnect();
  }, []);

  // Faixa tipográfica cinética + barra de progresso de rolagem
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    let frameId = null;

    const atualizar = () => {
      const y = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setProgressoRolagem(Math.min(1, y / maxScroll));

      if (faixaTextoRef.current) {
        const deslocamento = y * -0.22;
        faixaTextoRef.current.style.transform = `translate3d(${deslocamento}px, 0, 0)`;
      }
      frameId = null;
    };

    const aoRolar = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(atualizar);
      }
    };

    window.addEventListener('scroll', aoRolar, { passive: true });
    return () => {
      window.removeEventListener('scroll', aoRolar);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  // Luz ambiente sutil que acompanha o ponteiro no desktop
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || window.matchMedia('(pointer: coarse)').matches) return undefined;

    let frameId = null;
    let alvoX = window.innerWidth * 0.5;
    let alvoY = window.innerHeight * 0.3;

    const mover = () => {
      if (luzMouseRef.current) {
        luzMouseRef.current.style.transform = `translate3d(${alvoX}px, ${alvoY}px, 0)`;
      }
      frameId = null;
    };

    const aoMover = (e) => {
      alvoX = e.clientX;
      alvoY = e.clientY;
      if (!frameId) {
        frameId = window.requestAnimationFrame(mover);
      }
    };

    window.addEventListener('pointermove', aoMover, { passive: true });
    return () => {
      window.removeEventListener('pointermove', aoMover);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  const mensagemPronta = `Oi! Vim pelo site e gostaria de agendar: ${
    servicoDesejado.trim() || 'agendamento'
  }, ${diaSelecionado}, pela ${periodoSelecionado}.`;

  const enviarWhatsApp = (e) => {
    e.preventDefault();
    const url = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(mensagemPronta)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="pagina" style={estiloCores}>
      {/* Textura orgânica sutil de fundo (noise em SVG) */}
      <div className="textura-fundo" aria-hidden="true" />

      {/* Luz champagne que acompanha o ponteiro no desktop */}
      <div className="luz-cursor" ref={luzMouseRef} aria-hidden="true" />

      {/* Barra fina de progresso de rolagem */}
      <div
        className="barra-progresso"
        aria-hidden="true"
        style={{ transform: `scaleX(${progressoRolagem})` }}
      />

      {/* Cabeçalho minimalista com fundo translúcido */}
      <header className="topo">
        <span className="topo-marca">{SITE.nome}</span>
        <a className="topo-link" href="#pedir-horario">
          Agendar
        </a>
      </header>

      <main>
        {/* 1. Hero imersivo de tela cheia */}
        <section className="hero" aria-label="Apresentação principal">
          {/* Halos de luz dourada respirando no fundo */}
          <div className="aura aura-1" aria-hidden="true" />
          <div className="aura aura-2" aria-hidden="true" />

          {/* Escultura orgânica em SVG com traço fino e anéis girando lentamente */}
          <svg
            className="hero-org-svg"
            viewBox="0 0 800 800"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ouroGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="currentColor" stopOpacity="0.95" />
                <stop offset="50%" stopColor="currentColor" stopOpacity="0.25" />
                <stop offset="100%" stopColor="currentColor" stopOpacity="0.85" />
              </linearGradient>
            </defs>
            <path
              className="forma-lenta forma-1"
              d="M412 88C576 92 708 214 714 378C720 542 586 688 418 704C250 720 96 598 86 426C76 254 248 84 412 88Z"
              stroke="url(#ouroGrad)"
              strokeWidth="1.4"
            />
            <path
              className="forma-lenta forma-2"
              d="M396 156C518 148 642 252 646 392C650 532 536 626 398 634C260 642 152 544 156 398C160 252 274 164 396 156Z"
              stroke="url(#ouroGrad)"
              strokeWidth="1"
            />
            <ellipse
              className="forma-lenta forma-3"
              cx="400"
              cy="400"
              rx="320"
              ry="140"
              stroke="currentColor"
              strokeWidth="0.8"
              transform="rotate(-24 400 400)"
            />
            <ellipse
              className="forma-lenta forma-4"
              cx="400"
              cy="400"
              rx="250"
              ry="320"
              stroke="currentColor"
              strokeWidth="0.55"
              transform="rotate(32 400 400)"
            />
          </svg>

          <div className="hero-conteudo container">
            <p className="hero-local entrada-item" style={{ '--atraso': '0.08s' }}>
              <span className="ponto-ouro" aria-hidden="true" />
              {SITE.bairro} — {SITE.cidade}
            </p>

            <h1 className="hero-titulo entrada-item" style={{ '--atraso': '0.2s' }}>
              {SITE.nome}
            </h1>

            <div className="hero-rodape entrada-item" style={{ '--atraso': '0.38s' }}>
              <p className="hero-frase">
                Salão de beleza e terapia capilar no {SITE.bairro}, com atendimento por horário marcado.
              </p>
              <a className="btn btn-primario btn-brilho" href="#pedir-horario">
                Pedir horário
              </a>
            </div>
          </div>
        </section>

        {/* Faixa tipográfica cinética com alto contraste */}
        <div className="faixa-movimento" aria-hidden="true">
          <div className="faixa-trilho" ref={faixaTextoRef}>
            <span>{SITE.especialidades.join(' · ')}</span>
            <span className="faixa-sep"> · </span>
            <span>{SITE.especialidades.join(' · ')}</span>
            <span className="faixa-sep"> · </span>
            <span>{SITE.especialidades.join(' · ')}</span>
          </div>
        </div>

        {/* 2. Apresentação e especialidades interativas */}
        <section className="secao apresentacao container" data-revelar>
          <div className="grade-assimetrica">
            <div className="coluna-rotulo">
              <span className="rotulo">O salão</span>
            </div>
            <div className="coluna-principal">
              <p className="texto-apresentacao">
                Salão de beleza e terapia capilar no {SITE.bairro}, em {SITE.cidade}.
                Atendimento com horário marcado.
              </p>
              <ul className="lista-especialidades" aria-label="Especialidades">
                {SITE.especialidades.map((item, indice) => (
                  <li key={item} className="especialidade-item">
                    <span className="especialidade-indice">0{indice + 1}</span>
                    <span className="especialidade-nome">{item}</span>
                    <span className="especialidade-seta" aria-hidden="true">↗</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 3. Faixa de avaliações do Google */}
        {SITE.avaliacao && (
          <section className="faixa-avaliacao" data-revelar aria-label="Avaliações no Google">
            <div className="container faixa-avaliacao-interna">
              <div className="estrelas-linha" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <svg key={i} className="icone-estrela" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.4l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.3l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.4z" />
                  </svg>
                ))}
              </div>
              <p className="avaliacao-texto">
                <strong>{formatarNota(SITE.avaliacao.nota)}</strong> · {SITE.avaliacao.total} avaliações no Google
              </p>
            </div>
          </section>
        )}

        {/* 4. Galeria (só aparece se houver fotos no objeto SITE) */}
        {SITE.fotos.length > 0 && (
          <section className="secao container" data-revelar aria-label="Galeria">
            <span className="rotulo">Galeria</span>
            <div className="galeria-grade">
              {SITE.fotos.map((foto, indice) => (
                <figure
                  key={foto}
                  className={`galeria-item ${indice % 3 === 0 ? 'galeria-item-destaque' : ''}`}
                >
                  <img
                    src={foto}
                    alt={`${SITE.nome} — foto ${indice + 1}`}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* 5. Como chegar */}
        <section className="secao como-chegar container" data-revelar>
          <div className="grade-assimetrica">
            <div className="coluna-rotulo">
              <span className="rotulo">Como chegar</span>
            </div>
            <div className="coluna-principal">
              <address className="endereco">{SITE.endereco}</address>

              <dl className="lista-horarios">
                {SITE.horarios.map(([dia, horario]) => (
                  <div key={dia} className="horario-linha">
                    <dt>{dia}</dt>
                    <dd>{horario}</dd>
                  </div>
                ))}
              </dl>

              <a
                className="btn btn-contorno"
                href={SITE.mapaUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Abrir no Google Maps
              </a>
            </div>
          </div>
        </section>

        {/* 6. Pedir horário com painel em destaque e prévia ao vivo */}
        <section
          id="pedir-horario"
          ref={blocoAgendamentoRef}
          className="secao agendamento container"
          data-revelar
        >
          <div className="painel-agendamento">
            <div className="grade-assimetrica">
              <div className="coluna-rotulo">
                <span className="rotulo">Pedir horário</span>
              </div>
              <div className="coluna-principal">
                <form className="form-agendamento" onSubmit={enviarWhatsApp}>
                  <div className="campo-grupo">
                    <label htmlFor="servico-input" className="campo-label">
                      O que você gostaria de fazer?
                    </label>
                    <input
                      id="servico-input"
                      type="text"
                      className="campo-texto"
                      value={servicoDesejado}
                      onChange={(e) => setServicoDesejado(e.target.value)}
                      placeholder="Ex.: Liso personalizado"
                      autoComplete="off"
                    />
                  </div>

                  <fieldset className="campo-grupo">
                    <legend className="campo-label">Dia</legend>
                    <div className="opcoes-linha">
                      {OPCOES_DIA.map((dia) => (
                        <button
                          key={dia}
                          type="button"
                          className="btn-opcao"
                          aria-pressed={diaSelecionado === dia}
                          onClick={() => setDiaSelecionado(dia)}
                        >
                          {dia}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <fieldset className="campo-grupo">
                    <legend className="campo-label">Período</legend>
                    <div className="opcoes-linha">
                      {OPCOES_PERIODO.map((periodo) => (
                        <button
                          key={periodo}
                          type="button"
                          className="btn-opcao"
                          aria-pressed={periodoSelecionado === periodo}
                          onClick={() => setPeriodoSelecionado(periodo)}
                        >
                          {periodo}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <p className="previa-mensagem" aria-live="polite">
                    {mensagemPronta}
                  </p>

                  <button type="submit" className="btn btn-primario btn-brilho btn-enviar">
                    Enviar pelo WhatsApp
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* 7. Rodapé com Instagram */}
      <footer className="rodape container">
        <span className="rodape-nome">{SITE.nome}</span>
        <a
          className="rodape-instagram"
          href={`https://www.instagram.com/${SITE.instagram}/`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Instagram @${SITE.instagram}`}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
          <span>@{SITE.instagram}</span>
        </a>
      </footer>

      {/* Botão flutuante de WhatsApp (apenas no celular) */}
      <a
        href={`https://wa.me/${SITE.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className={`whatsapp-flutuante ${mostrarBotaoFlutuante ? '' : 'oculto'}`}
        aria-label="Agendar pelo WhatsApp"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          aria-hidden="true"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      </a>
    </div>
  );
}
