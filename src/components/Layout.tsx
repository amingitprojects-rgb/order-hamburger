import React from 'react'
import Header from './Header'
import Modal from './Modal'

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
        <Header />
        {children}
    </>
  )
}

export default Layout