import { useEffect, useState } from 'react'

import { useApp } from '../context'
import loadable from '@loadable/component'

const MatterView = loadable(() => import('./MatterView'))

export default function MatterLoader(props) {
  let { id, pageLevel } = props
  const { getItem, reloadParent } = useApp()
  const [item, setItem] = useState(null)

  async function fetchData() {
    let _item = await getItem(id)
    setItem(_item)
  }

  useEffect(() => {
    if (!id) return
    fetchData()
  }, [id]) // eslint-disable-line

  return <MatterView {...props} pageLevel={++pageLevel} item={item} key={reloadParent.reload} />
}
