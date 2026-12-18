import { useEffect, useState } from 'react'
import {
  ArrowRight,
  BriefcaseBusiness,
  Check,
  ChevronRight,
  Dumbbell,
  HeartHandshake,
  Instagram,
  Mail,
  Menu,
  MessageCircle,
  ShieldCheck,
  Users,
  X,
  ZoomIn,
} from 'lucide-react'

type PhotoProps = {
  label: string
  detail?: string
  className?: string
  image?: string
  onClick?: () => void
}

function PhotoPlaceholder({ label, detail, className = '', image, onClick }: PhotoProps) {
  return (
    <button
      type="button"
      className={`photo-placeholder ${className}`}
      onClick={onClick}
      aria-label={onClick ? `Ampliar foto: ${label}` : label}
    >
      {image && <img className="photo-image" src={image} alt={label} />}
      <span className="photo-grid" aria-hidden="true" />
      <span className="photo-copy">
        {onClick && <ZoomIn size={18} />}
        <strong>{label}</strong>
        {detail && <small>{detail}</small>}
      </span>
    </button>
  )
}

const timeline = [
  { year: '197X', title: 'As raízes', text: 'Conte aqui como começaram os valores familiares e as primeiras referências de trabalho.' },
  { year: '19XX', title: 'O caminho profissional', text: 'Adicione marcos da trajetória, aprendizados e experiências que moldaram o empresário.' },
  { year: '20XX', title: 'A construção da Caltec', text: 'Descreva o momento da fundação e a visão que deu origem à empresa.' },
  { year: 'Hoje', title: 'Uma história em movimento', text: 'Apresente os projetos presentes e a visão de futuro construída com responsabilidade.' },
]

const siteNavItems = [
  { label: 'Início', id: 'inicio' },
  { label: 'Minha história', id: 'historia' },
  { label: 'A Caltec', id: 'caltec' },
  { label: 'Esportes', id: 'esporte' },
  { label: 'Ações sociais', id: 'acoes' },
  { label: 'Galeria', id: 'galeria' },
  { label: 'Contato', id: 'contato' },
]

const values = [
  { icon: Users, title: 'Família', text: 'A base de tudo.' },
  { icon: BriefcaseBusiness, title: 'Trabalho', text: 'O compromisso de fazer bem-feito.' },
  { icon: ShieldCheck, title: 'Responsabilidade', text: 'Assumir compromissos e honrá-los.' },
  { icon: Dumbbell, title: 'Disciplina', text: 'A constância que constrói resultados.' },
  { icon: HeartHandshake, title: 'Solidariedade', text: 'A disposição de contribuir.' },
  { icon: ArrowRight, title: 'Desenvolvimento', text: 'A busca contínua por evolução.' },
]

type GalleryItem = {
  category: string
  label: string
  detail: string
  tone: string
  image?: string
}

const gallery: GalleryItem[] = [
  { category: 'Empresa', label: 'Ambiente empresarial', detail: 'Fotografia real da atuação profissional', tone: 'blue', image: '/ambiente-empresarial-flavio.png' },
  { category: 'Família', label: 'Momentos em família', detail: 'Fotografia pessoal autorizada', tone: 'gold', image: '/momento-em-familia.png' },
  { category: 'Esporte', label: 'Esporte e movimento', detail: 'Foto real de atividade esportiva', tone: 'green', image: '/esporte-e-movimento.png' },
  { category: 'Ações sociais', label: 'Ação comunitária', detail: 'Registro documental da iniciativa', tone: 'blue', image: '/acao-comunitaria-luta.png' },
  { category: 'Eventos', label: 'Encontro e participação', detail: 'Momento real de convivência', tone: 'gold', image: '/encontro-participacao.png' },
  { category: 'Momentos', label: 'Uma trajetória', detail: 'Espaço para fotografia marcante', tone: 'green' },
]

