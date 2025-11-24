import { createFileRoute } from '@tanstack/react-router'
import FormLogin from './-components/form-login'

export const Route = createFileRoute('/_app/login/')({
  component: RouteComponent,
  validateSearch:(search) =>({
    code:search.code as string | undefined,
  })
})

function RouteComponent() {
  const {code = ""} = Route.useSearch();

  return <div><FormLogin code={code}/></div>
}
