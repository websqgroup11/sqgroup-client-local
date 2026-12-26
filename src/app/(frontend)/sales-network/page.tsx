// import BannerHeader from '@/components/bannerHeader'
// import React from 'react'

// const page = () => {
//   return (
//     <div>
//        <BannerHeader bannerTitle={'Sales Network'} image=''></BannerHeader>
//     </div>
//   )
// }

// export default page

"use client"
import dynamic from "next/dynamic";

const SalesMap = dynamic(
  () => import("./SalesMap"),
  {
    ssr: false,
    loading: () => (
      <div className="flex items-center justify-center h-screen">
        Loading Map...
      </div>
    ),
  }
);

export default function Page() {
  return <SalesMap />;
}


// "use client"

// import { useEffect, useMemo, useState } from "react";
// import {
//   MapContainer,
//   TileLayer,
//   Marker,
//   Popup,
//   useMap,
// } from "react-leaflet";

// import "leaflet/dist/leaflet.css";

// import L from "leaflet";
// import BannerHeader from "@/components/bannerHeader";
// import locationImg from '../../../../public/assets/banners/header-banner/location.jpg'
// import { FaLocationPin } from "react-icons/fa6";
// import { MapPin, MapPinnedIcon } from "lucide-react";

// delete L.Icon.Default.prototype._getIconUrl;

// L.Icon.Default.mergeOptions({
//   iconRetinaUrl:
//     "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
//   iconUrl:
//     "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
//   shadowUrl:
//     "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
// });

// const locations = [

//   {
//     id: 1,
//     division: "Khulna",
//     district: "Jashore",
//     thana: "Jashore Sadar",
//     shopName: "Jashore Electric House",
//     lat: 23.1664,
//     lng: 89.2081,
//     address: "Rail Road, Jashore",
//     contactPerson: "Md. Shahin Alam",
//     phone: "01711000001",
//   },
//   {
//     id: 2,
//     division: "Khulna",
//     district: "Jashore",
//     thana: "Monirampur",
//     shopName: "M/S Noor Enterprise",
//     lat: 23.1702,
//     lng: 89.2113,
//     address: "Monirampur Bazar",
//     contactPerson: "Abdur Rahim",
//     phone: "01711000002",
//   },
//   {
//     id: 3,
//     division: "Khulna",
//     district: "Jashore",
//     thana: "Jashore Sadar",
//     shopName: "New Vision Electric",
//     lat: 23.1651,
//     lng: 89.2155,
//     address: "Chowgacha Road, Jashore",
//     contactPerson: "Kamrul Hasan",
//     phone: "01711000003",
//   },
//   {
//     id: 4,
//     division: "Khulna",
//     district: "Jashore",
//     thana: "Jashore Sadar",
//     shopName: "Popular Traders",
//     lat: 23.1695,
//     lng: 89.2067,
//     address: "RN Road, Jashore",
//     contactPerson: "Mahbub Alam",
//     phone: "01711000004",
//   },
//   {
//     id: 5,
//     division: "Khulna",
//     district: "Jashore",
//     thana: "Jashore Sadar",
//     shopName: "City Electronics",
//     lat: 23.1638,
//     lng: 89.2094,
//     address: "Palbari, Jashore",
//     contactPerson: "Sabbir Ahmed",
//     phone: "01711000005",
//   },
//   {
//     id: 6,
//     division: "Khulna",
//     district: "Jashore",
//     thana: "Jashore Sadar",
//     shopName: "Modern Electric Center",
//     lat: 23.1722,
//     lng: 89.2134,
//     address: "Murali, Jashore",
//     contactPerson: "Rafiqul Islam",
//     phone: "01711000006",
//   },
//   {
//     id: 7,
//     division: "Khulna",
//     district: "Jashore",
//     thana: "Jashore Sadar",
//     shopName: "Al Madina Enterprise",
//     lat: 23.1619,
//     lng: 89.2056,
//     address: "Bagharpara Road, Jashore",
//     contactPerson: "Anisur Rahman",
//     phone: "01711000007",
//   },
//   {
//     id: 8,
//     division: "Khulna",
//     district: "Jashore",
//     thana: "Jashore Sadar",
//     shopName: "Prime Distribution",
//     lat: 23.1676,
//     lng: 89.2171,
//     address: "Central Road, Jashore",
//     contactPerson: "Masud Rana",
//     phone: "01711000008",
//   },
//   {
//     id: 9,
//     division: "Khulna",
//     district: "Jashore",
//     thana: "Jashore Sadar",
//     shopName: "Hasan Electric",
//     lat: 23.1687,
//     lng: 89.2039,
//     address: "Daratana, Jashore",
//     contactPerson: "Mizanur Rahman",
//     phone: "01711000009",
//   },
//   {
//     id: 10,
//     division: "Khulna",
//     district: "Jashore",
//     thana: "Jashore Sadar",
//     shopName: "Green Power Traders",
//     lat: 23.1648,
//     lng: 89.2127,
//     address: "Keshabpur Road, Jashore",
//     contactPerson: "Jahid Hossain",
//     phone: "01711000010",
//   },

