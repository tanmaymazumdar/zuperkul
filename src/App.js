import { BrowserRouter, Switch, Route, Redirect } from 'react-router-dom'

import { useApp } from './context'
import SigninPage from './pages/signin'
import HomePage from './pages/home'
import CodeEditor from './pages/CodeEditor'

export default function App() {
  const { state } = useApp()

  return (
    <BrowserRouter>
      <Switch>
        <Route path='/edit' component={CodeEditor} />
        <Route path='/' component={HomePage} />
        <Route path='/:id' component={HomePage} />
        <Route exact path='/signin' component={SigninPage} />
      </Switch>

      {!state.user && !state.user?.token && <Redirect to='/signin' />}
    </BrowserRouter>
  )
}
