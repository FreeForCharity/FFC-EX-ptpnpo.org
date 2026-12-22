// The charity's own programs, shown in the home page's "Our Programs" section
// (src/components/home-page/Charity-Programs). Edit this list to change them.
// Leave it empty and the section hides itself. Each program needs a title; the
// description is one or two plain sentences.

export type Program = {
  title: string
  description: string
}

// Empty in the template: the site build (701) and the refill run (708) write
// the charity's programs from its application.
export const programs: Program[] = [
  {
    title: 'Faith Development',
    description:
      'Spiritual growth, hope, forgiveness, mentoring relationships, and strong personal values.',
  },
  {
    title: 'Workforce Readiness',
    description:
      'Resume and interview preparation, professional ethics, career exploration, teamwork, and money management.',
  },
  {
    title: 'Accountability & Personal Growth',
    description: 'Self-discipline, responsibility, goal-setting, and conflict resolution.',
  },
  {
    title: 'Education & Life Skills',
    description: 'GED support, literacy, critical thinking, and problem-solving.',
  },
  {
    title: 'Mental Wellness',
    description:
      'Emotional resilience, healthy ways to handle stress, anger management, and self-esteem.',
  },
]

/** Programs with a title; the section and its nav link key off this list. */
export const configuredPrograms: Program[] = programs.filter(
  (program) => typeof program.title === 'string' && program.title.trim().length > 0
)