//   {
//     id: 11,
//     division: "Khulna",
//     district: "Khulna",
//     thana: "Sonadanga",
//     shopName: "Khulna Electric Mart",
//     lat: 22.8456,
//     lng: 89.5403,
//     address: "Sonadanga, Khulna",
//     contactPerson: "Ashraful Islam",
//     phone: "01711000011",
//   },
//   {
//     id: 12,
//     division: "Khulna",
//     district: "Khulna",
//     thana: "Khalishpur",
//     shopName: "Power Link Enterprise",
//     lat: 22.8665,
//     lng: 89.5355,
//     address: "Khalishpur, Khulna",
//     contactPerson: "Rubel Hossain",
//     phone: "01711000012",
//   },
//   {
//     id: 13,
//     division: "Khulna",
//     district: "Khulna",
//     thana: "Daulatpur",
//     shopName: "National Traders",
//     lat: 22.8863,
//     lng: 89.5194,
//     address: "Daulatpur, Khulna",
//     contactPerson: "Saiful Islam",
//     phone: "01711000013",
//   },
//   {
//     id: 14,
//     division: "Khulna",
//     district: "Khulna",
//     thana: "Kotwali",
//     shopName: "City Power House",
//     lat: 22.8154,
//     lng: 89.5562,
//     address: "KDA Avenue",
//     contactPerson: "Naim Hasan",
//     phone: "01711000014",
//   },
//   {
//     id: 15,
//     division: "Khulna",
//     district: "Khulna",
//     thana: "Terokhada",
//     shopName: "Reliable Electric",
//     lat: 22.9105,
//     lng: 89.6598,
//     address: "Terokhada",
//     contactPerson: "Shahadat Hossain",
//     phone: "01711000015",
//   },
//   {
//     id: 16,
//     division: "Rajshahi",
//     district: "Rajshahi",
//     thana: "Boalia",
//     shopName: "Rajshahi Electric House",
//     lat: 24.3745,
//     lng: 88.6042,
//     address: "Boalia, Rajshahi",
//     contactPerson: "Faisal Ahmed",
//     phone: "01711000016",
//   },
//   {
//     id: 17,
//     division: "Rajshahi",
//     district: "Rajshahi",
//     thana: "Motihar",
//     shopName: "Padma Enterprise",
//     lat: 24.3693,
//     lng: 88.6372,
//     address: "Motihar",
//     contactPerson: "Tariqul Islam",
//     phone: "01711000017",
//   },
//   {
//     id: 18,
//     division: "Rajshahi",
//     district: "Rajshahi",
//     thana: "Shah Makhdum",
//     shopName: "Northern Electric",
//     lat: 24.3865,
//     lng: 88.5904,
//     address: "Shah Makhdum",
//     contactPerson: "Arif Hossain",
//     phone: "01711000018",
//   },
//   {
//     id: 19,
//     division: "Rajshahi",
//     district: "Rajshahi",
//     thana: "Rajpara",
//     shopName: "Metro Traders",
//     lat: 24.3638,
//     lng: 88.6121,
//     address: "Rajpara",
//     contactPerson: "Imran Kabir",
//     phone: "01711000019",
//   },
//   {
//     id: 20,
//     division: "Rajshahi",
//     district: "Rajshahi",
//     thana: "Paba",
//     shopName: "Paba Electric Center",
//     lat: 24.3447,
//     lng: 88.5785,
//     address: "Paba",
//     contactPerson: "Nur Alam",
//     phone: "01711000020",
//   },
//   {
//     id: 21,
//     division: "Rajshahi",
//     district: "Natore",
//     thana: "Natore Sadar",
//     shopName: "Natore Power House",
//     lat: 24.4206,
//     lng: 89.0003,
//     address: "Natore Sadar",
//     contactPerson: "Rokonuzzaman",
//     phone: "01711000021",
//   },
//   {
//     id: 22,
//     division: "Rajshahi",
//     district: "Naogaon",
//     thana: "Naogaon Sadar",
//     shopName: "Naogaon Enterprise",
//     lat: 24.8065,
//     lng: 88.9504,
//     address: "Naogaon",
//     contactPerson: "Mahmud Hasan",
//     phone: "01711000022",
//   },
//   {
//     id: 23,
//     division: "Rajshahi",
//     district: "Chapai Nawabganj",
//     thana: "Chapai Nawabganj Sadar",
//     shopName: "Nawab Traders",
//     lat: 24.5965,
//     lng: 88.2776,
//     address: "Chapai Nawabganj",
//     contactPerson: "Helal Uddin",
//     phone: "01711000023",
//   },
//   {
//     id: 24,
//     division: "Rajshahi",
//     district: "Pabna",
//     thana: "Pabna Sadar",
//     shopName: "Pabna Electric Store",
//     lat: 24.0064,
//     lng: 89.2372,
//     address: "Pabna Sadar",
//     contactPerson: "Mokhlesur Rahman",
//     phone: "01711000024",
//   },
//   {
//     id: 25,
//     division: "Rajshahi",
//     district: "Sirajganj",
//     thana: "Sirajganj Sadar",
//     shopName: "Jamuna Distribution",
//     lat: 24.4539,
//     lng: 89.7007,
//     address: "Sirajganj",
//     contactPerson: "Abu Sayed",
//     phone: "01711000025",
//   },
//   {
//     id: 26,
//     division: "Rajshahi",
//     district: "Joypurhat",
//     thana: "Joypurhat Sadar",
//     shopName: "Joy Electric",
//     lat: 25.0968,
//     lng: 89.0227,
//     address: "Joypurhat",
//     contactPerson: "Riyad Hasan",
//     phone: "01711000026",
//   },
//   {
//     id: 27,
//     division: "Rajshahi",
//     district: "Bogura",
//     thana: "Bogura Sadar",
//     shopName: "Bogura Electric World",
//     lat: 24.851,
//     lng: 89.3697,
//     address: "Bogura Sadar",
//     contactPerson: "Shafiqur Rahman",
//     phone: "01711000027",
//   },
//   {
//     id: 28,
//     division: "Rajshahi",
//     district: "Bogura",
//     thana: "Shibganj",
//     shopName: "North Bengal Traders",
//     lat: 24.9008,
//     lng: 89.3308,
//     address: "Shibganj",
//     contactPerson: "Rasel Ahmed",
//     phone: "01711000028",
//   },
//   {
//     id: 29,
//     division: "Rajshahi",
//     district: "Rajshahi",
//     thana: "Godagari",
//     shopName: "Godagari Enterprise",
//     lat: 24.4654,
//     lng: 88.3297,
//     address: "Godagari",
//     contactPerson: "Shariful Islam",
//     phone: "01711000029",
//   },
//   {
//     id: 30,
//     division: "Rajshahi",
//     district: "Rajshahi",
//     thana: "Bagha",
//     shopName: "Bagha Electric Point",
//     lat: 24.1876,
//     lng: 88.8174,
//     address: "Bagha",
//     contactPerson: "Aminul Islam",
//     phone: "01711000030",
//   },
// ];