const donationPhotos = [
  { src: '/entrega-cestas-basicas-1.png', alt: 'Equipe entregando cesta básica a moradora da comunidade' },
  { src: '/entrega-cestas-basicas-2.png', alt: 'Distribuição de cestas básicas pelas ruas da comunidade' },
  { src: '/entrega-cestas-basicas-3.png', alt: 'Cestas básicas organizadas para distribuição' },
  { src: '/entrega-cestas-basicas-4.png', alt: 'Equipe reunida durante entrega de cestas básicas' },
]

const athletePhotos = [
  { src: '/atleta-patrocinado-1.png', alt: 'Atleta patrocinado exibindo luva e documento de participação' },
  { src: '/atleta-patrocinado-2.png', alt: 'Atleta e equipe com cinturão após a luta' },
  { src: '/acao-atleta-artes-marciais.png', alt: 'Atletas durante competição de artes marciais' },
]

const caltecPhotos = [
  { src: '/caltec-equipe-industrial-1.png', alt: 'Equipe reunida para orientações em ambiente industrial', caption: 'Reunião de equipe em uma área industrial.' },
  { src: '/caltec-operacao-guindaste.png', alt: 'Profissionais acompanham uma operação com guindaste industrial', caption: 'Acompanhamento de equipamento durante uma operação.' },
  { src: '/caltec-equipe-industrial-2.png', alt: 'Equipe Caltec reunida em área industrial', caption: 'Colaboração entre profissionais em campo.' },
  { src: '/caltec-orientacao-equipe-1.png', alt: 'Profissional orienta equipe durante atividade industrial', caption: 'Orientações à equipe no local do serviço.' },
  { src: '/caltec-orientacao-equipe-2.png', alt: 'Equipe acompanha orientações em ambiente industrial', caption: 'Compartilhamento de informações durante as atividades.' },
]

type SocialActionPageData = {
  path: string
  category: string
  title: string
  description: string
  images: { src: string; alt: string }[]
  video?: string
}

const socialActionPages: SocialActionPageData[] = [
  {
    path: '/acoes/show-da-bruna-karla.html',
    category: 'Cultura e fé',
    title: 'Show da Bruna Karla',
    description: 'Show evangélico com a cantora Bruna Karla.',
    images: [
      { src: '/show-bruna-karla.png', alt: 'Público acompanha o show da cantora Bruna Karla' },
      { src: '/bruna-karla-apresentacao.png', alt: 'Bruna Karla se apresenta durante o show' },
    ],
    video: '/show-da-bruna-karla.mp4',
  },
  {
    path: '/acoes/patrocinio-de-atletas.html',
    category: 'Incentivo ao esporte',
    title: 'Patrocínio de atletas',
    description: 'Apoio a atletas de artes marciais.',
    images: athletePhotos,
  },
  {
    path: '/acoes/entrega-de-cestas-basicas.html',
    category: 'Solidariedade',
    title: 'Entrega de cestas básicas',
    description: 'Registros das ações de entrega de cestas básicas e apoio às famílias da comunidade.',
    images: donationPhotos,
  },
]

