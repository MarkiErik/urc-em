import type { Route } from './+types/home'
import { AboutMe } from '~/pages/about/AboutMe'

export function meta({}: Route.MetaArgs) {
  return [{ title: 'About React Router App' }]
}

export default function About() {
  return <AboutMe />
}