// function FlyToLocation({ location }) {
//   const map = useMap();

//   useEffect(() => {
//     if (location) {
//       map.flyTo([location.lat, location.lng], 14, {
//         duration: 2,
//       });
//     }
//   }, [location, map]);

//   return null;
// }

// export default function DistributionMap() {
//   const [division, setDivision] = useState("");
//   const [district, setDistrict] = useState("");
//   const [thana, setThana] = useState("");
//   const [selectedLocation, setSelectedLocation] = useState(null);

//   const divisions = useMemo(
//     () => [...new Set(locations.map((i) => i.division))],
//     []
//   );

//   const districts = useMemo(() => {
//     return [
//       ...new Set(
//         locations
//           .filter((i) =>
//             division ? i.division === division : true
//           )
//           .map((i) => i.district)
//       ),
//     ];
//   }, [division]);

//   const thanas = useMemo(() => {
//     return [
//     ...new Set(
//       locations
//         .filter(
//           (i) =>
//             (!division || i.division === division) &&
//             (!district || i.district === district)
//         )
//         .map((i) => i.thana)
//     ),
//   ];
//   },[division , district])


//   const locationList = useMemo(() => {
//     return locations.filter((item) => {
//       const matchDivision = division
//         ? item.division === division
//         : true;

//       const matchDistrict = district
//         ? item.district === district
//         : true;

//       const matchThana = thana? item.thana === thana : true;

//       return matchDivision && matchDistrict && matchThana;
//     });
//   }, [division, district, thana]);

//   return (
//     <div className=" bg-slate-100">
//       <BannerHeader bannerTitle="Sales Networks" image={locationImg.src}></BannerHeader>
//       <div className="grid lg:grid-cols-12 h-full">

//         {/* Sidebar */}

//         <div className="lg:col-span-4 bg-white border-r">

