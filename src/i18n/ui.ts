// Interface text in English (the default) and Brazilian Portuguese, and the helpers that pick a
// language from the URL. English pages live at /…, Portuguese pages at /pt/…. Only the main pages
// exist in both languages (see TRANSLATED); project and note pages are English.

export type Locale = 'en' | 'pt';

export const htmlLang: Record<Locale, string> = { en: 'en', pt: 'pt-BR' };
export const ogLocale: Record<Locale, 'en_US' | 'pt_BR'> = { en: 'en_US', pt: 'pt_BR' };

// Pages that exist in both languages (the English path).
export const TRANSLATED = ['/', '/about', '/projects', '/publications', '/notes'];

export function getLocale(url: URL): Locale {
  return url.pathname === '/pt' || url.pathname.startsWith('/pt/') ? 'pt' : 'en';
}

// "/pt/about/" -> "/about"; "/about/" -> "/about"; "/pt" -> "/".
export function basePath(pathname: string): string {
  const stripped = pathname === '/pt' || pathname.startsWith('/pt/') ? pathname.slice(3) || '/' : pathname;
  return stripped.length > 1 ? stripped.replace(/\/+$/, '') : stripped;
}

// The URL of an English path in the given language ("/about" -> "/pt/about").
export function localePath(locale: Locale, path: string): string {
  if (locale === 'en') return path;
  return path === '/' ? '/pt/' : `/pt${path}`;
}

// Where the language switcher points from the current page. A page that exists in both languages
// maps to its twin; project pages and notes (English only) map to their section's Portuguese page.
export function switchTarget(pathname: string, to: Locale): string {
  const base = basePath(pathname);
  if (TRANSLATED.includes(base)) return localePath(to, base);
  if (base.startsWith('/notes/')) return localePath(to, '/notes');
  return localePath(to, to === 'pt' ? '/projects' : '/');
}

