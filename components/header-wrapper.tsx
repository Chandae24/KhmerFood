'use client'

import Header from '@/components/header'

export default function HeaderWrapper({ user }: { user?: any }) {
  return <Header user={user} />
}
