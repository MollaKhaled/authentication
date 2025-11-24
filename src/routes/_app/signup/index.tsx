import { createFileRoute } from '@tanstack/react-router'
import FormSignUp from './-components/form-signup'

export const Route = createFileRoute('/_app/signup/')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div><FormSignUp/></div>
}