const en = {
  // Shared
  'skip': 'Skip to content',
  'nav.about': 'About',
  'nav.projects': 'Projects',
  'nav.publications': 'Publications',
  'nav.notes': 'Field Notes',
  'nav.primary': 'Primary',
  'nav.mobile': 'Mobile Primary',
  'nav.menu.open': 'Open navigation menu',
  'nav.menu.close': 'Close navigation menu',
  'lang.group': 'Language',
  'lang.other.label': 'Ver em português',
  'lang.name.EN': 'English',
  'lang.name.PT': 'Português',
  'email': 'Email',
  'contact.label': 'Contact and social links',
  'footer.built': 'Built with Astro.',
  'footer.cv': 'Curriculum',
  'footer.top': 'Top ↑',

  // Identity
  'site.description': 'Data Scientist & Machine Learning Researcher.',
  'site.status': 'Machine Learning Engineer at Sinapse · President at Ligia UFPE',

  // Home
  'home.browse': 'Browse the projects →',
  'home.readnotes': 'Read the field notes',
  'home.selected': 'Selected work',
  'home.publications': 'Publications',
  'home.notes': 'Notes',
  'home.about': 'About',
  'home.contact': 'Get in Touch',
  'home.featured': 'Featured',
  'home.open': 'Open project →',
  'home.allprojects': 'View all projects →',
  'home.allpubs': 'All publications →',
  'home.allnotes': 'All notes →',
  'home.more': 'More about me →',
  'home.aboutText':
    "I'm a Machine Learning Engineer at Sinapse, building an intelligence platform for law enforcement, and President of Ligia UFPE, where I lead around 40 researchers. My work sits at the intersection of latent reasoning, efficient AI, and mechanistic interpretability.",

  // Project rows
  'work.active': 'Active',
  'work.archived': 'Archived',
  'work.complete': 'Complete',
  'work.code': 'View code',
  'work.stack': 'Stack',

  // Publication rows
  'pub.award': 'Award',
  'pub.pdf': 'PDF',
  'pub.code': 'Code',
  'pub.cite': 'Cite',
  'pub.bibtex': 'BibTeX',
  'pub.copied': 'Copied',

  // Projects page
  'projects.title': 'Projects',
  'projects.description': 'Research projects and open-source tools by Vitor Negromonte.',
  'projects.intro': 'A working index — research systems and tools, newest first.',
  'projects.notice': '',
  'projects.search.label': 'Search projects',
  'projects.search.placeholder': 'Search by name, summary, or tag',
  'projects.all': 'All categories',
  'projects.filter': 'Filter by category',
  'projects.empty': 'Nothing filed here yet — try another shelf.',

  // Publications page
  'pubs.title': 'Publications',
  'pubs.description': 'Selected peer-reviewed publications and pre-prints by Vitor Negromonte.',
  'pubs.intro': 'Peer-reviewed work and pre-prints. Full text where allowed.',

  // About page
  'about.title': 'About',
  'about.description': 'A bit about Vitor Negromonte and how they work.',
  'about.now': 'Now',
  'about.updated': 'Updated',
  'about.now.before': 'Machine Learning Engineer at Sinapse, president of Ligia UFPE, and drafting an open deep learning handbook in the ',
  'about.now.link': 'Field Notes',
  'about.now.after': '.',
  'about.interests': 'Research interests',
  'about.tools': 'Tools',
  'about.cv': 'Curriculum Vitae',
  'about.download': 'Download CV (PDF) →',
  'cv.experience': 'Experience',
  'cv.education': 'Education',
  'cv.teaching': 'Teaching',
  'cv.publications': 'Publications',
  'cv.awards': 'Awards',
  'cv.extracurricular': 'Extracurricular',
  'cv.skills': 'Skills',

  // Field Notes page
  'notes.title': 'Field Notes',
  'notes.description': 'Machine learning study notes by Vitor Negromonte.',
  'notes.intro':
    'Study notes from the desk — deep learning, in Portuguese and English. Each shelf is a path: read them from top to bottom.',
  'notes.search.label': 'Search notes',
  'notes.search.placeholder': 'Search notes',
  'notes.lang.label': 'Filter by language',
  'notes.lang.all': 'All languages',
  'notes.browse': 'Browse',
  'notes.journal': 'Journal',
  'notes.shelves': 'Shelves',
  'notes.shelfview': 'Shelf view',
  'notes.list': 'List',
  'notes.library': 'Library',
  'notes.map': 'Map',
  'notes.network': 'Network',
  'notes.wider': 'Wider view',
  'notes.narrower': 'Narrower view',
  'notes.standalone': 'Standalone notes',
  'notes.one': 'note',
  'notes.many': 'notes',
  'notes.standalonehint': 'Standalone notes, outside any series, are in the List view.',
  'notes.scroll': 'Scroll sideways to see every shelf.',
  'notes.nomatch': 'No notes match these filters.',
  'library.hint': 'Click a book to take it out. Arrow keys move along the shelf.',
  'library.read': 'Read this note →',
} as const;

export type UiKey = keyof typeof en;

