import React from 'react'
import { Card } from './components/ui/Card'
import Provider1 from './components/Provider1'

const Home = () => {
  return (<>
    <Card className='mb-4'>
      <h1 className="text-2xl font-bold">Welcome to MyPaymentApp</h1>
    </Card>

    <Provider1 />
    <Provider1 />
    <Provider1 />
    <Provider1 />
  </>)
}

export default Home