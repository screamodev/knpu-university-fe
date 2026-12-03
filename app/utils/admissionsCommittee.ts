/**
 * Сторінка приймальної комісії: вкладки-«овали» та структура вступної кампанії 2027 року.
 *
 * Структуру й назви пунктів надала приймальна комісія («Для сайту ХНПУ - ПК.docx», лист
 * 02.12.2026) — це заготовка. Пункт без `path` / `href` / `asset` показується без посилання:
 * матеріалу ще немає. Коли комісія його надішле, достатньо дописати адресу.
 * Назви лишаються українською в обох локалях, як і решта матеріалів комісії.
 */
export type AdmissionsCommitteeSectionId =
  | 'archive'
  | 'education-center'
  | 'voucher'
  | 'documentation'
  | 'announcements'

export interface AdmissionsCommitteeTab {
  id: 'campaign' | AdmissionsCommitteeSectionId | 'foreign' | 'edebo'
  path?: string
  href?: string
}

export const ADMISSIONS_EDEBO_URL = 'https://vstup.edbo.gov.ua/'

/** Порядок — як на макеті комісії. */
export const ADMISSIONS_COMMITTEE_TABS: AdmissionsCommitteeTab[] = [
  { id: 'campaign', path: '/admissions/committee' },
  { id: 'archive', path: '/admissions/committee/archive' },
  { id: 'education-center', path: '/admissions/committee/education-center' },
  { id: 'voucher', path: '/admissions/committee/voucher' },
  { id: 'foreign', path: '/admissions/foreign' },
  { id: 'documentation', path: '/admissions/committee/documentation' },
  { id: 'announcements', path: '/admissions/committee/announcements' },
  { id: 'edebo', href: ADMISSIONS_EDEBO_URL },
]

/** Вкладки, чий текст — сторінка розділу, перенесена зі старого сайту. */
export const ADMISSIONS_COMMITTEE_PAGES: Partial<Record<AdmissionsCommitteeSectionId, string>> = {
  'education-center': 'pk-osvit-centr-donbaskrym-ukrayina-2026',
  voucher: 'pk-2026-vaucher-na-navchannya',
  documentation: 'pk-dokumentaciya-pryymalnoyi-komisiyi',
}

export interface AdmissionsLink {
  title: string
  /** Сторінка цього сайту. */
  path?: string
  /** Зовнішня адреса. */
  href?: string
  /** id файлу в Directus. */
  asset?: string
}

export interface AdmissionsLinkGroup {
  title: string
  items: AdmissionsLink[]
}

/** Пункти «з кружечками»: рядки на всю ширину. */
export const ADMISSIONS_2027_GROUPS: AdmissionsLinkGroup[] = [
  {
    title: 'Вступникам для здобуття ОС БАКАЛАВРА на основі ПЗСО, НРК5, НРК6, НРК7',
    items: [
      { title: 'КОНТАКТИ СЕКРЕТАРІВ відбіркових комісій від факультетів та інститутів (ступінь “БАКАЛАВР”)' },
      { title: 'ПРОГРАМИ вступних випробувань (співбесіда, творчий конкурс) на основі ПЗСО/НРК5, НРК6/НРК7' },
      { title: 'РОЗКЛАД співбесід та творчих конкурсів (на основі ПЗСО/НРК5, НРК6/НРК7)' },
      { title: 'Результати вступних випробувань (співбесіда, творчий конкурс) на основі ПЗСО/НРК5, НРК6/НРК7' },
      { title: 'Рейтингові списки вступників + Списки рекомендованих' },
      { title: 'ЗУСТРІЧ З ДЕКАНАМИ (2027, ступінь "БАКАЛАВР")' },
    ],
  },
  {
    title: 'Вступникам для здобуття ОС МАГІСТРА',
    items: [
      { title: 'КОНТАКТИ СЕКРЕТАРІВ відбіркових комісій від факультетів та інститутів (ступінь “МАГІСТР”)' },
      { title: 'ПРОГРАМИ вступних випробувань' },
      { title: 'РОЗКЛАД вступних випробувань ступінь «Магістр» для вступників на основі НРК6 або НРК7 (на місця державного замовлення)' },
      { title: 'РОЗКЛАД вступних випробувань ступінь «Магістр» для вступників на основі НРК6 або НРК7 (за кошти юридичних або фізичних осіб)' },
      { title: 'Результати вступних випробувань' },
      { title: 'Рейтингові списки вступників + Списки рекомендованих' },
    ],
  },
  {
    title: 'Вступникам для здобуття НС ДОКТОРА ФІЛОСОФІЇ (аспірантура)',
    items: [
      { title: 'КОНТАКТИ СЕКРЕТАРІВ відділу аспірантури' },
      { title: 'Відділ аспірантури і докторантури', path: '/university/structure/postgraduate' },
    ],
  },
  {
    title: 'Міністерство освіти і науки України',
    items: [
      {
        title: 'ПОРЯДОК ПРИЙОМУ НА НАВЧАННЯ ДЛЯ ЗДОБУТТЯ ВИЩОЇ ОСВІТИ В 2027 РОЦІ',
        href: 'https://mon.gov.ua/osvita-2/vishcha-osvita-ta-osvita-doroslikh/vstupna-kampaniia-do-zvo/vstupna-kampaniia-do-zakladiv-vyshchoi-osvity-2026-roku/poriadok-pryiomu-dlia-zdobuttia-vyshchoi-osvity-v-2026-rotsi',
      },
      {
        title: 'Міністерство освіти і науки України (МОН; ВИЩА ОСВІТА ТА ОСВІТА ДОРОСЛИХ)',
        href: 'https://mon.gov.ua/tag/vishcha-osvita-ta-osvita-doroslikh?&type=posts&tag=vishcha-osvita-ta-osvita-doroslikh',
      },
      {
        title: 'ВСТУПНА КАМПАНІЯ ДО ЗАКЛАДІВ ВИЩОЇ ОСВІТИ 2027 РОКУ',
        href: 'https://mon.gov.ua/tag/vstupna-kampaniia-2026?&tag=vstupna-kampaniia-2026',
      },
      {
        title: 'Програми ЄВІ та ЄФВВ',
        href: 'https://mon.gov.ua/osvita-2/vishcha-osvita-ta-osvita-doroslikh/yevi-ta-iefvv',
      },
    ],
  },
  {
    title: 'Український центр оцінювання якості освіти',
    items: [
      { title: 'Український центр оцінювання якості освіти (УЦОЯО; https://testportal.gov.ua)', href: 'https://testportal.gov.ua' },
      { title: 'ВСТУПНІ ВИПРОБУВАННЯ 2027 РОКУ' },
      { title: 'ВСТУПНІ НА БАКАЛАВРАТ (НМТ)' },
      { title: 'ВСТУПНІ ДО МАГІСТРАТУРИ (ЄВІ/ЄФВВ для вступу до магістратури)' },
      { title: 'ВСТУПНІ ДО АСПІРАНТУРИ (ЄВІ/ЄВВ для вступу до аспірантури)' },
    ],
  },
]

