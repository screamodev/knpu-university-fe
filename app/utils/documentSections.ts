/**
 * Sections of the generic `documents` collection.
 *
 * One collection backs every "list of documents" page in the «Відвідувачу» area, so adding
 * another such page is a route plus an entry here — no new collection, no new query.
 *
 * The ids must match the `section` choices in Directus; see
 * `knpu-university-be/snapshots/schema.yaml` (collection `documents`).
 */
export const DOCUMENT_SECTIONS = [
  'rector-report',
  'regulations',
  'regulation-drafts',
  'facilities',
  'vacancies',
  'attestation',
  'procurement-info',
  'financial-activity',
  // Платні освітні послуги: перелік і вартість, поруч із фінансовою діяльністю.
  'extra-education-services',
  'inclusive-support',
  // Центр кар’єрного зростання: документи про одноразову допомогу випускникам (правка 11.09).
  'career-graduate-payments',
  // Структура університету: сама організаційно-структурна схема документом (правка 16.09).
  'university-structure',
  'student-council',
  'dormitories',
  'sports-club',
  'postgraduate-regulations',
  'licenses',
  'awards',
  'academic-office',
  'education-schedule',
  'scientific-secretary',
  'specialized-councils',
  'quality-centre',
  'quality-centre-programmes',
  // Дисципліни вільного вибору: силабуси й розклад центр публікує сам, зі старого сайту тут
  // переносити нема чого.
  'free-choice-bachelor-syllabi',
  'free-choice-bachelor-schedule',
  'free-choice-master-syllabi',
  'free-choice-master-schedule',
  // Альтернативні навчальні дисципліни для заочної форми: перелік із PDF програм (правка 15.12).
  'alternative-disciplines-part-time',
  'digital-center',
  'admissions-committee',
  // Вступна кампанія: the lists the admissions office has to publish each year.
  'tuition',
  'admissions-programmes',
  'admissions-rating-lists',
  'admissions-recommendations',
  'admissions-enrolment-orders',
  'monitoring',
  'staff-rating',
  'science-schools',
  'contacts',
  'academic-council-decisions',
  'staff-conference',
  'quality-board',
  'candidate-support',
  // На допомогу здобувачу: зразки документів на здобуття ступеня доктора наук (правка 19.09).
  'doctor-of-science-support',
  'science-council',
  'science-events',
  // Звіти Студентського Парламенту — розділ на /student/council; на старому сайті він
  // називався «Звіти про діяльність спілки студентів та молоді».
  'student-council-reports',
] as const

export type DocumentSection = (typeof DOCUMENT_SECTIONS)[number]

export function isDocumentSection(value: string): value is DocumentSection {
  return (DOCUMENT_SECTIONS as readonly string[]).includes(value)
}
