import { FormDataPage } from '~/pages/form-data/FormDataPage'
import type { Route } from './+types/home'

export function meta({}: Route.MetaArgs) {
  return [{ title: 'About React Router App' }]
}

export default function About() {
  return <FormDataPage />
}
