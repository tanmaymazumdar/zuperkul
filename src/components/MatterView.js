import loadable from '@loadable/component'

const CategoriesElement = loadable(() => import('./CategoriesElement'))
const DynamicElement = loadable(() => import('./DynamicElement'))
const GridElement = loadable(() => import('./GridElement'))
const MarkdownElement = loadable(() => import('./MarkdownElement'))
const PageElement = loadable(() => import('./PageElement'))
const TilePage = loadable(() => import('./TilePage'))

export default function MatterView(props) {
  const getContent = item => {
    switch (item.type) {
      case 'page':
        return <PageElement {...props} />
      case 'categories':
        return <CategoriesElement {...props} />
      case 'grid':
        return <GridElement {...props} />
      case 'masonry':
        return <DynamicElement {...props} />
      case 'markdown':
        return <MarkdownElement {...props} />
      case 'tile-page':
        return <TilePage {...props} />
      default:
        return <div className='text-sm text-gray-400'>[missing item or not implemented yet]</div>
    }
  }

  return props?.item ? getContent(props.item) : null
  //   (
  //   <svg
  //     xmlns='http://www.w3.org/2000/svg'
  //     style={{ margin: 'auto', background: '#fff', display: 'block' }}
  //     width='100px'
  //     height='100px'
  //     viewBox='0 0 100 100'
  //     preserveAspectRatio='xMidYMid'
  //   >
  //     <circle
  //       cx='50'
  //       cy='50'
  //       fill='none'
  //       stroke='#93dbe9'
  //       strokeWidth='4'
  //       r='14'
  //       strokeDasharray='65.97344572538566 23.991148575128552'
  //     >
  //       <animateTransform
  //         attributeName='transform'
  //         type='rotate'
  //         repeatCount='indefinite'
  //         dur='0.9900990099009901s'
  //         values='0 50 50;360 50 50'
  //         keyTimes='0;1'
  //       ></animateTransform>
  //     </circle>
  //   </svg>
  // )
}
