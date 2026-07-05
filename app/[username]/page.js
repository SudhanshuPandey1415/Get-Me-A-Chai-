import React from 'react'
import PaymentPage from '@/components/PaymentPage'
import { notFound } from "next/navigation"
import connectDb from '@/db/connectDb'
import User from '@/models/User'
const Username = async ({ params }) => {
  const resolvedParams = await params;
  const username = resolvedParams.username;

  // If the username is not present in the database, show a 404 page
  const checkUser = async () => {
    await connectDb()
    let u = await User.findOne({ username: username })
    if (!u) {
      return notFound()
    }
  }
  await checkUser()

  return (
    <>
      <PaymentPage username={username} />
    </>
  )
}

export default Username
 
export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const username = resolvedParams.username;

  await connectDb()
  const user = await User.findOne({ username: username })
  return {
    title: `Support ${username} - Get Me A Chai`,
    description: user?.bio || `Support ${username} on Get Me A Chai, a crowdfunding platform for creators.`,
  }
}