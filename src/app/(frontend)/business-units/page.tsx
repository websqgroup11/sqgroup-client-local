



import BannerHeader from '@/components/bannerHeader'
import BusinessUnitsSection from '@/components/businessUnitsSection'

const page = () => {
  return (
    <div>
      <BannerHeader bannerTitle={'Business Units'} image={'https://images.unsplash.com/photo-1575516478880-7dfb1a114073?q=80&w=1172&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'}></BannerHeader>
      <BusinessUnitsSection></BusinessUnitsSection>
    </div>
    
  )
}

export default page