/** Пункти «з трикутниками»: плитки у дві колонки; два блоки — як у документі. */
export const ADMISSIONS_2027_TILES: AdmissionsLink[][] = [
  [
    { title: 'СТРОКИ вступної кампанії 2027 року (для здобуття ступеня бакалавра)' },
    { title: 'СТРОКИ вступної кампанії 2027 року (для здобуття ступеня магістра)' },
    { title: 'СТРОКИ вступної кампанії 2027 року (для здобуття наукового ступеня доктора філософії)' },
    { title: 'ОСВІТНІЙ ЦЕНТР "Донбас-Україна" та "Крим-Україна"', path: '/admissions/committee/education-center' },
    { title: 'ВСТУП ЗА ВАУЧЕРОМ', path: '/admissions/committee/voucher' },
    { title: 'ПРОГРАМИ вступних випробувань' },
    { title: 'ВІДЕОМАТЕРІАЛИ та ЗНЕОСОБЛЕНІ письмові роботи оцінювань' },
    { title: 'ОБСЯГИ ДЕРЖАВНОГО ЗАМОВЛЕННЯ' },
    { title: 'РОЗКЛАД вступних випробувань' },
    { title: 'РЕЗУЛЬТАТИ вступних випробувань' },
    { title: 'РЕЙТИНГОВІ списки вступників (подані заяви, рейтинг, конкурсна ситуація)' },
    { title: 'СПИСКИ рекомендованих' },
    { title: 'РІШЕННЯ приймальної комісії щодо надання рекомендацій до зарахування' },
    { title: 'НАКАЗИ про зарахування' },
    { title: 'ВАРТІСТЬ навчання. РЕКВІЗИТИ для оплати' },
    { title: 'ОСВІТНІ ПРОГРАМИ' },
  ],
  [
    {
      title: 'Уповноважена особа з питань запобігання та виявлення корупції (провідний професіонал з антикорупційної діяльності)',
      path: '/university/anticorruption',
    },
    { title: 'Положення про Центр інклюзивної освіти', asset: 'be3d6a77-86ed-49de-8a4e-6dcfff354cac' },
    {
      title: 'Порядок акредитації представників засобів масової інформації при приймальній комісії ХНПУ імені Г.С.Сковороди',
      href: 'https://drive.google.com/file/d/1X7PFIXfUXZZEi5sHxSL-baGPhNSegdyT/view?usp=sharing',
    },
    { title: 'Положення про студентський гуртожиток', asset: '3a0d753b-1ba1-487e-a572-fc5947e2df57' },
    {
      title: 'НОРМАТИВНА документація (ліцензія, сертифікати)',
      path: '/admissions/info/pk-normatyvna-dokumentaciya-licenziya-sertyfikaty-0',
    },
  ],
]
