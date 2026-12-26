
import BannerHeader from '@/components/bannerHeader'
import BannerPage from '@/components/bannerHeader'
import CompanyAbout from '@/components/companyAbout'

const page = () => {
  return (
    <div>
      <BannerHeader bannerTitle={'Our Group'} image={'https://images.unsplash.com/photo-1522202176988-66273c2fd55f'}></BannerHeader>
      <CompanyAbout></CompanyAbout>
    </div>
  )
}

export default page
