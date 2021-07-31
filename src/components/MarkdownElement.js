import marked from 'marked'
import loadable from '@loadable/component'

const EditModeWrapper = loadable(() => import('./EditModeWrapper'))
const DynamicElement = loadable(() => import('./DynamicElement'))

export default function MarkdownElement(props) {
  marked.setOptions({
    breaks: true,
    renderer: new marked.Renderer(),
    pedantic: false,
    gfm: true,
    smartLists: true,
    smartypants: false,
    xhtml: false,
  })

  return props.item.content ? (
    <EditModeWrapper {...props}>
      <h1 className='text-7xl font-black antialiased'>{props.item.title}</h1>
      <div
        dangerouslySetInnerHTML={{
          __html: marked(
            props.item.content.replace(
              /\\n/g,
              `

`,
            ),
          )
            .replace(/(\<h1 )/g, '$1class="text-7xl font-black antialiased" ') //eslint-disable-line
            .replace(/\<strong>(\w+:\<\/strong\>)/g, '<strong class="font-semibold">$1') //eslint-disable-line
            .replace(/(\<p>)/g, '<p class="text-3xl font-light antialiased"">'), //eslint-disable-line
        }}
      />
    </EditModeWrapper>
  ) : (
    <EditModeWrapper {...props}>
      <DynamicElement {...props} />
    </EditModeWrapper>
  )
}
