
import BannerHeader from '@/components/bannerHeader'
import headerImg from '../../../../public/assets/banners/header-banner/headerBanner.webp'
import ProductCatalogue from '@/components/productCatalogue'

const Page = () => {
  return (
    <div>
      <BannerHeader
        bannerTitle="Catalogue"
        image={headerImg.src}
      />
      <ProductCatalogue/>
    </div>
  )
}

export default Page