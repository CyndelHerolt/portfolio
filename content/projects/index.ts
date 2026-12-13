import type { Project } from '../types'
import { iutCommunication } from './iut-communication'
import { portfolio } from './portfolio'
import { uniservices } from './uniservices'
import { unifolio } from './unifolio'

/** Display order. The first project is the strongest professional case study. */
export const projects: Project[] = [uniservices, unifolio, iutCommunication, portfolio]

export const featuredProjects = projects.filter((project) => project.featured)

export function findProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}
