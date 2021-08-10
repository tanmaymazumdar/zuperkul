import { BrowserRouter, Switch, Route } from 'react-router-dom'
import loadable from '@loadable/component'

const HomePage = loadable(() => import('./pages/home'))

export default function App() {
  return (
    <BrowserRouter>
      <Switch>
        <Route path='/category/:id' component={HomePage} />
        <Route path='/:id' component={HomePage} />
        <Route path='/' component={HomePage} />
      </Switch>
    </BrowserRouter>
  )
}
