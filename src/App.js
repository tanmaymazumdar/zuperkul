import { BrowserRouter, Switch, Route } from 'react-router-dom'
import loadable from '@loadable/component'

const HomePage = loadable(() => import('./pages/home'))

export default function App() {
  return (
    <BrowserRouter>
      <Switch>
        <Route path='/' component={HomePage} />
        <Route path='/:id' component={HomePage} />
      </Switch>
    </BrowserRouter>
  )
}
