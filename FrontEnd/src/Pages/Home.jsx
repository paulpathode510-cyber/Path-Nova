import React from 'react'
import Banner from '../Components/Banner'
import MostBooked from '../Components/MostBooked'
import HowItWorks from '../Components/HowItWorks'
import Book from '../Components/BookNow'

export const Home = () => {
  return (
    <div>
      <Banner />
      <MostBooked />
      <HowItWorks />
      <Book />
    </div>
  )
}
