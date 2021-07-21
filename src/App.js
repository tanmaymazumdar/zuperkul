import { BrowserRouter, Switch, Route } from 'react-router-dom'

import HomePage from './pages/home'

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