//           <div className="sticky top-0 bg-white z-20 p-6 border-b">
//             <h1 className="text-2xl font-bold text-orange-500">
//               SQ Distribution Network
//             </h1>

//             <p className="text-gray-500 text-sm mt-1">
//               Total Locations: {locationList.length}
//             </p>
//           </div>

//           <div className="p-6 space-y-4">

//             <select
//               value={division}
//               onChange={(e) => {
//                 setDivision(e.target.value);
//                 setDistrict("");
//                 setSelectedLocation(null);
//               }}
//               className="w-full p-3 rounded-xl border border-gray-300"
//             >
//               <option value="">
//                 All Division
//               </option>

//               {divisions.map((item) => (
//                 <option key={item}>
//                   {item}
//                 </option>
//               ))}
//             </select>

//             <select
//               value={district}
//               onChange={(e) =>
//                 setDistrict(e.target.value)
//               }
//               className="w-full p-3 rounded-xl border border-gray-300"
//             >
//               <option value="">
//                 All District
//               </option>

//               {districts.map((item) => (
//                 <option key={item}>
//                   {item}
//                 </option>
//               ))}
//             </select>

//             <select
//                 value={thana}
//                 onChange={(e) =>
//                   setThana(e.target.value)
//                 }
//                 className="w-full p-3 rounded-xl border border-gray-300"
//               >
//                 <option value="">
//                   All Thana
//                 </option>

//                 {thanas.map((item) => (
//                   <option key={item}>
//                     {item}
//                   </option>
//                 ))}
//             </select>

//           </div>

//           <div className="px-6 pt-2 pb-10 h-[600px] overflow-y-auto scrollbar-width">
//             {locationList.map((item) => (
//             <div
//               key={item.id}
//               onClick={() => setSelectedLocation(item)}
//               className={`
//                 cursor-pointer rounded-2xl border bg-white p-5
//                 transition-all duration-300
//                 hover:-translate-y-1 hover:shadow-xl hover:border-blue-400 mb-3
//                 ${
//                   selectedLocation?.id === item.id
//                     ? "border-blue-500 bg-blue-50 shadow-lg"
//                     : "border-gray-200"
//                 }
//               `}
//             >
//               <div className="space-y-4">
//                 <div className="flex items-center justify-between">
//                  <div>
//                    <h3 className="text-lg font-bold text-orange-500">
//                     {item.thana}
//                   </h3>
//                   <p className="mt-1 text-sm text-orange-500">
//                     {item.shopName}
//                   </p>
//                  </div>
//                  <div>
//                    <MapPinnedIcon className="text-orange-500"></MapPinnedIcon>
//                  </div>
//                 </div>

//                 <div className="border-t border-dashed pt-4 space-y-3">
//                   <div className="flex items-center justify-between">
//                     <span className="text-sm text-gray-500">
//                       Contact Person
//                     </span>
//                     <span className="font-medium text-gray-800">
//                       {item.contactPerson}
//                     </span>
//                   </div>

//                   <div className="flex items-center justify-between">
//                     <span className="text-sm text-gray-500">
//                       Phone
//                     </span>
//                     <span className="font-medium text-gray-800">
//                       {item.phone}
//                     </span>
//                   </div>
//                 </div>
//               </div>
//             </div>
//             ))}
//           </div>
//         </div>

//         {/* Map */}

//         <div className="lg:col-span-8 h-full">

//           <MapContainer
//             center={[23.685, 90.3563]}
//             zoom={7}
//             className="h-full w-full z-10"
//           >
//             <TileLayer
//               attribution="OpenStreetMap"
//               url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//             />

//             {selectedLocation && (
//               <FlyToLocation
//                 location={selectedLocation}
//               />
//             )}

//             {locationList.map((item) => (
//               <Marker
//                 key={item.id}
//                 position={[item.lat, item.lng]}
//               >
//                 <Popup>
//                   <div className="space-y-2 min-w-[220px]">
//                     <h3 className="font-bold">
//                       {item.thana}
//                     </h3>

//                     <p>
//                       <strong>Shop Name:</strong>{" "}
//                       {item.shopName}
//                     </p>

//                     <p>
//                       <strong>Address:</strong>{" "}
//                       {item.address}
//                     </p>

//                     <p>
//                       <strong>Contact:</strong>{" "}
//                       {item.contactPerson}
//                     </p>

//                     <p>
//                       <strong>Phone:</strong>{" "}
//                       {item.phone}
//                     </p>
//                   </div>
//                 </Popup>
//               </Marker>
//             ))}
//           </MapContainer>
//         </div>
//       </div>
//     </div>
//   );
// }


 




                     