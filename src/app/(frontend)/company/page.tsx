
import BannerHeader from "@/components/bannerHeader";
import companyImg from "../../../../public/assets/office/office-image.jpg";
import ProductForm from "@/components/productAdd";

export default function page() {
  return (
    <div className=" opacity-90 text-whites">
       <BannerHeader bannerTitle="Company" image={companyImg.src}></BannerHeader>
       <ProductForm></ProductForm>
    </div>
  );
}
