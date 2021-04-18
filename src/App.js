import { BrowserRouter } from 'react-router-dom'
import { Switch, Route, Redirect } from 'react-router'

import { useApp } from './context'
import SigninPage from './pages/signin'
import HomePage from './pages/home'

export default function App() {
  const { state } = useApp()

  return (
    <BrowserRouter>
      <Switch>
        <Route path='/:id' component={HomePage} />
        <Route path='/' component={HomePage} />
        <Route exact path='/signin' component={SigninPage} />
      </Switch>

      {!state.user && !state.user?.token && <Redirect to='/signin' />}
    </BrowserRouter>
  )
}
