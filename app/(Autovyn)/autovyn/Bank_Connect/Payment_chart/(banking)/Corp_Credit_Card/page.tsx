"use client"
import React from 'react'
import MainTemplate from '../SelfBankTrf/MainTemplate'

const page = () => {
  return (
    <div>
      <MainTemplate typeOfPayment={"CORP_CARD"} pageHeading={"Corporate Credit Card payment"} />
    </div>
  )
}

export default page