const pt: Record<UiKey, string> = {
  'skip': 'Ir para o conteúdo',
  'nav.about': 'Sobre',
  'nav.projects': 'Projetos',
  'nav.publications': 'Publicações',
  'nav.notes': 'Notas de Campo',
  'nav.primary': 'Principal',
  'nav.mobile': 'Principal (celular)',
  'nav.menu.open': 'Abrir menu de navegação',
  'nav.menu.close': 'Fechar menu de navegação',
  'lang.group': 'Idioma',
  'lang.other.label': 'View in English',
  'lang.name.EN': 'Inglês',
  'lang.name.PT': 'Português',
  'email': 'E-mail',
  'contact.label': 'Contato e redes sociais',
  'footer.built': 'Feito com Astro.',
  'footer.cv': 'Currículo',
  'footer.top': 'Topo ↑',

  'site.description': 'Cientista de Dados e Pesquisador de Aprendizado de Máquina.',
  'site.status': 'Engenheiro de Machine Learning na Sinapse · Presidente da Ligia UFPE',

  'home.browse': 'Ver os projetos →',
  'home.readnotes': 'Ler as notas de campo',
  'home.selected': 'Trabalhos selecionados',
  'home.publications': 'Publicações',
  'home.notes': 'Notas',
  'home.about': 'Sobre',
  'home.contact': 'Entre em contato',
  'home.featured': 'Destaque',
  'home.open': 'Abrir projeto →',
  'home.allprojects': 'Ver todos os projetos →',
  'home.allpubs': 'Todas as publicações →',
  'home.allnotes': 'Todas as notas →',
  'home.more': 'Mais sobre mim →',
  'home.aboutText':
    'Sou Engenheiro de Machine Learning na Sinapse, construindo uma plataforma de inteligência para as forças de segurança, e Presidente da Ligia UFPE, onde lidero cerca de 40 pesquisadores. Meu trabalho está na interseção entre raciocínio latente, IA eficiente e interpretabilidade mecanística.',

  'work.active': 'Ativo',
  'work.archived': 'Arquivado',
  'work.complete': 'Concluído',
  'work.code': 'Ver código',
  'work.stack': 'Tecnologias',

  'pub.award': 'Prêmio',
  'pub.pdf': 'PDF',
  'pub.code': 'Código',
  'pub.cite': 'Citar',
  'pub.bibtex': 'BibTeX',
  'pub.copied': 'Copiado',

  'projects.title': 'Projetos',
  'projects.description': 'Projetos de pesquisa e ferramentas de código aberto de Vitor Negromonte.',
  'projects.intro': 'Um índice em andamento — sistemas de pesquisa e ferramentas, do mais recente ao mais antigo.',
  'projects.notice': 'Os textos dos projetos estão em inglês.',
  'projects.search.label': 'Buscar projetos',
  'projects.search.placeholder': 'Buscar por nome, resumo ou tag',
  'projects.all': 'Todas as categorias',
  'projects.filter': 'Filtrar por categoria',
  'projects.empty': 'Nada arquivado aqui ainda — tente outra estante.',

  'pubs.title': 'Publicações',
  'pubs.description': 'Publicações selecionadas, revisadas por pares, e pré-publicações de Vitor Negromonte.',
  'pubs.intro': 'Trabalhos revisados por pares e pré-publicações. Texto completo quando permitido.',

  'about.title': 'Sobre',
  'about.description': 'Um pouco sobre Vitor Negromonte e seu trabalho.',
  'about.now': 'Agora',
  'about.updated': 'Atualizado em',
  'about.now.before': 'Engenheiro de Machine Learning na Sinapse, presidente da Ligia UFPE e escrevendo um manual aberto de aprendizado profundo nas ',
  'about.now.link': 'Notas de Campo',
  'about.now.after': '.',
  'about.interests': 'Interesses de pesquisa',
  'about.tools': 'Ferramentas',
  'about.cv': 'Currículo',
  'about.download': 'Baixar currículo (PDF) →',
  'cv.experience': 'Experiência',
  'cv.education': 'Formação',
  'cv.teaching': 'Docência',
  'cv.publications': 'Publicações',
  'cv.awards': 'Prêmios',
  'cv.extracurricular': 'Atividades extracurriculares',
  'cv.skills': 'Habilidades',

  'notes.title': 'Notas de Campo',
  'notes.description': 'Notas de estudo de aprendizado de máquina de Vitor Negromonte.',
  'notes.intro':
    'Notas de estudo da mesa de trabalho — aprendizado profundo, em português e inglês. Cada estante é um caminho: leia de cima para baixo.',
  'notes.search.label': 'Buscar notas',
  'notes.search.placeholder': 'Buscar notas',
  'notes.lang.label': 'Filtrar por idioma',
  'notes.lang.all': 'Todos os idiomas',
  'notes.browse': 'Navegar',
  'notes.journal': 'Diário',
  'notes.shelves': 'Estantes',
  'notes.shelfview': 'Visualização das estantes',
  'notes.list': 'Lista',
  'notes.library': 'Biblioteca',
  'notes.map': 'Mapa',
  'notes.network': 'Rede',
  'notes.wider': 'Visualização mais larga',
  'notes.narrower': 'Visualização mais estreita',
  'notes.standalone': 'Notas avulsas',
  'notes.one': 'nota',
  'notes.many': 'notas',
  'notes.standalonehint': 'As notas avulsas, fora de qualquer série, estão na visualização em Lista.',
  'notes.scroll': 'Role para o lado para ver todas as estantes.',
  'notes.nomatch': 'Nenhuma nota corresponde a esses filtros.',
  'library.hint': 'Clique em um livro para tirá-lo da estante. As setas do teclado se movem ao longo dela.',
  'library.read': 'Ler esta nota →',
};

const dictionaries: Record<Locale, Record<UiKey, string>> = { en, pt };

// t = useT(getLocale(Astro.url)); t('home.browse')
export function useT(locale: Locale) {
  return (key: UiKey): string => dictionaries[locale][key] ?? en[key];
}
