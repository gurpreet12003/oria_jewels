import Hero from '../components/home/Hero.jsx'
import CategoryGrid from '../components/home/CategoryGrid.jsx'
import BestSellers from '../components/home/BestSellers.jsx'
import USPStrip from '../components/home/USPStrip.jsx'
import Testimonial from '../components/home/Testimonial.jsx'
import SocialMedia from '../components/home/SocialMedia.jsx'
import NewArrivals from '../components/home/newArivals.jsx'
import Newsletter from '../components/home/Newsletter.jsx'
import VideoSection from '../components/home/video.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <CategoryGrid />
      <BestSellers />
      <USPStrip />
      <NewArrivals />
      <VideoSection/>
      <Testimonial />
      <SocialMedia />
      <Newsletter />
    </>
  )
}