function SiteHeader({ homePrefix = '' }: { homePrefix?: string }) {
  const [navOpen, setNavOpen] = useState(false)

  return (
    <header className="site-header">
      <a className="site-brand" href={`${homePrefix}#inicio`} aria-label="Flávio Altec, início" onClick={() => setNavOpen(false)}>
        <img src="/flavio-altec-logo.png" alt="Flávio Altec" />
      </a>
      <button
        className="site-menu-toggle"
        type="button"
        aria-label={navOpen ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={navOpen}
        aria-controls="site-navigation"
        onClick={() => setNavOpen(!navOpen)}
      >
        {navOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
      <nav id="site-navigation" className={`site-nav ${navOpen ? 'site-nav-open' : ''}`} aria-label="Navegação principal">
        {siteNavItems.map(({ label, id }) => (
          <a href={`${homePrefix}#${id}`} key={id} onClick={() => setNavOpen(false)}>{label}</a>
        ))}
      </nav>
    </header>
  )
}

function SiteFooter({ homePrefix = '' }: { homePrefix?: string }) {
  return (
    <footer>
      <div className="footer-brand">
        <a className="brand footer-logo" href={`${homePrefix}#inicio`} aria-label="Flávio Altec, início">
          <img src="/flavio-altec-logo.png" alt="Flávio Altec" />
        </a>
        <p>Trabalho, família e compromisso com as pessoas.</p>
      </div>
      <nav aria-label="Rodapé">
        {siteNavItems.slice(1).map(({ label, id }) => <a href={`${homePrefix}#${id}`} key={id}>{label}</a>)}
      </nav>
      <div className="footer-meta">
        <a href="https://www.facebook.com/flavioaltec17/" target="_blank" rel="noreferrer" aria-label="Facebook"><span className="footer-social-mark" aria-hidden="true">f</span></a>
        <a href="https://www.instagram.com/flavioaltec.oficial/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={18} /></a>
        <span>© {new Date().getFullYear()} Flávio Altec</span>
      </div>
    </footer>
  )
}

function SocialActionPage({ page }: { page: SocialActionPageData }) {
  return (
    <>
      <SiteHeader homePrefix="/" />
      <main className="action-page">
        <section className="action-detail section">
          <a className="action-back-link" href="/#acoes"><ArrowRight size={16} /> Voltar para Ações Sociais</a>
          <div className="action-detail-heading">
            <p className="eyebrow dark"><span /> {page.category}</p>
            <h1 className="action-detail-title">{page.title}</h1>
            <p>{page.description}</p>
          </div>
          <div className="action-detail-gallery">
            {page.video && (
              <figure>
                <video
                  className="action-detail-video"
                  controls
                  playsInline
                  preload="metadata"
                  poster="/bruna-karla-apresentacao.png"
                  aria-label={`Vídeo: ${page.title}`}
                >
                  <source src={page.video} type="video/mp4" />
                  Seu navegador não suporta a reprodução deste vídeo.
                </video>
                <figcaption>Registro em vídeo do show da cantora Bruna Karla.</figcaption>
              </figure>
            )}
            {page.images.map(({ src, alt }) => (
              <figure key={src}>
                <img src={src} alt={alt} loading="lazy" />
                <figcaption>{alt}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter homePrefix="/" />
      <a className="whatsapp-float" href="https://wa.me/5582993896128" target="_blank" rel="noreferrer" aria-label="Contato pelo WhatsApp">
        <MessageCircle />
      </a>
    </>
  )
}

function CaltecPage() {
  return (
    <>
      <SiteHeader homePrefix="/" />
      <main>
        <section id="caltec-detalhes" className="caltec-details section">
          <a className="action-back-link" href="/#caltec"><ArrowRight size={16} /> Voltar para a página inicial</a>
          <div className="caltec-details-intro">
            <div>
              <p className="eyebrow dark"><span /> CONHEÇA A CALTEC</p>
              <h1>Manutenção industrial, com atuação em campo.</h1>
            </div>
            <div className="caltec-details-copy">
              <p>
                A Caltec é uma empresa especializada em manutenção industrial. Com equipes em campo, acompanha serviços e operações em ambientes industriais, contribuindo para a conservação dos equipamentos e a continuidade das atividades.
              </p>
              <p>
                As fotos mostram esse trabalho em equipe: orientações no local, colaboração entre profissionais e acompanhamento de equipamentos.
              </p>
            </div>
          </div>
          <div className="caltec-details-gallery">
            {caltecPhotos.map((photo) => (
              <figure key={photo.src}>
                <img src={photo.src} alt={photo.alt} loading="lazy" />
                <figcaption>{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter homePrefix="/" />
      <a className="whatsapp-float" href="https://wa.me/5582993896128" target="_blank" rel="noreferrer" aria-label="Contato pelo WhatsApp">
        <MessageCircle />
      </a>
    </>
  )
}

function App() {
  if (window.location.pathname === '/caltec.html') return <CaltecPage />
  const page = socialActionPages.find(({ path }) => path === window.location.pathname)
  return page ? <SocialActionPage page={page} /> : <HomePage />
}

function HomePage() {
  const [lightbox, setLightbox] = useState<(typeof gallery)[number] | null>(null)
  const [formStatus, setFormStatus] = useState('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('revealed')),
      { threshold: 0.12 },
    )
    document.querySelectorAll('.reveal').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = lightbox ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [lightbox])

  function submitForm(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFormStatus('Mensagem validada. Conecte este formulário ao serviço de envio antes da publicação.')
  }

  return (
    <>
      <SiteHeader />
      <main>
        <section id="inicio" className="hero">
          <div className="hero-blueprint" aria-hidden="true" />
          <div className="hero-content">
            <div className="hero-copy reveal">
              <p className="eyebrow"><span /> FLÁVIO ALTEC</p>
              <h1>Uma vida dedicada ao <em>trabalho</em> e às pessoas.</h1>
              <p className="hero-lead">
                Empresário, pai e cidadão comprometido com valores que atravessam gerações: família, disciplina, responsabilidade e desenvolvimento.
              </p>
              <a className="primary-button" href="#historia">
                Conheça minha história
                <ArrowRight size={17} />
              </a>
            </div>
            <div className="hero-visual reveal">
              <div className="hero-photo-frame">
                <PhotoPlaceholder
                  label="Retrato de Flávio"
                  detail="Fotografia principal"
                  image="/flavio-altec-personal.png"
                  className="hero-photo"
                />
              </div>
              <span className="floating-tag tag-one">Família</span>
              <span className="floating-tag tag-two">Empreendedorismo</span>
              <span className="floating-tag tag-three">Esporte</span>
              <span className="floating-tag tag-four">Responsabilidade social</span>
              <span className="hero-monogram">FA</span>
            </div>
          </div>
          <div className="hero-index" aria-hidden="true">
            <span className="active" /><span /><span /><span />
          </div>
        </section>

        <section id="historia" className="story section">
          <div className="section-heading reveal">
            <p className="eyebrow dark"><span /> MINHA HISTÓRIA</p>
            <h2>Por trás do empresário,<br /><em>existe uma história.</em></h2>
          </div>
          <div className="story-grid">
            <div className="story-photo reveal">
              <PhotoPlaceholder
                label="Retrato pessoal"
                detail="Fotografia real e contemporânea de Flávio"
                image="/flavio-altec-main.png"
                className="portrait-photo"
              />
              <div className="photo-caption"><span>01</span> O homem por trás da trajetória</div>
            </div>
            <div className="story-narrative reveal">
              <p className="lead-text">
                Cada trajetória é construída por escolhas. Pelas pessoas que caminham ao lado, pelas responsabilidades assumidas e pela forma como enfrentamos desafios.
              </p>
              <p>
                Esta página pode reunir uma narrativa pessoal sobre a formação de Flávio, os princípios que orientam suas decisões e os marcos que transformaram experiência em propósito.
              </p>
              <div className="story-dimensions">
                <span>O homem</span><span>A família</span><span>O empresário</span><span>O cidadão</span>
              </div>
            </div>
          </div>
          <div className="timeline reveal">
            {timeline.map((item) => (
              <article key={item.year}>
                <div className="timeline-year">{item.year}</div>
                <div className="timeline-dot" />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="caltec" className="caltec section">
          <div className="caltec-inner">
            <div className="caltec-copy reveal">
              <p className="eyebrow light"><span /> A CALTEC</p>
              <h2>Empreender é transformar <em>desafios em soluções.</em></h2>
              <p>
                A Caltec é uma empresa especializada em manutenção industrial. Suas equipes atuam em ambientes industriais, acompanhando serviços e operações diretamente em campo.
              </p>
              <div className="caltec-facts">
                <div><strong>01</strong><span>Visão empreendedora</span></div>
                <div><strong>02</strong><span>Manutenção industrial</span></div>
                <div><strong>03</strong><span>Qualidade e responsabilidade</span></div>
              </div>
              <a className="outline-button" href="/caltec.html">
                Conheça a Caltec
                <ArrowRight size={17} />
              </a>
            </div>
            <div className="caltec-visual reveal">
              <PhotoPlaceholder
                label="Equipe da Caltec em atividade"
                image="/caltec-equipe.png"
                className="caltec-photo"
              />
              <PhotoPlaceholder
                label="Equipe da Caltec reunida"
                image="/caltec-equipe-reuniao.png"
                className="caltec-photo-secondary"
              />
              <div className="caltec-card">
                <strong>CALTEC</strong>
                <span>Manutenção industrial</span>
              </div>
            </div>
          </div>
        </section>

        <section id="esporte" className="sport section">
          <div className="sport-heading reveal">
            <p className="eyebrow dark"><span /> ESPORTE E QUALIDADE DE VIDA</p>
            <h2>Disciplina que vai além das <em>conquistas.</em></h2>
          </div>
          <div className="sport-grid">
            <PhotoPlaceholder
              label="Flávio correndo com os amigos"
              image="/flavio-esporte-amigos-2.png"
              className="sport-main reveal"
            />
            <div className="sport-side">
              <PhotoPlaceholder
                label="Flávio praticando esporte com um amigo"
                image="/flavio-esporte-amigos-1.png"
                className="sport-small reveal"
              />
              <blockquote className="reveal">
                “O esporte ensina que grandes resultados são construídos com constância, dedicação e espírito coletivo.”
              </blockquote>
            </div>
          </div>
          <div className="sport-values reveal">
            {['Disciplina', 'Superação', 'Persistência', 'Trabalho em equipe', 'Saúde', 'Respeito'].map((item) => (
              <span key={item}><Check size={14} /> {item}</span>
            ))}
          </div>
        </section>

        <section id="acoes" className="social section">
          <div className="social-heading reveal">
            <div>
              <p className="eyebrow dark"><span /> AÇÕES SOCIAIS</p>
              <h2>Quando a gente faz pelo próximo,<br /><em>todos avançam.</em></h2>
            </div>
            <p>
              Cada iniciativa ganha sentido quando cria oportunidades reais e respeita a dignidade das pessoas envolvidas.
            </p>
          </div>
          <div className="social-card reveal">
            <div className="social-show-media">
              <video
                className="social-show-video"
                controls
                playsInline
                preload="metadata"
                poster="/bruna-karla-apresentacao.png"
                aria-label="Vídeo do show da cantora Bruna Karla"
              >
                <source src="/show-da-bruna-karla.mp4" type="video/mp4" />
                Seu navegador não suporta a reprodução deste vídeo.
              </video>
            </div>
            <div className="social-card-copy">
              <span className="card-label">CULTURA E FÉ</span>
              <h3>Show da Bruna Karla</h3>
              <p>
                Show evangélico com a cantora Bruna Karla.
              </p>
              <a href="/acoes/show-da-bruna-karla.html">Ver fotos e vídeo <ArrowRight size={14} /></a>
            </div>
          </div>
          <div className="social-actions">
            <article className="social-action-card social-athletes reveal">
              <div className="social-athlete-gallery" role="group" aria-label="Fotos de atletas patrocinados">
                {athletePhotos.map(({ src, alt }) => (
                  <img key={src} src={src} alt={alt} loading="lazy" />
                ))}
              </div>
              <div className="social-card-copy">
                <span className="card-label">INCENTIVO AO ESPORTE</span>
                <h3>Patrocínio de atletas</h3>
                <p>Apoio a atletas de artes marciais.</p>
                <a href="/acoes/patrocinio-de-atletas.html">Ver fotos dos atletas <ArrowRight size={14} /></a>
              </div>
            </article>
            <article className="social-action-card social-donations reveal">
              <div className="social-donation-gallery" role="group" aria-label="Fotos das entregas de cestas básicas">
                {donationPhotos.map(({ src, alt }) => (
                  <img key={src} src={src} alt={alt} loading="lazy" />
                ))}
              </div>
              <div className="social-card-copy">
                <span className="card-label">SOLIDARIEDADE</span>
                <h3>Entrega de cestas básicas</h3>
                <p>Registros das ações de entrega de cestas básicas e apoio às famílias da comunidade.</p>
                <a href="/acoes/entrega-de-cestas-basicas.html">Ver fotos da ação <ArrowRight size={14} /></a>
              </div>
            </article>
          </div>
          <blockquote className="social-quote reveal">
            “Mais do que conquistar resultados, acredito na importância de contribuir para que outras pessoas também tenham oportunidades.”
          </blockquote>
        </section>

        <section className="values section">
          <div className="section-heading reveal">
            <p className="eyebrow dark"><span /> PRINCÍPIOS</p>
            <h2>Os valores que orientam<br /><em>minha caminhada.</em></h2>
          </div>
          <div className="values-grid">
            {values.map(({ icon: Icon, title, text }, index) => (
              <article key={title} className="reveal">
                <span className="value-number">0{index + 1}</span>
                <Icon className="value-icon" strokeWidth={1.5} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="galeria" className="gallery section">
          <div className="gallery-heading reveal">
            <p className="eyebrow light"><span /> GALERIA</p>
            <h2>Uma história feita de <em>momentos.</em></h2>
          </div>
          <div className="gallery-grid">
            {gallery.map((item, index) => (
              <PhotoPlaceholder
                key={item.label}
                label={item.label}
                detail={`${item.category} • ${item.detail}`}
                image={item.image}
                className={`gallery-item gallery-${index + 1} ${item.tone}`}
                onClick={() => setLightbox(item)}
              />
            ))}
          </div>
        </section>

        <section id="contato" className="contact section">
          <div className="contact-copy reveal">
            <p className="eyebrow dark"><span /> CONTATO</p>
            <h2>Vamos <em>conversar?</em></h2>
            <p>
              Boas ideias começam com boas conversas. Será um prazer conhecer sua história, trocar experiências e construir conexões.
            </p>
            <div className="contact-links">
              <a href="https://wa.me/5582993896128" aria-label="WhatsApp"><MessageCircle /> <span><small>WhatsApp</small>(82) 9 9389-6128</span></a>
              <a href="https://www.facebook.com/flavioaltec17/" target="_blank" rel="noreferrer" aria-label="Facebook"><span className="social-mark" aria-hidden="true">f</span> <span><small>Facebook</small>flavioaltec17</span></a>
              <a href="https://www.instagram.com/flavioaltec.oficial/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /> <span><small>Instagram</small>@flavioaltec.oficial</span></a>
              <a href="mailto:contato@flavioaltec.com.br" aria-label="E-mail"><Mail /> <span><small>E-mail</small>contato@flavioaltec.com.br</span></a>
              <a href="tel:+5582993896128" aria-label="Telefone"><span className="social-mark phone-mark" aria-hidden="true">T</span> <span><small>Telefone</small>(82) 9 9389-6128</span></a>
            </div>
          </div>
          <form className="contact-form reveal" onSubmit={submitForm}>
            <div className="form-row">
              <label>Nome<input name="nome" required placeholder="Seu nome" /></label>
              <label>E-mail<input name="email" type="email" required placeholder="voce@email.com" /></label>
            </div>
            <div className="form-row">
              <label>Telefone<input name="telefone" type="tel" placeholder="(00) 00000-0000" /></label>
              <label>Assunto<input name="assunto" required placeholder="Como posso ajudar?" /></label>
            </div>
            <label>Mensagem<textarea name="mensagem" required rows={5} placeholder="Escreva sua mensagem" /></label>
            <button className="primary-button" type="submit">Enviar mensagem <ArrowRight size={17} /></button>
            {formStatus && <p className="form-status" role="status">{formStatus}</p>}
          </form>
        </section>
      </main>

      <SiteFooter />

      <a className="whatsapp-float" href="https://wa.me/5582993896128" target="_blank" rel="noreferrer" aria-label="Contato pelo WhatsApp">
        <MessageCircle />
      </a>

      {lightbox && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={lightbox.label} onClick={() => setLightbox(null)}>
          <button type="button" aria-label="Fechar" onClick={() => setLightbox(null)}><X /></button>
          <div className={`lightbox-content ${lightbox.tone}`} onClick={(event) => event.stopPropagation()}>
            <PhotoPlaceholder label={lightbox.label} detail={lightbox.detail} image={lightbox.image} className="lightbox-photo" />
          </div>
        </div>
      )}
    </>
  )
}

export default App
