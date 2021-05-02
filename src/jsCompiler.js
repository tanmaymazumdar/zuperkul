import { transform } from '@babel/standalone'

import data from './components_data'

export default function compile(element) {
  var content = null

  if (element) {
    var cache = {
      render: null,
      compilationError: null,
      evaluationError: null,
    }
    const code = `(React, EditModeWrapper, PostElement, props) => { ${atob(
      data[element] ? data[element] : element,
    )} }`.replace(/\n/g, '  ')

    try {
      var compiledCode = transform(code, {
        presets: ['env', 'react'],
      })
    } catch (err) {
      cache = {
        ...cache,
        compilationError: 'Compilation Error: ' + err,
      }
    }

    if (compiledCode) {
      try {
        var renderFunc = eval(compiledCode.code) || null // eslint-disable-line
        cache = {
          ...cache,
          render: renderFunc,
        }
      } catch (err) {
        console.error('renderFunc error', err)
        cache = {
          ...cache,
          evaluationError: 'Code Evaluation Error: ' + err,
        }
      }
    }

    if (cache.compilationError) {
      content = _ => <div>{cache.compilationError}</div>
    }

    if (cache.evaluationError) {
      content = _ => <div>{cache.evaluationError}</div>
    }

    return { content, render: cache.render }
  } else {
    return content
  }
}
