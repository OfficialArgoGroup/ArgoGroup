export const translations = {
  en: {
    meta: {
      title: 'Group ARGO | Growth Digital Marketing & AI Technology',
      description:
        'A 360 growth partner, not an agency: digital marketing, systems, custom technology and brand, built around your business. Request a discovery call.',
      pages: {
        '/': {
          title: 'Group ARGO | Growth Digital Marketing & AI Technology',
          description:
            'A 360 growth partner, not an agency: digital marketing, systems, custom technology and brand, built around your business. Request a discovery call.',
        },
        '/about': {
          title: 'About Group ARGO | Growth Digital Marketing & AI Technology',
          description:
            'Group ARGO is a 360 growth partner for digital marketing and AI technology, working with businesses worldwide from Barcelona and Miami.',
        },
        '/digital-marketing': {
          title: 'Digital Marketing: Organic and Paid | Group ARGO',
          description:
            'One plan for organic and paid: strategy, social media, content, SEO and GEO, email, Social Ads, SEM and AI ads.',
        },
        '/ai-technology': {
          title: 'Technology & AI: Processes, Systems, Apps | Group ARGO',
          description:
            'We build the processes, systems and applications your business needs: customer service, sales, bookings, CRM, reporting and custom tools.',
        },
        '/creative-brand': {
          title: 'Creative and Brand: Identity and Design | Group ARGO',
          description:
            'We create an identity people remember and carry it through everything you do: logo, tone of voice, brandbook, web design, social media and ads.',
        },
        '/contact': {
          title: 'Contact Group ARGO | Growth Digital Marketing & AI',
          description:
            'Talk to Group ARGO about growing your business: digital marketing, systems, custom technology and brand. We reply within 24 hours.',
        },
        '/thank-you': {
          title: 'Thank You | Group ARGO',
          description:
            'Thanks for reaching out to Group ARGO. Our team will contact you within 24 hours.',
        },
        '/cookie-policy': {
          title: 'Cookie Policy | Group ARGO',
          description:
            'The cookies and browser storage Group ARGO uses, what each one does, how long it lasts and how to change your choice.',
        },
        '/privacy-policy': {
          title: 'Privacy Policy | Group ARGO',
          description:
            'How Group ARGO collects, uses, stores, and protects personal data, and the rights you have over it.',
        },
        '/terms-of-service': {
          title: 'Terms of Service | Group ARGO',
          description:
            'The terms for using the Group ARGO website and for the services we provide, and how they relate to your signed agreement.',
        },
      },
    },
    nav: {
      marketing: 'Digital marketing',
      technology: 'Technology & AI',
      creative: 'Creative & brand',
      about: 'About',
      work: 'Work',
      faq: 'FAQs',
      contact: 'Contact',
      cta: 'Get in touch',
    },
    about: {
      title: 'About Group ARGO',
      sub: 'A 360 growth partner: digital marketing, systems, custom technology and brand, built around transparency, speed and direct access.',
      intro: [
        'Group ARGO is a growth partner in digital marketing and AI technology. We can take on the CMO role and run all your digital marketing from one team: strategy, advertising, SEO, content, brand, systems and custom technology. We also take on specific projects, shaped around what you need, without you having to outsource all your marketing. We always start from your methodology, and if you don\'t have one yet, we build it with you.',
        'We work on Barcelona and Miami hours and serve clients worldwide online, in English and Spanish.',
      ],
      sections: [
        {
          title: 'What we do',
          desc: 'Three connected practices: digital marketing across every channel (strategy, Meta, Google, TikTok and LinkedIn Ads, SEO, content, social and email); AI systems and custom technology, from automations and CRM to internal platforms and apps; and creative and brand, from identity to the ads, websites and landing pages our campaigns use.',
        },
        {
          title: 'How we work',
          desc: 'Every action is decided and discussed with you before we take it, whether it\'s a campaign, a system or a brand piece. You see what we\'re working on, why, and what results it brings, and we explain every decision as it\'s made.',
        },
        {
          title: 'Direct communication',
          desc: 'You talk to the people doing the work, via WhatsApp, email or Slack. We answer the same day and, if we spot something, we reach out without waiting for you to ask.',
        },
        {
          title: 'Personalised service',
          desc: 'We don\'t work with fixed packages. First we understand your business, then we shape the scope, the tools and the pace around what you need, whether that\'s all your marketing or a specific project.',
        },
      ],
      // The team beside the intro. Each entry adds a photo with its caption;
      // the layout makes room for a second one without other changes.
      // `photo` is the file name in public/team, without size or extension.
      team: [
        { name: 'Arnau Rodríguez', role: 'Founder', photo: 'arnau-rodriguez', alt: 'Portrait of Arnau Rodríguez, founder of Group ARGO' },
        { name: 'Hugo Giménez', role: 'Founder', photo: 'hugo-gimenez', alt: 'Portrait of Hugo Giménez, founder of Group ARGO' },
      ],
      factsTitle: 'At a glance',
      facts: [
        { label: 'Founders',       value: 'Hugo and Arnau' },
        { label: 'Clients',       value: 'Served online, worldwide' },
        { label: 'Languages',     value: 'English and Spanish' },
        { label: 'Response time', value: 'Within 24 hours' },
      ],
      ctaTitle: 'Want to talk?',
      ctaSub: 'Tell us about your business and we will get back to you within 24 hours.',
      cta: 'Request a discovery call',
      // The Work section, at the end of the page. One entry per project, the same in
      // both languages: { client, sector, done, image, alt }. `image` is a path
      // in public/, such as '/work/name.webp'. Whatever is missing shows as
      // `pending`.
      work: {
        title: 'Work',
        pending: 'Pending',
        labels: { client: 'Client', sector: 'Sector', done: 'What we did' },
        items: [{}, {}, {}],
      },
    },
    hero: {
      // The brand motto: the same in both languages, never translated.
      motto: 'Design Build Grow',
      badge: 'Barcelona · Miami',
      headline: 'ARGO',
      sub: 'One growth team for your marketing, your systems and your brand',
      sub2: 'Growth Digital Marketing & AI Technology',
      cta1: 'Request a discovery call',
      cta2: 'Services',
      stats: [
        { value: 'Direct', label: 'No account managers in between' },
        { value: 'Transparent', label: 'No hidden fees or surprises' },
        { value: 'Adaptable', label: 'Built around your methodology' },
      ],
    },
    services: {
      eyebrow: 'What we do',
      title: 'Our services',
      // The word the section heading sets in the display serif. Must appear
      // verbatim in `title`; SectionTitle falls back to the plain title if not.
      accent: 'services',
      // The link on each service block of the homepage, to its own page.
      more: 'See more',
      items: [
        {
          title: 'Digital marketing',
          // `summary`: the short line on the homepage block. `subtitle`: the
          // line under the title on the service's own page.
          summary: '360 growth across every channel, measured on what each customer costs',
          subtitle: 'One growth plan across every channel: strategy, ads, SEO, content, social and email, measured on what each new customer costs.',
          sections: [
            {
              heading: 'Strategy and planning',
              headline: 'A plan built around your business, not around a channel',
              items: [
                'We start from your goals, margins and sales cycle, and decide which channels deserve your budget',
                'A quarterly plan aligned with your sales calendar, launches and seasonality',
                'Clear targets from day one: cost per customer, not clicks or followers',
                'Organic and paid inside the same plan',
              ],
            },
            {
              heading: 'Paid media',
              headline: 'All your ad spend tied to a result',
              items: [
                'Meta, Google, TikTok and LinkedIn Ads, chosen by where your customers are',
                'Campaigns reviewed every day: budget, audiences and creative adjusted as the data comes in',
                'Ads, messages and audiences tested against each other to find what brings customers',
                'Campaigns on ChatGPT and Copilot, so you show up next to AI answers',
                'Creative designed and edited for each format and placement',
              ],
            },
            {
              heading: 'Organic growth',
              headline: 'Demand that keeps coming without paying for every click',
              items: [
                'SEO and content that reach people already searching for what you sell',
                'Social media and content creation that keep your brand present between campaigns',
                'Email and automated sequences that turn contacts into repeat customers',
                'A content strategy that sets the topics, the formats and the role of each platform',
              ],
            },
            {
              heading: 'SEO and GEO',
              headline: 'Get found on Google and in AI answers',
              items: [
                'We check what Google, ChatGPT and Gemini say about you today',
                'We work on your website, content and data so they understand you and cite you',
                'We track your visibility and adjust whatever needs it',
              ],
            },
            {
              heading: 'Content and brand',
              headline: 'Your material, turned into pieces ready to publish',
              items: [
                'Video editing, design and copy made from your material',
                'Calendar, reviews and publishing with a clear process',
                'Your brandbook applied to every piece, or created if you don\'t have one yet',
              ],
            },
            {
              heading: 'Conversion and measurement',
              headline: 'Traffic only matters if it becomes revenue',
              items: [
                'Landing pages and forms designed and built to convert',
                'Tracking set up properly (pixel, conversions API, CRM) so every sale traces back to its source',
                'Monthly reporting in plain language: what worked, what didn\'t and what we change next',
                'Complete sales funnels: from the ad to the landing page, the follow-up and the sale',
              ],
            },
          ],
          methodTitle: { title: 'How we run your marketing', accent: 'run' },
          method: [
            { number: '01', title: 'Analyze', desc: 'We review your channels, your competitors, your tracking and what each customer costs you today.' },
            { number: '02', title: 'Plan', desc: 'We decide what to work on in organic and paid, with goals, a budget and a calendar.' },
            { number: '03', title: 'Launch', desc: 'We get the tracking, website and content ready. Then we switch on the campaigns.' },
            { number: '04', title: 'Optimize', desc: 'We test, compare and shift the effort toward what brings in customers.' },
          ],
        },
        {
          title: 'Technology & AI',
          summary: 'We build the technology your business needs',
          subtitle: 'We turn the way your business already works into systems: internal platforms, CRM, automations and custom apps. AI is one of the tools, not the product.',
          sections: [
            {
              heading: 'Strategy and support',
              headline: 'First we understand how you work, then we build',
              items: [
                'We study your processes and tools to decide what to build, what to connect and what to leave as it is',
                'We define which decisions are always made by a person',
                'We train your team and improve the system as your business changes',
              ],
            },
            {
              heading: 'Process automation',
              headline: 'Less manual work, fewer things falling through the cracks',
              items: [
                'Automated workflows connecting the tools you already use',
                'Leads captured, assigned and followed up without copying data by hand',
                'Reports and alerts that build themselves',
                'WhatsApp, website, social media and phone inquiries answered and routed to the right person',
                'Bookings and appointments with confirmations, reminders and changes all connected',
                'Invoices and documents sorted and filed where they belong',
              ],
            },
            {
              heading: 'Custom technology and internal platforms',
              headline: 'Built around your method, not the other way round',
              items: [
                'Internal platforms, dashboards and apps designed for how your team actually works',
                'No defined methodology yet? We build it with you first',
                'Operations, logistics, bookings, sales: any process with repeated steps',
                'Your company\'s methods and documents organized and easy to look up',
                'Apps designed to work on mobile too',
              ],
            },
            {
              heading: 'CRM and data',
              headline: 'One place where your business makes sense',
              items: [
                'A CRM set up and connected to your ads, website and sales',
                'Live dashboards on your own data: spend, cost per customer, revenue',
                'Ongoing maintenance and improvements as your business changes',
                'Website, ads, calendar, invoicing and email sharing the same information',
              ],
            },
          ],
          methodTitle: { title: 'How we build your system', accent: 'build' },
          method: [
            { number: '01', title: 'Understand', desc: 'We go through how work gets done today with your team, step by step, and find where it slows down.' },
            { number: '02', title: 'Design', desc: 'We map the process, choose the tools and define what is always decided by a person.' },
            { number: '03', title: 'Build', desc: 'We create a first version, you test it on real cases and we adjust it.' },
            { number: '04', title: 'Support', desc: 'We train your team, maintain the system and expand it as the business changes.' },
          ],
        },
        {
          title: 'Creative and brand',
          summary: 'A brand people recognize, and creative built to perform',
          subtitle: 'A brand people recognize, and creative designed to perform: identity, ads, content, websites and landing pages.',
          sections: [
            {
              heading: 'Brand foundations',
              headline: 'Know who you are before you say it',
              items: [
                'Positioning, tone of voice and visual identity',
                'Brand guidelines your team and partners can actually use',
                'Applied consistently across ads, social media and web',
                'A study of your business, your audience and your competitors before we design',
              ],
            },
            {
              heading: 'Ad creative and content',
              headline: 'Creative made to perform, not just to look good',
              items: [
                'Static, carousel and video creative for each platform and placement',
                'Several angles per campaign, so the data decides what stays',
                'Consistent templates and pieces for each social network',
                'Launch campaigns, packaging and merchandising',
              ],
            },
            {
              heading: 'Websites and landing pages',
              headline: 'Design that turns visits into contacts',
              items: [
                'Websites and landing pages designed and built by ARGO',
                'Mobile first, fast, and connected to tracking and your CRM',
                'Updated as your campaigns and offers change',
              ],
            },
          ],
          methodTitle: { title: 'How we create your brand', accent: 'create' },
          method: [
            { number: '01', title: 'Listen', desc: 'We understand who you are, who you\'re speaking to and how people see you today.' },
            { number: '02', title: 'Define', desc: 'We set the personality, the tone and the visual direction before designing.' },
            { number: '03', title: 'Create', desc: 'We design the identity and bring it to your website, social media and ads.' },
            { number: '04', title: 'Apply', desc: 'We deliver the brandbook and make sure everything stays consistent.' },
          ],
        },
      ],
    },
    methodology: {
      eyebrow: 'Our method',
      title: 'How we operate',
      accent: 'operate',
      items: [
        { number: '01', title: 'Diagnose',            desc: 'Your goals first. Then your offer, your funnel, your tracking and where the money is actually leaking. We ask a lot of questions, and some may move away from what you came to ask for.' },
        { number: '02', title: 'Decide and design',         desc: 'Which channels deserve the budget, what should change first, what to stop doing. If the problem isn\'t the ads, we say so.' },
        { number: '03', title: 'Build',     desc: 'Campaigns, website, content and the systems underneath, in the order the decision calls for.' },
        { number: '04', title: 'Measure and optimize',  desc: 'Measured on what each new customer costs: every lead tracked to the sale, and the sales fed back into the campaigns. When your business changes, the plan changes with it.' },
      ],
    },
    whyArgo: {
      eyebrow: 'What sets us apart',
      title: 'Why ARGO',
      accent: 'ARGO',
      intro: [
        'We are a 360 growth partner, not an agency: we take on the CMO role, decide what matters and in what order, and build what that decision needs, from campaigns to systems, custom technology and brand.',
        'Agencies sell closed packages and the client adapts to them. We work the other way around: around your methodology, and if you don\'t have one yet, we build it with you.',
        'You talk directly to the people doing the work. We work from the Barcelona and Miami time zones and serve clients online, worldwide.',
      ],
      items: [
        { title: 'Direct, active communication',    desc: 'You talk to the people doing the work, with no account managers passing messages along. We also write first when we spot something.' },
        { title: 'A plan built for you',      desc: 'No closed packages. Every plan starts from your goals and from the way your business works, not from a template.' },
        { title: 'Nothing hidden',    desc: 'You see every number we see: spend, cost per customer, revenue. You know what\'s working, what isn\'t and what\'s next.' },
        { title: 'The CMO role, not a task list',        desc: 'We get involved in your growth as a partner, not as a supplier of tasks. As your business changes, the plan changes with it.' },
      ],
    },
    testimonials: {
      eyebrow: 'Real results',
      title: 'What Our Clients Say',
      accent: 'Clients',
      items: [],
    },
    clients: {
      title: 'Trusted By',
      // Empty until there are real, cleared client names to show: the strip
      // renders nothing while this is empty (see components/Clients.jsx).
      names: [],
    },
    faq: {
      eyebrow: 'Good to know',
      title: 'Frequently asked questions',
      accent: 'questions',
      items: [
        {
          q: 'How do we get started?',
          a: 'We start with a 30–45 minute discovery call to understand your business. It\'s not a sales call. You then fill in a short briefing, we send a proposal within 48 hours of receiving it, and we go through it on a review call. Once you say yes, execution begins within days.',
        },
        {
          q: 'Who will I be working with day-to-day?',
          a: 'The people doing the work, with no account managers passing messages along. You reach them on WhatsApp, email or Slack, 9AM–6PM (Barcelona and Miami). We also write to you when we spot something, without waiting for the monthly meeting.',
        },
        {
          q: 'How involved do I need to be?',
          a: 'Most at the start: the diagnosis depends on your goals, your numbers and how your company works. After that, we run the day-to-day work and meet with you when a decision needs it. In systems projects, each stage is reviewed with you before the next.',
        },
        {
          q: 'How long before I see results?',
          a: 'It depends on the project. For campaigns, the first data comes in as soon as they are live, and we adjust from there. For systems, the stages and their dates are agreed in the proposal. We don\'t promise results: what comes next depends on your business, your offer and your market.',
        },
        {
          q: 'What if a campaign isn\'t performing?',
          a: 'We review campaigns daily and adjust as we go. We tell you what\'s happening and why, without waiting for the monthly meeting. And if the problem isn\'t the ads, we say so.',
        },
        {
          q: 'Do I need existing tools or tech set up before working with you?',
          a: 'No. We can connect the tools you already have or build what\'s missing from scratch. We keep what works and only replace what doesn\'t fit.',
        },
        {
          q: 'Is ARGO an AI company?',
          a: 'No. We\'re a growth partner. AI is one of the tools we use inside campaigns, systems and custom technology, not the product we sell.',
        },
        {
          q: 'Do you build the landing pages for your campaigns?',
          a: 'Yes. We design and build the websites and landing pages our campaigns send traffic to, connected to tracking and your CRM.',
        },
        {
          q: 'How does your pricing work?',
          a: 'A one-time setup fee plus a monthly fee, adapted to each plan. Your ad budget is separate from our fees. We never give a price before the discovery call: there are no packages, so the price comes in the proposal, once we understand your business.',
        },
      ],
    },
    homeContact: {
      eyebrow: "Let's talk",
      title: 'Find out what to fix first.',
      accent: 'first',
      sub: "Tell us about your business and we'll get back to you within 24 hours to set up a 30–45 minute discovery call. It's not a sales call.",
    },
    contactPage: {
      title: "Let's talk",
      sub: 'We reply within 24 hours. Next comes a 30–45 minute discovery call, which is not a sales call. You then fill in a short briefing, we send a proposal within 48 hours of receiving it, and we go through it together on a review call.',
      whatsapp: 'WhatsApp',
      linkedin: 'LinkedIn',
    },
    contactForm: {
      name:        'Full Name',
      email:       'Email',
      phone:       'Phone / WhatsApp',
      company:     'Company',
      subject:     'Subject',
      message:     'Message',
      send:        'Send Message',
      consent:     'I have read the',
      privacyLink: 'Privacy Policy',
      consentEnd:  'and agree to be contacted about my request.',
      ph_name:     'John Doe',
      ph_email:    'john@example.com',
      ph_phone:    '+1 (555) 000-0000',
      ph_company:  'Your Company',
      ph_subject:  'How can we help you?',
      ph_message:  'Your business, your ads and website, the problem to solve, and the manual work taking up your time.',
      err_required: 'This field is required.',
      err_email:    'Please enter a valid email address.',
      err_phone:    'That phone number does not look right.',
      err_phone_min: 'The phone number needs at least 9 digits.',
      err_consent:  'Please confirm you have read the Privacy Policy.',
      err_generic:  'Something went wrong. Please try again or email us directly.',
    },
    thankYou: {
      headline: "You're all set.",
      sub:      "We'll get back to you within 24 hours. In the meantime, say hi:",
      cta:      'Back to home',
    },
    footer: {
      tagline:      'One growth team for your marketing, your systems and your brand.',
      navTitle:     'Navigation',
      contactTitle: 'Contact',
      copy:         '© 2026 Group ARGO. All rights reserved.',
      privacy:      'Privacy Policy',
      terms:        'Terms of Service',
      cookies:      'Cookie Policy',
      cookieSettings: 'Cookie Settings',
    },
  },

  es: {
    meta: {
      title: 'Group ARGO | Marketing digital de crecimiento y tecnología de IA',
      description:
        'Un socio de crecimiento 360, no una agencia: marketing digital, sistemas, tecnología a medida y marca, alrededor de tu negocio. Pide una primera llamada.',
      pages: {
        '/': {
          title: 'Group ARGO | Marketing digital y tecnología de IA',
          description:
            'Un socio de crecimiento 360, no una agencia: marketing digital, sistemas, tecnología a medida y marca, alrededor de tu negocio. Pide una primera llamada.',
        },
        '/about': {
          title: 'Sobre Group ARGO | Marketing digital y tecnología de IA',
          description:
            'Group ARGO es un socio de crecimiento 360 en marketing digital y tecnología de IA. Trabajamos desde Barcelona y Miami con clientes de todo el mundo, en inglés y español.',
        },
        '/digital-marketing': {
          title: 'Marketing digital: orgánico y paid | Group ARGO',
          description:
            'Un solo plan para lo orgánico y lo pagado: estrategia, redes, contenido, SEO y GEO, email, Social Ads, SEM y anuncios en IA.',
        },
        '/ai-technology': {
          title: 'Tecnología e IA: procesos, sistemas y apps | Group ARGO',
          description:
            'Construimos los procesos, sistemas y aplicaciones que tu negocio necesita: atención al cliente, ventas, reservas, CRM, informes y herramientas a medida.',
        },
        '/creative-brand': {
          title: 'Creatividad y marca: identidad y diseño | Group ARGO',
          description:
            'Creamos una identidad que se recuerda y la llevamos a todo lo que haces: logo, tono de voz, brandbook, diseño web, redes sociales y anuncios.',
        },
        '/contact': {
          title: 'Contacta con Group ARGO | Marketing digital e IA',
          description:
            'Habla con Group ARGO sobre cómo hacer crecer tu negocio: marketing digital, sistemas, tecnología a medida y marca. Respondemos en 24 horas.',
        },
        '/thank-you': {
          title: 'Gracias | Group ARGO',
          description:
            'Gracias por contactar con Group ARGO. Nuestro equipo se pondrá en contacto en 24 horas.',
        },
        '/cookie-policy': {
          title: 'Política de Cookies | Group ARGO',
          description:
            'Las cookies y el almacenamiento del navegador que usa Group ARGO, para qué sirve cada uno, cuánto dura y cómo cambiar tu elección.',
        },
        '/privacy-policy': {
          title: 'Política de Privacidad | Group ARGO',
          description:
            'Cómo Group ARGO recopila, usa, almacena y protege los datos personales, y los derechos que tienes sobre ellos.',
        },
        '/terms-of-service': {
          title: 'Términos de Servicio | Group ARGO',
          description:
            'Los términos que rigen el uso del sitio web de Group ARGO y los servicios que prestamos.',
        },
      },
    },
    nav: {
      marketing: 'Marketing digital',
      technology: 'Tecnología e IA',
      creative: 'Creatividad y marca',
      about: 'Nosotros',
      work: 'Trabajos',
      faq: 'FAQs',
      contact: 'Contacto',
      cta: 'Contáctanos',
    },
    about: {
      title: 'Sobre Group ARGO',
      sub: 'Un socio de crecimiento 360: marketing digital, sistemas, tecnología a medida y marca, construido sobre transparencia, rapidez y acceso directo.',
      intro: [
        'Group ARGO es un socio de crecimiento en marketing digital y tecnología de IA. Podemos asumir el rol de CMO y llevar todo tu marketing digital desde un mismo equipo: estrategia, publicidad, SEO, contenido, marca, sistemas y tecnología a medida. También trabajamos en proyectos concretos, adaptados a lo que necesitas, sin que tengas que externalizar todo tu marketing. Siempre partimos de tu metodología, y si aún no la tienes, la construimos contigo.',
        'Estamos en horario de Barcelona y Miami y trabajamos online con clientes de todo el mundo, en español y en inglés.',
      ],
      sections: [
        {
          title: 'Qué hacemos',
          desc: 'Tres áreas conectadas: marketing digital en todos los canales (estrategia, Meta, Google, TikTok y LinkedIn Ads, SEO, contenido, redes y email); sistemas de IA y tecnología a medida, de las automatizaciones y el CRM a las plataformas internas y las apps; y creatividad y marca, de la identidad a los anuncios, webs y landings que usan nuestras campañas.',
        },
        {
          title: 'Cómo trabajamos',
          desc: 'Cada acción se decide y se discute contigo antes de hacerla, sea una campaña, un sistema o una pieza de marca. Ves en qué estamos trabajando, por qué y qué resultados da, y te explicamos cada decisión según se toma.',
        },
        {
          title: 'Comunicación directa',
          desc: 'Hablas con quienes hacen el trabajo, por WhatsApp, email o Slack. Respondemos el mismo día y, si detectamos algo, te escribimos sin esperar a que preguntes.',
        },
        {
          title: 'Servicio personalizado',
          desc: 'No trabajamos con paquetes cerrados. Primero entendemos tu negocio y después adaptamos el alcance, las herramientas y el ritmo a lo que necesitas, ya sea todo tu marketing o un proyecto concreto.',
        },
      ],
      team: [
        { name: 'Arnau Rodríguez', role: 'Founder', photo: 'arnau-rodriguez', alt: 'Retrato de Arnau Rodríguez, fundador de Group ARGO' },
        { name: 'Hugo Giménez', role: 'Founder', photo: 'hugo-gimenez', alt: 'Retrato de Hugo Giménez, fundador de Group ARGO' },
      ],
      factsTitle: 'De un vistazo',
      facts: [
        { label: 'Fundadores',            value: 'Hugo y Arnau' },
        { label: 'Clientes',            value: 'Online, en todo el mundo' },
        { label: 'Idiomas',             value: 'Inglés y español' },
        { label: 'Tiempo de respuesta', value: 'Menos de 24 horas' },
      ],
      ctaTitle: '¿Hablamos?',
      ctaSub: 'Háblanos de tu negocio y te responderemos en menos de 24 horas.',
      cta: 'Pide una primera llamada',
      // The Work section, at the end of the page.
      work: {
        title: 'Trabajos',
        pending: 'Pendiente',
        labels: { client: 'Cliente', sector: 'Sector', done: 'Qué hicimos' },
        items: [{}, {}, {}],
      },
    },
    hero: {
      // The brand motto: the same in both languages, never translated.
      motto: 'Design Build Grow',
      badge: 'Barcelona · Miami',
      headline: 'ARGO',
      sub: 'Un solo equipo de crecimiento para tu marketing, tus sistemas y tu marca',
      sub2: 'Marketing digital de crecimiento y tecnología de IA',
      cta1: 'Pide una primera llamada',
      cta2: 'Servicios',
      stats: [
        { value: 'Directo', label: 'Sin account managers de por medio' },
        { value: 'Transparente', label: 'Sin costes ocultos ni sorpresas' },
        { value: 'Adaptable', label: 'Alrededor de tu metodología' },
      ],
    },
    services: {
      eyebrow: 'Lo que hacemos',
      title: 'Nuestros servicios',
      accent: 'servicios',
      more: 'Ver más',
      items: [
        {
          title: 'Marketing digital',
          summary: 'Crecimiento 360 en todos los canales, medido por lo que cuesta cada cliente',
          subtitle: 'Un solo plan de crecimiento en todos los canales: estrategia, anuncios, SEO, contenido, redes y email, medido por lo que cuesta cada cliente nuevo.',
          sections: [
            {
              heading: 'Estrategia y planificación',
              headline: 'Un plan pensado para tu negocio, no para un canal',
              items: [
                'Partimos de tus objetivos, tus márgenes y tu ciclo de venta, y decidimos qué canales merecen tu presupuesto',
                'Un plan trimestral alineado con tu calendario de ventas, tus lanzamientos y tu estacionalidad',
                'Objetivos claros desde el primer día: coste por cliente, no clics ni seguidores',
                'Lo orgánico y lo pagado dentro de un mismo plan',
              ],
            },
            {
              heading: 'Publicidad',
              headline: 'Cada euro invertido en anuncios, ligado a un resultado',
              items: [
                'Meta, Google, TikTok y LinkedIn Ads, elegidos según dónde están tus clientes',
                'Campañas revisadas cada día: presupuesto, audiencias y creatividades ajustados según llegan los datos',
                'Anuncios, mensajes y audiencias enfrentados entre sí para encontrar lo que trae clientes',
                'Campañas en ChatGPT y Copilot, para aparecer junto a las respuestas de la IA',
                'Creatividades diseñadas y editadas para cada formato y ubicación',
              ],
            },
            {
              heading: 'Crecimiento orgánico',
              headline: 'Demanda que sigue llegando sin pagar por cada clic',
              items: [
                'SEO y contenido que llegan a quien ya busca lo que vendes',
                'Redes sociales y creación de contenido que mantienen tu marca presente entre campañas',
                'Email y secuencias automáticas que convierten contactos en clientes que repiten',
                'Estrategia de contenido con los temas, los formatos y el papel de cada plataforma',
              ],
            },
            {
              heading: 'SEO y GEO',
              headline: 'Que te encuentren en Google y en las respuestas de la IA',
              items: [
                'Revisamos qué dicen hoy de ti Google, ChatGPT y Gemini',
                'Trabajamos la web, los contenidos y los datos para que te entiendan y te citen',
                'Seguimos tu visibilidad y ajustamos lo que haga falta',
              ],
            },
            {
              heading: 'Contenido y marca',
              headline: 'Tu material, convertido en piezas listas para publicar',
              items: [
                'Edición de vídeo, diseño y textos a partir de tu material',
                'Calendario, revisiones y publicación con un proceso claro',
                'Tu brandbook aplicado en cada pieza, o creado si aún no lo tienes',
              ],
            },
            {
              heading: 'Conversión y medición',
              headline: 'El tráfico solo importa si se convierte en ventas',
              items: [
                'Landings y formularios diseñados y construidos para convertir',
                'Medición bien configurada (píxel, API de conversiones, CRM) para que cada venta se pueda seguir hasta su origen',
                'Un informe mensual en lenguaje claro: qué ha funcionado, qué no y qué cambiamos ahora',
                'Funnels de venta completos: del anuncio a la landing, el seguimiento y la venta',
              ],
            },
          ],
          methodTitle: { title: 'Cómo trabajamos tu marketing', accent: 'trabajamos' },
          method: [
            { number: '01', title: 'Analizar', desc: 'Revisamos tus canales, tu competencia, la medición y lo que te cuesta hoy cada cliente.' },
            { number: '02', title: 'Planificar', desc: 'Decidimos qué trabajar en orgánico y en paid, con objetivos, presupuesto y calendario.' },
            { number: '03', title: 'Lanzar', desc: 'Preparamos la medición, la web y el contenido. Después activamos las campañas.' },
            { number: '04', title: 'Optimizar', desc: 'Probamos, comparamos y movemos el esfuerzo hacia lo que trae clientes.' },
          ],
        },
        {
          title: 'Tecnología e IA',
          summary: 'Construimos la tecnología que tu negocio necesita',
          subtitle: 'Convertimos la forma en que ya trabaja tu negocio en sistemas: plataformas internas, CRM, automatizaciones y apps a medida. La IA es una de las herramientas, no el producto.',
          sections: [
            {
              heading: 'Estrategia y acompañamiento',
              headline: 'Primero entendemos cómo trabajas, después construimos',
              items: [
                'Estudiamos tus procesos y herramientas para decidir qué construir, qué conectar y qué dejar como está',
                'Definimos qué decisiones toma siempre una persona',
                'Formamos a tu equipo y mejoramos el sistema cuando el negocio cambia',
              ],
            },
            {
              heading: 'Automatización de procesos',
              headline: 'Menos trabajo manual y nada que se quede por el camino',
              items: [
                'Flujos automáticos que conectan las herramientas que ya usas',
                'Contactos captados, asignados y con seguimiento, sin copiar datos a mano',
                'Informes y avisos que se generan solos',
                'Consultas de WhatsApp, web, redes y teléfono respondidas y dirigidas a la persona adecuada',
                'Reservas y citas con confirmaciones, recordatorios y cambios conectados',
                'Facturas y documentos clasificados y registrados en su sitio',
              ],
            },
            {
              heading: 'Tecnología a medida y plataformas internas',
              headline: 'Hecho alrededor de tu método, no al revés',
              items: [
                'Plataformas internas, paneles y apps diseñados para cómo trabaja de verdad tu equipo',
                '¿Aún no tienes una metodología definida? Primero la construimos contigo',
                'Operaciones, logística, reservas, ventas: cualquier proceso con pasos que se repiten',
                'Métodos y documentos de la empresa ordenados y fáciles de consultar',
                'Aplicaciones pensadas también para el móvil',
              ],
            },
            {
              heading: 'CRM y datos',
              headline: 'Un solo sitio donde tu negocio tiene sentido',
              items: [
                'Un CRM configurado y conectado a tus anuncios, tu web y tus ventas',
                'Paneles en directo con tus propios datos: inversión, coste por cliente, ingresos',
                'Mantenimiento y mejoras continuas a medida que cambia tu negocio',
                'Web, anuncios, agenda, facturación y correo compartiendo la misma información',
              ],
            },
          ],
          methodTitle: { title: 'Cómo construimos tu sistema', accent: 'construimos' },
          method: [
            { number: '01', title: 'Entender', desc: 'Vemos con tu equipo cómo se trabaja hoy, paso a paso, y dónde se frena.' },
            { number: '02', title: 'Diseñar', desc: 'Dibujamos el proceso, elegimos las herramientas y definimos qué decide siempre una persona.' },
            { number: '03', title: 'Construir', desc: 'Creamos una primera versión, la probáis con casos reales y la ajustamos.' },
            { number: '04', title: 'Acompañar', desc: 'Formamos a tu equipo, mantenemos el sistema y lo ampliamos cuando el negocio cambia.' },
          ],
        },
        {
          title: 'Creatividad y marca',
          summary: 'Una marca que se reconoce y creatividades hechas para rendir',
          subtitle: 'Una marca que se reconoce y creatividades pensadas para rendir: identidad, anuncios, contenido, webs y landings.',
          sections: [
            {
              heading: 'Bases de marca',
              headline: 'Sabe quién eres antes de decirlo',
              items: [
                'Posicionamiento, tono de voz e identidad visual',
                'Una guía de marca que tu equipo y tus colaboradores puedan usar de verdad',
                'Aplicada con coherencia en anuncios, redes y web',
                'Estudio de tu negocio, tu público y tu competencia antes de diseñar',
              ],
            },
            {
              heading: 'Creatividades y contenido',
              headline: 'Creatividades hechas para rendir, no solo para quedar bonitas',
              items: [
                'Creatividades estáticas, carruseles y vídeo para cada plataforma y ubicación',
                'Varios enfoques por campaña, para que los datos decidan cuál se queda',
                'Plantillas y piezas coherentes para cada red social',
                'Campañas de lanzamiento, packaging y merchandising',
              ],
            },
            {
              heading: 'Webs y landings',
              headline: 'Diseño que convierte visitas en contactos',
              items: [
                'Webs y landings diseñadas y construidas por ARGO',
                'Pensadas primero para móvil, rápidas y conectadas a la medición y a tu CRM',
                'Actualizadas a medida que cambian tus campañas y tus ofertas',
              ],
            },
          ],
          methodTitle: { title: 'Cómo creamos tu marca', accent: 'creamos' },
          method: [
            { number: '01', title: 'Escuchar', desc: 'Entendemos quién eres, a quién te diriges y qué se percibe hoy de ti.' },
            { number: '02', title: 'Definir', desc: 'Marcamos la personalidad, el tono y la dirección visual antes de diseñar.' },
            { number: '03', title: 'Crear', desc: 'Diseñamos la identidad y la llevamos a la web, las redes y los anuncios.' },
            { number: '04', title: 'Aplicar', desc: 'Entregamos el brandbook y cuidamos que todo se mantenga coherente.' },
          ],
        },
      ],
    },
    methodology: {
      eyebrow: 'Nuestro método',
      title: 'Cómo trabajamos',
      accent: 'trabajamos',
      items: [
        { number: '01', title: 'Diagnosticar',                   desc: 'Primero tus objetivos. Después tu oferta, tu embudo de ventas, tu medición y por dónde se va el dinero. Hacemos muchas preguntas, y algunas pueden alejarse de lo que venías a pedir.' },
        { number: '02', title: 'Decidir y diseñar',                   desc: 'Qué canales merecen el presupuesto, qué debe cambiar primero, qué dejar de hacer. Si el problema no son los anuncios, te lo decimos.' },
        { number: '03', title: 'Construir',               desc: 'Campañas, web, contenido y los sistemas que hay debajo, en el orden que pide la decisión.' },
        { number: '04', title: 'Medir y optimizar', desc: 'Medimos lo que cuesta cada cliente nuevo: cada contacto seguido hasta la venta, y las ventas de vuelta a las campañas. Cuando tu negocio cambia, el plan cambia con él.' },
      ],
    },
    whyArgo: {
      eyebrow: 'Nuestra diferencia',
      title: '¿Por qué ARGO?',
      accent: 'ARGO',
      intro: [
        'Somos un socio de crecimiento 360, no una agencia: asumimos el rol de CMO, decidimos qué importa y en qué orden, y construimos lo que esa decisión necesita, de las campañas a los sistemas, la tecnología a medida y la marca.',
        'Las agencias venden paquetes cerrados y el cliente se adapta a ellos. Nosotros trabajamos al revés: alrededor de tu metodología, y si todavía no la tienes, la construimos contigo.',
        'Hablas directamente con quienes hacen el trabajo. Trabajamos en los horarios de Barcelona y Miami, y atendemos online a clientes de todo el mundo.',
      ],
      items: [
        { title: 'Comunicación directa y activa',        desc: 'Hablas con quienes hacen el trabajo, sin account managers que trasladen mensajes. Y te escribimos nosotros cuando detectamos algo.' },
        { title: 'Un plan hecho para ti',               desc: 'Sin paquetes cerrados. Cada plan parte de tus objetivos y de cómo funciona tu negocio, no de una plantilla.' },
        { title: 'Nada oculto',  desc: 'Ves todos los números que vemos nosotros: inversión, coste por cliente, ingresos. Sabes qué funciona, qué no y qué viene después.' },
        { title: 'El rol de CMO, no una lista de tareas',         desc: 'Nos implicamos en tu crecimiento como socios, no como proveedores de tareas. Si tu negocio cambia, el plan cambia con él.' },
      ],
    },
    testimonials: {
      eyebrow: 'Casos reales',
      title: 'Lo Que Dicen Nuestros Clientes',
      accent: 'Clientes',
      items: [],
    },
    clients: {
      title: 'Confían en Nosotros',
      names: [],
    },
    faq: {
      eyebrow: 'Resolvemos tus dudas',
      title: 'Preguntas frecuentes',
      accent: 'frecuentes',
      items: [
        {
          q: '¿Cómo empezamos?',
          a: 'Empezamos con una primera llamada de 30–45 minutos para entender tu negocio. No es una llamada de venta. Después rellenas un briefing corto, te enviamos la propuesta como máximo 48 horas después de recibirlo y la revisamos juntos en otra llamada. Si dices que sí, empezamos a ejecutar en pocos días.',
        },
        {
          q: '¿Con quién trabajaré en el día a día?',
          a: 'Con las personas que hacen el trabajo, sin account managers que trasladen mensajes. Hablas con ellas por WhatsApp, email o Slack, de 9:00 a 18:00 (Barcelona y Miami). Y también te escribimos nosotros cuando detectamos algo, sin esperar a la reunión mensual.',
        },
        {
          q: '¿Cuánto tiempo tengo que dedicar yo?',
          a: 'Sobre todo al principio: el diagnóstico depende de tus objetivos, tus números y cómo trabaja tu empresa. Después llevamos el día a día y nos reunimos contigo cuando una decisión lo pide. En los proyectos de sistemas, cada fase se revisa contigo antes de pasar a la siguiente.',
        },
        {
          q: '¿Cuánto tiempo tardaré en ver resultados?',
          a: 'Depende del proyecto. En las campañas, los primeros datos llegan en cuanto están activas y ajustamos desde ahí. En los sistemas, las fases y sus fechas se acuerdan en la propuesta. No prometemos resultados: lo que venga después depende de tu negocio, tu oferta y tu mercado.',
        },
        {
          q: '¿Qué pasa si una campaña no está funcionando?',
          a: 'Revisamos las campañas a diario y ajustamos sobre la marcha. Te contamos qué pasa y por qué, sin esperar a la reunión mensual. Y si el problema no son los anuncios, te lo decimos.',
        },
        {
          q: '¿Necesito tener herramientas o tecnología configurada antes de trabajar con vosotros?',
          a: 'No. Podemos conectar las herramientas que ya tienes o construir desde cero lo que falta. Nos quedamos con lo que funciona y solo sustituimos lo que no encaja.',
        },
        {
          q: '¿ARGO es una empresa de IA?',
          a: 'No. Somos un socio de crecimiento. La IA es una de las herramientas que usamos en campañas, sistemas y tecnología a medida, no el producto que vendemos.',
        },
        {
          q: '¿Hacéis vosotros las landings de las campañas?',
          a: 'Sí. Diseñamos y construimos las webs y landings a las que llevan nuestras campañas, conectadas a la medición y a tu CRM.',
        },
        {
          q: '¿Cómo funciona el precio?',
          a: 'Un pago único de puesta en marcha más una cuota mensual, adaptados a cada plan. El presupuesto publicitario va aparte de nuestros honorarios. Nunca damos precio antes de la primera llamada: no hay paquetes, así que el precio llega en la propuesta, cuando ya entendemos tu negocio.',
        },
      ],
    },
    homeContact: {
      eyebrow: 'Hablemos',
      title: 'Descubre qué arreglar primero.',
      accent: 'primero',
      sub: 'Háblanos de tu negocio y te responderemos en menos de 24 horas para fijar una primera llamada de 30–45 minutos. No es una llamada de venta.',
    },
    contactPage: {
      title: 'Hablemos',
      sub: 'Respondemos en menos de 24 horas. Después viene una primera llamada de 30–45 minutos, que no es de venta. Luego rellenas un briefing corto, te enviamos la propuesta como máximo 48 horas después de recibirlo y la revisamos juntos en otra llamada.',
      whatsapp: 'WhatsApp',
      linkedin: 'LinkedIn',
    },
    contactForm: {
      name:        'Nombre Completo',
      email:       'Correo Electrónico',
      phone:       'Teléfono / WhatsApp',
      company:     'Empresa',
      subject:     'Asunto',
      message:     'Mensaje',
      send:        'Enviar Mensaje',
      consent:     'He leído la',
      privacyLink: 'Política de Privacidad',
      consentEnd:  'y acepto que me contactéis sobre mi solicitud.',
      ph_name:     'Juan García',
      ph_email:    'juan@ejemplo.com',
      ph_phone:    '+34 600 000 000',
      ph_company:  'Tu Empresa',
      ph_subject:  '¿En qué podemos ayudarte?',
      ph_message:  'Tu negocio, tu publicidad y tu web, qué problema quieres resolver y qué tareas manuales te quitan tiempo.',
      err_required: 'Este campo es obligatorio.',
      err_email:    'Introduce un correo electrónico válido.',
      err_phone:    'Ese teléfono no parece correcto.',
      err_phone_min: 'El teléfono debe tener al menos 9 dígitos.',
      err_consent:  'Confirma que has leído la Política de Privacidad.',
      err_generic:  'Algo ha ido mal. Inténtalo de nuevo o escríbenos directamente por email.',
    },
    thankYou: {
      headline: 'Todo listo.',
      sub:      'Te escribimos en menos de 24 horas. Mientras, pásate por aquí:',
      cta:      'Volver al inicio',
    },
    footer: {
      tagline:      'Un solo equipo de crecimiento para tu marketing, tus sistemas y tu marca.',
      navTitle:     'Navegación',
      contactTitle: 'Contacto',
      copy:         '© 2026 Group ARGO. Todos los derechos reservados.',
      privacy:      'Política de Privacidad',
      terms:        'Términos de Servicio',
      cookies:      'Política de Cookies',
      cookieSettings: 'Configurar cookies',
    },
  },
}
