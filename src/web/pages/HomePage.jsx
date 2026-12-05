import CoursesByCategory from '../../components/Home/CoursesByCategory'
import HeroSection from '../../components/Home/HeroSection'
import StatsSection from '../../components/Home/StatsSection'
import WebinarsSection from '../../components/Home/WebinarsSection'
import ReviewsSection from '../../components/Home/ReviewsSection'
import IndustryExperts from '../../components/Home/IndustryExperts'
import CertificatesSection from '../../components/Home/CertificatesSection'
import CollegeTieUp from '../../components/Home/CollegeTieUp'
import InternSection from '../../components/Home/InternSection'
import HelloOdisha from '../../components/Home/HelloOdisha'
import CoordinatorSection from '../../components/Home/CoordinatorSection'
import RobotPlanet from '../../components/Home/RobotPlanet'
import ReferralBanner from '../../components/Home/ReferralBanner'
const HomePage = () => {
  return (
    <div className='overflow-x-hidden'>
      <HeroSection />
      <StatsSection />
      <CoordinatorSection />
      <RobotPlanet />
      <CoursesByCategory
        eyebrow='LEARN BY INTEREST'
        title='Courses by'
        highlight='Category.'
        description='Discover your next skill with expert-led courses designed to help you learn, grow, and move forward.'
        buttonText='Explore All Courses'
        buttonTo='/Course'
        columns={3}
      />
      <HelloOdisha />

      <WebinarsSection
        title='Upcoming Sessions'
        highlight='Learn From Experts.'
        description='Join interactive sessions led by experienced industry professionals.'
        // webinars={yourWebinarData}
        columns={3}
        buttonText='View All Sessions'
        buttonTo='/webinars'
      />
      <IndustryExperts />
      <CertificatesSection />
      <CollegeTieUp />

      <div className='mb-10 mt-3'>
      <ReferralBanner/>
      </div>
      
      <InternSection />
      <ReviewsSection />
    </div>
  )
}

export default HomePage
