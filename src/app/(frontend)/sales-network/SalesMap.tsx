"use client";

import { useEffect, useMemo, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

import L from "leaflet";
import BannerHeader from "@/components/bannerHeader";
import locationImg from "../../../../public/assets/banners/header-banner/location.webp";
import { MapPinnedIcon } from "lucide-react";

interface ShopInfo {
  product: string[];
  name: string;
  lat: number;
  lng: number;
  address: string;
  contactNumber: string;
  contactPerson: string;
}

interface Location {
  id: number;
  division: string;
  district: string;
  thana: string;
  dbName: ShopInfo | null;
  fscName: ShopInfo | null;
  salesCenterName: ShopInfo | null;
}

const DefaultIcon = L.icon({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

const locations: Location[] = [
  // Chattagram Division
  {
    id: 1,
    division: "Chattagram",
    district: "Cumilla",
    thana: "Debidwar",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Kab Distribution",
      lat: 23.551575,
      lng: 91.063048,
      address: "Kongshonagar Bazar, Nimshar Road, Burichang, Comilla",
      contactNumber: "01677329745",
      contactPerson: "Shah Israil"
    },
    salesCenterName: null
  },
  {
    id: 2,
    division: "Chattagram",
    district: "Cumilla",
    thana: "Barura",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Mullah Electric",
      lat: 23.375992,
      lng: 91.052925,
      address: "Barura bazar",
      contactNumber: "01850608984",
      contactPerson: "MD. Raham Ali Mullah"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Comilla Sales Center",
      lat: 23.462052,
      lng: 91.193097,
      address: "Bajropur, House no 45, Kasharipotty, Chakbazar,Comilla",
      contactNumber: "01708830360",
      contactPerson: "Md. Mazharul Islam"
    }
  },
  {
    id: 3,
    division: "Chattagram",
    district: "Cumilla",
    thana: "Brahmanpara",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Kab Distribution",
      lat: 23.551575,
      lng: 91.063048,
      address: "Kongshonagar Bazar, Nimshar Road, Burichang, Comilla",
      contactNumber: "01677329745",
      contactPerson: "Shah Israil"
    },
    salesCenterName: null
  },
  {
    id: 4,
    division: "Chattagram",
    district: "Cumilla",
    thana: "Chandina",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Kab Distribution",
      lat: 23.551575,
      lng: 91.063048,
      address: "Kongshonagar Bazar, Nimshar Road, Burichang, Comilla",
      contactNumber: "01677329745",
      contactPerson: "Shah Israil"
    },
    salesCenterName: null
  },
  {
    id: 5,
    division: "Chattagram",
    district: "Cumilla",
    thana: "Chauddagram",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Habiba Electric & Lighting House",
      lat: 23.227022,
      lng: 91.313456,
      address: "Hayder shoping complex, 1st floor, Main road, Chauddagram bazar, Comilla.",
      contactNumber: "01824971395",
      contactPerson: "Md. Saha Poran"
    },
    salesCenterName: null
  },
  {
    id: 6,
    division: "Chattagram",
    district: "Cumilla",
    thana: "Daudkandi",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Nazrul Electric & Sanitary",
      lat: 23.543158,
      lng: 90.784127,
      address: "Hazi Rashid Market(Homnna Road) Gouripur,Comilla",
      contactNumber: "01820905642",
      contactPerson: "Md. Nazrul Islam"
    },
    salesCenterName: null
  },
  {
    id: 7,
    division: "Chattagram",
    district: "Cumilla",
    thana: "Homna",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Bandhu Electronics",
      lat: 23.583356,
      lng: 90.788807,
      address: "Karikandi Bazar, Kobir Mollah Market, Homna Road, Titas, Comilla",
      contactNumber: "01316501108",
      contactPerson: "Abdullah Al Mamun"
    },
    salesCenterName: null
  },
  {
    id: 8,
    division: "Chattagram",
    district: "Cumilla",
    thana: "Laksam",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Spark Traders",
      lat: 23.247838,
      lng: 91.119353,
      address: "Saha Market, Chouddagram road, Laksham(Bypass), Comilla)",
      contactNumber: "01919132891",
      contactPerson: "Md. Mozammel Hossain"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Laksham Sales Center",
      lat: 23.238316,
      lng: 91.124899,
      address: "Chouddagram road, Laksham, Comilla.",
      contactNumber: "01709643448",
      contactPerson: "Iftay Abir"
    }
  },
  {
    id: 9,
    division: "Chattagram",
    district: "Cumilla",
    thana: "Muradnagar",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Saiful enterprise",
      lat: 23.785289,
      lng: 90.990548,
      address: "Gazirhat Bholigor road, Banggara bazar, Comilla",
      contactNumber: "01726233528",
      contactPerson: "Md. Nurun Nabi Santo"
    },
    salesCenterName: null
  },
  {
    id: 10,
    division: "Chattagram",
    district: "Cumilla",
    thana: "Nangalkot",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Spark Traders",
      lat: 23.247838,
      lng: 91.119353,
      address: "Saha Market, Chouddagram road, Laksham(Bypass), Comilla)",
      contactNumber: "01919132891",
      contactPerson: "Md. Mozammel Hossain"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Laksham Sales Center",
      lat: 23.238316,
      lng: 91.124899,
      address: "Chouddagram road, Laksham, Comilla.",
      contactNumber: "01709643448",
      contactPerson: "Iftay Abir"
    }
  },
  {
    id: 11,
    division: "Chattagram",
    district: "Cumilla",
    thana: "Comilla Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Bati ghar",
      lat: 23.462052,
      lng: 91.193097,
      address: "Bajrapur, Circular road, Chakbazar, Comilla city",
      contactNumber: "01677329745",
      contactPerson: "Shah Israil"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Comilla Sales Center",
      lat: 23.462052,
      lng: 91.193097,
      address: "Bajropur, House no 45, Kasharipotty, Chakbazar,Comilla",
      contactNumber: "01708830360",
      contactPerson: "Md. Mazharul Islam"
    }
  },
  {
    id: 12,
    division: "Chattagram",
    district: "Cumilla",
    thana: "Meghna",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Bandhu Electronics",
      lat: 23.583356,
      lng: 90.788807,
      address: "Karikandi Bazar, Kobir Mollah Market, Homna Road, Titas, Comilla",
      contactNumber: "01316501108",
      contactPerson: "Abdullah Al Mamun"
    },
    salesCenterName: null
  },
  {
    id: 13,
    division: "Chattagram",
    district: "Cumilla",
    thana: "Monohargonj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Spark Traders",
      lat: 23.247838,
      lng: 91.119353,
      address: "Saha Market, Chouddagram road, Laksham(Bypass), Comilla)",
      contactNumber: "01919132891",
      contactPerson: "Md. Mozammel Hossain"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Laksham Sales Center",
      lat: 23.238316,
      lng: 91.124899,
      address: "Chouddagram road, Laksham, Comilla.",
      contactNumber: "01709643448",
      contactPerson: "Iftay Abir"
    }
  },
  {
    id: 14,
    division: "Chattagram",
    district: "Cumilla",
    thana: "Sadarsouth",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Bati ghar",
      lat: 23.462052,
      lng: 91.193097,
      address: "Bajrapur, Circular road, Chakbazar, Comilla city",
      contactNumber: "01677329745",
      contactPerson: "Shah Israil"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Comilla Sales Center",
      lat: 23.238316,
      lng: 91.124899,
      address: "Chouddagram road, Laksham, Comilla.",
      contactNumber: "01709643448",
      contactPerson: "Iftay Abir"
    }
  },
  {
    id: 15,
    division: "Chattagram",
    district: "Cumilla",
    thana: "Titas",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Bandhu Electronics",
      lat: 23.583356,
      lng: 90.788807,
      address: "Karikandi Bazar, Kobir Mollah Market, Homna Road, Titas, Comilla",
      contactNumber: "01316501108",
      contactPerson: "Abdullah Al Mamun"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Laksham Sales Center",
      lat: 23.238316,
      lng: 91.124899,
      address: "Chouddagram road, Laksham, Comilla.",
      contactNumber: "01709643448",
      contactPerson: "Iftay Abir"
    }
  },
  {
    id: 16,
    division: "Chattagram",
    district: "Cumilla",
    thana: "Burichang",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Kab Distribution",
      lat: 23.551575,
      lng: 91.063048,
      address: "Kongshonagar Bazar, Nimshar Road, Burichang, Comilla",
      contactNumber: "01677329745",
      contactPerson: "Shah Israil"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Laksham Sales Center",
      lat: 23.238316,
      lng: 91.124899,
      address: "Chouddagram road, Laksham, Comilla.",
      contactNumber: "01709643448",
      contactPerson: "Iftay Abir"
    }
  },
  {
    id: 17,
    division: "Chattagram",
    district: "Cumilla",
    thana: "Lalmai",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Spark Traders",
      lat: 23.247838,
      lng: 91.119353,
      address: "Saha Market, Chouddagram road, Laksham(Bypass), Comilla)",
      contactNumber: "01919132891",
      contactPerson: "Md. Mozammel Hossain"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Laksham Sales Center",
      lat: 23.238316,
      lng: 91.124899,
      address: "Chouddagram road, Laksham, Comilla.",
      contactNumber: "01709643448",
      contactPerson: "Iftay Abir"
    }
  },
  // Feni District
  {
    id: 18,
    division: "Chattagram",
    district: "Feni",
    thana: "Chhagalnaiya",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "AB Siddiq Enterprics",
      lat: 23.028473,
      lng: 91.404120,
      address: "Haspatal Road Feni Sadar sadar",
      contactNumber: "01849-942005",
      contactPerson: "Md.Abdul Hakim"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Feni Sales Center",
      lat: 23.013117,
      lng: 91.398759,
      address: "Post office Road,Nur plaza Feni Sadar",
      contactNumber: "01709-652900",
      contactPerson: "Md.Asikur Rahaman"
    }
  },
  {
    id: 19,
    division: "Chattagram",
    district: "Feni",
    thana: "Feni Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Tisha Enterprics",
      lat: 23.028473,
      lng: 91.404120,
      address: "Haspatal Road Feni Sadar sadar",
      contactNumber: "01849-942005",
      contactPerson: "Md.Abdul Hakim"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Feni Sales Center",
      lat: 23.013117,
      lng: 91.398759,
      address: "Post office Road,Nur plaza Feni Sadar",
      contactNumber: "01709-652901",
      contactPerson: "Md.Asikur Rahaman"
    }
  },
  {
    id: 20,
    division: "Chattagram",
    district: "Feni",
    thana: "Sonagazi",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Tisha Enterprics",
      lat: 23.028473,
      lng: 91.404120,
      address: "Haspatal Road Feni Sadar sadar",
      contactNumber: "01849-942005",
      contactPerson: "Md.Abdul Hakim"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Feni Sales Center",
      lat: 23.013117,
      lng: 91.398759,
      address: "Post office Road,Nur plaza Feni Sadar",
      contactNumber: "01709-652902",
      contactPerson: "Md.Asikur Rahaman"
    }
  },
  {
    id: 21,
    division: "Chattagram",
    district: "Feni",
    thana: "Fulgazi",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Tisha Enterprics",
      lat: 23.028473,
      lng: 91.404120,
      address: "Haspatal Road Feni Sadar sadar",
      contactNumber: "01849-942005",
      contactPerson: "Md.Abdul Hakim"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Feni Sales Center",
      lat: 23.013117,
      lng: 91.398759,
      address: "Post office Road,Nur plaza Feni Sadar",
      contactNumber: "01709-652903",
      contactPerson: "Md.Asikur Rahaman"
    }
  },
  {
    id: 22,
    division: "Chattagram",
    district: "Feni",
    thana: "Parshuram",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "AB Siddiq Enterprics",
      lat: 23.028473,
      lng: 91.404120,
      address: "Haspatal Road Feni Sadar sadar",
      contactNumber: "01849-942005",
      contactPerson: "Md.Abdul Hakim"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Feni Sales Center",
      lat: 23.013117,
      lng: 91.398759,
      address: "Post office Road,Nur plaza Feni Sadar",
      contactNumber: "01709-652904",
      contactPerson: "Md.Asikur Rahaman"
    }
  },
  {
    id: 23,
    division: "Chattagram",
    district: "Feni",
    thana: "Daganbhuiyan",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/s Nurjahan Electric",
      lat: 22.936448,
      lng: 91.301923,
      address: "Dagonbhuiya Bazar,Basurhat Road",
      contactNumber: "01715-485941",
      contactPerson: "Md. Sofiullha"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Feni Sales Center",
      lat: 23.013117,
      lng: 91.398759,
      address: "Post office Road,Nur plaza Feni Sadar",
      contactNumber: "01709-652905",
      contactPerson: "Md.Asikur Rahaman"
    }
  },
  // Brahmanbaria District
  {
    id: 24,
    division: "Chattagram",
    district: "Brahmanbaria",
    thana: "Brahmanbaria Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/s Six Brothers",
      lat: 23.973785,
      lng: 91.100963,
      address: "Moddopara Bus Stand, Brahmanbaria Sadar",
      contactNumber: "01754967024",
      contactPerson: "Md. Mainul Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Brahmanbaria Sales Center",
      lat: 23.978539,
      lng: 91.100294,
      address: "A. Khalek Commercial Complex, Fulbaria Bus Stand, Brahmanbaria",
      contactNumber: "01709816747",
      contactPerson: "Md. Main Uddin Opu"
    }
  },
  {
    id: 25,
    division: "Chattagram",
    district: "Brahmanbaria",
    thana: "Kasba",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Ma Electric",
      lat: 23.743297,
      lng: 91.074603,
      address: "Kuti Bazar, Kosba, Brahmanbaria",
      contactNumber: "01797511110",
      contactPerson: "Md. Golam Hakkani"
    },
    salesCenterName: null
  },
  {
    id: 26,
    division: "Chattagram",
    district: "Brahmanbaria",
    thana: "Nasirnagar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/s Six Brothers",
      lat: 23.973785,
      lng: 91.100963,
      address: "Moddopara Bus Stand, Brahmanbaria Sadar",
      contactNumber: "01754967024",
      contactPerson: "Md. Mainul Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Brahmanbaria Sales Center",
      lat: 23.978539,
      lng: 91.100294,
      address: "A. Khalek Commercial Complex, Fulbaria Bus Stand, Brahmanbaria",
      contactNumber: "01709816747",
      contactPerson: "Md. Main Uddin Opu"
    }
  },
  {
    id: 27,
    division: "Chattagram",
    district: "Brahmanbaria",
    thana: "Sarail",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/s Six Brothers",
      lat: 23.973785,
      lng: 91.100963,
      address: "Moddopara Bus Stand, Brahmanbaria Sadar",
      contactNumber: "01754967024",
      contactPerson: "Md. Mainul Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Brahmanbaria Sales Center",
      lat: 23.978539,
      lng: 91.100294,
      address: "A. Khalek Commercial Complex, Fulbaria Bus Stand, Brahmanbaria",
      contactNumber: "01709816747",
      contactPerson: "Md. Main Uddin Opu"
    }
  },
  {
    id: 28,
    division: "Chattagram",
    district: "Brahmanbaria",
    thana: "Ashuganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/s Six Brothers",
      lat: 23.973785,
      lng: 91.100963,
      address: "Moddopara Bus Stand, Brahmanbaria Sadar",
      contactNumber: "01754967024",
      contactPerson: "Md. Mainul Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Brahmanbaria Sales Center",
      lat: 23.978539,
      lng: 91.100294,
      address: "A. Khalek Commercial Complex, Fulbaria Bus Stand, Brahmanbaria",
      contactNumber: "01709816747",
      contactPerson: "Md. Main Uddin Opu"
    }
  },
  {
    id: 29,
    division: "Chattagram",
    district: "Brahmanbaria",
    thana: "Akhaura",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Chistiya Electronic",
      lat: 23.868335,
      lng: 91.205678,
      address: "Sorok Bazar, Akhaura,Brahmanbaria",
      contactNumber: "01913868859",
      contactPerson: "Maksud Ali Masum"
    },
    salesCenterName: null
  },
  {
    id: 30,
    division: "Chattagram",
    district: "Brahmanbaria",
    thana: "Nabinagar",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Saiful enterprise",
      lat: 23.885038,
      lng: 90.970561,
      address: "Gazirhat, Muradnagor, Comilla",
      contactNumber: "01726233528",
      contactPerson: "Md. Nurun Nabi Santo"
    },
    salesCenterName: null
  },
  {
    id: 31,
    division: "Chattagram",
    district: "Brahmanbaria",
    thana: "Bancharampur",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Vai Vai electric",
      lat: 23.771007,
      lng: 90.798819,
      address: "Bancharampur Bazar, B. Baria.",
      contactNumber: "01604347099",
      contactPerson: "Md. Amir Hossain"
    },
    salesCenterName: null
  },
  {
    id: 32,
    division: "Chattagram",
    district: "Brahmanbaria",
    thana: "Bijoynagar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Gosh Electric",
      lat: 24.096121,
      lng: 91.289880,
      address: "S.N Soping Complex , Upozilla Road, Madobpur Bazar, Hobigonj.",
      contactNumber: "01735531134",
      contactPerson: "Bipul Gosh"
    },
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Chistiya Electronic",
      lat: 23.868335,
      lng: 91.205678,
      address: "Sorok Bazar, Akhaura,Brahmanbaria",
      contactNumber: "01913868859",
      contactPerson: "Maksud Ali Masum"
    },
    salesCenterName: null
  },
  // Rangamati District
  {
    id: 33,
    division: "Chattagram",
    district: "Rangamati",
    thana: "Rangamati Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Swapner Raj Enterprise",
      lat: 22.659180,
      lng: 92.153581,
      address: "Bhedabhedi Bazar, Rangamati",
      contactNumber: "01714488082",
      contactPerson: "Md. Arshad Ullah(Saobuj)"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Hathazari Sales Center",
      lat: 22.497865,
      lng: 91.807028,
      address: "Helal Chowdhury Complex, Hathazari Bus Stand, Hathazari, Chottagram",
      contactNumber: "01709816721",
      contactPerson: "Md. Shihab Uddin"
    }
  },
  {
    id: 34,
    division: "Chattagram",
    district: "Rangamati",
    thana: "Kaptai",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Sajal Electric & Store",
      lat: 22.496464,
      lng: 92.220881,
      address: "Reowjerhat Electric Market",
      contactNumber: "01819931070",
      contactPerson: "Sajal Kumar DEY"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Chittagong Sales Center",
      lat: 22.340031,
      lng: 91.828368,
      address: "Kader Tower, Shop No # 28/128,Jubilee Road ,Chattogram.",
      contactNumber: "01729204629",
      contactPerson: "Abu Thiab"
    }
  },
  {
    id: 35,
    division: "Chattagram",
    district: "Rangamati",
    thana: "Kawkhali",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Swapner Raj Enterprise",
      lat: 22.659180,
      lng: 92.153581,
      address: "Bhedabhedi Bazar, Rangamati",
      contactNumber: "01714488082",
      contactPerson: "Md. Arshad Ullah(Saobuj)"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Hathazari Sales Center",
      lat: 22.497865,
      lng: 91.807028,
      address: "Helal Chowdhury Complex, Hathazari Bus Stand, Hathazari, Chottagram",
      contactNumber: "01709816721",
      contactPerson: "Md. Shihab Uddin"
    }
  },
  {
    id: 36,
    division: "Chattagram",
    district: "Rangamati",
    thana: "Baghaichari",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Swapner Raj Enterprise",
      lat: 22.659180,
      lng: 92.153581,
      address: "Bhedabhedi Bazar, Rangamati",
      contactNumber: "01714488082",
      contactPerson: "Md. Arshad Ullah(Saobuj)"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Hathazari Sales Center",
      lat: 22.497865,
      lng: 91.807028,
      address: "Helal Chowdhury Complex, Hathazari Bus Stand, Hathazari, Chottagram",
      contactNumber: "01709816721",
      contactPerson: "Md. Shihab Uddin"
    }
  },
  {
    id: 37,
    division: "Chattagram",
    district: "Rangamati",
    thana: "Barkal",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Swapner Raj Enterprise",
      lat: 22.659180,
      lng: 92.153581,
      address: "Bhedabhedi Bazar, Rangamati",
      contactNumber: "01714488082",
      contactPerson: "Md. Arshad Ullah(Saobuj)"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Hathazari Sales Center",
      lat: 22.497865,
      lng: 91.807028,
      address: "Helal Chowdhury Complex, Hathazari Bus Stand, Hathazari, Chottagram",
      contactNumber: "01709816721",
      contactPerson: "Md. Shihab Uddin"
    }
  },
  {
    id: 38,
    division: "Chattagram",
    district: "Rangamati",
    thana: "Langadu",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Swapner Raj Enterprise",
      lat: 22.659180,
      lng: 92.153581,
      address: "Bhedabhedi Bazar, Rangamati",
      contactNumber: "01714488082",
      contactPerson: "Md. Arshad Ullah(Saobuj)"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Hathazari Sales Center",
      lat: 22.497865,
      lng: 91.807028,
      address: "Helal Chowdhury Complex, Hathazari Bus Stand, Hathazari, Chottagram",
      contactNumber: "01709816721",
      contactPerson: "Md. Shihab Uddin"
    }
  },
  {
    id: 39,
    division: "Chattagram",
    district: "Rangamati",
    thana: "Rajasthali",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Swapner Raj Enterprise",
      lat: 22.659180,
      lng: 92.153581,
      address: "Bhedabhedi Bazar, Rangamati",
      contactNumber: "01714488082",
      contactPerson: "Md. Arshad Ullah(Saobuj)"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Hathazari Sales Center",
      lat: 22.497865,
      lng: 91.807028,
      address: "Helal Chowdhury Complex, Hathazari Bus Stand, Hathazari, Chottagram",
      contactNumber: "01709816721",
      contactPerson: "Md. Shihab Uddin"
    }
  },
  {
    id: 40,
    division: "Chattagram",
    district: "Rangamati",
    thana: "Belaichari",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Swapner Raj Enterprise",
      lat: 22.659180,
      lng: 92.153581,
      address: "Bhedabhedi Bazar, Rangamati",
      contactNumber: "01714488082",
      contactPerson: "Md. Arshad Ullah(Saobuj)"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Hathazari Sales Center",
      lat: 22.497865,
      lng: 91.807028,
      address: "Helal Chowdhury Complex, Hathazari Bus Stand, Hathazari, Chottagram",
      contactNumber: "01709816721",
      contactPerson: "Md. Shihab Uddin"
    }
  },
  {
    id: 41,
    division: "Chattagram",
    district: "Rangamati",
    thana: "Juraichari",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Swapner Raj Enterprise",
      lat: 22.659180,
      lng: 92.153581,
      address: "Bhedabhedi Bazar, Rangamati",
      contactNumber: "01714488082",
      contactPerson: "Md. Arshad Ullah(Saobuj)"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Hathazari Sales Center",
      lat: 22.497865,
      lng: 91.807028,
      address: "Helal Chowdhury Complex, Hathazari Bus Stand, Hathazari, Chottagram",
      contactNumber: "01709816721",
      contactPerson: "Md. Shihab Uddin"
    }
  },
  {
    id: 42,
    division: "Chattagram",
    district: "Rangamati",
    thana: "Naniarchar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Swapner Raj Enterprise",
      lat: 22.659180,
      lng: 92.153581,
      address: "Bhedabhedi Bazar, Rangamati",
      contactNumber: "01714488082",
      contactPerson: "Md. Arshad Ullah(Saobuj)"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Hathazari Sales Center",
      lat: 22.497865,
      lng: 91.807028,
      address: "Helal Chowdhury Complex, Hathazari Bus Stand, Hathazari, Chottagram",
      contactNumber: "01709816721",
      contactPerson: "Md. Shihab Uddin"
    }
  },
  // Noakhali District
  {
    id: 43,
    division: "Chattagram",
    district: "Noakhali",
    thana: "Noakhali Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Royal Electric",
      lat: 22.945382,
      lng: 91.120574,
      address: "BOC Market Chowmuhani",
      contactNumber: "01712-011777",
      contactPerson: "Md Ekbal"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Feni Sales Center",
      lat: 23.013117,
      lng: 91.398759,
      address: "Post office Road,Nur plaza Feni Sadar",
      contactNumber: "01709-652900",
      contactPerson: "Md.Asikur Rahaman"
    }
  },
  {
    id: 44,
    division: "Chattagram",
    district: "Noakhali",
    thana: "Companiganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Tisha Enterprics",
      lat: 23.028473,
      lng: 91.404120,
      address: "Haspatal Road Feni Sadar sadar",
      contactNumber: "01849-942005",
      contactPerson: "Md.Abdul Hakim"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Feni Sales Center",
      lat: 23.013117,
      lng: 91.398759,
      address: "Post office Road,Nur plaza Feni Sadar",
      contactNumber: "01709-652901",
      contactPerson: "Md.Asikur Rahaman"
    }
  },
  {
    id: 45,
    division: "Chattagram",
    district: "Noakhali",
    thana: "Begumganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Royal Electric",
      lat: 22.945382,
      lng: 91.120574,
      address: "BOC Market Chowmuhani",
      contactNumber: "01712-011777",
      contactPerson: "Md Ekbal"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Feni Sales Center",
      lat: 23.013117,
      lng: 91.398759,
      address: "Post office Road,Nur plaza Feni Sadar",
      contactNumber: "01709-652902",
      contactPerson: "Md.Asikur Rahaman"
    }
  },
  {
    id: 46,
    division: "Chattagram",
    district: "Noakhali",
    thana: "Hatia",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Rahi Electric",
      lat: 22.826614,
      lng: 91.101039,
      address: "Sonapur Bazar",
      contactNumber: "01717-502254",
      contactPerson: "Md Rahi"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Feni Sales Center",
      lat: 23.013117,
      lng: 91.398759,
      address: "Post office Road,Nur plaza Feni Sadar",
      contactNumber: "01709-652903",
      contactPerson: "Md.Asikur Rahaman"
    }
  },
  {
    id: 47,
    division: "Chattagram",
    district: "Noakhali",
    thana: "Subarnachar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Rahi Electric",
      lat: 22.826614,
      lng: 91.101039,
      address: "Sonapur Bazar",
      contactNumber: "01717-502254",
      contactPerson: "Md Rahi"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Feni Sales Center",
      lat: 23.013117,
      lng: 91.398759,
      address: "Post office Road,Nur plaza Feni Sadar",
      contactNumber: "01709-652904",
      contactPerson: "Md.Asikur Rahaman"
    }
  },
  {
    id: 48,
    division: "Chattagram",
    district: "Noakhali",
    thana: "Kabirhat",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/s Nurjahan Electric",
      lat: 22.936448,
      lng: 91.301923,
      address: "Dagonbhuiya Bazar,Basurhat Road",
      contactNumber: "01715-485941",
      contactPerson: "Md. Sofiullha"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Feni Sales Center",
      lat: 23.013117,
      lng: 91.398759,
      address: "Post office Road,Nur plaza Feni Sadar",
      contactNumber: "01709-652905",
      contactPerson: "Md.Asikur Rahaman"
    }
  },
  {
    id: 49,
    division: "Chattagram",
    district: "Noakhali",
    thana: "Senbug",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Royal Electric",
      lat: 22.945382,
      lng: 91.120574,
      address: "BOC Market Chowmuhani",
      contactNumber: "01712-011777",
      contactPerson: "Md Ekbal"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 50,
    division: "Chattagram",
    district: "Noakhali",
    thana: "Chatkhil",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Abdullha Enterprics",
      lat: 23.057424,
      lng: 91.082133,
      address: "Powro market road Chatkhil Bazar",
      contactNumber: "01880-080088",
      contactPerson: "Md.Nur Hossain Khan"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 51,
    division: "Chattagram",
    district: "Noakhali",
    thana: "Sonaimori",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Maa Sanitary",
      lat: 23.040670,
      lng: 91.096674,
      address: "Sration Road Sonaimuri",
      contactNumber: "01821537965",
      contactPerson: "Md Fayez ahemd"
    },
    salesCenterName: null
  },
  // Chandpur District
  {
    id: 52,
    division: "Chattagram",
    district: "Chandpur",
    thana: "Haimchar",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Shawon Electric",
      lat: 23.226213,
      lng: 90.659847,
      address: "Hazi Mohasin Road, Chandpur sadar, Chandpur.",
      contactNumber: "01858229230",
      contactPerson: "Shawon Chandra Dash"
    },
    salesCenterName: null
  },
  {
    id: 53,
    division: "Chattagram",
    district: "Chandpur",
    thana: "Kachua",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "MBA Traders",
      lat: 23.250597,
      lng: 90.833546,
      address: "Khatora bilwoy primary school south side, Hajigonj, Chandpur",
      contactNumber: "01875522560",
      contactPerson: "Shapon Chandra Dash"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Hajiganj Sales Center",
      lat: 23.251371,
      lng: 90.858445,
      address: "Ali Akbar super Market, Toradhar, Haziganj, Chandpur",
      contactNumber: "01709816705",
      contactPerson: "Md. Sohel Hossain"
    }
  },
  {
    id: 54,
    division: "Chattagram",
    district: "Chandpur",
    thana: "Shahrasti",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "MBA Traders",
      lat: 23.250597,
      lng: 90.833546,
      address: "Khatora bilwoy primary school south side, Hajigonj, Chandpur",
      contactNumber: "01875522560",
      contactPerson: "Shapon Chandra Dash"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Hajiganj Sales Center",
      lat: 23.251371,
      lng: 90.858445,
      address: "Ali Akbar super Market, Toradhar, Haziganj, Chandpur",
      contactNumber: "01709816705",
      contactPerson: "Md. Sohel Hossain"
    }
  },
  {
    id: 55,
    division: "Chattagram",
    district: "Chandpur",
    thana: "Chandpur Sadar",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Shawon Electric",
      lat: 23.226213,
      lng: 90.659847,
      address: "Hazi Mohasin Road, Chandpur sadar, Chandpur.",
      contactNumber: "01858229230",
      contactPerson: "Shawon Chandra Dash"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Hajiganj Sales Center",
      lat: 23.251371,
      lng: 90.858445,
      address: "Ali Akbar super Market, Toradhar, Haziganj, Chandpur",
      contactNumber: "01709816705",
      contactPerson: "Md. Sohel Hossain"
    }
  },
  {
    id: 56,
    division: "Chattagram",
    district: "Chandpur",
    thana: "Matlab South",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Barak Allah Mart",
      lat: 23.344590,
      lng: 90.705380,
      address: "Holding No-39,Noboklos,Motlob parosava,Motlob South,Chandpur",
      contactNumber: "01862365864",
      contactPerson: "Noor-E-Afrin Dina"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Hajiganj Sales Center",
      lat: 23.251371,
      lng: 90.858445,
      address: "Ali Akbar super Market, Toradhar, Haziganj, Chandpur",
      contactNumber: "01709816705",
      contactPerson: "Md. Sohel Hossain"
    }
  },
  {
    id: 57,
    division: "Chattagram",
    district: "Chandpur",
    thana: "Hajiganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "MBA Traders",
      lat: 23.250597,
      lng: 90.833546,
      address: "Khatora bilwoy primary school south side, Hajigonj, Chandpur",
      contactNumber: "01875522560",
      contactPerson: "Shapon Chandra Dash"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Hajiganj Sales Center",
      lat: 23.251371,
      lng: 90.858445,
      address: "Ali Akbar super Market, Toradhar, Haziganj, Chandpur",
      contactNumber: "01709816705",
      contactPerson: "Md. Sohel Hossain"
    }
  },
  {
    id: 58,
    division: "Chattagram",
    district: "Chandpur",
    thana: "Matlab North",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Barak Allah Mart",
      lat: 23.344590,
      lng: 90.705380,
      address: "Holding No-39,Noboklos,Motlob parosava,Motlob South,Chandpur",
      contactNumber: "01862365864",
      contactPerson: "Noor-E-Afrin Dina"
    },
    salesCenterName: null
  },
  {
    id: 59,
    division: "Chattagram",
    district: "Chandpur",
    thana: "Faridgonj",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Electric Solution",
      lat: 23.226213,
      lng: 90.659847,
      address: "Kharkhadiya,word No-5,Chandra bazar,Foridgonj,Chandpur",
      contactNumber: "01760898722",
      contactPerson: "Md. Jakir khan"
    },
    salesCenterName: null
  },
  // Lakshmipur District
  {
    id: 60,
    division: "Chattagram",
    district: "Lakshmipur",
    thana: "Lakshmipur Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "MR Electric",
      lat: 22.707371,
      lng: 91.108838,
      address: "Ramgati Road Jhumor Laxmipur",
      contactNumber: "01831-959490",
      contactPerson: "Md.Riaz uddin"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Laxmipur Sales Center",
      lat: 22.945100,
      lng: 90.826211,
      address: "Dhaka Raipur Road Balika Biddyan Niketan Laxmipur sadar",
      contactNumber: "01709-816801",
      contactPerson: "Md.Rasel Mia"
    }
  },
  {
    id: 61,
    division: "Chattagram",
    district: "Lakshmipur",
    thana: "Kamalnagar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "MR Electric",
      lat: 22.707371,
      lng: 91.108838,
      address: "Ramgati Road Jhumor Laxmipur",
      contactNumber: "01831-959490",
      contactPerson: "Md.Riaz uddin"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Laxmipur Sales Center",
      lat: 22.945100,
      lng: 90.826211,
      address: "Dhaka Raipur Road Balika Biddyan Niketan Laxmipur sadar",
      contactNumber: "01709-816801",
      contactPerson: "Md.Rasel Mia"
    }
  },
  {
    id: 62,
    division: "Chattagram",
    district: "Lakshmipur",
    thana: "Raipur",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/s Bhuiyan Electric",
      lat: 23.038537,
      lng: 90.778822,
      address: "Raipur Bazar,Laxmipur",
      contactNumber: "01705-022326",
      contactPerson: "Md.Faruk"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Laxmipur Sales Center",
      lat: 22.945100,
      lng: 90.826211,
      address: "Dhaka Raipur Road Balika Biddyan Niketan Laxmipur sadar",
      contactNumber: "01709-816801",
      contactPerson: "Md.Rasel Mia"
    }
  },
  {
    id: 63,
    division: "Chattagram",
    district: "Lakshmipur",
    thana: "Ramgati",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Busundhara Electric",
      lat: 22.653023,
      lng: 90.915205,
      address: "Alexendar Bazar Moktijodda complex",
      contactNumber: "01717-272656",
      contactPerson: "Md.Afsar Uddin"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Laxmipur Sales Center",
      lat: 22.945100,
      lng: 90.826211,
      address: "Dhaka Raipur Road Balika Biddyan Niketan Laxmipur sadar",
      contactNumber: "01709-816801",
      contactPerson: "Md.Rasel Mia"
    }
  },
  {
    id: 64,
    division: "Chattagram",
    district: "Lakshmipur",
    thana: "Ramganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Abdullha Enterprics",
      lat: 23.057424,
      lng: 91.082133,
      address: "Powro market road Chatkhil Bazar",
      contactNumber: "01880-080088",
      contactPerson: "Md.Nur Hossain Khan"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Chowmuhuni Sales Center",
      lat: 22.946140,
      lng: 91.130743,
      address: "Feni Road Purbo Bazar Chowmuhuni",
      contactNumber: "01709-816707",
      contactPerson: "Md.Nuruzzamn Shahin"
    }
  },
  // Chattogram District
  {
    id: 65,
    division: "Chattagram",
    district: "Chattogram",
    thana: "Rangunia",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Sajal Electric & Store",
      lat: 22.496464,
      lng: 92.220881,
      address: "Reowjerhat Electric Market",
      contactNumber: "01819931070",
      contactPerson: "Sajal Kumar DEY"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Chittagong Sales Center",
      lat: 22.340031,
      lng: 91.828368,
      address: "Kader Tower, Shop No # 28/128,Jubilee Road ,Chattogram.",
      contactNumber: "01729204629",
      contactPerson: "Abu Thiab"
    }
  },
  {
    id: 66,
    division: "Chattagram",
    district: "Chattogram",
    thana: "Sitakunda",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Rupsa Electric",
      lat: 22.619671,
      lng: 91.658188,
      address: "Sitakunda Collage Road,Sitakunda",
      contactNumber: "01824540853",
      contactPerson: "Altab Hossen Rana"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sitakunda Sales Center",
      lat: 22.619671,
      lng: 91.658188,
      address: "Kabir Plaza,opposite of sitakunda Thana , Sitakunda.",
      contactNumber: "01709643453",
      contactPerson: "Md. Giasuddin"
    }
  },
  {
    id: 67,
    division: "Chattagram",
    district: "Chattogram",
    thana: "Mirsharai",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Waziha Electric & Solar House",
      lat: 22.899138,
      lng: 91.534284,
      address: "Bariyar Hat Obda Road,",
      contactNumber: "01313078513",
      contactPerson: "Rana"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sitakunda Sales Center",
      lat: 22.619671,
      lng: 91.658188,
      address: "Kabir Plaza,opposite of sitakunda Thana , Sitakunda.",
      contactNumber: "01709643453",
      contactPerson: "Md. Giasuddin"
    }
  },
  {
    id: 68,
    division: "Chattagram",
    district: "Chattogram",
    thana: "Patiya",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Vai Vai Enterprise",
      lat: 22.168147,
      lng: 91.835548,
      address: "Anowara",
      contactNumber: "01857856620",
      contactPerson: "MD.AZIZ"
    },
    salesCenterName: null
  },
  {
    id: 69,
    division: "Chattagram",
    district: "Chattogram",
    thana: "Sandwip",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Mukta Hardware",
      lat: 22.507474,
      lng: 91.543475,
      address: "Guptachara Bazar, Sandwip.",
      contactNumber: "01689-164828",
      contactPerson: "Md. Saiful Islam"
    },
    salesCenterName: null
  },
  {
    id: 70,
    division: "Chattagram",
    district: "Chattogram",
    thana: "Banshkhali",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "AL Modina Senitary",
      lat: 22.080705,
      lng: 91.935633,
      address: "Banskhali",
      contactNumber: "01683979557",
      contactPerson: "Md.Yeasin"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Keranihat Sales Center",
      lat: 22.102702,
      lng: 92.075704,
      address: "Bandarban Route,Keranihat",
      contactNumber: "01709652937",
      contactPerson: "Rafiful Islam"
    }
  },
  {
    id: 71,
    division: "Chattagram",
    district: "Chattogram",
    thana: "Boalkhali",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Vai Vai Enterprise",
      lat: 22.168147,
      lng: 91.835548,
      address: "Anowara",
      contactNumber: "01857856620",
      contactPerson: "MD.AZIZ"
    },
    salesCenterName: null
  },
  {
    id: 72,
    division: "Chattagram",
    district: "Chattogram",
    thana: "Anwara",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Vai Vai Enterprise",
      lat: 22.168231,
      lng: 91.835345,
      address: "Maimona Ali Market,Chonnapara",
      contactNumber: "01857856620",
      contactPerson: "MD.AZIZ"
    },
    salesCenterName: null
  },
  {
    id: 73,
    division: "Chattagram",
    district: "Chattogram",
    thana: "Chandanaish",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Atif Elc & Hardware",
      lat: 22.104804,
      lng: 92.073381,
      address: "Keranihat",
      contactNumber: "01815811693",
      contactPerson: "Mahamudul Hoque"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 74,
    division: "Chattagram",
    district: "Chattogram",
    thana: "Satkania",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Atif Elc & Hardware",
      lat: 22.104804,
      lng: 92.073381,
      address: "Keranihat",
      contactNumber: "01815811693",
      contactPerson: "Mahamudul Hoque"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Keranihat Sales Center",
      lat: 21.102702,
      lng: 92.075704,
      address: "Bandarban Route,Keranihat",
      contactNumber: "01709652937",
      contactPerson: "Rafiqul Islam"
    }
  },
  {
    id: 75,
    division: "Chattagram",
    district: "Chattogram",
    thana: "Lohagara",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Atif Elc & Hardware",
      lat: 22.104804,
      lng: 92.073381,
      address: "Keranihat",
      contactNumber: "01815811693",
      contactPerson: "Mahamudul Hoque"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Keranihat Sales Center",
      lat: 22.102702,
      lng: 92.075704,
      address: "Bandarban Route,Keranihat",
      contactNumber: "01709652937",
      contactPerson: "Rafiqul Islam"
    }
  },
  {
    id: 76,
    division: "Chattagram",
    district: "Chattogram",
    thana: "Hathazari",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Muhammad Sofi",
      lat: 22.498477,
      lng: 91.807211,
      address: "Hathazari-Aman Bazar- Ctg",
      contactNumber: "01730008693",
      contactPerson: "Md.Baktiar Meah"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Hathazari Sales Center",
      lat: 22.497865,
      lng: 91.807028,
      address: "Helal Chowdhury Complex, Hathazari Bus Stand, Hathazari, Chottagram",
      contactNumber: "01709816721",
      contactPerson: "Md. Shihab Uddin"
    }
  },
  {
    id: 77,
    division: "Chattagram",
    district: "Chattogram",
    thana: "Fatikchhari",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Muhammadia Electric Sanitary & Hardware",
      lat: 22.596508,
      lng: 91.862231,
      address: "Chowdhury Market,Azadi Bazar,Dhormo Pur,Fatikchari,Chattogram",
      contactNumber: "01617772113",
      contactPerson: "Abu Mohammad Osman Gani"
    },
    salesCenterName: null
  },
  {
    id: 78,
    division: "Chattagram",
    district: "Chattogram",
    thana: "Raozan",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Al Macca Electric",
      lat: 22.535716,
      lng: 91.913218,
      address: "95 No(KO) Betbunia South,Betbunia 4511",
      contactNumber: "01813403618",
      contactPerson: "Md. Sumon"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Hathazari Sales Center",
      lat: 22.497865,
      lng: 91.807028,
      address: "Helal Chowdhury Complex, Hathazari Bus Stand, Hathazari, Chottagram",
      contactNumber: "01709816721",
      contactPerson: "Md. Shihab Uddin"
    }
  },
  {
    id: 79,
    division: "Chattagram",
    district: "Chattogram",
    thana: "Karnafuli",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Vai Vai Enterprise",
      lat: 22.168147,
      lng: 91.835548,
      address: "Anowara",
      contactNumber: "01857856620",
      contactPerson: "MD.AZIZ"
    },
    salesCenterName: null
  },
  // Coxsbazar District
  {
    id: 80,
    division: "Chattagram",
    district: "Coxsbazar",
    thana: "Coxsbazar Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Patiya Electric",
      lat: 21.442804,
      lng: 91.979429,
      address: "New Market,Bazargara,",
      contactNumber: "01846281985",
      contactPerson: "Gias Uddin Nayem"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Coxsbazar Sales Center",
      lat: 21.442459,
      lng: 91.986652,
      address: "Kalur Dukan,Coxsbazar",
      contactNumber: "01729204654",
      contactPerson: "MD.Younus"
    }
  },
  {
    id: 81,
    division: "Chattagram",
    district: "Coxsbazar",
    thana: "Chakaria",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Ma Elc Hardware.& Senitary",
      lat: 21.763021,
      lng: 92.076272,
      address: "Zidabazar.Chakaria",
      contactNumber: "01824744807",
      contactPerson: "Abdor Hamid"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Coxsbazar Sales Center",
      lat: 21.442459,
      lng: 91.986652,
      address: "Kalur Dukan,Coxsbazar",
      contactNumber: "01729204654",
      contactPerson: "MD.Younus"
    }
  },
  {
    id: 82,
    division: "Chattagram",
    district: "Coxsbazar",
    thana: "Kutubdia",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Coxsbazar Sales Center",
      lat: 21.442459,
      lng: 91.986652,
      address: "Kalur Dukan,Coxsbazar",
      contactNumber: "01729204654",
      contactPerson: "MD.Younus"
    }
  },
  {
    id: 83,
    division: "Chattagram",
    district: "Coxsbazar",
    thana: "Ukhiya",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Jaker Electric",
      lat: 22.867977,
      lng: 92.296480,
      address: "Teknaf",
      contactNumber: "01829777901",
      contactPerson: "Ramzan Ali"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Teknaf Sales Center",
      lat: 20.868216,
      lng: 92.297590,
      address: "Teknaf Sadar",
      contactNumber: "01729204654",
      contactPerson: "MD.Younus"
    }
  },
  {
    id: 84,
    division: "Chattagram",
    district: "Coxsbazar",
    thana: "Moheshkhali",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Ittadi Electric",
      lat: 21.519294,
      lng: 91.969222,
      address: "Gorakghata Bazaar,Moheshkhali",
      contactNumber: "01617747519",
      contactPerson: "Kamal Uddin"
    },
    salesCenterName: null
  },
  {
    id: 85,
    division: "Chattagram",
    district: "Coxsbazar",
    thana: "Pekua",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Al Mokkha Electronics",
      lat: 21.833845,
      lng: 91.958339,
      address: "Pekua",
      contactNumber: "01821063081",
      contactPerson: "Atik Ullah"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Coxsbazar Sales Center",
      lat: 21.442459,
      lng: 91.986652,
      address: "Kalur Dukan,Coxsbazar",
      contactNumber: "01729204654",
      contactPerson: "MD.Younus"
    }
  },
  {
    id: 86,
    division: "Chattagram",
    district: "Coxsbazar",
    thana: "Ramu",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Patiya Electric",
      lat: 21.442804,
      lng: 91.979429,
      address: "New Market,Bazargara,",
      contactNumber: "",
      contactPerson: "Gias Uddin Nayem"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Coxsbazar Sales Center",
      lat: 21.442459,
      lng: 91.986652,
      address: "Kalur Dukan,Coxsbazar",
      contactNumber: "01729204654",
      contactPerson: "MD.Younus"
    }
  },
  {
    id: 87,
    division: "Chattagram",
    district: "Coxsbazar",
    thana: "Teknaf",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Jaker Electric",
      lat: 22.867977,
      lng: 92.296480,
      address: "Teknaf",
      contactNumber: "01829777901",
      contactPerson: "Ramzan Ali"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Teknaf Sales Center",
      lat: 20.868216,
      lng: 92.297590,
      address: "Teknaf Sadar",
      contactNumber: "01729204654",
      contactPerson: "MD.Younus"
    }
  },
  // Khagrachhari District
  {
    id: 88,
    division: "Chattagram",
    district: "Khagrachhari",
    thana: "Khagrachhari Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Turja Traders",
      lat: 23.104312,
      lng: 91.982563,
      address: "Kader Rode, Khagrachori, Khagrachri Sodor",
      contactNumber: "01828475526",
      contactPerson: "Tito Kumer Day"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Hathazari Sales Center",
      lat: 22.497865,
      lng: 91.807028,
      address: "Helal Chowdhury Complex, Hathazari Bus Stand, Hathazari, Chottagram",
      contactNumber: "01709816721",
      contactPerson: "Md. Shihab Uddin"
    }
  },
  {
    id: 89,
    division: "Chattagram",
    district: "Khagrachhari",
    thana: "Dighinala",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Turja Traders",
      lat: 23.104312,
      lng: 91.982563,
      address: "Kader Rode, Khagrachori, Khagrachri Sodor",
      contactNumber: "01828475526",
      contactPerson: "Tito Kumer Day"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Hathazari Sales Center",
      lat: 22.497865,
      lng: 91.807028,
      address: "Helal Chowdhury Complex, Hathazari Bus Stand, Hathazari, Chottagram",
      contactNumber: "01709816721",
      contactPerson: "Md. Shihab Uddin"
    }
  },
  {
    id: 90,
    division: "Chattagram",
    district: "Khagrachhari",
    thana: "Panchari",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Turja Traders",
      lat: 23.104312,
      lng: 91.982563,
      address: "Kader Rode, Khagrachori, Khagrachri Sodor",
      contactNumber: "01828475526",
      contactPerson: "Tito Kumer Day"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Hathazari Sales Center",
      lat: 22.497865,
      lng: 91.807028,
      address: "Helal Chowdhury Complex, Hathazari Bus Stand, Hathazari, Chottagram",
      contactNumber: "01709816721",
      contactPerson: "Md. Shihab Uddin"
    }
  },
  {
    id: 91,
    division: "Chattagram",
    district: "Khagrachhari",
    thana: "Laxmichhari",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Turja Traders",
      lat: 23.104312,
      lng: 91.982563,
      address: "Kader Rode, Khagrachori, Khagrachri Sodor",
      contactNumber: "01828475526",
      contactPerson: "Tito Kumer Day"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Hathazari Sales Center",
      lat: 22.497865,
      lng: 91.807028,
      address: "Helal Chowdhury Complex, Hathazari Bus Stand, Hathazari, Chottagram",
      contactNumber: "01709816721",
      contactPerson: "Md. Shihab Uddin"
    }
  },
  {
    id: 92,
    division: "Chattagram",
    district: "Khagrachhari",
    thana: "Mohalchari",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Turja Traders",
      lat: 23.104312,
      lng: 91.982563,
      address: "Kader Rode, Khagrachori, Khagrachri Sodor",
      contactNumber: "01828475526",
      contactPerson: "Tito Kumer Day"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Hathazari Sales Center",
      lat: 22.497865,
      lng: 91.807028,
      address: "Helal Chowdhury Complex, Hathazari Bus Stand, Hathazari, Chottagram",
      contactNumber: "01709816721",
      contactPerson: "Md. Shihab Uddin"
    }
  },
  {
    id: 93,
    division: "Chattagram",
    district: "Khagrachhari",
    thana: "Manikchari",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Turja Traders",
      lat: 23.104312,
      lng: 91.982563,
      address: "Kader Rode, Khagrachori, Khagrachri Sodor",
      contactNumber: "01828475526",
      contactPerson: "Tito Kumer Day"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Hathazari Sales Center",
      lat: 22.497865,
      lng: 91.807028,
      address: "Helal Chowdhury Complex, Hathazari Bus Stand, Hathazari, Chottagram",
      contactNumber: "01709816721",
      contactPerson: "Md. Shihab Uddin"
    }
  },
  {
    id: 94,
    division: "Chattagram",
    district: "Khagrachhari",
    thana: "Ramgarh",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Turja Traders",
      lat: 23.104312,
      lng: 91.982563,
      address: "Kader Rode, Khagrachori, Khagrachri Sodor",
      contactNumber: "01828475526",
      contactPerson: "Tito Kumer Day"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Hathazari Sales Center",
      lat: 22.497865,
      lng: 91.807028,
      address: "Helal Chowdhury Complex, Hathazari Bus Stand, Hathazari, Chottagram",
      contactNumber: "01709816721",
      contactPerson: "Md. Shihab Uddin"
    }
  },
  {
    id: 95,
    division: "Chattagram",
    district: "Khagrachhari",
    thana: "Matiranga",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Turja Traders",
      lat: 23.104312,
      lng: 91.982563,
      address: "Kader Rode, Khagrachori, Khagrachri Sodor",
      contactNumber: "01828475526",
      contactPerson: "Tito Kumer Day"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Hathazari Sales Center",
      lat: 22.497865,
      lng: 91.807028,
      address: "Helal Chowdhury Complex, Hathazari Bus Stand, Hathazari, Chottagram",
      contactNumber: "01709816721",
      contactPerson: "Md. Shihab Uddin"
    }
  },
  {
    id: 96,
    division: "Chattagram",
    district: "Khagrachhari",
    thana: "Guimara",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Turja Traders",
      lat: 23.104312,
      lng: 91.982563,
      address: "Kader Rode, Khagrachori, Khagrachri Sodor",
      contactNumber: "01828475526",
      contactPerson: "Tito Kumer Day"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Hathazari Sales Center",
      lat: 22.497865,
      lng: 91.807028,
      address: "Helal Chowdhury Complex, Hathazari Bus Stand, Hathazari, Chottagram",
      contactNumber: "01709816721",
      contactPerson: "Md. Shihab Uddin"
    }
  },
  // Bandarban District
  {
    id: 97,
    division: "Chattagram",
    district: "Bandarban",
    thana: "Bandarban Sadar",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "The Bandarban Electric",
      lat: 22.191856,
      lng: 92.213924,
      address: "Niyom Tower, Central mosque,Bandarban Sadar",
      contactNumber: "01816220924",
      contactPerson: "Kamrul Hasan"
    },
    salesCenterName: null
  },
  {
    id: 98,
    division: "Chattagram",
    district: "Bandarban",
    thana: "Alikadam",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S ma Elc Hardware.& Senitary",
      lat: 21.763021,
      lng: 92.076272,
      address: "Zidabazar.Chakaria",
      contactNumber: "01824744807",
      contactPerson: "Abdor Hamid"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Coxsbazar Sales Center",
      lat: 21.442459,
      lng: 91.986652,
      address: "Kalur Dukan,Coxsbazar",
      contactNumber: "01729204654",
      contactPerson: "MD.Younus"
    }
  },
  {
    id: 99,
    division: "Chattagram",
    district: "Bandarban",
    thana: "Naikhongchhari",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Eidgaw Elc",
      lat: 21.555589,
      lng: 92.065424,
      address: "Eidghaw Bazar",
      contactNumber: "01632800824",
      contactPerson: "Saddam Hossain"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Coxsbazar Sales Center",
      lat: 21.442459,
      lng: 91.986652,
      address: "Kalur Dukan,Coxsbazar",
      contactNumber: "01729204654",
      contactPerson: "MD.Younus"
    }
  },
  {
    id: 100,
    division: "Chattagram",
    district: "Bandarban",
    thana: "Rowangchhari",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "The Bandarban Electric",
      lat: 22.191856,
      lng: 92.213924,
      address: "Niyom Tower, Central mosque,Bandarban Sadar",
      contactNumber: "01816220924",
      contactPerson: "Kamrul Hasan"
    },
    salesCenterName: null
  },
  {
    id: 101,
    division: "Chattagram",
    district: "Bandarban",
    thana: "Lama",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "The Bandarban Electric",
      lat: 22.191856,
      lng: 92.213924,
      address: "Niyom Tower, Central mosque,Bandarban Sadar",
      contactNumber: "01816220924",
      contactPerson: "Kamrul Hasan"
    },
    salesCenterName: null
  },
  {
    id: 102,
    division: "Chattagram",
    district: "Bandarban",
    thana: "Ruma",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "The Bandarban Electric",
      lat: 22.191856,
      lng: 92.213924,
      address: "Niyom Tower, Central mosque,Bandarban Sadar",
      contactNumber: "01816220924",
      contactPerson: "Kamrul Hasan"
    },
    salesCenterName: null
  },
  {
    id: 103,
    division: "Chattagram",
    district: "Bandarban",
    thana: "Thanchi",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "The Bandarban Electric",
      lat: 22.191856,
      lng: 92.213924,
      address: "Niyom Tower, Central mosque,Bandarban Sadar",
      contactNumber: "01816220924",
      contactPerson: "Kamrul Hasan"
    },
    salesCenterName: null
  },
  // Rajshahi Division (ID 104-170) ও Khulna Division (ID 171-229) - সব ডেটা
  {
    id: 104,
    division: "Rajshahi",
    district: "Sirajganj",
    thana: "Belkuchi",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Fahad Cottage Industries electric sanitary",
      lat: 24.224178,
      lng: 89.667968,
      address: "Khukni bank more Enayet pur Siraj gonj",
      contactNumber: "01322-878203",
      contactPerson: "Md Mahedy Hasan Talukder"
    },
    salesCenterName: null
  },
  {
    id: 105,
    division: "Rajshahi",
    district: "Sirajganj",
    thana: "Chauhali",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Israt Elecreic House",
      lat: 24.259630,
      lng: 89.918545,
      address: "Bibekanandho School Market,Bottola,Tangail",
      contactNumber: "01725-006175",
      contactPerson: "Md Sirajul Islam"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 106,
    division: "Rajshahi",
    district: "Sirajganj",
    thana: "Kamarkhand",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Fahad Cottage Industries electric sanitary",
      lat: 24.224178,
      lng: 89.667968,
      address: "Khukni bank more Enayet pur Siraj gonj",
      contactNumber: "01322-878203",
      contactPerson: "Md Mahedy Hasan Talukder"
    },
    salesCenterName: null
  },
  {
    id: 107,
    division: "Rajshahi",
    district: "Sirajganj",
    thana: "Kazipur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Sayem Electric",
      lat: 23.794078,
      lng: 90.405578,
      address: "Sirajganj Sadar",
      contactNumber: "01322-878268",
      contactPerson: "Md. Imrul Hasan"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 108,
    division: "Rajshahi",
    district: "Sirajganj",
    thana: "Raigonj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Sayem Electric",
      lat: 23.794078,
      lng: 90.405579,
      address: "Sirajganj Sadar",
      contactNumber: "01322-878269",
      contactPerson: "Md. Imrul Hasan"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 109,
    division: "Rajshahi",
    district: "Sirajganj",
    thana: "Shahjadpur",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Ifza Electronics",
      lat: 24.310863,
      lng: 89.565068,
      address: "Holding No 807,Semolipara, Ullpara,",
      contactNumber: "01322-878132",
      contactPerson: "Md Rashidul islam"
    },
    salesCenterName: null
  },
  {
    id: 110,
    division: "Rajshahi",
    district: "Sirajganj",
    thana: "Sirajganj Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Sayem Electric",
      lat: 23.794078,
      lng: 90.405579,
      address: "Sirajganj Sadar",
      contactNumber: "01322-878269",
      contactPerson: "Md. Imrul Hasan"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sirajganj Sales Center",
      lat: 23.794078,
      lng: 90.405579,
      address: "Sirajganj Sadar",
      contactNumber: "01709-816752",
      contactPerson: "Md. Asraful Islam"
    }
  },
  {
    id: 111,
    division: "Rajshahi",
    district: "Sirajganj",
    thana: "Tarash",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Sayem Electric",
      lat: 23.794078,
      lng: 90.405579,
      address: "Sirajganj Sadar",
      contactNumber: "01322-878269",
      contactPerson: "Md. Imrul Hasan"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 112,
    division: "Rajshahi",
    district: "Sirajganj",
    thana: "Ullapara",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Ifza Electronics",
      lat: 24.310863,
      lng: 89.565068,
      address: "Holding No 807,Semolipara, Ullpara,",
      contactNumber: "01322-878132",
      contactPerson: "Md Rashidul islam"
    },
    salesCenterName: null
  },

  // Pabna District (113-121)
  {
    id: 113,
    division: "Rajshahi",
    district: "Pabna",
    thana: "Sujanagar",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Masud Electric",
      lat: 23.940351,
      lng: 89.408213,
      address: "City market Sujanagar bazer.",
      contactNumber: "01324432112",
      contactPerson: "Naimur Rahman"
    },
    salesCenterName: null
  },
  {
    id: 114,
    division: "Rajshahi",
    district: "Pabna",
    thana: "Ishurdi",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Electro Services Inc",
      lat: 24.119717,
      lng: 89.070922,
      address: "Sher Shah road, Ishwardi",
      contactNumber: "01322878267",
      contactPerson: "Md.Raton Ali"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Ishwardi Sales Center",
      lat: 24.119717,
      lng: 89.070922,
      address: "Modho Ahronkula,Pabna Road,Ishwardi",
      contactNumber: "01729204732",
      contactPerson: "Helal Al Mahmud"
    }
  },
  {
    id: 115,
    division: "Rajshahi",
    district: "Pabna",
    thana: "Bhangura",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Maa Electronics",
      lat: 24.175336,
      lng: 89.412293,
      address: "Berhawliya Bazar, Faridpur, Pabna",
      contactNumber: "01322878149",
      contactPerson: "MD Ashraful Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Pabna Sales Center",
      lat: 24.008552,
      lng: 89.237899,
      address: "Kaheyaghat Road,Pabna",
      contactNumber: "01729204732",
      contactPerson: "Helal Al Mahmud"
    }
  },
  {
    id: 116,
    division: "Rajshahi",
    district: "Pabna",
    thana: "Pabna Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Sen Electric",
      lat: 24.004356,
      lng: 89.238677,
      address: "Somobai market,borobazer road,Pabna",
      contactNumber: "01322878268",
      contactPerson: "Md Monnaf Ali (Munna)"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Pabna Sales Center",
      lat: 24.008552,
      lng: 89.237899,
      address: "Kaheyaghat Road,Pabna",
      contactNumber: "01729204732",
      contactPerson: "Helal Al Mahmud"
    }
  },
  {
    id: 117,
    division: "Rajshahi",
    district: "Pabna",
    thana: "Bera",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Seba Electric & Lighting",
      lat: 23.960186,
      lng: 89.605244,
      address: "Tanzim plaza,Khasinathpur Bazer, pabna",
      contactNumber: "01322878143",
      contactPerson: "Asmanur Rahman"
    },
    salesCenterName: null
  },
  {
    id: 118,
    division: "Rajshahi",
    district: "Pabna",
    thana: "Atghoria",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Sen Electric",
      lat: 24.004356,
      lng: 89.238677,
      address: "Somobai market,borobazer road,Pabna",
      contactNumber: "01322878268",
      contactPerson: "Md Monnaf Ali (Munna)"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Pabna Sales Center",
      lat: 24.008552,
      lng: 89.237899,
      address: "Kaheyaghat Road,Pabna",
      contactNumber: "01729204732",
      contactPerson: "Helal Al Mahmud"
    }
  },
  {
    id: 119,
    division: "Rajshahi",
    district: "Pabna",
    thana: "Chatmohar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Maa Electronics",
      lat: 24.175336,
      lng: 89.412293,
      address: "Berhawliya Bazar, Faridpur, Pabna",
      contactNumber: "01322878149",
      contactPerson: "MD Ashraful Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Pabna Sales Center",
      lat: 24.008552,
      lng: 89.237899,
      address: "Kaheyaghat Road,Pabna",
      contactNumber: "01729204732",
      contactPerson: "Helal Al Mahmud"
    }
  },
  {
    id: 120,
    division: "Rajshahi",
    district: "Pabna",
    thana: "Santhia",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Seba Electric & Lighting",
      lat: 23.960186,
      lng: 89.605244,
      address: "Tanzim plaza,Khasinathpur Bazer, pabna",
      contactNumber: "01322878143",
      contactPerson: "Asmanur Rahman"
    },
    salesCenterName: null
  },
  {
    id: 121,
    division: "Rajshahi",
    district: "Pabna",
    thana: "Faridpur",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "B L Electronics",
      lat: 24.160515,
      lng: 89.444905,
      address: "Bonarinagar Bazar, kheyaghat Road, Faridpur, pabna",
      contactNumber: "01324432113",
      contactPerson: "Md.Munsur Ali"
    },
    salesCenterName: null
  },

  // Bogura District (122-133)
  {
    id: 122,
    division: "Rajshahi",
    district: "Bogura",
    thana: "Kahaloo",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Sadik Hasan Electric Shop",
      lat: 24.878252,
      lng: 89.177102,
      address: "Mou Plaza Market , Dupchachia , Bogura",
      contactNumber: "01326911290",
      contactPerson: "Md. Sahin Ali Akondo"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 123,
    division: "Rajshahi",
    district: "Bogura",
    thana: "Bogra Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Sadik Hasan Electric Shop",
      lat: 24.878252,
      lng: 89.177102,
      address: "Mou Plaza Market , Dupchachia , Bogura",
      contactNumber: "01326911290",
      contactPerson: "Md. Sahin Ali Akondo"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 124,
    division: "Rajshahi",
    district: "Bogura",
    thana: "Shariakandi",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "New Pappu Lighting",
      lat: 24.848813,
      lng: 89.373358,
      address: "Bujrog Baria, Purbopara, Bogura Sador, Bogura.",
      contactNumber: "01729313473",
      contactPerson: "Md Emran Hossain Pappu"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Bogura Sales Center",
      lat: 24.846900,
      lng: 89.373722,
      address: "Bogura Sadar",
      contactNumber: "01709-816725",
      contactPerson: "Md. Kaimul Hasan"
    }
  },
  {
    id: 125,
    division: "Rajshahi",
    district: "Bogura",
    thana: "Shajahanpur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Ma Electric & Electronics",
      lat: 25.012994,
      lng: 89.370645,
      address: "Sonatala",
      contactNumber: "01322-878136",
      contactPerson: "Md. Sadikul Islam"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 126,
    division: "Rajshahi",
    district: "Bogura",
    thana: "Dupchanchia",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "New Pappu Lighting",
      lat: 24.772882,
      lng: 89.396423,
      address: "Bujrog Baria, Purbopara, Bogura Sador, Bogura.",
      contactNumber: "01729313473",
      contactPerson: "Md Emran Hossain Pappu"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 127,
    division: "Rajshahi",
    district: "Bogura",
    thana: "Adamdighi",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Sadik Hasan Electric Shop",
      lat: 24.878252,
      lng: 89.177102,
      address: "Mou Plaza Market , Dupchachia , Bogura",
      contactNumber: "01326911290",
      contactPerson: "Md. Sahin Ali Akondo"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 128,
    division: "Rajshahi",
    district: "Bogura",
    thana: "Nondigram",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Sadik Hasan Electric Shop",
      lat: 24.878252,
      lng: 89.177102,
      address: "Mou Plaza Market , Dupchachia , Bogura",
      contactNumber: "01326911290",
      contactPerson: "Md. Sahin Ali Akondo"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 129,
    division: "Rajshahi",
    district: "Bogura",
    thana: "Sonatala",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Sadik Hasan Electric Shop",
      lat: 24.772882,
      lng: 89.396423,
      address: "Mou Plaza Market , Dupchachia , Bogura",
      contactNumber: "01326911290",
      contactPerson: "Md. Sahin Ali Akondo"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 130,
    division: "Rajshahi",
    district: "Bogura",
    thana: "Dhunot",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Ma Electric & Electronics",
      lat: 25.012994,
      lng: 89.370645,
      address: "Sonatala",
      contactNumber: "01322-878136",
      contactPerson: "Md. Sadikul Islam"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 131,
    division: "Rajshahi",
    district: "Bogura",
    thana: "Gabtali",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Ma Electric & Electronics",
      lat: 24.670788,
      lng: 89.417128,
      address: "Sonatola Bazar, Bogura",
      contactNumber: "01711192069",
      contactPerson: "MD.RAZU MIA"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 132,
    division: "Rajshahi",
    district: "Bogura",
    thana: "Sherpur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Ma Electric & Electronics",
      lat: 25.012994,
      lng: 89.370645,
      address: "Sonatala",
      contactNumber: "01322-878136",
      contactPerson: "Md. Sadikul Islam"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 133,
    division: "Rajshahi",
    district: "Bogura",
    thana: "Shibganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "New Pappu Lighting",
      lat: 24.670788,
      lng: 89.417128,
      address: "Bujrog Baria, Purbopara, Bogura Sador, Bogura.",
      contactNumber: "01729313473",
      contactPerson: "Md Emran Hossain Pappu"
    },
    fscName: null,
    salesCenterName: null
  },

  // Rajshahi District (134-142)
  {
    id: 134,
    division: "Rajshahi",
    district: "Rajshahi",
    thana: "Paba",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Ma Electric & Electronics",
      lat: 25.012994,
      lng: 89.370645,
      address: "Sonatala",
      contactNumber: "01322-878136",
      contactPerson: "Md. Sadikul Islam"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 135,
    division: "Rajshahi",
    district: "Rajshahi",
    thana: "Durgapur",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Vai bon store",
      lat: 24.119917,
      lng: 89.070922,
      address: "Counsil bazar,Puthia,Rajshahi",
      contactNumber: "01322-878255",
      contactPerson: "Md Bokul Ahmed"
    },
    salesCenterName: null
  },
  {
    id: 136,
    division: "Rajshahi",
    district: "Rajshahi",
    thana: "Mohonpur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Sagor Electric",
      lat: 24.582796,
      lng: 88.821866,
      address: "Latif Market,Bhabaniganj,Bagmara",
      contactNumber: "01324-432127",
      contactPerson: "Md Sujon Ali"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 137,
    division: "Rajshahi",
    district: "Rajshahi",
    thana: "Charghat",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Vai bon store",
      lat: 24.119917,
      lng: 89.070922,
      address: "Counsil bazar,Puthia,Rajshahi",
      contactNumber: "01322-878255",
      contactPerson: "Md Bokul Ahmed"
    },
    salesCenterName: null
  },
  {
    id: 138,
    division: "Rajshahi",
    district: "Rajshahi",
    thana: "Puthia",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Vai bon store",
      lat: 24.119917,
      lng: 89.070922,
      address: "Counsil bazar,Puthia,Rajshahi",
      contactNumber: "01322-878255",
      contactPerson: "Md Bokul Ahmed"
    },
    salesCenterName: null
  },
  {
    id: 139,
    division: "Rajshahi",
    district: "Rajshahi",
    thana: "Bagha",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Vai bon store",
      lat: 24.119917,
      lng: 89.070922,
      address: "Counsil bazar,Puthia,Rajshahi",
      contactNumber: "01322-878255",
      contactPerson: "Md Bokul Ahmed"
    },
    salesCenterName: null
  },
  {
    id: 140,
    division: "Rajshahi",
    district: "Rajshahi",
    thana: "Godagari",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Eshopraj",
      lat: 24.383259,
      lng: 88.604989,
      address: "Sopura Bot tola,shalbagan,Rajshahi",
      contactNumber: "01726-989532",
      contactPerson: "Md Anarul Islam"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 141,
    division: "Rajshahi",
    district: "Rajshahi",
    thana: "Tanore",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Eshopraj",
      lat: 24.383259,
      lng: 88.604990,
      address: "Sopura Bot tola,shalbagan,Rajshahi",
      contactNumber: "01726-989532",
      contactPerson: "Md Anarul Islam"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 142,
    division: "Rajshahi",
    district: "Rajshahi",
    thana: "Bagmara",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Sagor Electric",
      lat: 24.582796,
      lng: 88.821866,
      address: "Latif Market,Bhabaniganj,Bagmara",
      contactNumber: "01324-432127",
      contactPerson: "Md Sujon Ali"
    },
    fscName: null,
    salesCenterName: null
  },

  // Natore District (143-149)
  {
    id: 143,
    division: "Rajshahi",
    district: "Natore",
    thana: "Natore Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Bismillah Electric House",
      lat: 24.410694,
      lng: 89.008025,
      address: "Horishpur bypass,Natore",
      contactNumber: "01322-878156",
      contactPerson: "Md Selim Reza"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Natore Sales Center",
      lat: 24.411733,
      lng: 89.002573,
      address: "Chakrampur,Natore",
      contactNumber: "01709-652925",
      contactPerson: "Md Nahidul Islam"
    }
  },
  {
    id: 144,
    division: "Rajshahi",
    district: "Natore",
    thana: "Singra",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Bismillah Electric House",
      lat: 24.410694,
      lng: 89.008025,
      address: "Horishpur bypass,Natore",
      contactNumber: "01322-878156",
      contactPerson: "Md Selim Reza"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 145,
    division: "Rajshahi",
    district: "Natore",
    thana: "Baraigram",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Bismillah Electric House",
      lat: 24.410694,
      lng: 89.008025,
      address: "Horishpur bypass,Natore",
      contactNumber: "01322-878156",
      contactPerson: "Md Selim Reza"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 146,
    division: "Rajshahi",
    district: "Natore",
    thana: "Bagatipara",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Bismillah Electric House",
      lat: 24.410694,
      lng: 89.008025,
      address: "Horishpur bypass,Natore",
      contactNumber: "01322-878156",
      contactPerson: "Md Selim Reza"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 147,
    division: "Rajshahi",
    district: "Natore",
    thana: "Lalpur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Electro Services Inc",
      lat: 24.119717,
      lng: 89.070922,
      address: "Sher Shah road, Ishwardi",
      contactNumber: "01322878267",
      contactPerson: "Md.Raton Ali"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 148,
    division: "Rajshahi",
    district: "Natore",
    thana: "Gurudaspur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Bismillah Electric House",
      lat: 24.410694,
      lng: 89.008025,
      address: "Horishpur bypass,Natore",
      contactNumber: "01322-878156",
      contactPerson: "Md Selim Reza"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 149,
    division: "Rajshahi",
    district: "Natore",
    thana: "Naldanga",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Bismillah Electric House",
      lat: 24.410694,
      lng: 89.008025,
      address: "Horishpur bypass,Natore",
      contactNumber: "01322-878156",
      contactPerson: "Md Selim Reza"
    },
    fscName: null,
    salesCenterName: null
  },

  // Joypurhat District (150-154)
  {
    id: 150,
    division: "Rajshahi",
    district: "Joypurhat",
    thana: "Akkelpur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Sumy Electric",
      lat: 25.105094,
      lng: 89.028867,
      address: "Joypurhat Sadar",
      contactNumber: "01322-878116",
      contactPerson: "Md.Sagor Ahmed"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 151,
    division: "Rajshahi",
    district: "Joypurhat",
    thana: "Kalai",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Sumy Electric",
      lat: 25.105094,
      lng: 89.028867,
      address: "Joypurhat Sadar",
      contactNumber: "01322-878117",
      contactPerson: "Md.Sagor Ahmed"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 152,
    division: "Rajshahi",
    district: "Joypurhat",
    thana: "Khetlal",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Sumy Electric",
      lat: 25.105094,
      lng: 89.028867,
      address: "Joypurhat Sadar",
      contactNumber: "01322-878118",
      contactPerson: "Md.Sagor Ahmed"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 153,
    division: "Rajshahi",
    district: "Joypurhat",
    thana: "Panchbibi",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Sumy Electric",
      lat: 25.105094,
      lng: 89.028867,
      address: "Joypurhat Sadar",
      contactNumber: "01322-878119",
      contactPerson: "Md.Sagor Ahmed"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 154,
    division: "Rajshahi",
    district: "Joypurhat",
    thana: "Joypurhat Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Sumy Electric",
      lat: 25.105094,
      lng: 89.028867,
      address: "Joypurhat Sadar",
      contactNumber: "01322-878120",
      contactPerson: "Md.Sagor Ahmed"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Joypurhat Sales Center",
      lat: 25.105094,
      lng: 89.028867,
      address: "Joypurhat Sadar",
      contactNumber: "01709-634206",
      contactPerson: "Md. Ataur Rahman"
    }
  },

  // Chapainawabganj District (155-159)
  {
    id: 155,
    division: "Rajshahi",
    district: "Chapainawabganj",
    thana: "Chapainawabganj Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Kayum watch & brothers",
      lat: 24.601530,
      lng: 88.273854,
      address: "Hujrapur Chapainawabganj",
      contactNumber: "01322-878271",
      contactPerson: "Md Jahangir Alam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Chapainawabganj Sales Center",
      lat: 24.601273,
      lng: 88.277613,
      address: "Hujrapur Chapainawabganj",
      contactNumber: "01729-204674",
      contactPerson: "Md Iftekhar Hossen"
    }
  },
  {
    id: 156,
    division: "Rajshahi",
    district: "Chapainawabganj",
    thana: "Gomostapur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "SK Watch",
      lat: 24.938503,
      lng: 88.222688,
      address: "Medical Mor,Bholahat",
      contactNumber: "01322-878270",
      contactPerson: "Md Abdul Kadir"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 157,
    division: "Rajshahi",
    district: "Chapainawabganj",
    thana: "Nachol",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "SK Watch",
      lat: 24.938503,
      lng: 88.222688,
      address: "Medical Mor,Bholahat",
      contactNumber: "01322-878270",
      contactPerson: "Md Abdul Kadir"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 158,
    division: "Rajshahi",
    district: "Chapainawabganj",
    thana: "Bholahat",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "SK Watch",
      lat: 24.938503,
      lng: 88.222688,
      address: "Medical Mor,Bholahat",
      contactNumber: "01322-878270",
      contactPerson: "Md Abdul Kadir"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 159,
    division: "Rajshahi",
    district: "Chapainawabganj",
    thana: "Shibganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Kayum watch & brothers",
      lat: 24.601530,
      lng: 88.273854,
      address: "Hujrapur Chapainawabganj",
      contactNumber: "01322-878271",
      contactPerson: "Md Jahangir Alam"
    },
    fscName: null,
    salesCenterName: null
  },

  // Naogaon District (160-170)
  {
    id: 160,
    division: "Rajshahi",
    district: "Naogaon",
    thana: "Mohadevpur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Hafijur Electric House",
      lat: 25.055197,
      lng: 88.763329,
      address: "Thuknipara,Potnitola,Naogaon",
      contactNumber: "01322-878250",
      contactPerson: "Md Shohel Rana"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 161,
    division: "Rajshahi",
    district: "Naogaon",
    thana: "Badalgachi",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Hafijur Electric House",
      lat: 25.055197,
      lng: 88.763329,
      address: "Thuknipara,Potnitola,Naogaon",
      contactNumber: "01322-878250",
      contactPerson: "Md Shohel Rana"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 162,
    division: "Rajshahi",
    district: "Naogaon",
    thana: "Patnitala",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Hafijur Electric House",
      lat: 25.055197,
      lng: 88.763329,
      address: "Thuknipara,Potnitola,Naogaon",
      contactNumber: "01322-878250",
      contactPerson: "Md Shohel Rana"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 163,
    division: "Rajshahi",
    district: "Naogaon",
    thana: "Dhamoirhat",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Hafijur Electric House",
      lat: 25.055197,
      lng: 88.763329,
      address: "Thuknipara,Potnitola,Naogaon",
      contactNumber: "01322-878250",
      contactPerson: "Md Shohel Rana"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 164,
    division: "Rajshahi",
    district: "Naogaon",
    thana: "Niamatpur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "RK Electric",
      lat: 24.876618,
      lng: 88.718091,
      address: "Deluabari,Manda,Naogaon",
      contactNumber: "01322-878125",
      contactPerson: "Mithun Kumar Das"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 165,
    division: "Rajshahi",
    district: "Naogaon",
    thana: "Manda",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "RK Electric",
      lat: 24.876618,
      lng: 88.718091,
      address: "Deluabari,Manda,Naogaon",
      contactNumber: "01322-878125",
      contactPerson: "Mithun Kumar Das"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 166,
    division: "Rajshahi",
    district: "Naogaon",
    thana: "Atrai",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Total Mobile banking& educare",
      lat: 24.823773,
      lng: 88.937807,
      address: "Hospital Road,Noagaon",
      contactNumber: "01322-878251",
      contactPerson: "Md Bulbul Ahmed"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 167,
    division: "Rajshahi",
    district: "Naogaon",
    thana: "Raninagar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Total Mobile banking& educare",
      lat: 24.823773,
      lng: 88.937807,
      address: "Hospital Road,Noagaon",
      contactNumber: "01322-878251",
      contactPerson: "Md Bulbul Ahmed"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 168,
    division: "Rajshahi",
    district: "Naogaon",
    thana: "Naogaon Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Total Mobile banking& educare",
      lat: 24.823773,
      lng: 88.937807,
      address: "Hospital Road,Noagaon",
      contactNumber: "01322-878251",
      contactPerson: "Md Bulbul Ahmed"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Naogaon Sales Center",
      lat: 24.817148,
      lng: 88.939084,
      address: "Kazir Mor,Naogaon",
      contactNumber: "01709-816730",
      contactPerson: "Md Samiul Islam"
    }
  },
  {
    id: 169,
    division: "Rajshahi",
    district: "Naogaon",
    thana: "Porsha",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Hafijur Electric House",
      lat: 25.055197,
      lng: 88.763329,
      address: "Thuknipara,Potnitola,Naogaon",
      contactNumber: "01322-878250",
      contactPerson: "Md Shohel Rana"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 170,
    division: "Rajshahi",
    district: "Naogaon",
    thana: "Sapahar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Hafijur Electric House",
      lat: 25.055197,
      lng: 88.763329,
      address: "Thuknipara,Potnitola,Naogaon",
      contactNumber: "01322-878250",
      contactPerson: "Md Shohel Rana"
    },
    fscName: null,
    salesCenterName: null
  },

  // ============= KHULNA DIVISION =============
  // Jashore District (171-178)
  {
    id: 171,
    division: "Khulna",
    district: "Jashore",
    thana: "Manirampur",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Dada Bhai Enterprise",
      lat: 23.036726,
      lng: 89.145187,
      address: "Khadapara,Bazar,Rajgonj,Monirampur,Jashore",
      contactNumber: "01324-432106",
      contactPerson: "Mr.Shurav Kumar Kundu"
    },
    salesCenterName: null
  },
  {
    id: 172,
    division: "Khulna",
    district: "Jashore",
    thana: "Abhaynagar",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Jessore Sales Center",
      lat: 23.030754,
      lng: 89.398354,
      address: "Sheikh Electric ,Napara,Bazare,Abhynagor,Jashore",
      contactNumber: "01709-816762",
      contactPerson: "Shuvo Kumar"
    }
  },
  {
    id: 173,
    division: "Khulna",
    district: "Jashore",
    thana: "Bagherpara",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Jessore Sales Center",
      lat: 23.220063,
      lng: 89.348238,
      address: "Debnath Electric",
      contactNumber: "01708830325",
      contactPerson: "Sufal kumar kundu"
    }
  },
  {
    id: 174,
    division: "Khulna",
    district: "Jashore",
    thana: "Chougachha",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Baishakhi Network",
      lat: 23.264068,
      lng: 89.018795,
      address: "Mohishpur Road,Chowgasa bazar,Jashore",
      contactNumber: "01324432105",
      contactPerson: "Md.Raju Ahmed"
    },
    salesCenterName: null
  },
  {
    id: 175,
    division: "Khulna",
    district: "Jashore",
    thana: "Jhikargacha",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Jessore Sales Center",
      lat: 23.101551,
      lng: 89.100494,
      address: "Polli Electric & Workshop",
      contactNumber: "01709816717",
      contactPerson: "Md.Sojol Hossen"
    }
  },
  {
    id: 176,
    division: "Khulna",
    district: "Jashore",
    thana: "Keshabpur",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Dada Bhai Enterprise",
      lat: 22.907463,
      lng: 89.219517,
      address: "Khadapar,Rajgonjbazar,Monirampur,Jashore",
      contactNumber: "01324-432106",
      contactPerson: "Mr.Shurav Kumar Kundu"
    },
    salesCenterName: null
  },
  {
    id: 177,
    division: "Khulna",
    district: "Jashore",
    thana: "Jessore Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Azmire Enterprise",
      lat: 23.155550,
      lng: 89.227810,
      address: "Hujtala more,Bagchor,Jashore",
      contactNumber: "01322878120",
      contactPerson: "Md.Parvej"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Jessore Sales Center",
      lat: 23.164379,
      lng: 89.210607,
      address: "New Gazi Electric",
      contactNumber: "01708830325",
      contactPerson: "Sufal kumar kundu"
    }
  },
  {
    id: 178,
    division: "Khulna",
    district: "Jashore",
    thana: "Sharsha",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Jessore Sales Center",
      lat: 22.953122,
      lng: 88.988923,
      address: "Rupayan Enterprise",
      contactNumber: "01709-816762",
      contactPerson: "Shuvo Kumar"
    }
  },

  // Satkhira District (179-185)
  {
    id: 179,
    division: "Khulna",
    district: "Satkhira",
    thana: "Assasuni",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Satkhira Sales Center",
      lat: 22.547713,
      lng: 89.174922,
      address: "Price Cycle Hardware & Electric",
      contactNumber: "01709634198",
      contactPerson: "SK.Zillur Rahman"
    }
  },
  {
    id: 180,
    division: "Khulna",
    district: "Satkhira",
    thana: "Debhata",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Satkhira Sales Center",
      lat: 22.592021,
      lng: 89.000767,
      address: "Chaina Electric",
      contactNumber: "01700799618",
      contactPerson: "Md.Jamat Ali"
    }
  },
  {
    id: 181,
    division: "Khulna",
    district: "Satkhira",
    thana: "Kalaroa",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Satkhira Sales Center",
      lat: 22.857713,
      lng: 89.041422,
      address: "Rofiq Electric",
      contactNumber: "01709634198",
      contactPerson: "SK.Zillur Rahman"
    }
  },
  {
    id: 182,
    division: "Khulna",
    district: "Satkhira",
    thana: "Satkhira Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Rifat Traders,Kadomtala,Satkhira",
      lat: 22.739213,
      lng: 89.062891,
      address: "Kadomtala,Satkhira",
      contactNumber: "01322878232",
      contactPerson: "Md.Al Imran"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Satkhira Sales Center",
      lat: 22.712088,
      lng: 89.072391,
      address: "Mohammad shitghor & electric",
      contactNumber: "01709634198",
      contactPerson: "SK.Zillur Rahman"
    }
  },
  {
    id: 183,
    division: "Khulna",
    district: "Satkhira",
    thana: "Shyamnagar",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Satkhira Sales Center",
      lat: 22.335877,
      lng: 89.106469,
      address: "Garmen Solar",
      contactNumber: "01700799618",
      contactPerson: "Md. Jamat ali"
    }
  },
  {
    id: 184,
    division: "Khulna",
    district: "Satkhira",
    thana: "Tala",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Satkhira Sales Center",
      lat: 22.766238,
      lng: 89.166234,
      address: "Vai vai electric",
      contactNumber: "01709634198",
      contactPerson: "SK.Zillur Rahman"
    }
  },
  {
    id: 185,
    division: "Khulna",
    district: "Satkhira",
    thana: "Kaliganj",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Satkhira Sales Center",
      lat: 22.452438,
      lng: 89.035641,
      address: "Ronjita Electric",
      contactNumber: "01700799618",
      contactPerson: "Md.Jamat ali"
    }
  },

  // Meherpur District (186-188)
  {
    id: 186,
    division: "Khulna",
    district: "Meherpur",
    thana: "Mujibnagar",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M.T.S Electric & IT Point",
      lat: 23.698016,
      lng: 88.681890,
      address: "Thana Road,Meherpur Sadar,Meherpur.",
      contactNumber: "01601-600202",
      contactPerson: "Md Abdullah Al Mamun"
    },
    salesCenterName: null
  },
  {
    id: 187,
    division: "Khulna",
    district: "Meherpur",
    thana: "Meherpur Sadar",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M.T.S Electric & IT Point",
      lat: 23.698016,
      lng: 88.681890,
      address: "Thana Road,Meherpur Sadar,Meherpur.",
      contactNumber: "01601-600202",
      contactPerson: "Md Abdullah Al Mamun"
    },
    salesCenterName: null
  },
  {
    id: 188,
    division: "Khulna",
    district: "Meherpur",
    thana: "Gangni",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M.T.S Electric & IT Point",
      lat: 23.698016,
      lng: 88.681890,
      address: "Thana Road,Meherpur Sadar,Meherpur.",
      contactNumber: "01601-600202",
      contactPerson: "Md Abdullah Al Mamun"
    },
    salesCenterName: null
  },

  // Narail District (189-191)
  {
    id: 189,
    division: "Khulna",
    district: "Narail",
    thana: "Narail Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Biswas Electric",
      lat: 23.165383,
      lng: 89.497932,
      address: "Muchirpol,Rupganj bazar,Narail",
      contactNumber: "01322878180",
      contactPerson: "Mithun kumar biswas"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Narail Sales Center",
      lat: 23.168042,
      lng: 89.499867,
      address: "Ajoy Electric,Rupganj bazar,Narail",
      contactNumber: "01709816728",
      contactPerson: "Md.Nurrunnobi"
    }
  },
  {
    id: 190,
    division: "Khulna",
    district: "Narail",
    thana: "Lohagara",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Narail Sales Center",
      lat: 23.186611,
      lng: 89.651091,
      address: "Jerin electric,Setola market,Lohagara,Narail",
      contactNumber: "01709816709",
      contactPerson: "Md.Yousuf Ali"
    }
  },
  {
    id: 191,
    division: "Khulna",
    district: "Narail",
    thana: "Kalia",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Narail Sales Center",
      lat: 23.041602,
      lng: 89.629818,
      address: "Shekh Electric & Electronics House",
      contactNumber: "01709816728",
      contactPerson: "Md.Nurrunnobi"
    }
  },

  // Chuadanga District (192-195)
  {
    id: 192,
    division: "Khulna",
    district: "Chuadanga",
    thana: "Chuadanga Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Akhi Electric",
      lat: 23.680704,
      lng: 88.809468,
      address: "Valaipur Mor, Chuadanga Sadar, Chuadanga",
      contactNumber: "01914-181404",
      contactPerson: "Md Akramul Hossain"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Chuadanga Sales Center",
      lat: 23.644629,
      lng: 88.846340,
      address: "Sahajad Joaddar Market,Chuadanga Post Office Mor,Chuadanga.",
      contactNumber: "01709-816732",
      contactPerson: "Md Ahsan Ullah"
    }
  },
  {
    id: 193,
    division: "Khulna",
    district: "Chuadanga",
    thana: "Alamdanga",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Akhi Electric",
      lat: 23.680704,
      lng: 88.809468,
      address: "Valaipur Mor, Chuadanga Sadar, Chuadanga",
      contactNumber: "01914-181404",
      contactPerson: "Md Akramul Hossain"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Chuadanga Sales Center",
      lat: 23.644629,
      lng: 88.846340,
      address: "Sahajad Joaddar Market,Chuadanga Post Office Mor,Chuadanga.",
      contactNumber: "01709-816732",
      contactPerson: "Md Ahsan Ullah"
    }
  },
  {
    id: 194,
    division: "Khulna",
    district: "Chuadanga",
    thana: "Damurhuda",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Akhi Electric",
      lat: 23.680704,
      lng: 88.809468,
      address: "Valaipur Mor, Chuadanga Sadar, Chuadanga",
      contactNumber: "01914-181404",
      contactPerson: "Md Akramul Hossain"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Chuadanga Sales Center",
      lat: 23.644629,
      lng: 88.846340,
      address: "Sahajad Joaddar Market,Chuadanga Post Office Mor,Chuadanga.",
      contactNumber: "01709-816732",
      contactPerson: "Md Ahsan Ullah"
    }
  },
  {
    id: 195,
    division: "Khulna",
    district: "Chuadanga",
    thana: "Jibannagar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Akhi Electric",
      lat: 23.680704,
      lng: 88.809468,
      address: "Valaipur Mor, Chuadanga Sadar, Chuadanga",
      contactNumber: "01914-181404",
      contactPerson: "Md Akramul Hossain"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Chuadanga Sales Center",
      lat: 23.644629,
      lng: 88.846340,
      address: "Sahajad Joaddar Market,Chuadanga Post Office Mor,Chuadanga.",
      contactNumber: "01709-816732",
      contactPerson: "Md Ahsan Ullah"
    }
  },

  // Kushtia District (196-201)
  {
    id: 196,
    division: "Khulna",
    district: "Kushtia",
    thana: "Kushtia Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Sojib Electric & Tools",
      lat: 23.904220,
      lng: 89.139634,
      address: "183/2,NS Road,Boro Bazar, Kushtia Sadar.",
      contactNumber: "01322878127",
      contactPerson: "Sakh Tahamidur Rahman."
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Kushtia Sales Center",
      lat: 23.911620,
      lng: 89.114831,
      address: "Alpha Mor,Kushtia",
      contactNumber: "01324432101",
      contactPerson: "Md Salim Reza"
    }
  },
  {
    id: 197,
    division: "Khulna",
    district: "Kushtia",
    thana: "Kumarkhali",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Sojib Electric & Tools",
      lat: 23.904220,
      lng: 89.139634,
      address: "183/2,NS Road,Boro Bazar, Kushtia Sadar.",
      contactNumber: "01322878127",
      contactPerson: "Sakh Tahamidur Rahman."
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Kushtia Sales Center",
      lat: 23.911620,
      lng: 89.114831,
      address: "Alpha Mor,Kushtia",
      contactNumber: "01324432101",
      contactPerson: "Md Salim Reza"
    }
  },
  {
    id: 198,
    division: "Khulna",
    district: "Kushtia",
    thana: "Khoksa",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Sojib Electric & Tools",
      lat: 23.904220,
      lng: 89.139634,
      address: "183/2,NS Road,Boro Bazar, Kushtia Sadar.",
      contactNumber: "01322878127",
      contactPerson: "Sakh Tahamidur Rahman."
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Kushtia Sales Center",
      lat: 23.911620,
      lng: 89.114831,
      address: "Alpha Mor,Kushtia",
      contactNumber: "01324432101",
      contactPerson: "Md Salim Reza"
    }
  },
  {
    id: 199,
    division: "Khulna",
    district: "Kushtia",
    thana: "Mirpur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Bondhu Enterprize",
      lat: 23.815388,
      lng: 88.992958,
      address: "Halsha Bazar, Mir pur, Kushtia.",
      contactNumber: "01322878152",
      contactPerson: "Md. Shohel Rana"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Kushtia Sales Center",
      lat: 23.911620,
      lng: 89.114831,
      address: "Alpha Mor,Kushtia",
      contactNumber: "01324432101",
      contactPerson: "Md Salim Reza"
    }
  },
  {
    id: 200,
    division: "Khulna",
    district: "Kushtia",
    thana: "Daulatpur",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Touhid Electric",
      lat: 24.038883,
      lng: 88.860926,
      address: "Taragunia Bazar, Daulatpur, Kushtia.",
      contactNumber: "01322878153",
      contactPerson: "Tarikul Islam."
    },
    salesCenterName: null
  },
  {
    id: 201,
    division: "Khulna",
    district: "Kushtia",
    thana: "Bheramara",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Touhid Electric",
      lat: 24.038883,
      lng: 88.860926,
      address: "Taragunia Bazar, Daulatpur, Kushtia.",
      contactNumber: "01322878153",
      contactPerson: "Tarikul Islam."
    },
    salesCenterName: null
  },

  // Magura District (202-205)
  {
    id: 202,
    division: "Khulna",
    district: "Magura",
    thana: "Shalikha",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Jwel Electric & Hardwer",
      lat: 23.326203,
      lng: 89.317465,
      address: "Salikhabazar,Salikha,Magura",
      contactNumber: "01322878201",
      contactPerson: "Abu Hasan"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 203,
    division: "Khulna",
    district: "Magura",
    thana: "Sreepur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Biswas Electric and Hardware",
      lat: 23.540846130996155,
      lng: 89.44789316524587,
      address: "khamar para, Sreepur",
      contactNumber: "01920973434",
      contactPerson: "Debasis Biswas"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 204,
    division: "Khulna",
    district: "Magura",
    thana: "Magura Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Mohua Electric",
      lat: 25.584992,
      lng: 89.428633,
      address: "Sajira, Magura",
      contactNumber: "01866532216",
      contactPerson: "Ataiar Rahman"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Magura Sales Center",
      lat: 23.485520,
      lng: 89.411975,
      address: "RS Bhaban, Ground floor, Stadium mor, 88/1, Adarsho para, Magura",
      contactNumber: "01709816816",
      contactPerson: "Md. Khalid Hasan"
    }
  },
  {
    id: 205,
    division: "Khulna",
    district: "Magura",
    thana: "Mohammadpur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Biswas Electric and Hardware",
      lat: 23.540846130996155,
      lng: 89.44789316524587,
      address: "khamar para, Sreepur",
      contactNumber: "01920973434",
      contactPerson: "Debasis Biswas"
    },
    fscName: null,
    salesCenterName: null
  },

  // Khulna District (206-214)
  {
    id: 206,
    division: "Khulna",
    district: "Khulna",
    thana: "Paikgasa",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Diba Electric & Hardware",
      lat: 22.615542,
      lng: 89.316475,
      address: "Paikgacha Puro more, Khulna",
      contactNumber: "01794071213",
      contactPerson: "Samor Kumar Biswas"
    },
    salesCenterName: null
  },
  {
    id: 207,
    division: "Khulna",
    district: "Khulna",
    thana: "Fultola",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Rakib Electric & Hardware",
      lat: 22.973208,
      lng: 89.475236,
      address: "Bejedanga, Fultola, Khulna",
      contactNumber: "01322878213",
      contactPerson: "Manik Mollah"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 208,
    division: "Khulna",
    district: "Khulna",
    thana: "Digholia",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Khulna Sales Center",
      lat: 22.883350,
      lng: 89.556927,
      address: "Sohel Electric, Gazi Electric, Biswas Electric, Shanto Electric, Pother Bazar, Digholia",
      contactNumber: "01729204627",
      contactPerson: "Md. Faysal Sheikh"
    }
  },
  {
    id: 209,
    division: "Khulna",
    district: "Khulna",
    thana: "Rupsha",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Khulna Sales Center",
      lat: 22.780545,
      lng: 89.572626,
      address: "Ruposhi Enterprise, Rupsha Bazar",
      contactNumber: "01729204627",
      contactPerson: "Md. Faysal Sheikh"
    }
  },
  {
    id: 210,
    division: "Khulna",
    district: "Khulna",
    thana: "Terokhada",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Khulna Sales Center",
      lat: 22.935458,
      lng: 89.667508,
      address: "Jony Electric,Razu Electric, Mayer Doya Electric, Kazi Electric,Terokhada Bazar, Khulna",
      contactNumber: "01729204627",
      contactPerson: "Md. Faysal Sheikh"
    }
  },
  {
    id: 211,
    division: "Khulna",
    district: "Khulna",
    thana: "Dumuria",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Sakib Trading",
      lat: 22.806697,
      lng: 89.418254,
      address: "Shahpur Bazar, Dumoria, Khulna",
      contactNumber: "01712645227",
      contactPerson: "Md. Shahed Amin"
    },
    salesCenterName: null
  },
  {
    id: 212,
    division: "Khulna",
    district: "Khulna",
    thana: "Botiaghata",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Khulna Sales Center",
      lat: 22.738294,
      lng: 89.518983,
      address: "Koushik Electric, Sabuz Electric, Kazol Hardware, Botiaghata Bazar, Khulna",
      contactNumber: "01729204707",
      contactPerson: "Md. Monirul Islam Habib"
    }
  },
  {
    id: 213,
    division: "Khulna",
    district: "Khulna",
    thana: "Dakop",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Khulna Sales Center",
      lat: 22.602887,
      lng: 89.519477,
      address: "Sumon Electric, Chalna Bazar, Dekop, Khulna",
      contactNumber: "01729204707",
      contactPerson: "Md. Monirul Islam Habib"
    }
  },
  {
    id: 214,
    division: "Khulna",
    district: "Khulna",
    thana: "Koyra",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Biswas Enterprise",
      lat: 22.351671,
      lng: 89.286989,
      address: "Biswas Enterprise, Koyra, Khulna",
      contactNumber: "01409419894",
      contactPerson: "Emdadul Haque"
    },
    salesCenterName: null
  },

  // Bagerhat District (215-223)
  {
    id: 215,
    division: "Khulna",
    district: "Bagerhat",
    thana: "Fakirhat",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Khulna Sales Center",
      lat: 22.775544,
      lng: 89.711800,
      address: "Rony Electric, Sumaiya Electric, Fakirhate Bazar, Khulna",
      contactNumber: "01729204627",
      contactPerson: "Md. Faysal Sheikh"
    }
  },
  {
    id: 216,
    division: "Khulna",
    district: "Bagerhat",
    thana: "Bagerhat Sadar",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Modhumoti Enterprise",
      lat: 22.658401,
      lng: 89.796190,
      address: "Basabati, Bagerhat Sadar, Bagerhat.",
      contactNumber: "01322878259",
      contactPerson: "Md. Jahangir Hossain"
    },
    salesCenterName: null
  },
  {
    id: 217,
    division: "Khulna",
    district: "Bagerhat",
    thana: "Mollahat",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Modhumoti Enterprise",
      lat: 22.658401,
      lng: 89.796190,
      address: "Basabati, Bagerhat Sadar, Bagerhat.",
      contactNumber: "01322878259",
      contactPerson: "Md. Jahangir Hossain"
    },
    salesCenterName: null
  },
  {
    id: 218,
    division: "Khulna",
    district: "Bagerhat",
    thana: "Sarankhola",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Modhumoti Enterprise",
      lat: 22.658401,
      lng: 89.796190,
      address: "Basabati, Bagerhat Sadar, Bagerhat.",
      contactNumber: "01322878259",
      contactPerson: "Md. Jahangir Hossain"
    },
    salesCenterName: null
  },
  {
    id: 219,
    division: "Khulna",
    district: "Bagerhat",
    thana: "Rampal",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Modhumoti Enterprise",
      lat: 22.658401,
      lng: 89.796190,
      address: "Basabati, Bagerhat Sadar, Bagerhat.",
      contactNumber: "01322878259",
      contactPerson: "Md. Jahangir Hossain"
    },
    salesCenterName: null
  },
  {
    id: 220,
    division: "Khulna",
    district: "Bagerhat",
    thana: "Morrelganj",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Modhumoti Enterprise",
      lat: 22.658401,
      lng: 89.796190,
      address: "Basabati, Bagerhat Sadar, Bagerhat.",
      contactNumber: "01322878259",
      contactPerson: "Md. Jahangir Hossain"
    },
    salesCenterName: null
  },
  {
    id: 221,
    division: "Khulna",
    district: "Bagerhat",
    thana: "Kachua",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Modhumoti Enterprise",
      lat: 22.658401,
      lng: 89.796190,
      address: "Basabati, Bagerhat Sadar, Bagerhat.",
      contactNumber: "01322878259",
      contactPerson: "Md. Jahangir Hossain"
    },
    salesCenterName: null
  },
  {
    id: 222,
    division: "Khulna",
    district: "Bagerhat",
    thana: "Mongla",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Al Modina Electric",
      lat: 22.471210,
      lng: 89.605000,
      address: "Al Modina Electric, Digraz Bazar,Bagerhate",
      contactNumber: "01971548563",
      contactPerson: "Md.Omor Ali"
    },
    salesCenterName: null
  },
  {
    id: 223,
    division: "Khulna",
    district: "Bagerhat",
    thana: "Chitalmari",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Modhumoti Enterprise",
      lat: 22.658401,
      lng: 89.796190,
      address: "Basabati, Bagerhat Sadar, Bagerhat.",
      contactNumber: "01322878259",
      contactPerson: "Md. Jahangir Hossain"
    },
    salesCenterName: null
  },

  // Jhenaidah District (224-229)
  {
    id: 224,
    division: "Khulna",
    district: "Jhenaidah",
    thana: "Jhenaidah Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Electric House",
      lat: 23.545650,
      lng: 89.164505,
      address: "Shere-A Bangla Sarok,Chuadanga Bus Stand,Jhenaidah Sadar",
      contactNumber: "01919-946290",
      contactPerson: "Md Shoriful Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Jhenaidah Sales Center",
      lat: 23.550582,
      lng: 89.174517,
      address: "Colonel Rahman Sarok,Ukilpara Mor,Arappur,Jhenaidah.",
      contactNumber: "01708-830361",
      contactPerson: "Md Anisul Huque"
    }
  },
  {
    id: 225,
    division: "Khulna",
    district: "Jhenaidah",
    thana: "Shailkupa",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Electric House",
      lat: 23.545650,
      lng: 89.164505,
      address: "Shere-A Bangla Sarok,Chuadanga Bus Stand,Jhenaidah Sadar",
      contactNumber: "01919-946290",
      contactPerson: "Md Shoriful Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Jhenaidah Sales Center",
      lat: 23.550582,
      lng: 89.174517,
      address: "Colonel Rahman Sarok,Ukilpara Mor,Arappur,Jhenaidah.",
      contactNumber: "01708-830361",
      contactPerson: "Md Anisul Huque"
    }
  },
  {
    id: 226,
    division: "Khulna",
    district: "Jhenaidah",
    thana: "Harinakundu",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Electric House",
      lat: 23.545650,
      lng: 89.164505,
      address: "Shere-A Bangla Sarok,Chuadanga Bus Stand,Jhenaidah Sadar",
      contactNumber: "01919-946290",
      contactPerson: "Md Shoriful Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Jhenaidah Sales Center",
      lat: 23.550582,
      lng: 89.174517,
      address: "Colonel Rahman Sarok,Ukilpara Mor,Arappur,Jhenaidah.",
      contactNumber: "01708-830361",
      contactPerson: "Md Anisul Huque"
    }
  },
  {
    id: 227,
    division: "Khulna",
    district: "Jhenaidah",
    thana: "Kaliganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Electric House",
      lat: 23.545650,
      lng: 89.164505,
      address: "Shere-A Bangla Sarok,Chuadanga Bus Stand,Jhenaidah Sadar",
      contactNumber: "01919-946290",
      contactPerson: "Md Shoriful Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Jhenaidah Sales Center",
      lat: 23.550582,
      lng: 89.174517,
      address: "Colonel Rahman Sarok,Ukilpara Mor,Arappur,Jhenaidah.",
      contactNumber: "01708-830361",
      contactPerson: "Md Anisul Huque"
    }
  },
  {
    id: 228,
    division: "Khulna",
    district: "Jhenaidah",
    thana: "Kotchandpur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Zahid Mobile & Electric Corner",
      lat: 23.390018,
      lng: 88.942885,
      address: "Madrasha Road,Khalishpur Bazar,Moheshpur,Jhenaidah",
      contactNumber: "01710-450428",
      contactPerson: "Md Jahidul Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Jhenaidah Sales Center",
      lat: 23.550582,
      lng: 89.174517,
      address: "Colonel Rahman Sarok,Ukilpara Mor,Arappur,Jhenaidah.",
      contactNumber: "01708-830361",
      contactPerson: "Md Anisul Huque"
    }
  },
  {
    id: 229,
    division: "Khulna",
    district: "Jhenaidah",
    thana: "Moheshpur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Zahid Mobile & Electric Corner",
      lat: 23.390018,
      lng: 88.942885,
      address: "Madrasha Road,Khalishpur Bazar,Moheshpur,Jhenaidah",
      contactNumber: "01710-450428",
      contactPerson: "Md Jahidul Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Jhenaidah Sales Center",
      lat: 23.550582,
      lng: 89.174517,
      address: "Colonel Rahman Sarok,Ukilpara Mor,Arappur,Jhenaidah.",
      contactNumber: "01708-830361",
      contactPerson: "Md Anisul Huque"
    }
  },
  // Barisal Division (ID 230-271) ও Sylhet Division (ID 272-310) - সব ডেটা

  // ============= BARISAL DIVISION =============
  // Jhalakathi District (230-233)
  {
    id: 230,
    division: "Barisal",
    district: "Jhalakathi",
    thana: "Jhalakathi Sadar",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Modina Traders",
      lat: 22.558638,
      lng: 90.219979,
      address: "Kalibari Road Jhalakathi",
      contactNumber: "01711941437",
      contactPerson: "Nasir Uddin Howlader"
    },
    salesCenterName: null
  },
  {
    id: 231,
    division: "Barisal",
    district: "Jhalakathi",
    thana: "Kathalia",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Modina Traders",
      lat: 22.558638,
      lng: 90.219979,
      address: "Kalibari Road Jhalakathi",
      contactNumber: "01711941437",
      contactPerson: "Nasir Uddin Howlader"
    },
    salesCenterName: null
  },
  {
    id: 232,
    division: "Barisal",
    district: "Jhalakathi",
    thana: "Nalchity",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Modina Traders",
      lat: 22.558638,
      lng: 90.219979,
      address: "Kalibari Road Jhalakathi",
      contactNumber: "01711941437",
      contactPerson: "Nasir Uddin Howlader"
    },
    salesCenterName: null
  },
  {
    id: 233,
    division: "Barisal",
    district: "Jhalakathi",
    thana: "Rajapur",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Modina Traders",
      lat: 22.558638,
      lng: 90.219979,
      address: "Kalibari Road Jhalakathi",
      contactNumber: "01711941437",
      contactPerson: "Nasir Uddin Howlader"
    },
    salesCenterName: null
  },

  // Patuakhali District (234-241)
  {
    id: 234,
    division: "Barisal",
    district: "Patuakhali",
    thana: "Bauphal",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Tapos Electronics",
      lat: 22.313275,
      lng: 90.243127,
      address: "Hataliya Badghat,Patuakhali",
      contactNumber: "01917303585",
      contactPerson: "Tapos Chandro Shil"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 235,
    division: "Barisal",
    district: "Patuakhali",
    thana: "Patuakhali Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Tapos Electronics",
      lat: 22.313275,
      lng: 90.243127,
      address: "Hataliya Badghat,Patuakhali",
      contactNumber: "01917303585",
      contactPerson: "Tapos Chandro Shil"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 236,
    division: "Barisal",
    district: "Patuakhali",
    thana: "Dumki",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Tapos Electronics",
      lat: 22.313275,
      lng: 90.243127,
      address: "Hataliya Badghat,Patuakhali",
      contactNumber: "01917303585",
      contactPerson: "Tapos Chandro Shil"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 237,
    division: "Barisal",
    district: "Patuakhali",
    thana: "Dashmina",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Tapos Electronics",
      lat: 22.313275,
      lng: 90.243127,
      address: "Hataliya Badghat,Patuakhali",
      contactNumber: "01917303585",
      contactPerson: "Tapos Chandro Shil"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 238,
    division: "Barisal",
    district: "Patuakhali",
    thana: "Kalapara",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Rakhin Electronics",
      lat: 21.982387,
      lng: 90.226017,
      address: "Kolapotty Sador Road Kalapara",
      contactNumber: "01712250788",
      contactPerson: "Md Rezul Korim"
    },
    salesCenterName: null
  },
  {
    id: 239,
    division: "Barisal",
    district: "Patuakhali",
    thana: "Mirzaganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Tapos Electronics",
      lat: 22.313275,
      lng: 90.243127,
      address: "Hataliya Badghat,Patuakhali",
      contactNumber: "01917303585",
      contactPerson: "Tapos Chandro Shil"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 240,
    division: "Barisal",
    district: "Patuakhali",
    thana: "Galachipa",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Tapos Electronics",
      lat: 22.313275,
      lng: 90.243127,
      address: "Hataliya Badghat,Patuakhali",
      contactNumber: "01917303585",
      contactPerson: "Tapos Chandro Shil"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 241,
    division: "Barisal",
    district: "Patuakhali",
    thana: "Rangabali",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Non Coverage Are",
      lat: 22.313275,
      lng: 90.243127,
      address: "",
      contactNumber: "",
      contactPerson: ""
    },
    fscName: null,
    salesCenterName: null
  },

  // Pirojpur District (242-248)
  {
    id: 242,
    division: "Barisal",
    district: "Pirojpur",
    thana: "Pirojpur Sadar",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Royal Enterprise",
      lat: 22.579588,
      lng: 89.964363,
      address: "Ranipur Bipas More,Morchal ,Pirojpur",
      contactNumber: "01324432121",
      contactPerson: "Palash Dash"
    },
    salesCenterName: null
  },
  {
    id: 243,
    division: "Barisal",
    district: "Pirojpur",
    thana: "Nazirpur",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Royal Enterprise",
      lat: 22.579588,
      lng: 89.964363,
      address: "Ranipur Bipas More,Morchal ,Pirojpur",
      contactNumber: "01324432121",
      contactPerson: "Palash Dash"
    },
    salesCenterName: null
  },
  {
    id: 244,
    division: "Barisal",
    district: "Pirojpur",
    thana: "Kawkhali",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Modina Traders",
      lat: 22.558638,
      lng: 90.219979,
      address: "Kalibari Road Jhalakathi",
      contactNumber: "01711941437",
      contactPerson: "Nasir Uddin Howlader"
    },
    salesCenterName: null
  },
  {
    id: 245,
    division: "Barisal",
    district: "Pirojpur",
    thana: "Zianagar",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Royal Enterprise",
      lat: 22.579588,
      lng: 89.964363,
      address: "Ranipur Bipas More,Morchal ,Pirojpur",
      contactNumber: "01324432121",
      contactPerson: "Palash Dash"
    },
    salesCenterName: null
  },
  {
    id: 246,
    division: "Barisal",
    district: "Pirojpur",
    thana: "Bhandaria",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Modina Traders",
      lat: 22.558638,
      lng: 90.219979,
      address: "Kalibari Road Jhalakathi",
      contactNumber: "01711941437",
      contactPerson: "Nasir Uddin Howlader"
    },
    salesCenterName: null
  },
  {
    id: 247,
    division: "Barisal",
    district: "Pirojpur",
    thana: "Mathbaria",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Non Coverage Area",
      lat: 22.29128826163696,
      lng: 89.95667728442818,
      address: "",
      contactNumber: "",
      contactPerson: ""
    },
    salesCenterName: null
  },
  {
    id: 248,
    division: "Barisal",
    district: "Pirojpur",
    thana: "Nesarabad",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Sunan Enterprise",
      lat: 22.745350,
      lng: 90.101420,
      address: "Jogonnatkati,Nazarabad Bondor,Swarupkhati",
      contactNumber: "01711235103",
      contactPerson: "Md Mizanur Rahman"
    },
    salesCenterName: null
  },

  // Barisal District (249-258)
  {
    id: 249,
    division: "Barisal",
    district: "Barisal",
    thana: "Barisal Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Unique Distribution",
      lat: 22.728139,
      lng: 90.335855,
      address: "Kasipur High School,29 No Word,Bcc Barisal",
      contactNumber: "01781352005",
      contactPerson: "Ruhul Amin"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 250,
    division: "Barisal",
    district: "Barisal",
    thana: "Bakerganj",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M. Rahman Enterprise",
      lat: 22.526493,
      lng: 90.316844,
      address: "Kaligonj Bazar,Bakergonj,Barisal",
      contactNumber: "01715909766",
      contactPerson: "Muhitur Rahaman Murad"
    },
    salesCenterName: null
  },
  {
    id: 251,
    division: "Barisal",
    district: "Barisal",
    thana: "Babuganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Unique Distribution",
      lat: 22.728139,
      lng: 90.335855,
      address: "Kasipur High School,29 No Word,Bcc Barisal",
      contactNumber: "01781352005",
      contactPerson: "Ruhul Amin"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 252,
    division: "Barisal",
    district: "Barisal",
    thana: "Wazirpur",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Talha Enterprise",
      lat: 22.728139,
      lng: 90.335855,
      address: "Uzirpur Bazar,Uzirpur,Barisal",
      contactNumber: "01730720064",
      contactPerson: "Md Rafiqul Amin Sikdar"
    },
    salesCenterName: null
  },
  {
    id: 253,
    division: "Barisal",
    district: "Barisal",
    thana: "Banaripara",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Unique Distribution",
      lat: 22.728139,
      lng: 90.335855,
      address: "Kasipur High School,29 No Word,Bcc Barisal",
      contactNumber: "01781352005",
      contactPerson: "Ruhul Amin"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 254,
    division: "Barisal",
    district: "Barisal",
    thana: "Gournadi",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Maa Electric House",
      lat: 22.997992,
      lng: 90.223461,
      address: "Shaebrampur lonchghat,Kalkini,Madaripur",
      contactNumber: "01749859314",
      contactPerson: "Md Saymon"
    },
    salesCenterName: null
  },
  {
    id: 255,
    division: "Barisal",
    district: "Barisal",
    thana: "Agailjhara",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Maa Electric House",
      lat: 22.997992,
      lng: 90.223461,
      address: "Shaebrampur lonchghat,Kalkini,Madaripur",
      contactNumber: "01749859314",
      contactPerson: "Md Saymon"
    },
    salesCenterName: null
  },
  {
    id: 256,
    division: "Barisal",
    district: "Barisal",
    thana: "Mehendiganj",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Siam Electric",
      lat: 22.892725,
      lng: 90.503102,
      address: "Sador Road HizlaerTek",
      contactNumber: "01726174929",
      contactPerson: "Md Rejaul Karim"
    },
    salesCenterName: null
  },
  {
    id: 257,
    division: "Barisal",
    district: "Barisal",
    thana: "Muladi",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Siam Electric",
      lat: 22.892725,
      lng: 90.503102,
      address: "Sador Road HizlaerTek",
      contactNumber: "01726174929",
      contactPerson: "Md Rejaul Karim"
    },
    salesCenterName: null
  },
  {
    id: 258,
    division: "Barisal",
    district: "Barisal",
    thana: "Hizla",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Siam Electric",
      lat: 22.892725,
      lng: 90.503102,
      address: "Sador Road HizlaerTek",
      contactNumber: "01726174929",
      contactPerson: "Md Rejaul Karim"
    },
    salesCenterName: null
  },

  // Bhola District (259-265)
  {
    id: 259,
    division: "Barisal",
    district: "Bhola",
    thana: "Bhola Sadar",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Shomrat Electric",
      lat: 22.684910,
      lng: 90.642850,
      address: "Westan Para Bhola Sador Bhola",
      contactNumber: "01712054595",
      contactPerson: "Md Arif Hossen"
    },
    salesCenterName: null
  },
  {
    id: 260,
    division: "Barisal",
    district: "Bhola",
    thana: "Borhan Sddin",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Shomrat Electric",
      lat: 22.684910,
      lng: 90.642850,
      address: "Westan Para Bhola Sador Bhola",
      contactNumber: "01712054595",
      contactPerson: "Md Arif Hossen"
    },
    salesCenterName: null
  },
  {
    id: 261,
    division: "Barisal",
    district: "Bhola",
    thana: "Charfesson",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S MADINA ELECTRIC",
      lat: 22.110819,
      lng: 90.722621,
      address: "Sador Road Charfation",
      contactNumber: "01735018266",
      contactPerson: "Md Joiar Uddin"
    },
    salesCenterName: null
  },
  {
    id: 262,
    division: "Barisal",
    district: "Bhola",
    thana: "Doulatkhan",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Shomrat Electric",
      lat: 22.684910,
      lng: 90.642850,
      address: "Westan Para Bhola Sador Bhola",
      contactNumber: "01712054595",
      contactPerson: "Md Arif Hossen"
    },
    salesCenterName: null
  },
  {
    id: 263,
    division: "Barisal",
    district: "Bhola",
    thana: "Monpura",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Non Coverage Are",
      lat:22.258371471127763,
      lng:90.96636543911416,
      address: "Monpura Bazar",
      contactNumber: "019111111",
      contactPerson: ""
    },
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Non Coverage Area",
      lat: 22.24822903870989,
      lng: 90.96381698541575,
      address: "",
      contactNumber: "",
      contactPerson: ""
    },
    salesCenterName: null
  },
  {
    id: 264,
    division: "Barisal",
    district: "Bhola",
    thana: "Tazumuddin",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Jononi Mobile Center",
      lat: 22.383411,
      lng: 90.810312,
      address: "South Khaserhut,Tazumuddin,Bhola",
      contactNumber: "01711243434",
      contactPerson: "Md Momin Uddin"
    },
    salesCenterName: null
  },
  {
    id: 265,
    division: "Barisal",
    district: "Bhola",
    thana: "Lalmohan",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S MADINA ELECTRIC",
      lat: 22.110819,
      lng: 90.722621,
      address: "Sador Road Charfation",
      contactNumber: "01735018266",
      contactPerson: "Md Joiar Uddin"
    },
    salesCenterName: null
  },

  // Barguna District (266-271)
  {
    id: 266,
    division: "Barisal",
    district: "Barguna",
    thana: "Amtali",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Rakhin Electronics",
      lat: 21.982387,
      lng: 90.226017,
      address: "Kolapotty Sador Road Kalapara",
      contactNumber: "01712250788",
      contactPerson: "Md Rezul Korim"
    },
    salesCenterName: null
  },
  {
    id: 267,
    division: "Barisal",
    district: "Barguna",
    thana: "Barguna Sadar",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Patuakhali Sales Center",
      lat: 22.362576,
      lng: 90.318838,
      address: "Najad Bhobon,9 Word,Kalikapur,Patuakhali",
      contactNumber: "01709634194",
      contactPerson: "Md Abu Hanif"
    }
  },
  {
    id: 268,
    division: "Barisal",
    district: "Barguna",
    thana: "Betagi",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Patuakhali Sales Center",
      lat: 22.362576,
      lng: 90.318838,
      address: "Najad Bhobon,9 Word,Kalikapur,Patuakhali",
      contactNumber: "01709643429",
      contactPerson: "Md Musa Sarder"
    }
  },
  {
    id: 269,
    division: "Barisal",
    district: "Barguna",
    thana: "Bamna",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Non Coverage Are",
      lat: 22.308422499025717,
      lng: 90.09413306313445,
      address: "",
      contactNumber: "",
      contactPerson: ""
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 270,
    division: "Barisal",
    district: "Barguna",
    thana: "Pathorghata",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Sales Center",
      lat: 22.04383436090428,
      lng: 89.97073751822899,
      address: "",
      contactNumber: "01911111111",
      contactPerson: ""
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 271,
    division: "Barisal",
    district: "Barguna",
    thana: "Taltali",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Rakhin Electronics",
      lat: 21.982387,
      lng: 90.226017,
      address: "Kolapotty Sador Road Kalapara",
      contactNumber: "01712250788",
      contactPerson: "Md Rezul Korim"
    },
    salesCenterName: null
  },

  // ============= SYLHET DIVISION =============
  // Sylhet District (272-284)
  {
    id: 272,
    division: "Sylhet",
    district: "Sylhet",
    thana: "Balaganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Lily Electronic & Ebonite",
      lat: 24.706861,
      lng: 91.733723,
      address: "Tiger Market Goalabazar Usmaninagor Sylhet",
      contactNumber: "01712028261",
      contactPerson: "Md.Jobayer Ahmed"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sylhet Sales Center",
      lat: 24.895272,
      lng: 91.870639,
      address: "RB Complex(Ground Floor),East zindabazar,Sylhet",
      contactNumber: "01729204704",
      contactPerson: "MD.Samir Sakir"
    }
  },
  {
    id: 273,
    division: "Sylhet",
    district: "Sylhet",
    thana: "Beanibazar",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sylhet Sales Center",
      lat: 24.895272,
      lng: 91.870640,
      address: "RB Complex(Ground Floor),East zindabazar,Sylhet",
      contactNumber: "01729204704",
      contactPerson: "MD.Samir Sakir"
    }
  },
  {
    id: 274,
    division: "Sylhet",
    district: "Sylhet",
    thana: "Bishwanath",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Lily Electronic & Ebonite",
      lat: 24.706861,
      lng: 91.733723,
      address: "Tiger Market Goalabazar Usmaninagor Sylhet",
      contactNumber: "01712028261",
      contactPerson: "Md.Jobayer Ahmed"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sylhet Sales Center",
      lat: 24.895272,
      lng: 91.870641,
      address: "RB Complex(Ground Floor),East zindabazar,Sylhet",
      contactNumber: "01729204704",
      contactPerson: "MD.Samir Sakir"
    }
  },
  {
    id: 275,
    division: "Sylhet",
    district: "Sylhet",
    thana: "Companiganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Mayer Duya Hardware",
      lat: 24.892908,
      lng: 91.870580,
      address: "bondor bazar, puran land, sofik Tower",
      contactNumber: "01781659689",
      contactPerson: "MD.Nazmul Hassan"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sylhet Sales Center",
      lat: 24.895272,
      lng: 91.870642,
      address: "RB Complex(Ground Floor),East zindabazar,Sylhet",
      contactNumber: "01729204704",
      contactPerson: "MD.Samir Sakir"
    }
  },
  {
    id: 276,
    division: "Sylhet",
    district: "Sylhet",
    thana: "Fenchuganj",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Onim Traders",
      lat: 24.685634,
      lng: 91.953391,
      address: "Maizgaon, Fenchuganj, Sylhet",
      contactNumber: "01712322737",
      contactPerson: "MD.Abir Ahmed"
    },
    salesCenterName: null
  },
  {
    id: 277,
    division: "Sylhet",
    district: "Sylhet",
    thana: "Golapganj",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sylhet Sales Center",
      lat: 24.895272,
      lng: 91.870639,
      address: "RB Complex(Ground Floor),East zindabazar,Sylhet",
      contactNumber: "01729204704",
      contactPerson: "MD.Samir Sakir"
    }
  },
  {
    id: 278,
    division: "Sylhet",
    district: "Sylhet",
    thana: "Gowainghat",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "S.S Enterprise",
      lat: 25.066687,
      lng: 92.110119,
      address: "Shapla market, Dorbost Bazar, Jaintapur, Sylhet",
      contactNumber: "01717829883",
      contactPerson: "Sahed Ahmed"
    },
    salesCenterName: null
  },
  {
    id: 279,
    division: "Sylhet",
    district: "Sylhet",
    thana: "Jaintiapur",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "S.S Enterprise",
      lat: 25.066687,
      lng: 92.110120,
      address: "Shapla market, Dorbost Bazar, Jaintapur, Sylhet",
      contactNumber: "01717829883",
      contactPerson: "Sahed Ahmed"
    },
    salesCenterName: null
  },
  {
    id: 280,
    division: "Sylhet",
    district: "Sylhet",
    thana: "Kanaighat",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "S.S Enterprise",
      lat: 25.066687,
      lng: 92.110121,
      address: "Shapla market, Dorbost Bazar, Jaintapur, Sylhet",
      contactNumber: "01717829883",
      contactPerson: "Sahed Ahmed"
    },
    salesCenterName: null
  },
  {
    id: 281,
    division: "Sylhet",
    district: "Sylhet",
    thana: "Sylhet Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Emon Electric",
      lat: 24.891284,
      lng: 91.870891,
      address: "raja g,c high school,bondor bazar",
      contactNumber: "01710340624",
      contactPerson: "suhag ahmed"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sylhet Sales Center",
      lat: 24.895272,
      lng: 91.870639,
      address: "RB Complex(Ground Floor),East zindabazar,Sylhet",
      contactNumber: "01729204704",
      contactPerson: "MD.Samir Sakir"
    }
  },
  {
    id: 282,
    division: "Sylhet",
    district: "Sylhet",
    thana: "Zakiganj",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "S.S Enterprise",
      lat: 25.066687,
      lng: 92.110119,
      address: "Shapla market, Dorbost Bazar, Jaintapur, Sylhet",
      contactNumber: "01717829883",
      contactPerson: "Sahed Ahmed"
    },
    salesCenterName: null
  },
  {
    id: 283,
    division: "Sylhet",
    district: "Sylhet",
    thana: "Dakshinsurma",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Mayer Duya Hardware",
      lat: 24.892908,
      lng: 91.870580,
      address: "bondor bazar, puran land, sofik Tower",
      contactNumber: "01781659689",
      contactPerson: "MD.Nazmul Hassan"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sylhet Sales Center",
      lat: 24.895272,
      lng: 91.870639,
      address: "RB Complex(Ground Floor),East zindabazar,Sylhet",
      contactNumber: "01729204704",
      contactPerson: "MD.Samir Sakir"
    }
  },
  {
    id: 284,
    division: "Sylhet",
    district: "Sylhet",
    thana: "Osmaninagar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Lily Electronic & Ebonite",
      lat: 24.706861,
      lng: 91.733722,
      address: "Tiger Market Goalabazar Usmaninagor Sylhet",
      contactNumber: "01712028261",
      contactPerson: "Md.Jobayer Ahmed"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sylhet Sales Center",
      lat: 24.895272,
      lng: 91.870639,
      address: "RB Complex(Ground Floor),East zindabazar,Sylhet",
      contactNumber: "01729204704",
      contactPerson: "MD.Samir Sakir"
    }
  },

  // Moulvibazar District (285-291)
  {
    id: 285,
    division: "Sylhet",
    district: "Moulvibazar",
    thana: "Barlekha",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Bipul Electric",
      lat: 24.702491,
      lng: 92.190660,
      address: "M.Ali Soping Center, Siristola, Borolekha, Moulvibazar",
      contactNumber: "01304918944",
      contactPerson: "Bipul Dash"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Moulvibazar Sales Center",
      lat: 24.490618,
      lng: 91.771781,
      address: " 167 ,M. Saifur Rahman Road, Chowmuhona, Moulvibazar",
      contactNumber: "01729204689",
      contactPerson: "Md, Mostafizur Rahman"
    }
  },
  {
    id: 286,
    division: "Sylhet",
    district: "Moulvibazar",
    thana: "Kamolganj",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Pranto Electric",
      lat: 23.309132,
      lng: 91.730248,
      address: "Modina Market, Hobigonj Road, Sreemongol, Moulvibazar",
      contactNumber: "01717909991",
      contactPerson: "Topon Boddyo"
    },
    salesCenterName: null
  },
  {
    id: 287,
    division: "Sylhet",
    district: "Moulvibazar",
    thana: "Kulaura",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Fan Bazar & Light Garden",
      lat: 24.508477,
      lng: 92.033713,
      address: "Station Road, Kulaura , Moulovibazar",
      contactNumber: "01712193563",
      contactPerson: "Prodif Pal"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Moulvibazar Sales Center",
      lat: 24.490618,
      lng: 91.771781,
      address: " 167 ,M. Saifur Rahman Road, Chowmuhona, Moulvibazar",
      contactNumber: "01729204689",
      contactPerson: "Md, Mostafizur Rahman"
    }
  },
  {
    id: 288,
    division: "Sylhet",
    district: "Moulvibazar",
    thana: "Moulvibazar Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Matri Chaya Electric",
      lat: 24.491062,
      lng: 91.778499,
      address: "Shamsernagar Road, Moulovibazar",
      contactNumber: "01712219087",
      contactPerson: "Prodif Pal"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Moulvibazar Sales Center",
      lat: 24.490618,
      lng: 91.771781,
      address: " 167 ,M. Saifur Rahman Road, Chowmuhona, Moulvibazar",
      contactNumber: "01729204689",
      contactPerson: "Md, Mostafizur Rahman"
    }
  },
  {
    id: 289,
    division: "Sylhet",
    district: "Moulvibazar",
    thana: "Rajnagar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Matri Chaya Electric",
      lat: 24.491062,
      lng: 91.778499,
      address: "Shamsernagar Road, Moulovibazar",
      contactNumber: "01712219087",
      contactPerson: "Prodif Pal"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Moulvibazar Sales Center",
      lat: 24.490618,
      lng: 91.771781,
      address: " 167 ,M. Saifur Rahman Road, Chowmuhona, Moulvibazar",
      contactNumber: "01729204689",
      contactPerson: "Md, Mostafizur Rahman"
    }
  },
  {
    id: 290,
    division: "Sylhet",
    district: "Moulvibazar",
    thana: "Sreemangal",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Pranto Electric",
      lat: 23.309132,
      lng: 91.730248,
      address: "Modina Market, Hobigonj Road, Sreemongol, Moulvibazar",
      contactNumber: "01717909991",
      contactPerson: "Topon Boddyo"
    },
    salesCenterName: null
  },
  {
    id: 291,
    division: "Sylhet",
    district: "Moulvibazar",
    thana: "Juri",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Bipul Electric",
      lat: 24.702491,
      lng: 92.190660,
      address: "M.Ali Soping Center, Siristola, Borolekha, Moulvibazar",
      contactNumber: "01304918944",
      contactPerson: "Bipul Dash"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Moulvibazar Sales Center",
      lat: 24.490618,
      lng: 91.771781,
      address: " 167 ,M. Saifur Rahman Road, Chowmuhona, Moulvibazar",
      contactNumber: "01729204689",
      contactPerson: "Md, Mostafizur Rahman"
    }
  },

  // Habiganj District (292-299)
  {
    id: 292,
    division: "Sylhet",
    district: "Habiganj",
    thana: "Nabiganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Sabbir Electric",
      lat: 24.591771,
      lng: 91.603047,
      address: "M,R, Plaza, Auskandi Madrasha Point, Nobigonj, Habigonj",
      contactNumber: "01316162386",
      contactPerson: "Abu Sufian Talukdar"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Habiganj Sales Center",
      lat: 24.378484,
      lng: 91.414402,
      address: "Mohosin Sopping Center, Tawn Mosjid Road, Habiganj",
      contactNumber: "01777763817",
      contactPerson: "Ranzu Miah"
    }
  },
  {
    id: 293,
    division: "Sylhet",
    district: "Habiganj",
    thana: "Bahubal",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Simanto Telecom & Electric House",
      lat: 24.297740,
      lng: 91.513258,
      address: "Sayera Mansion, Sayestagonj Road, Mirpur Bazar, Bahubal, Habigonj",
      contactNumber: "01705095095",
      contactPerson: "Momtajur Rahman"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Habiganj Sales Center",
      lat: 24.378484,
      lng: 91.414402,
      address: "Mohosin Sopping Center, Tawn Mosjid Road, Habiganj",
      contactNumber: "01777763817",
      contactPerson: "Ranzu Miah"
    }
  },
  {
    id: 294,
    division: "Sylhet",
    district: "Habiganj",
    thana: "Ajmiriganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Akhi Electric",
      lat: 24.369506,
      lng: 91.410255,
      address: "Cort Station, Lakhi Road, Habigonj",
      contactNumber: "01740980611",
      contactPerson: "Md. Johirul Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Habiganj Sales Center",
      lat: 24.378484,
      lng: 91.414402,
      address: "Mohosin Sopping Center, Tawn Mosjid Road, Habiganj",
      contactNumber: "01777763817",
      contactPerson: "Ranzu Miah"
    }
  },
  {
    id: 295,
    division: "Sylhet",
    district: "Habiganj",
    thana: "Baniachong",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Sabbir Electric",
      lat: 24.591771,
      lng: 91.603047,
      address: "M,R, Plaza, Auskandi Madrasha Point, Nobigonj, Habigonj",
      contactNumber: "01316162386",
      contactPerson: "Abu Sufian Talukdar"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Habiganj Sales Center",
      lat: 24.378484,
      lng: 91.414402,
      address: "Mohosin Sopping Center, Tawn Mosjid Road, Habiganj",
      contactNumber: "01777763817",
      contactPerson: "Ranzu Miah"
    }
  },
  {
    id: 296,
    division: "Sylhet",
    district: "Habiganj",
    thana: "Lakhai",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Akhi Electric",
      lat: 24.369506,
      lng: 91.410255,
      address: "Cort Station, Lakhi Road, Habigonj",
      contactNumber: "01740980611",
      contactPerson: "Md. Johirul Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Habiganj Sales Center",
      lat: 24.378484,
      lng: 91.414402,
      address: "Mohosin Sopping Center, Tawn Mosjid Road, Habiganj",
      contactNumber: "01777763817",
      contactPerson: "Ranzu Miah"
    }
  },
  {
    id: 297,
    division: "Sylhet",
    district: "Habiganj",
    thana: "Chunarughat",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Simanto Telecom & Electric House",
      lat: 24.297740,
      lng: 91.513258,
      address: "Sayera Mansion, Sayestagonj Road, Mirpur Bazar, Bahubal, Habigonj",
      contactNumber: "01705095095",
      contactPerson: "Momtajur Rahman"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Habiganj Sales Center",
      lat: 24.378484,
      lng: 91.414402,
      address: "Mohosin Sopping Center, Tawn Mosjid Road, Habiganj",
      contactNumber: "01777763817",
      contactPerson: "Ranzu Miah"
    }
  },
  {
    id: 298,
    division: "Sylhet",
    district: "Habiganj",
    thana: "Habiganj Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Akhi Electric",
      lat: 24.369506,
      lng: 91.410255,
      address: "Cort Station, Lakhi Road, Habigonj",
      contactNumber: "01740980611",
      contactPerson: "Md. Johirul Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Habiganj Sales Center",
      lat: 24.378484,
      lng: 91.414402,
      address: "Mohosin Sopping Center, Tawn Mosjid Road, Habiganj",
      contactNumber: "01777763817",
      contactPerson: "Ranzu Miah"
    }
  },
  {
    id: 299,
    division: "Sylhet",
    district: "Habiganj",
    thana: "Madhabpur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Gosh Electric",
      lat: 24.096121,
      lng: 91.289880,
      address: "S.N Soping Complex , Upozilla Road, Madobpur Bazar, Hobigonj.",
      contactNumber: "01735531134",
      contactPerson: "Bipul Gosh"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Habiganj Sales Center",
      lat: 24.378484,
      lng: 91.414402,
      address: "Mohosin Sopping Center, Tawn Mosjid Road, Habiganj",
      contactNumber: "01777763817",
      contactPerson: "Ranzu Miah"
    }
  },

  // Sunamganj District (300-310)
  {
    id: 300,
    division: "Sylhet",
    district: "Sunamganj",
    thana: "Sunamganj Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Joysathay Enterprise",
      lat: 25.071790,
      lng: 91.400762,
      address: "old jell road,sunamgonj",
      contactNumber: "01712587161",
      contactPerson: "Ajith Paul"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sunamgonj Sales Center",
      lat: 24.892908,
      lng: 91.870580,
      address: "Muktar para,digonto 16,Sunamgonj",
      contactNumber: "01322878207",
      contactPerson: "Shushanta Datta"
    }
  },
  {
    id: 301,
    division: "Sylhet",
    district: "Sunamganj",
    thana: "South Sunamganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Joysathay Enterprise",
      lat: 25.071790,
      lng: 91.400763,
      address: "old jell road,sunamgonj",
      contactNumber: "01712587161",
      contactPerson: "Ajith Paul"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sunamgonj Sales Center",
      lat: 24.892908,
      lng: 91.870581,
      address: "Muktar para,digonto 16,Sunamgonj",
      contactNumber: "01322878207",
      contactPerson: "Shushanta Datta"
    }
  },
  {
    id: 302,
    division: "Sylhet",
    district: "Sunamganj",
    thana: "Bishwambarpur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Joysathay Enterprise",
      lat: 25.071790,
      lng: 91.400764,
      address: "old jell road,sunamgonj",
      contactNumber: "01712587161",
      contactPerson: "Ajith Paul"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sunamgonj Sales Center",
      lat: 24.892908,
      lng: 91.870582,
      address: "Muktar para,digonto 16,Sunamgonj",
      contactNumber: "01322878207",
      contactPerson: "Shushanta Datta"
    }
  },
  {
    id: 303,
    division: "Sylhet",
    district: "Sunamganj",
    thana: "Chhatak",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "R K Traders",
      lat: 25.035661,
      lng: 91.663844,
      address: "Chatok, Club road",
      contactNumber: "01712543160",
      contactPerson: "Rajon kumar das"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sunamgonj Sales Center",
      lat: 24.892908,
      lng: 91.870583,
      address: "Muktar para,digonto 16,Sunamgonj",
      contactNumber: "01322878207",
      contactPerson: "Shushanta Datta"
    }
  },
  {
    id: 304,
    division: "Sylhet",
    district: "Sunamganj",
    thana: "Jagannathpur",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Rahmania Electric",
      lat: 24.768196,
      lng: 91.549647,
      address: "Barrister. Abdul motin market.Puro Point Jogannathpur. Sunamgan",
      contactNumber: "01712691835",
      contactPerson: "Mahmudu Hasan"
    },
    salesCenterName: null
  },
  {
    id: 305,
    division: "Sylhet",
    district: "Sunamganj",
    thana: "Dowarabazar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Joysathay Enterprise",
      lat: 25.071790,
      lng: 91.400762,
      address: "old jell road,sunamgonj",
      contactNumber: "01712587161",
      contactPerson: "Ajith Paul"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sunamgonj Sales Center",
      lat: 24.892908,
      lng: 91.870580,
      address: "Muktar para,digonto 16,Sunamgonj",
      contactNumber: "01322878207",
      contactPerson: "Shushanta Datta"
    }
  },
  {
    id: 306,
    division: "Sylhet",
    district: "Sunamganj",
    thana: "Tahirpur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Joysathay Enterprise",
      lat: 25.071790,
      lng: 91.400763,
      address: "old jell road,sunamgonj",
      contactNumber: "01712587161",
      contactPerson: "Ajith Paul"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sunamgonj Sales Center",
      lat: 24.892908,
      lng: 91.870580,
      address: "Muktar para,digonto 16,Sunamgonj",
      contactNumber: "01322878207",
      contactPerson: "Shushanta Datta"
    }
  },
  {
    id: 307,
    division: "Sylhet",
    district: "Sunamganj",
    thana: "Dharmapasha",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Joti Electric",
      lat: 24.893845,
      lng: 91.008016,
      address: "Godam road,Mohanganj Bazar,Mohanganj,Netrakona",
      contactNumber: "01322 878150",
      contactPerson: "Abdus Samad Gazi"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Netrokona Sales Center",
      lat: 24.893845,
      lng: 91.008016,
      address: "Teribazar.Netrakona",
      contactNumber: "01700 799622",
      contactPerson: "Mahiuddin mondal"
    }
  },
  {
    id: 308,
    division: "Sylhet",
    district: "Sunamganj",
    thana: "Jamalganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Joysathay Enterprise",
      lat: 25.071790,
      lng: 91.400765,
      address: "old jell road,sunamgonj",
      contactNumber: "01712587161",
      contactPerson: "Ajith Paul"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sunamgonj Sales Center",
      lat: 24.892908,
      lng: 91.870580,
      address: "Muktar para,digonto 16,Sunamgonj",
      contactNumber: "01322878207",
      contactPerson: "Shushanta Datta"
    }
  },
  {
    id: 309,
    division: "Sylhet",
    district: "Sunamganj",
    thana: "Shalla",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Joti Electric",
      lat: 24.671958,
      lng: 91.270710,
      address: "Gudam road,Mohanganj bazar,Mohanganj",
      contactNumber: "01322 878150",
      contactPerson: "Abdus samad gazi"
    },
    salesCenterName: null
  },
  {
    id: 310,
    division: "Sylhet",
    district: "Sunamganj",
    thana: "Derai",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Joysathay Enterprise",
      lat: 25.071790,
      lng: 91.400762,
      address: "old jell road,sunamgonj",
      contactNumber: "01712587161",
      contactPerson: "Ajith Paul"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sunamgonj Sales Center",
      lat: 24.892908,
      lng: 91.870580,
      address: "Muktar para,digonto 16,Sunamgonj",
      contactNumber: "01322878207",
      contactPerson: "Shushanta Datta"
    }
  },
  // Dhaka Division - সব ডেটা (ID 104 থেকে শুরু)
  // ============= DHAKA DIVISION =============
  // Narsingdi District (311-316)
  {
    id: 311,
    division: "Dhaka",
    district: "Narsingdi",
    thana: "Belabo",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Mojammal Enterprice",
      lat: 24.046457,
      lng: 90.986702,
      address: "Fakhrul Alam Road Bhairob",
      contactNumber: "01685759102",
      contactPerson: "MD MOJAMMEL MIA"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Narsingdi Sales Center",
      lat: 23.933838,
      lng: 90.707247,
      address: "Rofiqul islam molla tower 3rd floor Zeel Khana more Narsingdi",
      contactNumber: "01322878115",
      contactPerson: "Md.OsmanGoni"
    }
  },
  {
    id: 312,
    division: "Dhaka",
    district: "Narsingdi",
    thana: "Monohardi",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Monir Electric",
      lat: 24.141534,
      lng: 90.698038,
      address: "Ahammad ali market,sadar road,monohardi bazar",
      contactNumber: "01787443687",
      contactPerson: "Md.Monir hossin"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Narsingdi Sales Center",
      lat: 23.933838,
      lng: 90.707247,
      address: "Rofiqul islam molla tower 3rd floor Zeel Khana more Narsingdi",
      contactNumber: "01322878115",
      contactPerson: "Md.OsmanGoni"
    }
  },
  {
    id: 313,
    division: "Dhaka",
    district: "Narsingdi",
    thana: "Narsingdi Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Zam Zam Electric",
      lat: 23.921525,
      lng: 90.720101,
      address: "C&B Road Narsingdi",
      contactNumber: "01402988588",
      contactPerson: "Md. Mosharof Hosen"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Narsingdi Sales Center",
      lat: 23.933838,
      lng: 90.707247,
      address: "Rofiqul islam molla tower 3rd floor Zeel Khana more Narsingdi",
      contactNumber: "01322878115",
      contactPerson: "Md.OsmanGoni"
    }
  },
  {
    id: 314,
    division: "Dhaka",
    district: "Narsingdi",
    thana: "Palash",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Alhamdulillah Electric",
      lat: 23.973019,
      lng: 90.691160,
      address: "Isakhali more,Paruliya polash",
      contactNumber: "01402683175",
      contactPerson: "Abu Sayed Mia"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Narsingdi Sales Center",
      lat: 23.933838,
      lng: 90.707247,
      address: "Rofiqul islam molla tower 3rd floor Zeel Khana more Narsingdi",
      contactNumber: "01322878115",
      contactPerson: "Md.OsmanGoni"
    }
  },
  {
    id: 315,
    division: "Dhaka",
    district: "Narsingdi",
    thana: "Raipura",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "MOJAMMEL ENTERPRISE",
      lat: 24.046457,
      lng: 90.986702,
      address: "Fakhrul Alam Road Bhairob",
      contactNumber: "01685759102",
      contactPerson: "MD MOJAMMEL MIA"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 316,
    division: "Dhaka",
    district: "Narsingdi",
    thana: "Shibpur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Monir Electric",
      lat: 24.141534,
      lng: 90.698038,
      address: "AHammad ali market,sadar road,monohardi bazar",
      contactNumber: "01787443687",
      contactPerson: "Md.Monir hossin"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Narsingdi Sales Center",
      lat: 23.933838,
      lng: 90.707247,
      address: "Rofiqul islam molla tower 3rd floor zeel khana more narshingdi",
      contactNumber: "01322878115",
      contactPerson: "Md.osman Goni"
    }
  },

  // Gazipur District (317-321)
  {
    id: 317,
    division: "Dhaka",
    district: "Gazipur",
    thana: "Kaliganj",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Afrin Electric",
      lat: 23.927603,
      lng: 90.447895,
      address: "Talotia, Mirer Bazar, Kaligonj",
      contactNumber: "01919477884",
      contactPerson: "Md. Shohidul Islam"
    },
    salesCenterName: null
  },
  {
    id: 318,
    division: "Dhaka",
    district: "Gazipur",
    thana: "Kaliakair",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Probir Electric & Sanitary House",
      lat: 24.095872,
      lng: 90.152402,
      address: "Shohagpur Bazar, Gouria,Mirzapur",
      contactNumber: "01713539078",
      contactPerson: "Uttom Komar"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 319,
    division: "Dhaka",
    district: "Gazipur",
    thana: "Kapasia",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Nafiz Enterprise",
      lat: 24.159057,
      lng: 90.660632,
      address: "Chala Bazar,Kapasia,Gazipur",
      contactNumber: "01641054730",
      contactPerson: "Nafiz Mostafiz"
    },
    salesCenterName: null
  },
  {
    id: 320,
    division: "Dhaka",
    district: "Gazipur",
    thana: "Gazipur Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Fair Price Electronics-2",
      lat: 23.988352,
      lng: 90.382042,
      address: "Hazi Sunam Uddidn Wakfa State,Chowrasta,Gazipur",
      contactNumber: "01835585858",
      contactPerson: "Aziza Siddika"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Gazipur Sales Center",
      lat: 23.988352,
      lng: 90.382042,
      address: "Ansar Ali Sorkar Super Market, Chowrasta,Gazipur",
      contactNumber: "01729204606",
      contactPerson: "Md.Jobayer Chowdhury"
    }
  },
  {
    id: 321,
    division: "Dhaka",
    district: "Gazipur",
    thana: "Sreepur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Maria Enterprise",
      lat: 24.219427,
      lng: 90.410272,
      address: "Bornomala Mor, Mawna Chowrasta,Sreepur,Gazipur",
      contactNumber: "01620351775",
      contactPerson: "Md.Sanaullah Chowdhury"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Mawna Sales Center",
      lat: 24.224416,
      lng: 90.410093,
      address: "Razzak Plaza,Dhaka-Mymenshing Road,Mawna Chowrasta,Sreepur,Gazipur",
      contactNumber: "01729204603",
      contactPerson: "Md.Shakil Hossan"
    }
  },

  // Shariatpur District (322-327)
  {
    id: 322,
    division: "Dhaka",
    district: "Shariatpur",
    thana: "Shariatpur Sadar",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "New Nipul Electric",
      lat: 23.203574,
      lng: 90.346427,
      address: "Rajgon Brize Shariatpur Sador,Shariatpur",
      contactNumber: "01715762440",
      contactPerson: "Bokul Mondol"
    },
    salesCenterName: null
  },
  {
    id: 323,
    division: "Dhaka",
    district: "Shariatpur",
    thana: "Naria",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "New Nipul Electric",
      lat: 23.203574,
      lng: 90.346427,
      address: "Rajgon Brize Shariatpur Sador,Shariatpur",
      contactNumber: "01715762440",
      contactPerson: "Bokul Mondol"
    },
    salesCenterName: null
  },
  {
    id: 324,
    division: "Dhaka",
    district: "Shariatpur",
    thana: "Zajira",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "New Nipul Electric",
      lat: 23.203574,
      lng: 90.346427,
      address: "Rajgon Brize Shariatpur Sador,Shariatpur",
      contactNumber: "01715762440",
      contactPerson: "Bokul Mondol"
    },
    salesCenterName: null
  },
  {
    id: 325,
    division: "Dhaka",
    district: "Shariatpur",
    thana: "Gosairhat",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "New Nipul Electric",
      lat: 23.203574,
      lng: 90.346427,
      address: "Rajgon Brize Shariatpur Sador,Shariatpur",
      contactNumber: "01715762440",
      contactPerson: "Bokul Mondol"
    },
    salesCenterName: null
  },
  {
    id: 326,
    division: "Dhaka",
    district: "Shariatpur",
    thana: "Bhedarganj",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "New Nipul Electric",
      lat: 23.203574,
      lng: 90.346427,
      address: "Rajgon Brize Shariatpur Sador,Shariatpur",
      contactNumber: "01715762440",
      contactPerson: "Bokul Mondol"
    },
    salesCenterName: null
  },
  {
    id: 327,
    division: "Dhaka",
    district: "Shariatpur",
    thana: "Damudya",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "New Nipul Electric",
      lat: 23.203574,
      lng: 90.346427,
      address: "Rajgon Brize Shariatpur Sador,Shariatpur",
      contactNumber: "01715762440",
      contactPerson: "Bokul Mondol"
    },
    salesCenterName: null
  },

  // Narayanganj District (328-332)
  {
    id: 328,
    division: "Dhaka",
    district: "Narayanganj",
    thana: "Araihazar",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Sifat & Minhaz Electronices",
      lat: 23.802781,
      lng: 90.714286,
      address: "Aman Market,Gurpotti,Gopaldi Araihazar",
      contactNumber: "01921058457",
      contactPerson: "Md.Masum"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Narsingdi Sales Center",
      lat: 23.933838,
      lng: 90.707247,
      address: "Rofiqul islam molla tower 3rd floor Zeel Khana more Narsingdi",
      contactNumber: "01322878115",
      contactPerson: "Md.OsmanGoni"
    }
  },
  {
    id: 329,
    division: "Dhaka",
    district: "Narayanganj",
    thana: "Bandar",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Jahangir Hardware and Electric",
      lat: 23.632796,
      lng: 90.524713,
      address: "Fulhor Islamia Super Market,Bandor,Narayangong",
      contactNumber: "01712897388",
      contactPerson: "Md. Jahangir"
    },
    salesCenterName: null
  },
  {
    id: 330,
    division: "Dhaka",
    district: "Narayanganj",
    thana: "Narayanganj Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Razib Electric",
      lat: 23.619838,
      lng: 90.504649,
      address: "Dostola Kalir Bazar,Narayangong",
      contactNumber: "01681183522",
      contactPerson: "Md.Razib"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Narayangong Sales Center",
      lat: 23.623740,
      lng: 90.500479,
      address: "Khaja Super Market,Chasara More.Narayangong",
      contactNumber: "01729204607",
      contactPerson: "Md.Nazmul Hossain"
    }
  },
  {
    id: 331,
    division: "Dhaka",
    district: "Narayanganj",
    thana: "Rupganj",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Arshi Electric",
      lat: 23.784669,
      lng: 90.566702,
      address: "Bhulta Bazar Golakandail",
      contactNumber: "01708100840",
      contactPerson: "Md.Kawsir Fokir"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Narsingdi Sales Center",
      lat: 23.933838,
      lng: 90.707247,
      address: "Rofiqul islam molla tower 3rd floor Zeel Khana more Narsingdi",
      contactNumber: "01322878115",
      contactPerson: "Md.OsmanGoni"
    }
  },
  {
    id: 332,
    division: "Dhaka",
    district: "Narayanganj",
    thana: "Sonargaon",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Jahangir Hardware and Electric",
      lat: 23.632796,
      lng: 90.524713,
      address: "Fulhor Islamia Super Market,Bandor,Narayangong",
      contactNumber: "01712897388",
      contactPerson: "Md. Jahangir"
    },
    salesCenterName: null
  },

  // Tangail District (333-344)
  {
    id: 333,
    division: "Dhaka",
    district: "Tangail",
    thana: "Basail",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/s Israt Electric House",
      lat: 24.259630,
      lng: 89.918545,
      address: "Vivekanonda School Market, Bottola Tangail",
      contactNumber: "01725006175",
      contactPerson: "Md.Sirajul Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Tangail Sales Center",
      lat: 24.257269,
      lng: 89.916989,
      address: "795 Zila Sador Road Akur Takur Para Tangail",
      contactNumber: "01729204630",
      contactPerson: "Pronab Kumar Choudhury"
    }
  },
  {
    id: 334,
    division: "Dhaka",
    district: "Tangail",
    thana: "Bhuapur",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "SM Enterprise",
      lat: 24.480177,
      lng: 89.973582,
      address: "Old Bus Stand, Ghatail,Tangail",
      contactNumber: "01753035800",
      contactPerson: ".Main Akanda"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Tangail Sales Center",
      lat: 24.257269,
      lng: 89.916989,
      address: "796 Zila Sador Road Akur Takur Para Tangail",
      contactNumber: "01729204631",
      contactPerson: "Pronab Kumar Choudhury"
    }
  },
  {
    id: 335,
    division: "Dhaka",
    district: "Tangail",
    thana: "Delduar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/s Israt Electric House",
      lat: 24.259630,
      lng: 89.918500,
      address: "Vivekanonda School Market,Bottola, Tangail",
      contactNumber: "01725006175",
      contactPerson: "Md.Sirajul Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Tangail Sales Center",
      lat: 24.257269,
      lng: 89.916989,
      address: "797 Zila Sador Road Akur Takur Para Tangail",
      contactNumber: "01729204632",
      contactPerson: "Pronab Kumar Choudhury"
    }
  },
  {
    id: 336,
    division: "Dhaka",
    district: "Tangail",
    thana: "Ghatail",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "SM Enterprise",
      lat: 24.480177,
      lng: 89.973582,
      address: "Old Bus Stand, Ghatail,Tanail",
      contactNumber: "01753035800",
      contactPerson: "Main Akada"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Tangail Sales Center",
      lat: 24.257269,
      lng: 89.916989,
      address: "798 Zila Sador Road Akur Takur Para Tangail",
      contactNumber: "01729204633",
      contactPerson: "Pronab Kumar Choudhury"
    }
  },
  {
    id: 337,
    division: "Dhaka",
    district: "Tangail",
    thana: "Gopalpur",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Muslim Traders",
      lat: 24.612793,
      lng: 90.029111,
      address: "Shathi Holl Road, Modhupur, Tangail",
      contactNumber: "01727350165",
      contactPerson: "Md. Akhtaruzzaman"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Tangail Sales Center",
      lat: 24.257269,
      lng: 89.916989,
      address: "799 Zila Sador Road Akur Takur Para Tangail",
      contactNumber: "01729204634",
      contactPerson: "Pronab Kumar Choudhury"
    }
  },
  {
    id: 338,
    division: "Dhaka",
    district: "Tangail",
    thana: "Madhupur",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Muslim Traders",
      lat: 24.612793,
      lng: 90.029111,
      address: "Shathi Holl Road, Modhupur, Tangail",
      contactNumber: "01727350165",
      contactPerson: "Md. Akhtaruzzaman"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Tangail Sales Center",
      lat: 24.257269,
      lng: 89.916989,
      address: "800 Zila Sador Road Akur Takur Para Tangail",
      contactNumber: "01729204635",
      contactPerson: "Pronab Kumar Choudhury"
    }
  },
  {
    id: 339,
    division: "Dhaka",
    district: "Tangail",
    thana: "Mirzapur",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Tangail Sales Center",
      lat: 24.257269,
      lng: 89.916989,
      address: "801 Zila Sador Road Akur Takur Para Tangail",
      contactNumber: "01729204636",
      contactPerson: "Pronab Kumar Choudhury"
    }
  },
  {
    id: 340,
    division: "Dhaka",
    district: "Tangail",
    thana: "Nagarpur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/s Israt Electric House",
      lat: 24.259630,
      lng: 89.918545,
      address: "Vivekanonda School Market,Bottola Tangail",
      contactNumber: "01725006175",
      contactPerson: "Md.Sirajul Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Tangail Sales Center",
      lat: 24.257269,
      lng: 89.916989,
      address: "802 Zila Sador Road Akur Takur Para Tangail",
      contactNumber: "01729204637",
      contactPerson: "Pronab Kumar Choudhury"
    }
  },
  {
    id: 341,
    division: "Dhaka",
    district: "Tangail",
    thana: "Sakhipur",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Tangail Sales Center",
      lat: 24.257269,
      lng: 89.916989,
      address: "795 Zila Sador Road Akur Takur Para Tangail",
      contactNumber: "01729204630",
      contactPerson: "Pronab Kumar Choudhury"
    }
  },
  {
    id: 342,
    division: "Dhaka",
    district: "Tangail",
    thana: "Tangail Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/s Israt Electric House",
      lat: 24.259630,
      lng: 89.918540,
      address: "Vivekanonda School Market, Bottola Tangail",
      contactNumber: "01725006175",
      contactPerson: "Md. Sirajul Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Tangail Sales Center",
      lat: 24.257269,
      lng: 89.916989,
      address: "795 Zila Sador Road Akur Takur Para Tangail",
      contactNumber: "01729204630",
      contactPerson: "Pronab Kumar Choudhury"
    }
  },
  {
    id: 343,
    division: "Dhaka",
    district: "Tangail",
    thana: "Kalihati",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "SM Enterprise",
      lat: 24.480177,
      lng: 89.973582,
      address: "Old Bus Stand, Ggatail, Tangail",
      contactNumber: "0153035800",
      contactPerson: "Main Akada"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Tangail Sales Center",
      lat: 24.257269,
      lng: 89.916989,
      address: "795 Zila Sador Road Akur Takur Para Tangail",
      contactNumber: "01729204630",
      contactPerson: "Pronab Kumar Choudhury"
    }
  },
  {
    id: 344,
    division: "Dhaka",
    district: "Tangail",
    thana: "Dhanbari",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Muslim Traders",
      lat: 24.612793,
      lng: 90.029110,
      address: "Shathi Holl Road,Modhupur, Tangail",
      contactNumber: "01727350165",
      contactPerson: "Md. Akhtaruzzaman"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Tangail Sales Center",
      lat: 24.257269,
      lng: 89.916989,
      address: "795 Zila Sador Road Akur Takur Para Tangail",
      contactNumber: "01729204630",
      contactPerson: "Pronab Kumar Choudhury"
    }
  },

  // Kishoreganj District (345-357)
  {
    id: 345,
    division: "Dhaka",
    district: "Kishoreganj",
    thana: "Itna",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Zakir Electric",
      lat: 24.529062,
      lng: 91.096521,
      address: "Puratanbash Mahal,Karimganj,Kishorigamj",
      contactNumber: "01324 432138",
      contactPerson: "Md.Rakib Hossen"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Narshingdi Sales Center",
      lat: 23.933838,
      lng: 90.707247,
      address: "gowrango bazar kishoregonj sadar ,Kishoregonj",
      contactNumber: "01729204686",
      contactPerson: "Md Asaduzzaman"
    }
  },
  {
    id: 346,
    division: "Dhaka",
    district: "Kishoreganj",
    thana: "Katiadi",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Ramisa Electric & Electronics",
      lat: 24.249996,
      lng: 90.795071,
      address: "C&B Road Kotiardi Bazar",
      contactNumber: "01723009774",
      contactPerson: "Md. Al Amin"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Narshingdi Sales Center",
      lat: 23.933838,
      lng: 90.707247,
      address: "gowrango bazar kishoregonj sadar ,Kishoregonj",
      contactNumber: "01729204686",
      contactPerson: "Md Asaduzzaman"
    }
  },
  {
    id: 347,
    division: "Dhaka",
    district: "Kishoreganj",
    thana: "Bhairab",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Ujala Electric Center",
      lat: 24.046457,
      lng: 90.986702,
      address: "Fakhrul Alom Akkas Road Bhairob",
      contactNumber: "01685759102",
      contactPerson: "Mozammil Hossain"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Narshingdi Sales Center",
      lat: 23.933838,
      lng: 90.707247,
      address: "gowrango bazar kishoregonj sadar ,Kishoregonj",
      contactNumber: "01729204686",
      contactPerson: "Md Asaduzzaman"
    }
  },
  {
    id: 348,
    division: "Dhaka",
    district: "Kishoreganj",
    thana: "Tarail",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Zakir Electric",
      lat: 24.549618,
      lng: 90.891929,
      address: "Puratanbash Mahal,Karimganj,Kishorigamj",
      contactNumber: "01324 432138",
      contactPerson: "Md.Rakib Hossen"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Narshingdi Sales Center",
      lat: 23.933838,
      lng: 90.707247,
      address: "gowrango bazar kishoregonj sadar ,Kishoregonj",
      contactNumber: "01729204686",
      contactPerson: "Md Asaduzzaman"
    }
  },
  {
    id: 349,
    division: "Dhaka",
    district: "Kishoreganj",
    thana: "Hossainpur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Shakib Electronics",
      lat: 24.416630,
      lng: 90.655404,
      address: "Gourango Bazar,Kishoreganj",
      contactNumber: "01322 878179",
      contactPerson: "Md.Alamgir Hossin"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Narshingdi Sales Center",
      lat: 23.933838,
      lng: 90.707247,
      address: "gowrango bazar kishoregonj sadar ,Kishoregonj",
      contactNumber: "01729204686",
      contactPerson: "Md Asaduzzaman"
    }
  },
  {
    id: 350,
    division: "Dhaka",
    district: "Kishoreganj",
    thana: "Pakundia",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Shakib Electronics",
      lat: 24.327187,
      lng: 90.679027,
      address: "Gourango Bazar,Kishoreganj",
      contactNumber: "01322 878179",
      contactPerson: "Md.Alamgir Hossin"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Narshingdi Sales Center",
      lat: 23.933838,
      lng: 90.707247,
      address: "gowrango bazar kishoregonj sadar ,Kishoregonj",
      contactNumber: "01729204686",
      contactPerson: "Md Asaduzzaman"
    }
  },
  {
    id: 351,
    division: "Dhaka",
    district: "Kishoreganj",
    thana: "Kuliarchar",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Ujala Electric Center",
      lat: 24.046457,
      lng: 90.986702,
      address: "Fakhrul Alom Akkas rd Bhairob",
      contactNumber: "01685759102",
      contactPerson: "Mozammil Hossain"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Narshingdi Sales Center",
      lat: 23.933838,
      lng: 90.707247,
      address: "gowrango bazar kishoregonj sadar ,Kishoregonj",
      contactNumber: "01729204686",
      contactPerson: "Md Asaduzzaman"
    }
  },
  {
    id: 352,
    division: "Dhaka",
    district: "Kishoreganj",
    thana: "Kishoreganj Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Shakib Electronics",
      lat: 24.434926,
      lng: 90.783420,
      address: "Gourango Bazar,Kishoreganj",
      contactNumber: "01322 878179",
      contactPerson: "Md.Alamgir Hossin"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Narshingdi Sales Center",
      lat: 23.933838,
      lng: 90.707247,
      address: "gowrango bazar kishoregonj sadar ,Kishoregonj",
      contactNumber: "01729204686",
      contactPerson: "Md Asaduzzaman"
    }
  },
  {
    id: 353,
    division: "Dhaka",
    district: "Kishoreganj",
    thana: "Karimgonj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Zakir Electric",
      lat: 24.466399,
      lng: 90.868160,
      address: "Puratanbash Mahal,Karimganj,Kishorigamj",
      contactNumber: "01324 432138",
      contactPerson: "Md.Rakib Hossen"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Narshingdi Sales Center",
      lat: 23.933838,
      lng: 90.707247,
      address: "gowrango bazar kishoregonj sadar ,Kishoregonj",
      contactNumber: "01729204686",
      contactPerson: "Md Asaduzzaman"
    }
  },
  {
    id: 354,
    division: "Dhaka",
    district: "Kishoreganj",
    thana: "Bajitpur",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Ramisa Electric & Electronics",
      lat: 24.249996,
      lng: 90.790710,
      address: "C&B Road Kotiardi Bazar",
      contactNumber: "01723009774",
      contactPerson: "Md. Al Amin"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Narshingdi Sales Center",
      lat: 23.933838,
      lng: 90.707247,
      address: "gowrango bazar kishoregonj sadar ,Kishoregonj",
      contactNumber: "01729204686",
      contactPerson: "Md Asaduzzaman"
    }
  },
  {
    id: 355,
    division: "Dhaka",
    district: "Kishoreganj",
    thana: "Austagram",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Zakir Electric",
      lat: 24.274915,
      lng: 91.104039,
      address: "Puratanbash Mahal,Karimganj,Kishoriganj",
      contactNumber: "01324 432138",
      contactPerson: "Rakib Hossen"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Kishoriganj Sales Center",
      lat: 24.274915,
      lng: 91.104039,
      address: "gowrango bazar kishoregonj sadar ,Kishoregonj",
      contactNumber: "01729 204686",
      contactPerson: "Md Asaduzzaman"
    }
  },
  {
    id: 356,
    division: "Dhaka",
    district: "Kishoreganj",
    thana: "Mithamoin",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Zakir Electric",
      lat: 24.414647,
      lng: 91.056123,
      address: "Puratanbash Mahal,Karimganj,Kishorigamj",
      contactNumber: "01324 432138",
      contactPerson: "Md.Rakib Hossen"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Kishoriganj Sales Center",
      lat: 24.274915,
      lng: 91.104039,
      address: "gowrango bazar kishoregonj sadar ,Kishoregonj",
      contactNumber: "01729204686",
      contactPerson: "Md Asaduzzaman"
    }
  },
  {
    id: 357,
    division: "Dhaka",
    district: "Kishoreganj",
    thana: "Nikli",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Ramisa Electric & Electronics",
      lat: 24.249996,
      lng: 90.790710,
      address: "C&B Road Kotiardi Bazar",
      contactNumber: "01723009774",
      contactPerson: "Md. Al Amin"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Narsingdi Sales Center",
      lat: 23.933838,
      lng: 90.707247,
      address: "gowrango bazar kishoregonj sadar ,Kishoregonj",
      contactNumber: "01729204686",
      contactPerson: "Md Asaduzzaman"
    }
  },

  // Manikganj District (358-364)
  {
    id: 358,
    division: "Dhaka",
    district: "Manikganj",
    thana: "Harirampur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/s Maisha Electric",
      lat: 23.859804,
      lng: 90.006403,
      address: "Shohid Rofiq Sorok,Manikgonj Sadar,Manikgonj",
      contactNumber: "01912181396",
      contactPerson: "Md. Zohirul Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Manikgonj Sales Center",
      lat: 23.855821,
      lng: 90.001203,
      address: "Bewtha Road,Manikgonj Sador,Manikgonj",
      contactNumber: "01709652935",
      contactPerson: "Md.Al-Amin"
    }
  },
  {
    id: 359,
    division: "Dhaka",
    district: "Manikganj",
    thana: "Saturia",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/s Maisha Electric",
      lat: 23.859804,
      lng: 90.006403,
      address: "Shohid Rofiq Sorok,Manikgonj Sadar,Manikgonj",
      contactNumber: "01912181396",
      contactPerson: "Md. Zohirul Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Manikgonj Sales Center",
      lat: 23.855821,
      lng: 90.001203,
      address: "Bewtha Road,Manikgonj Sador,Manikgonj",
      contactNumber: "01709652935",
      contactPerson: "Md.Al-Amin"
    }
  },
  {
    id: 360,
    division: "Dhaka",
    district: "Manikganj",
    thana: "Manikganj Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/s Maisha Electric",
      lat: 23.859804,
      lng: 90.006403,
      address: "Shohid Rofiq Sorok,Manikgonj Sadar,Manikgonj",
      contactNumber: "01912181396",
      contactPerson: "Md. Zohirul Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Manikgonj Sales Center",
      lat: 23.855821,
      lng: 90.001203,
      address: "Bewtha Road,Manikgonj Sador,Manikgonj",
      contactNumber: "01709652935",
      contactPerson: "Md.Al-Amin"
    }
  },
  {
    id: 361,
    division: "Dhaka",
    district: "Manikganj",
    thana: "Gior",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/s Maisha Electric",
      lat: 23.859804,
      lng: 90.006403,
      address: "Shohid Rofiq Sorok,Manikgonj Sadar,Manikgonj",
      contactNumber: "01912181396",
      contactPerson: "Md. Zohirul Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Manikgonj Sales Center",
      lat: 23.855821,
      lng: 90.001203,
      address: "Bewtha Road,Manikgonj Sador,Manikgonj",
      contactNumber: "01709652935",
      contactPerson: "Md.Al-Amin"
    }
  },
  {
    id: 362,
    division: "Dhaka",
    district: "Manikganj",
    thana: "Shibaloy",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/s Maisha Electric",
      lat: 23.859804,
      lng: 90.006403,
      address: "Shohid Rofiq Sorok,Manikgonj Sadar,Manikgonj",
      contactNumber: "01912181396",
      contactPerson: "Md. Zohirul Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Manikgonj Sales Center",
      lat: 23.855821,
      lng: 90.001203,
      address: "Bewtha Road,Manikgonj Sador,Manikgonj",
      contactNumber: "01709652935",
      contactPerson: "Md.Al-Amin"
    }
  },
  {
    id: 363,
    division: "Dhaka",
    district: "Manikganj",
    thana: "Doulatpur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/s Maisha Electric",
      lat: 23.859804,
      lng: 90.006403,
      address: "Shohid Rofiq Sorok,Manikgonj Sadar,Manikgonj",
      contactNumber: "01912181396",
      contactPerson: "Md. Zohirul Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Manikgonj Sales Center",
      lat: 23.855821,
      lng: 90.001203,
      address: "Bewtha Road,Manikgonj Sador,Manikgonj",
      contactNumber: "01709652935",
      contactPerson: "Md.Al-Amin"
    }
  },
  {
    id: 364,
    division: "Dhaka",
    district: "Manikganj",
    thana: "Singiar",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Mollah Traders",
      lat: 23.806387,
      lng: 90.208176,
      address: "Jaigir Bazar,Singair,Manikgonj",
      contactNumber: "01643488891",
      contactPerson: "Md. Masud Mollah"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Manikgonj Sales Center",
      lat: 23.855821,
      lng: 90.001203,
      address: "Bewtha Road,Manikgonj Sador,Manikgonj",
      contactNumber: "01709652935",
      contactPerson: "Md.Al-Amin"
    }
  },

  // Dhaka District (365-369)
  {
    id: 365,
    division: "Dhaka",
    district: "Dhaka",
    thana: "Savar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Rajoshree Traders",
      lat: 23.847873,
      lng: 90.256917,
      address: "A-32,Bazar Road,Savar,Dhaka",
      contactNumber: "01728483047",
      contactPerson: "Sree Rajosh Chakroborti"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Savar Sales Center",
      lat: 23.851716,
      lng: 90.259373,
      address: "RS Tower Near by Rana Palaza,Savar Bus Stand,Savar,Dhaka",
      contactNumber: "01708830364",
      contactPerson: "Md.Shaharul Islam"
    }
  },
  {
    id: 366,
    division: "Dhaka",
    district: "Dhaka",
    thana: "Dhamrai",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Sarif Electric & Electronics House",
      lat: 24.018582,
      lng: 90.138643,
      address: "Dhantara Bazar, Dhamri,Dhaka",
      contactNumber: "01921645533",
      contactPerson: "Md. Sariful Islam"
    },
    salesCenterName: null
  },
  {
    id: 367,
    division: "Dhaka",
    district: "Dhaka",
    thana: "Keraniganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Madaripur Electric 1",
      lat: 23.706876,
      lng: 90.399346,
      address: "Zinzira Bazar, Besite Kaderia Sinema Holl,Keranigong,Dhaka.",
      contactNumber: "01924009473",
      contactPerson: "Hasan Matbor"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Keranigong Sales Center",
      lat: 23.701191,
      lng: 90.397752,
      address: "Kodomtoli Chowrasta, Keraniganj, Dhaka",
      contactNumber: "01709816766",
      contactPerson: "Farhad Ahmed"
    }
  },
  {
    id: 368,
    division: "Dhaka",
    district: "Dhaka",
    thana: "Nawabganj",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M\S Babul Sanitary & Tiles",
      lat: 23.578522,
      lng: 90.143847,
      address: "Megola Bazar, Dohar, Dhaka",
      contactNumber: "01829116154",
      contactPerson: "Md Babul Mia"
    },
    salesCenterName: null
  },
  {
    id: 369,
    division: "Dhaka",
    district: "Dhaka",
    thana: "Dohar",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M\S Babul Sanitary & Tiles",
      lat: 23.578522,
      lng: 90.143847,
      address: "Megola Bazar, Dohar, Dhaka",
      contactNumber: "01829116154",
      contactPerson: "Md Babul Mia"
    },
    salesCenterName: null
  },

  // Munshiganj District (370-375)
  {
    id: 370,
    division: "Dhaka",
    district: "Munshiganj",
    thana: "Munshiganj Sadar",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Modina Electric",
      lat: 23.556129,
      lng: 90.533626,
      address: "Poro Market, Munshiganj Sadar",
      contactNumber: "01642995651",
      contactPerson: "Md Abu Taleb"
    },
    salesCenterName: null
  },
  {
    id: 371,
    division: "Dhaka",
    district: "Munshiganj",
    thana: "Sreenagar",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M\S Babul Sanitary & Tiles",
      lat: 23.578522,
      lng: 90.143847,
      address: "Megola Bazar, Dohar, Dhaka",
      contactNumber: "01829116154",
      contactPerson: "Md Babul Mia"
    },
    salesCenterName: null
  },
  {
    id: 372,
    division: "Dhaka",
    district: "Munshiganj",
    thana: "Sirajdikhan",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Mayer Doa Electric And Hardware",
      lat: 23.615775,
      lng: 90.332825,
      address: "Nimtoli bazar, Sirajdikhan",
      contactNumber: "018866999112",
      contactPerson: "Md Sahadat"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 373,
    division: "Dhaka",
    district: "Munshiganj",
    thana: "Louhajanj",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Modina Electric",
      lat: 23.556129,
      lng: 90.533626,
      address: "Poro Market, Munshiganj Sadar",
      contactNumber: "01642995651",
      contactPerson: "Md Abu Taleb"
    },
    salesCenterName: null
  },
  {
    id: 374,
    division: "Dhaka",
    district: "Munshiganj",
    thana: "Gajaria",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Jahangir Hardware and Electric",
      lat: 23.632796,
      lng: 90.524713,
      address: "Fulhor Islamia Super Market,Bandor,Narayangong",
      contactNumber: "01712897388",
      contactPerson: "Md. Jahangir"
    },
    salesCenterName: null
  },
  {
    id: 375,
    division: "Dhaka",
    district: "Munshiganj",
    thana: "Tongibari",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Modina Electric",
      lat: 23.556129,
      lng: 90.533626,
      address: "Poro Market, Munshiganj Sadar",
      contactNumber: "01642995651",
      contactPerson: "Md Abu Taleb"
    },
    salesCenterName: null
  },

  // Rajbari District (376-380)
  {
    id: 376,
    division: "Dhaka",
    district: "Rajbari",
    thana: "Rajbari Sadar",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Mijan Enterprise",
      lat: 23.763522,
      lng: 89.645984,
      address: "Rail Bazar, Rajbari Sadar, Rajbari",
      contactNumber: "01400540083",
      contactPerson: "Md. Mijan Hossain"
    },
    salesCenterName: null
  },
  {
    id: 377,
    division: "Dhaka",
    district: "Rajbari",
    thana: "Goalanda",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Mizan Enterprise",
      lat: 23.724426,
      lng: 89.747070,
      address: "Station Road,Rajbari",
      contactNumber: "01322878186",
      contactPerson: "Md. Fayaze Hossain"
    },
    salesCenterName: null
  },
  {
    id: 378,
    division: "Dhaka",
    district: "Rajbari",
    thana: "Pangsa",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Molla & Sons",
      lat: 23.787798,
      lng: 89.417095,
      address: "Bazar Road,Pangsha, Rajbari",
      contactNumber: "01722155717",
      contactPerson: "Md. Sayedur Rahman"
    },
    salesCenterName: null
  },
  {
    id: 379,
    division: "Dhaka",
    district: "Rajbari",
    thana: "Baliakandi",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Mizan Enterprise",
      lat: 23.636309,
      lng: 89.550189,
      address: "Station Road,Rajbari",
      contactNumber: "01322878186",
      contactPerson: "Md. Fayaze Hossain"
    },
    salesCenterName: null
  },
  {
    id: 380,
    division: "Dhaka",
    district: "Rajbari",
    thana: "Kalukhali",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Mollah & Sons",
      lat: 23.767246,
      lng: 89.481051,
      address: "Bazar road,Pangsh,Jarbri",
      contactNumber: "01322878296",
      contactPerson: "Md.Riad Hossain"
    },
    salesCenterName: null
  },

  // Madaripur District (381-384)
  {
    id: 381,
    division: "Dhaka",
    district: "Madaripur",
    thana: "Madaripur Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Al-Hera Electric",
      lat: 23.166695,
      lng: 90.194739,
      address: "Kuckrial,Eaterpol,Madaripur",
      contactNumber: "01715614872",
      contactPerson: "Md Faruk Hossen Mridha"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 382,
    division: "Dhaka",
    district: "Madaripur",
    thana: "Shibchar",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Paschor Electric & Senatary",
      lat: 23.400724,
      lng: 90.153122,
      address: "Girls School Road,Paschor,Bazar,Shibchor,Madaripur",
      contactNumber: "",
      contactPerson: ""
    },
    salesCenterName: null
  },
  {
    id: 383,
    division: "Dhaka",
    district: "Madaripur",
    thana: "Kalkini",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Al-Hera Electric",
      lat: 23.166695,
      lng: 90.194739,
      address: "Kuckrial,Eaterpol,Madaripur",
      contactNumber: "01715614872",
      contactPerson: "Md Faruk Hossen Mridha"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 384,
    division: "Dhaka",
    district: "Madaripur",
    thana: "Rajoir",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Al-Hera Electric",
      lat: 23.166695,
      lng: 90.194739,
      address: "Kuckrial,Eaterpol,Madaripur",
      contactNumber: "01715614872",
      contactPerson: "Md Faruk Hossen Mridha"
    },
    fscName: null,
    salesCenterName: null
  },

  // Gopalganj District (385-389)
  {
    id: 385,
    division: "Dhaka",
    district: "Gopalganj",
    thana: "Gopalganj Sadar",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Al-Kador Electronics & Electric",
      lat: 22.990159,
      lng: 89.989485,
      address: "City Super Market,Ghagor Bazar,Kotalipara,Gopalgonj",
      contactNumber: "01711667866",
      contactPerson: "Md Shadat Hossen Daria"
    },
    salesCenterName: null
  },
  {
    id: 386,
    division: "Dhaka",
    district: "Gopalganj",
    thana: "Kashiani",
    dbName: null,
    fscName: null,
    salesCenterName: null
  },
  {
    id: 387,
    division: "Dhaka",
    district: "Gopalganj",
    thana: "Tungipara",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Al-Kador Electronics & Electric",
      lat: 22.990159,
      lng: 89.989485,
      address: "City Super Market,Ghagor Bazar,Kotalipara,Gopalgonj",
      contactNumber: "01711667866",
      contactPerson: "Md Shadat Hossen Daria"
    },
    salesCenterName: null
  },
  {
    id: 388,
    division: "Dhaka",
    district: "Gopalganj",
    thana: "Kotalipara",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Al-Kador Electronics & Electric",
      lat: 22.990159,
      lng: 89.989485,
      address: "City Super Market,Ghagor Bazar,Kotalipara,Gopalgonj",
      contactNumber: "01711667866",
      contactPerson: "Md Shadat Hossen Daria"
    },
    salesCenterName: null
  },
  {
    id: 389,
    division: "Dhaka",
    district: "Gopalganj",
    thana: "Muksudpur",
    dbName: null,
    fscName: null,
    salesCenterName: null
  },

  // Faridpur District (390-398)
  {
    id: 390,
    division: "Dhaka",
    district: "Faridpur",
    thana: "Faridpur Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Arko Traders",
      lat: 23.599225,
      lng: 89.827076,
      address: "Golchamot, Faridpur Sadar, Faridpur",
      contactNumber: "01718556480",
      contactPerson: "Tarun Kumar Biswas"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Faridpur Sales Center",
      lat: 23.601708,
      lng: 89.828753,
      address: "Karim Mansion, Mujib Sarak, Goalchamot, Faridpur",
      contactNumber: "01709816706",
      contactPerson: "Monowoar Hossaim"
    }
  },
  {
    id: 391,
    division: "Dhaka",
    district: "Faridpur",
    thana: "Alfadanga",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "New Digonto Enterprise",
      lat: 23.287647,
      lng: 89.687566,
      address: "College Road ,Bailmari,Faridpur",
      contactNumber: "01709634221",
      contactPerson: "Al-Amin"
    },
    salesCenterName: null
  },
  {
    id: 392,
    division: "Dhaka",
    district: "Faridpur",
    thana: "Boalmari",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "New Digonto Enterprise",
      lat: 23.384362,
      lng: 89.684725,
      address: "Mohila college Road Boailmari, Faridpur",
      contactNumber: "01737304243",
      contactPerson: "Md. Shimul"
    },
    salesCenterName: null
  },
  {
    id: 393,
    division: "Dhaka",
    district: "Faridpur",
    thana: "Sadarpur",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Maa Enterprise",
      lat: 23.470778,
      lng: 90.040468,
      address: "Pachchor,Shipchor,",
      contactNumber: "01322878202",
      contactPerson: "Md.Miraz Mhamud"
    },
    salesCenterName: null
  },
  {
    id: 394,
    division: "Dhaka",
    district: "Faridpur",
    thana: "Nagarkanda",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Orko Traders",
      lat: 23.414654,
      lng: 89.891775,
      address: "Sharnokhutir Market ,Faridpur",
      contactNumber: "01322878245",
      contactPerson: "Raj Kumar"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 395,
    division: "Dhaka",
    district: "Faridpur",
    thana: "Bhanga",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Ma Enterprise",
      lat: 23.384786,
      lng: 89.981895,
      address: "Bondhorkhula Chourasta, Pachour, Bhanga",
      contactNumber: "01920232921",
      contactPerson: "Rana Bapari"
    },
    salesCenterName: null
  },
  {
    id: 396,
    division: "Dhaka",
    district: "Faridpur",
    thana: "Charbhadrasan",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Orko Traders",
      lat: 23.583753,
      lng: 89.990701,
      address: "Sharnokhutir Market ,Faridpur",
      contactNumber: "01322878245",
      contactPerson: "Raj Kumar"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 397,
    division: "Dhaka",
    district: "Faridpur",
    thana: "Madhukhali",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Morim Electric",
      lat: 23.543985,
      lng: 89.625975,
      address: "Courastar Mor, oppsite Islami bank, modhukhali, Faridpur",
      contactNumber: "01749872293",
      contactPerson: "Md. Muhid Islam"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 398,
    division: "Dhaka",
    district: "Faridpur",
    thana: "Saltha",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Orko Traders",
      lat: 23.476340,
      lng: 89.813221,
      address: "Sharnokhutir Market ,Faridpur",
      contactNumber: "01322878245",
      contactPerson: "Raj Kumar"
    },
    fscName: null,
    salesCenterName: null
  },
  // Rangpur Division (ID 399-456) ও Mymensingh Division (ID 457-491) 
  // ============= RANGPUR DIVISION =============
  // Panchagarh District (399-403)
  {
    id: 399,
    division: "Rangpur",
    district: "Panchagarh",
    thana: "Panchagarh Sadar",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Alim Enterprise",
      lat: 26.411092,
      lng: 88.558454,
      address: "Jagdal Bazar, Sadar, Panchagarh.",
      contactNumber: "01324432132",
      contactPerson: "Abdus Salam"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Thakurgaon Sales Center",
      lat: 26.032974,
      lng: 88.464147,
      address: "Zilla Parishad Market, Thakurgaon.",
      contactNumber: "01324432100",
      contactPerson: "Md Rakib Mia"
    }
  },
  {
    id: 400,
    division: "Rangpur",
    district: "Panchagarh",
    thana: "Debiganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Toufika Electric",
      lat: 26.198253,
      lng: 88.555707,
      address: "Boda Bazar, Panchagarh.",
      contactNumber: "01322878147",
      contactPerson: "Abdul Mojid"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Thakurgaon Sales Center",
      lat: 26.032974,
      lng: 88.464147,
      address: "Zilla Parishad Market, Thakurgaon.",
      contactNumber: "01324432100",
      contactPerson: "Md Rakib Mia"
    }
  },
  {
    id: 401,
    division: "Rangpur",
    district: "Panchagarh",
    thana: "Boda",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Toufika Electric",
      lat: 26.198253,
      lng: 88.555707,
      address: "Boda Bazar, Panchagarh.",
      contactNumber: "01322878147",
      contactPerson: "Abdul Mojid"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Thakurgaon Sales Center",
      lat: 26.032974,
      lng: 88.464147,
      address: "Zilla Parishad Market, Thakurgaon.",
      contactNumber: "01324432100",
      contactPerson: "Md Rakib Mia"
    }
  },
  {
    id: 402,
    division: "Rangpur",
    district: "Panchagarh",
    thana: "Atwari",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Alim Enterprise",
      lat: 26.411092,
      lng: 88.558454,
      address: "Jagdal Bazar, Sadar, Panchagarh.",
      contactNumber: "01324432132",
      contactPerson: "Abdus Salam"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Thakurgaon Sales Center",
      lat: 26.032974,
      lng: 88.464147,
      address: "Zilla Parishad Market, Thakurgaon.",
      contactNumber: "01324432100",
      contactPerson: "Md Rakib Mia"
    }
  },
  {
    id: 403,
    division: "Rangpur",
    district: "Panchagarh",
    thana: "Tetulia",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Alim Enterprise",
      lat: 26.411092,
      lng: 88.558454,
      address: "Jagdal Bazar, Sadar, Panchagarh.",
      contactNumber: "01324432132",
      contactPerson: "Abdus Salam"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Thakurgaon Sales Center",
      lat: 26.032974,
      lng: 88.464147,
      address: "Zilla Parishad Market, Thakurgaon.",
      contactNumber: "01324432100",
      contactPerson: "Md Rakib Mia"
    }
  },

  // Dinajpur District (404-416)
  {
    id: 404,
    division: "Rangpur",
    district: "Dinajpur",
    thana: "Nawabganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Adiba Furniture",
      lat: 25.381464,
      lng: 88.990229,
      address: "College Bazar, Birampur, Dinajpur.",
      contactNumber: "01322878126",
      contactPerson: "Abul Kalam Azad"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Dinajpur Sales Center",
      lat: 25.630765,
      lng: 88.635996,
      address: "Academy School Road, Gonesh Tola, Dinajpur.",
      contactNumber: "01709634209",
      contactPerson: "Md Rasel PK"
    }
  },
  {
    id: 405,
    division: "Rangpur",
    district: "Dinajpur",
    thana: "Birganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Maa Electric",
      lat: 25.863639,
      lng: 88.652326,
      address: "College Road, Birgonj, Dinajpur.",
      contactNumber: "01324432141",
      contactPerson: "H.R.Badhon"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Dinajpur Sales Center",
      lat: 25.630765,
      lng: 88.635996,
      address: "Academy School Road, Gonesh Tola, Dinajpur.",
      contactNumber: "01709634209",
      contactPerson: "Md Rasel PK"
    }
  },
  {
    id: 406,
    division: "Rangpur",
    district: "Dinajpur",
    thana: "Ghoraghat",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Rezaul Electric",
      lat: 25.297533,
      lng: 89.221072,
      address: "Ranigonj Bazar, Ghoraghat, Dinajpur.",
      contactNumber: "01322878297",
      contactPerson: "Md Limon Miah"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Dinajpur Sales Center",
      lat: 25.630765,
      lng: 88.635996,
      address: "Academy School Road, Gonesh Tola, Dinajpur.",
      contactNumber: "01709634209",
      contactPerson: "Md Rasel PK"
    }
  },
  {
    id: 407,
    division: "Rangpur",
    district: "Dinajpur",
    thana: "Birampur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Adiba Furniture",
      lat: 25.381464,
      lng: 88.990229,
      address: "College Bazar, Birampur, Dinajpur.",
      contactNumber: "01322878126",
      contactPerson: "Abul Kalam Azad"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Dinajpur Sales Center",
      lat: 25.630765,
      lng: 88.635996,
      address: "Academy School Road, Gonesh Tola, Dinajpur.",
      contactNumber: "01709634209",
      contactPerson: "Md Rasel PK"
    }
  },
  {
    id: 408,
    division: "Rangpur",
    district: "Dinajpur",
    thana: "Parbatipur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Shadik Enterprise",
      lat: 25.783412,
      lng: 88.898438,
      address: "Azizer Rahaman street,Saidpur Nilphamari",
      contactNumber: "01985750556",
      contactPerson: "Labib Shahriar"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Dinajpur Sales Center",
      lat: 25.630765,
      lng: 88.635996,
      address: "Academy School Road, Gonesh Tola, Dinajpur.",
      contactNumber: "01709634209",
      contactPerson: "Md Rasel PK"
    }
  },
  {
    id: 409,
    division: "Rangpur",
    district: "Dinajpur",
    thana: "Bochaganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Maa Electric",
      lat: 25.863639,
      lng: 88.652326,
      address: "College Road, Birgonj, Dinajpur.",
      contactNumber: "01324432141",
      contactPerson: "H.R.Badhon"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Dinajpur Sales Center",
      lat: 25.630765,
      lng: 88.635996,
      address: "Academy School Road, Gonesh Tola, Dinajpur.",
      contactNumber: "01709634209",
      contactPerson: "Md Rasel PK"
    }
  },
  {
    id: 410,
    division: "Rangpur",
    district: "Dinajpur",
    thana: "Kaharol",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Maa Electric",
      lat: 25.863639,
      lng: 88.652326,
      address: "College Road, Birgonj, Dinajpur.",
      contactNumber: "01324432141",
      contactPerson: "H.R.Badhon"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Dinajpur Sales Center",
      lat: 25.630765,
      lng: 88.635996,
      address: "Academy School Road, Gonesh Tola, Dinajpur.",
      contactNumber: "01709634209",
      contactPerson: "Md Rasel PK"
    }
  },
  {
    id: 411,
    division: "Rangpur",
    district: "Dinajpur",
    thana: "Fulbari",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Adiba Furniture",
      lat: 25.381464,
      lng: 88.990229,
      address: "College Bazar, Birampur, Dinajpur.",
      contactNumber: "01322878126",
      contactPerson: "Abul Kalam Azad"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Dinajpur Sales Center",
      lat: 25.630765,
      lng: 88.635996,
      address: "Academy School Road, Gonesh Tola, Dinajpur.",
      contactNumber: "01709634209",
      contactPerson: "Md Rasel PK"
    }
  },
  {
    id: 412,
    division: "Rangpur",
    district: "Dinajpur",
    thana: "Dinajpur Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Bondhu Electric",
      lat: 25.635855,
      lng: 88.638286,
      address: "Kalitola, Sadar, Dinajpur.",
      contactNumber: "01322878264",
      contactPerson: "Md Yead Ali"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Dinajpur Sales Center",
      lat: 25.630765,
      lng: 88.635996,
      address: "Academy School Road, Gonesh Tola, Dinajpur.",
      contactNumber: "01709634209",
      contactPerson: "Md Rasel PK"
    }
  },
  {
    id: 413,
    division: "Rangpur",
    district: "Dinajpur",
    thana: "Hakimpur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Adiba Furniture",
      lat: 25.381464,
      lng: 88.990229,
      address: "College Bazar, Birampur, Dinajpur.",
      contactNumber: "01322878126",
      contactPerson: "Abul Kalam Azad"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Dinajpur Sales Center",
      lat: 25.630765,
      lng: 88.635996,
      address: "Academy School Road, Gonesh Tola, Dinajpur.",
      contactNumber: "01709634209",
      contactPerson: "Md Rasel PK"
    }
  },
  {
    id: 414,
    division: "Rangpur",
    district: "Dinajpur",
    thana: "Khansama",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Maa Electric",
      lat: 25.863639,
      lng: 88.652326,
      address: "College Road, Birgonj, Dinajpur.",
      contactNumber: "01324432141",
      contactPerson: "H.R.Badhon"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Dinajpur Sales Center",
      lat: 25.630765,
      lng: 88.635996,
      address: "Academy School Road, Gonesh Tola, Dinajpur.",
      contactNumber: "01709634209",
      contactPerson: "Md Rasel PK"
    }
  },
  {
    id: 415,
    division: "Rangpur",
    district: "Dinajpur",
    thana: "Birol",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Bondhu Electric",
      lat: 25.635855,
      lng: 88.638286,
      address: "Kalitola, Sadar, Dinajpur.",
      contactNumber: "01322878264",
      contactPerson: "Md Yead Ali"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Dinajpur Sales Center",
      lat: 25.630765,
      lng: 88.635996,
      address: "Academy School Road, Gonesh Tola, Dinajpur.",
      contactNumber: "01709634209",
      contactPerson: "Md Rasel PK"
    }
  },
  {
    id: 416,
    division: "Rangpur",
    district: "Dinajpur",
    thana: "Chirirbandar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Bondhu Electric",
      lat: 25.635855,
      lng: 88.638286,
      address: "Kalitola, Sadar, Dinajpur.",
      contactNumber: "01322878264",
      contactPerson: "Md Yead Ali"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Dinajpur Sales Center",
      lat: 25.630765,
      lng: 88.635996,
      address: "Academy School Road, Gonesh Tola, Dinajpur.",
      contactNumber: "01709634209",
      contactPerson: "Md Rasel PK"
    }
  },

  // Lalmonirhat District (417-421)
  {
    id: 417,
    division: "Rangpur",
    district: "Lalmonirhat",
    thana: "Lalmonirhat Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Janoni Enterprise",
      lat: 25.919090,
      lng: 89.444725,
      address: "BDR gate, Uttara road,Lalmonirhat",
      contactNumber: "01723502020",
      contactPerson: "Abdur Rahim"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Lalmonirhat Sales Center",
      lat: 25.911716,
      lng: 89.431047,
      address: "House No.30 Azahar Ali(G-Floor) patgram road Lalmonirhat",
      contactNumber: "01709816722",
      contactPerson: "Md.Mizanur Rahman"
    }
  },
  {
    id: 418,
    division: "Rangpur",
    district: "Lalmonirhat",
    thana: "Kaliganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Janoni Enterprise",
      lat: 25.919090,
      lng: 89.444725,
      address: "BDR gate, Uttara road,Lalmonirhat",
      contactNumber: "01723502020",
      contactPerson: "Abdur Rahim"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Lalmonirhat Sales Center",
      lat: 25.911716,
      lng: 89.431047,
      address: "House No.30 Azahar Ali(G-Floor) patgram road Lalmonirhat",
      contactNumber: "01709816722",
      contactPerson: "Md.Mizanur Rahman"
    }
  },
  {
    id: 419,
    division: "Rangpur",
    district: "Lalmonirhat",
    thana: "Hatibandha",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Rubel Traders",
      lat: 26.206483,
      lng: 89.108304,
      address: "Borokhata Bazar Hatibandha Lalmonirhat",
      contactNumber: "01312187887",
      contactPerson: "Md.Rubel Hosen"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Lalmonirhat Sales Center",
      lat: 25.911716,
      lng: 89.431047,
      address: "House No.30 Azahar Ali(G-Floor) patgram road Lalmonirhat",
      contactNumber: "01709816722",
      contactPerson: "Md.Mizanur Rahman"
    }
  },
  {
    id: 420,
    division: "Rangpur",
    district: "Lalmonirhat",
    thana: "Patgram",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Rubel Traders",
      lat: 26.206483,
      lng: 89.108304,
      address: "Borokhata Bazar Hatibandha Lalmonirhat",
      contactNumber: "01312187887",
      contactPerson: "Md.Rubel Hosen"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Lalmonirhat Sales Center",
      lat: 25.911716,
      lng: 89.431047,
      address: "House No.30 Azahar Ali(G-Floor) patgram road Lalmonirhat",
      contactNumber: "01709816722",
      contactPerson: "Md.Mizanur Rahman"
    }
  },
  {
    id: 421,
    division: "Rangpur",
    district: "Lalmonirhat",
    thana: "Aditmari",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Janoni Enterprise",
      lat: 25.919090,
      lng: 89.444725,
      address: "BDR gate, Uttara road,Lalmonirhat",
      contactNumber: "01723502020",
      contactPerson: "Abdur Rahim"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Lalmonirhat Sales Center",
      lat: 25.911716,
      lng: 89.431047,
      address: "House No.30 Azahar Ali(G-Floor) patgram road Lalmonirhat",
      contactNumber: "01709816722",
      contactPerson: "Md.Mizanur Rahman"
    }
  },

  // Nilphamari District (422-427)
  {
    id: 422,
    division: "Rangpur",
    district: "Nilphamari",
    thana: "Syedpur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Shadik Enterprise",
      lat: 25.783412,
      lng: 88.898438,
      address: "Azizer Rahaman street,Saidpur Nilphamari",
      contactNumber: "01985750556",
      contactPerson: "Labib Shahriar"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Saidpur Sales Center",
      lat: 25.779812,
      lng: 88.897240,
      address: "Sher-E- Bangla Road, Saidpur, Nilphamari",
      contactNumber: "01777733887",
      contactPerson: "Pangkoj Devnath"
    }
  },
  {
    id: 423,
    division: "Rangpur",
    district: "Nilphamari",
    thana: "Domar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Adol Tour & Travels",
      lat: 25.929073,
      lng: 88.861294,
      address: "Dakbangla Road, Nilphamari.",
      contactNumber: "01719540608",
      contactPerson: "Md. Mahabur Rahaman"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Saidpur Sales Center",
      lat: 25.779812,
      lng: 88.897240,
      address: "Sher-E- Bangla Road, Saidpur, Nilphamari",
      contactNumber: "01777733887",
      contactPerson: "Pangkoj Devnath"
    }
  },
  {
    id: 424,
    division: "Rangpur",
    district: "Nilphamari",
    thana: "Dimla",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Jaldhaka Digital Electronics",
      lat: 26.019800,
      lng: 89.016337,
      address: "Trafiq more, Hosen market,Jaldhaka,Nilphamari",
      contactNumber: "01748924764",
      contactPerson: "Md Najmul Haqe"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Saidpur Sales Center",
      lat: 25.779812,
      lng: 88.897240,
      address: "Sher-E- Bangla Road, Saidpur, Nilphamari",
      contactNumber: "01777733887",
      contactPerson: "Pangkoj Devnath"
    }
  },
  {
    id: 425,
    division: "Rangpur",
    district: "Nilphamari",
    thana: "Jaldhaka",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Jaldhaka Digital Electronics",
      lat: 26.019800,
      lng: 89.016337,
      address: "Trafiq more, Hosen market,Jaldhaka,Nilphamari",
      contactNumber: "01748924764",
      contactPerson: "Md Najmul Haqe"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Saidpur Sales Center",
      lat: 25.779812,
      lng: 88.897240,
      address: "Sher-E- Bangla Road, Saidpur, Nilphamari",
      contactNumber: "01777733887",
      contactPerson: "Pangkoj Devnath"
    }
  },
  {
    id: 426,
    division: "Rangpur",
    district: "Nilphamari",
    thana: "Kishorganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Jaldhaka Digital Electronics",
      lat: 26.019800,
      lng: 89.016337,
      address: "Trafiq more, Hosen market,Jaldhaka,Nilphamari",
      contactNumber: "01748924764",
      contactPerson: "Md Najmul Haqe"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Saidpur Sales Center",
      lat: 25.779812,
      lng: 88.897240,
      address: "Sher-E- Bangla Road, Saidpur, Nilphamari",
      contactNumber: "01777733887",
      contactPerson: "Pangkoj Devnath"
    }
  },
  {
    id: 427,
    division: "Rangpur",
    district: "Nilphamari",
    thana: "Nilphamari Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Adol Tour & Travels",
      lat: 25.929073,
      lng: 88.861294,
      address: "Dakbangla Road, Nilphamari.",
      contactNumber: "01719540608",
      contactPerson: "Md. Mahabur Rahaman"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Saidpur Sales Center",
      lat: 25.779812,
      lng: 88.897240,
      address: "Sher-E- Bangla Road, Saidpur, Nilphamari",
      contactNumber: "01777733887",
      contactPerson: "Pangkoj Devnath"
    }
  },

  // Gaibandha District (428-434)
  {
    id: 428,
    division: "Rangpur",
    district: "Gaibandha",
    thana: "Sadullapur",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Gaibandha Sales Center",
      lat: 25.329453,
      lng: 89.540751,
      address: "Dak Bangla Mor, Sadar, Gaybandha",
      contactNumber: "01708830355",
      contactPerson: "Md. Zahurul Islam"
    }
  },
  {
    id: 429,
    division: "Rangpur",
    district: "Gaibandha",
    thana: "Gaibandha Sadar",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Gaibandha Sales Center",
      lat: 25.329453,
      lng: 89.540751,
      address: "Dak Bangla Mor, Sadar, Gaybandha",
      contactNumber: "01708830355",
      contactPerson: "Md. Zahurul Islam"
    }
  },
  {
    id: 430,
    division: "Rangpur",
    district: "Gaibandha",
    thana: "Palashbari",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "MR Traders",
      lat: 25.292420,
      lng: 89.388245,
      address: "Thutiapakur Bazar, Palashbari, Gaibandha.",
      contactNumber: "01719025265",
      contactPerson: "Md. Ripon Sarkar"
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 431,
    division: "Rangpur",
    district: "Gaibandha",
    thana: "Saghata",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Gaibandha Sales Center",
      lat: 25.329453,
      lng: 89.540751,
      address: "Dak Bangla Mor, Sadar, Gaybandha",
      contactNumber: "01708830355",
      contactPerson: "Md. Zahurul Islam"
    }
  },
  {
    id: 432,
    division: "Rangpur",
    district: "Gaibandha",
    thana: "Gobindaganj",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Shafi Electric House",
      lat: 25.129041,
      lng: 89.386419,
      address: "South Bus Stand, Gobindogonj, Gaibandha.",
      contactNumber: "01734346961",
      contactPerson: "Md. Abdur Razzaq"
    },
    salesCenterName: null
  },
  {
    id: 433,
    division: "Rangpur",
    district: "Gaibandha",
    thana: "Sundarganj",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Gaibandha Sales Center",
      lat: 25.329453,
      lng: 89.540751,
      address: "Dak Bangla Mor, Sadar, Gaybandha",
      contactNumber: "01708830355",
      contactPerson: "Md. Zahurul Islam"
    }
  },
  {
    id: 434,
    division: "Rangpur",
    district: "Gaibandha",
    thana: "Phulchari",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Gaibandha Sales Center",
      lat: 25.329453,
      lng: 89.540751,
      address: "Dak Bangla Mor, Sadar, Gaybandha",
      contactNumber: "01708830355",
      contactPerson: "Md. Zahurul Islam"
    }
  },

  // Thakurgaon District (435-439)
  {
    id: 435,
    division: "Rangpur",
    district: "Thakurgaon",
    thana: "Thakurgaon Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Arfan Electric",
      lat: 25.998937,
      lng: 88.401950,
      address: "Shibgonj Chowrasta, Sadar, Thakurgaon.",
      contactNumber: "01322878172",
      contactPerson: "Mehedy hassan"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Thakurgaon Sales Center",
      lat: 26.032974,
      lng: 88.464147,
      address: "Zilla Parishad Market, Thakurgaon.",
      contactNumber: "01324432100",
      contactPerson: "Md Rakib Mia"
    }
  },
  {
    id: 436,
    division: "Rangpur",
    district: "Thakurgaon",
    thana: "Pirganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Arfan Electric",
      lat: 25.998937,
      lng: 88.401950,
      address: "Shibgonj Chowrasta, Sadar, Thakurgaon.",
      contactNumber: "01322878172",
      contactPerson: "Mehedy hassan"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Thakurgaon Sales Center",
      lat: 26.032974,
      lng: 88.464147,
      address: "Zilla Parishad Market, Thakurgaon.",
      contactNumber: "01324432100",
      contactPerson: "Md Rakib Mia"
    }
  },
  {
    id: 437,
    division: "Rangpur",
    district: "Thakurgaon",
    thana: "Ranisankail",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Muktarul Electronics",
      lat: 25.893015,
      lng: 88.264665,
      address: "Ranisankail Bazar, Thakurgaon.",
      contactNumber: "01708830367",
      contactPerson: "Shamim Reza"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Thakurgaon Sales Center",
      lat: 26.032974,
      lng: 88.464147,
      address: "Zilla Parishad Market, Thakurgaon.",
      contactNumber: "01324432100",
      contactPerson: "Md Rakib Mia"
    }
  },
  {
    id: 438,
    division: "Rangpur",
    district: "Thakurgaon",
    thana: "Haripur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Muktarul Electronics",
      lat: 25.893015,
      lng: 88.264665,
      address: "Ranisankail Bazar, Thakurgaon.",
      contactNumber: "01708830367",
      contactPerson: "Shamim Reza"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Thakurgaon Sales Center",
      lat: 26.032974,
      lng: 88.464147,
      address: "Zilla Parishad Market, Thakurgaon.",
      contactNumber: "01324432100",
      contactPerson: "Md Rakib Mia"
    }
  },
  {
    id: 439,
    division: "Rangpur",
    district: "Thakurgaon",
    thana: "Baliadangi",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Muktarul Electronics",
      lat: 25.893015,
      lng: 88.264665,
      address: "Ranisankail Bazar, Thakurgaon.",
      contactNumber: "01708830367",
      contactPerson: "Shamim Reza"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Thakurgaon Sales Center",
      lat: 26.032974,
      lng: 88.464147,
      address: "Zilla Parishad Market, Thakurgaon.",
      contactNumber: "01324432100",
      contactPerson: "Md Rakib Mia"
    }
  },

  // Rangpur District (440-447)
  {
    id: 440,
    division: "Rangpur",
    district: "Rangpur",
    thana: "Rangpur Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S J.K Electric",
      lat: 25.746496,
      lng: 89.259962,
      address: "Kamalkacna,Rangpur Sador.",
      contactNumber: "01322878133",
      contactPerson: "Lotifur Rahaman"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Rangpur Sales Center",
      lat: 25.750644,
      lng: 89.256631,
      address: "Hazi lane,Central Road,Rangpur.",
      contactNumber: "01777733887",
      contactPerson: "Pangkoj Devnath"
    }
  },
  {
    id: 441,
    division: "Rangpur",
    district: "Rangpur",
    thana: "Gangachara",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S J.K Electric",
      lat: 25.746496,
      lng: 89.259963,
      address: "Kamalkacna,Rangpur Sador.",
      contactNumber: "01322878133",
      contactPerson: "Lotifur Rahaman"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Rangpur Sales Center",
      lat: 25.750644,
      lng: 89.256632,
      address: "Hazi lane,Central Road,Rangpur.",
      contactNumber: "01777733887",
      contactPerson: "Pangkoj Devnath"
    }
  },
  {
    id: 442,
    division: "Rangpur",
    district: "Rangpur",
    thana: "Taragonj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Shadik Enterprise",
      lat: 25.783412,
      lng: 88.898438,
      address: "Azizer Rahaman street,Saidpur Nilphamari",
      contactNumber: "01985750556",
      contactPerson: "Labib Shahriar"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Rangpur Sales Center",
      lat: 25.750644,
      lng: 89.256633,
      address: "Hazi lane,Central Road,Rangpur.",
      contactNumber: "01777733887",
      contactPerson: "Pangkoj Devnath"
    }
  },
  {
    id: 443,
    division: "Rangpur",
    district: "Rangpur",
    thana: "Badargonj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S J.K Electric",
      lat: 25.746496,
      lng: 89.259963,
      address: "Kamalkacna,Rangpur Sador.",
      contactNumber: "01322878133",
      contactPerson: "Lotifur Rahaman"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Rangpur Sales Center",
      lat: 25.750644,
      lng: 89.256634,
      address: "Hazi lane,Central Road,Rangpur.",
      contactNumber: "01777733887",
      contactPerson: "Pangkoj Devnath"
    }
  },
  {
    id: 444,
    division: "Rangpur",
    district: "Rangpur",
    thana: "Mithapukur",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Mridul Traders",
      lat: 25.426043,
      lng: 89.379727,
      address: "Madergonj Sohidminar,Pirgong, Rangpur",
      contactNumber: "01642294559",
      contactPerson: "Sumon Saha"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Rangpur Sales Center",
      lat: 25.750644,
      lng: 89.256635,
      address: "Hazi lane,Central Road,Rangpur.",
      contactNumber: "01777733887",
      contactPerson: "Pangkoj Devnath"
    }
  },
  {
    id: 445,
    division: "Rangpur",
    district: "Rangpur",
    thana: "Pirgonj",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Mridul Traders",
      lat: 25.426043,
      lng: 89.379728,
      address: "Madergonj Sohidminar,Pirgong, Rangpur",
      contactNumber: "01642294559",
      contactPerson: "Sumon Saha"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Rangpur Sales Center",
      lat: 25.750644,
      lng: 89.256636,
      address: "Hazi lane,Central Road,Rangpur.",
      contactNumber: "01777733887",
      contactPerson: "Pangkoj Devnath"
    }
  },
  {
    id: 446,
    division: "Rangpur",
    district: "Rangpur",
    thana: "Kaunia",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Tarar Alo Batighor &hardware",
      lat: 25.772432,
      lng: 89.424894,
      address: "Modupur Road, Kaunia,Rangpur",
      contactNumber: "01723360592",
      contactPerson: "Mst. Selina Khatun"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Rangpur Sales Center",
      lat: 25.750644,
      lng: 89.256637,
      address: "Hazi lane,Central Road,Rangpur.",
      contactNumber: "01777733887",
      contactPerson: "Pangkoj Devnath"
    }
  },
  {
    id: 447,
    division: "Rangpur",
    district: "Rangpur",
    thana: "Pirgacha",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Tarar Alo Batighor &hardware",
      lat: 25.772432,
      lng: 89.424895,
      address: "Modupur Road, Kaunia,Rangpur",
      contactNumber: "01723360592",
      contactPerson: "Mst. Selina Khatun"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Rangpur Sales Center",
      lat: 25.750644,
      lng: 89.256638,
      address: "Hazi lane,Central Road,Rangpur.",
      contactNumber: "01777733887",
      contactPerson: "Pangkoj Devnath"
    }
  },

  // Kurigram District (448-456)
  {
    id: 448,
    division: "Rangpur",
    district: "Kurigram",
    thana: "Kurigram Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Risitha Enterprise",
      lat: 25.812692,
      lng: 89.646212,
      address: "Ghosh para sador Kurigram",
      contactNumber: "01716865018",
      contactPerson: "Md. Moshiur Rahman."
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Kurigram Sales Center",
      lat: 25.810958,
      lng: 89.642728,
      address: "Bohor Uddin Plaza College road kc road Kurigram",
      contactNumber: "01709816722",
      contactPerson: "Md Mizanur Rahman"
    }
  },
  {
    id: 449,
    division: "Rangpur",
    district: "Kurigram",
    thana: "Nageshwari",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Razzak Traders",
      lat: 23.615789,
      lng: 89.356486,
      address: "jamtola more sador Bhurungamari",
      contactNumber: "01306325454",
      contactPerson: "Md Abdur Razzak"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Kurigram Sales Center",
      lat: 25.810958,
      lng: 89.642728,
      address: "Bohor Uddin Plaza College road kc road Kurigram",
      contactNumber: "01709816722",
      contactPerson: "Md Mizanur Rahman"
    }
  },
  {
    id: 450,
    division: "Rangpur",
    district: "Kurigram",
    thana: "Bhurungamari",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Razzak Traders",
      lat: 23.615789,
      lng: 89.356486,
      address: "jamtola more sador Bhurungamari",
      contactNumber: "01306325454",
      contactPerson: "Md Abdur Razzak"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Kurigram Sales Center",
      lat: 25.810958,
      lng: 89.642728,
      address: "Bohor Uddin Plaza College road kc road Kurigram",
      contactNumber: "01709816722",
      contactPerson: "Md Mizanur Rahman"
    }
  },
  {
    id: 451,
    division: "Rangpur",
    district: "Kurigram",
    thana: "Phulbari",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Risitha Enterprise",
      lat: 25.812692,
      lng: 89.646212,
      address: "Ghosh para sador Kurigram",
      contactNumber: "01716865018",
      contactPerson: "Md. Moshiur Rahman."
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Kurigram Sales Center",
      lat: 25.810958,
      lng: 89.642728,
      address: "Bohor Uddin Plaza College road kc road Kurigram",
      contactNumber: "01709816722",
      contactPerson: "Md Mizanur Rahman"
    }
  },
  {
    id: 452,
    division: "Rangpur",
    district: "Kurigram",
    thana: "Rajarhat",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Basonti electric",
      lat: 25.657704,
      lng: 89.617366,
      address: "kc road Ulipur Kurigram",
      contactNumber: "01737358465",
      contactPerson: "Shadhon Sarker"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Kurigram Sales Center",
      lat: 25.810958,
      lng: 89.642728,
      address: "Bohor Uddin Plaza College road kc road Kurigram",
      contactNumber: "01709816722",
      contactPerson: "Md Mizanur Rahman"
    }
  },
  {
    id: 453,
    division: "Rangpur",
    district: "Kurigram",
    thana: "Ulipur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Basonti electric",
      lat: 25.657704,
      lng: 89.617366,
      address: "kc road Ulipur Kurigram",
      contactNumber: "01737358465",
      contactPerson: "Shadhon Sarker"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Kurigram Sales Center",
      lat: 25.810958,
      lng: 89.642728,
      address: "Bohor Uddin Plaza College road kc road Kurigram",
      contactNumber: "01709816722",
      contactPerson: "Md Mizanur Rahman"
    }
  },
  {
    id: 454,
    division: "Rangpur",
    district: "Kurigram",
    thana: "Chilmari",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Basonti electric",
      lat: 25.657704,
      lng: 89.617366,
      address: "kc road Ulipur Kurigram",
      contactNumber: "01737358465",
      contactPerson: "Shadhon Sarker"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Kurigram Sales Center",
      lat: 25.810958,
      lng: 89.642728,
      address: "Bohor Uddin Plaza College road kc road Kurigram",
      contactNumber: "01709816722",
      contactPerson: "Md Mizanur Rahman"
    }
  },
  {
    id: 455,
    division: "Rangpur",
    district: "Kurigram",
    thana: "Rowmari",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Khadija Traders",
      lat: 25.573405,
      lng: 89.833587,
      address: "Mainroad,Rowmary Bazar,Rowmary,Kurigram",
      contactNumber: "01968-966010",
      contactPerson: "Md.HakimUddin"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sherpur Sales Center",
      lat: 25.018561,
      lng: 90.014017,
      address: "Tinani Bazaz,College More,Sherpur",
      contactNumber: "01322-878292",
      contactPerson: "Md Ariful Islam"
    }
  },
  {
    id: 456,
    division: "Rangpur",
    district: "Kurigram",
    thana: "Charrajibpur",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sherpur Sales Center",
      lat: 25.018561,
      lng: 90.014017,
      address: "Tinani Bazaz,College More,Sherpur",
      contactNumber: "01322-878292",
      contactPerson: "Md Ariful Islam"
    }
  },

  // ============= MYMENSINGH DIVISION =============
  // Sherpur District (457-461)
  {
    id: 457,
    division: "Mymensingh",
    district: "Sherpur",
    thana: "Sherpur Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/s. Akash shua Enterprises",
      lat: 25.014378,
      lng: 90.019910,
      address: "Girda Narayonpur Sherpur",
      contactNumber: "01769-055908",
      contactPerson: "Shamsuddin Ahmed Ripon"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sherpur Sales Center",
      lat: 25.018561,
      lng: 90.014017,
      address: "Tinani Bazaz,College More,Sherpur",
      contactNumber: "01322-878292",
      contactPerson: "Md Ariful Islam"
    }
  },
  {
    id: 458,
    division: "Mymensingh",
    district: "Sherpur",
    thana: "Nalitabari",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Hazi Enterprises",
      lat: 25.087731,
      lng: 90.191588,
      address: "Kamar Potti Nalitabari Sherpur",
      contactNumber: "013285555322",
      contactPerson: "Md. Sayedul Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sherpur Sales Center",
      lat: 25.018561,
      lng: 90.014017,
      address: "Tinani Bazaz,College More,Sherpur",
      contactNumber: "01322-878292",
      contactPerson: "Md Ariful Islam"
    }
  },
  {
    id: 459,
    division: "Mymensingh",
    district: "Sherpur",
    thana: "Sreebordi",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "M/S Tazim Enterprises",
      lat: 25.123820,
      lng: 89.987365,
      address: "Kurua Bazar Sreebordi Sherpur",
      contactNumber: "01914-645770",
      contactPerson: "Md. Moniruzzam"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sherpur Sales Center",
      lat: 25.018561,
      lng: 90.014017,
      address: "Tinani Bazaz,College More,Sherpur",
      contactNumber: "01322-878292",
      contactPerson: "Md Ariful Islam"
    }
  },
  {
    id: 460,
    division: "Mymensingh",
    district: "Sherpur",
    thana: "Nokla",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/S Hazi Enterprises",
      lat: 25.087731,
      lng: 90.191588,
      address: "Kamar Potti Nalitabari Sherpur",
      contactNumber: "013285555322",
      contactPerson: "Md. Sayedul Islam"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sherpur Sales Center",
      lat: 25.018561,
      lng: 90.014017,
      address: "Tinani Bazaz,College More,Sherpur",
      contactNumber: "01322-878292",
      contactPerson: "Md Ariful Islam"
    }
  },
  {
    id: 461,
    division: "Mymensingh",
    district: "Sherpur",
    thana: "Jhenaigati",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "M/s. Akash shua Enterprises",
      lat: 25.014378,
      lng: 90.019910,
      address: "Girda Narayonpur Sherpur",
      contactNumber: "01769-055908",
      contactPerson: "Shamsuddin Ahmed Ripon"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sherpur Sales Center",
      lat: 25.018561,
      lng: 90.014017,
      address: "Tinani Bazaz,College More,Sherpur",
      contactNumber: "01322-878292",
      contactPerson: "Md Ariful Islam"
    }
  },

  // Mymensingh District (462-474)
  {
    id: 462,
    division: "Mymensingh",
    district: "Mymensingh",
    thana: "Fulbaria",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Amir Electric",
      lat: 25.109203,
      lng: 90.669931,
      address: "Charpara, sadar Mymensingh",
      contactNumber: "01322878189",
      contactPerson: "Md Nizam Uddin"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Mymensingh Sales Center",
      lat: 24.754809,
      lng: 90.402198,
      address: "75/1,mullah mension nowmohol ,Mymensingh",
      contactNumber: "129204703",
      contactPerson: "Md Alek hosan"
    }
  },
  {
    id: 463,
    division: "Mymensingh",
    district: "Mymensingh",
    thana: "Trishal",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Amir Electric",
      lat: 24.581012,
      lng: 90.391172,
      address: "Charpara, sadar Mymensingh",
      contactNumber: "01322878178",
      contactPerson: "Md Khairul"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Mymensingh Sales Center",
      lat: 24.581012,
      lng: 90.391172,
      address: "75/1,mullah mension nowmohol ,Mymensingh",
      contactNumber: "129204703",
      contactPerson: "Md Alek hosan"
    }
  },
  {
    id: 464,
    division: "Mymensingh",
    district: "Mymensingh",
    thana: "Bhaluka",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Arafat Electric",
      lat: 24.404735,
      lng: 90.385969,
      address: "Nuton bazar Goforgon",
      contactNumber: "01322878155",
      contactPerson: "Rakibul hasan"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Mymensingh Sales Center",
      lat: 24.404735,
      lng: 90.385969,
      address: "75/1,mullah mension nowmohol ,Mymensingh",
      contactNumber: "129204703",
      contactPerson: "Md Alek hosan"
    }
  },
  {
    id: 465,
    division: "Mymensingh",
    district: "Mymensingh",
    thana: "Muktagacha",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Riti Electric",
      lat: 24.765536,
      lng: 90.258171,
      address: "Dapunia bazar ,Mymensingh",
      contactNumber: "01322878142",
      contactPerson: "Md.Shahanur Rahman"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Mymensingh Sales Center",
      lat: 24.765536,
      lng: 90.258171,
      address: "75/1,mullah mension nowmohol ,Mymensingh",
      contactNumber: "129204703",
      contactPerson: "Md Alek hosan"
    }
  },
  {
    id: 466,
    division: "Mymensingh",
    district: "Mymensingh",
    thana: "Mymensingh Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Amir Electric",
      lat: 24.765536,
      lng: 90.258171,
      address: "Charpara, sadar Mymensingh",
      contactNumber: "01322878189",
      contactPerson: "Md Nizam Uddin"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Mymensingh Sales Center",
      lat: 24.765536,
      lng: 90.258171,
      address: "75/1,mullah mension nowmohol ,Mymensingh",
      contactNumber: "129204703",
      contactPerson: "Md Alek hosan"
    }
  },
  {
    id: 467,
    division: "Mymensingh",
    district: "Mymensingh",
    thana: "Dhobaura",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Shuresshor Electric",
      lat: 25.088580,
      lng: 90.520749,
      address: "Dhara Bazar Haluaghat",
      contactNumber: "01322878145",
      contactPerson: "Md Saddam Hosin"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Mymensingh Sales Center",
      lat: 25.088580,
      lng: 90.520749,
      address: "75/1,mullah mension nowmohol ,Mymensingh",
      contactNumber: "129204703",
      contactPerson: "Md Alek hosan"
    }
  },
  {
    id: 468,
    division: "Mymensingh",
    district: "Mymensingh",
    thana: "Phulpur",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Azahar Electric Vhaitkandi",
      lat: 24.952484,
      lng: 90.283716,
      address: "Vhaitkandi ,Phulpur",
      contactNumber: "01708830326",
      contactPerson: "Amrita sen"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Mymensingh Sales Center",
      lat: 24.952484,
      lng: 90.283716,
      address: "75/1,mullah mension nowmohol ,Mymensingh",
      contactNumber: "129204703",
      contactPerson: "Md Alek hosan"
    }
  },
  {
    id: 469,
    division: "Mymensingh",
    district: "Mymensingh",
    thana: "Haluaghat",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Shuressor Electric",
      lat: 25.122751,
      lng: 90.339366,
      address: "Dhara Bazar Haluaghat",
      contactNumber: "01322878145",
      contactPerson: "Md Saddam Hosin"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Mymensingh Sales Center",
      lat: 25.122751,
      lng: 90.339366,
      address: "75/1,mullah mension nowmohol ,Mymensingh",
      contactNumber: "129204703",
      contactPerson: "Md Alek hosan"
    }
  },
  {
    id: 470,
    division: "Mymensingh",
    district: "Mymensingh",
    thana: "Gouripur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Vai Vai Machinarice",
      lat: 25.123144,
      lng: 90.675480,
      address: "Koltapara Iswarganj",
      contactNumber: "01322878171",
      contactPerson: "Md Ripon Mia"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Mymensingh Sales Center",
      lat: 25.123144,
      lng: 90.675480,
      address: "75/1,mullah mension nowmohol ,Mymensingh",
      contactNumber: "129204703",
      contactPerson: "Md Alek hosan"
    }
  },
  {
    id: 471,
    division: "Mymensingh",
    district: "Mymensingh",
    thana: "Gafargaon",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Arafat Electric",
      lat: 24.456823,
      lng: 90.547298,
      address: "Nuton bazar Goforgon",
      contactNumber: "01322878155",
      contactPerson: "Rakibul hasan"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Mymensingh Sales Center",
      lat: 24.456823,
      lng: 90.547298,
      address: "75/1,mullah mension nowmohol ,Mymensingh",
      contactNumber: "129204703",
      contactPerson: "Md Alek hosan"
    }
  },
  {
    id: 472,
    division: "Mymensingh",
    district: "Mymensingh",
    thana: "Iswarganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Vai Vai Machinarice",
      lat: 24.686642,
      lng: 90.598557,
      address: "Koltapara Iswarganj",
      contactNumber: "01322878171",
      contactPerson: "Md Ripon Mia"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Mymensingh Sales Center",
      lat: 24.686642,
      lng: 90.598557,
      address: "75/1,mullah mension nowmohol ,Mymensingh",
      contactNumber: "129204703",
      contactPerson: "Md Alek hosan"
    }
  },
  {
    id: 473,
    division: "Mymensingh",
    district: "Mymensingh",
    thana: "Nandail",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Arobi Enterprise",
      lat: 24.575592,
      lng: 90.692650,
      address: "Atharobari roar Nandail",
      contactNumber: "013243432117",
      contactPerson: "saiful islam durjoy"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Mymensingh Sales Center",
      lat: 24.575592,
      lng: 90.692650,
      address: "75/1,mullah mension nowmohol ,Mymensingh",
      contactNumber: "129204703",
      contactPerson: "Md Alek hosan"
    }
  },
  {
    id: 474,
    division: "Mymensingh",
    district: "Mymensingh",
    thana: "Tarakanda",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Azahar Electric Vhaitkandi",
      lat: 24.863660,
      lng: 90.425941,
      address: "Vhaitkandi ,Phulpur",
      contactNumber: "01708830326",
      contactPerson: "Amrita sen"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Mymensingh Sales Center",
      lat: 24.863660,
      lng: 90.425941,
      address: "75/1,mullah mension nowmohol ,Mymensingh",
      contactNumber: "129204703",
      contactPerson: "Md Alek hosan"
    }
  },

  // Jamalpur District (475-481)
  {
    id: 475,
    division: "Mymensingh",
    district: "Jamalpur",
    thana: "Jamalpur Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "RLS Electric",
      lat: 24.916517,
      lng: 89.951288,
      address: "Station Road Jamalpur",
      contactNumber: "01713-561715",
      contactPerson: "Md Solaiman Kabir"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Jamalpur Sales Center",
      lat: 24.921049,
      lng: 89.951790,
      address: "Lamba Gach,Oposit Fire Station,Jamalpur",
      contactNumber: "01322-878292",
      contactPerson: "Md Ariful Islam"
    }
  },
  {
    id: 476,
    division: "Mymensingh",
    district: "Jamalpur",
    thana: "Melandah",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "RLS Electric",
      lat: 24.916517,
      lng: 89.951288,
      address: "Station Road Jamalpur",
      contactNumber: "01713-561715",
      contactPerson: "Md Solaiman Kabir"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Jamalpur Sales Center",
      lat: 24.921049,
      lng: 89.951790,
      address: "Lamba Gach,Oposit Fire Station,Jamalpur",
      contactNumber: "01322-878292",
      contactPerson: "Md Ariful Islam"
    }
  },
  {
    id: 477,
    division: "Mymensingh",
    district: "Jamalpur",
    thana: "Islampur",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Mubashira Electric & Electronics",
      lat: 25.167093,
      lng: 89.766194,
      address: "High School Road Dewanginj Jamalpur",
      contactNumber: "01866-005533",
      contactPerson: "Al Mamun"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Jamalpur Sales Center",
      lat: 24.921049,
      lng: 89.951790,
      address: "Lamba Gach,Oposit Fire Station,Jamalpur",
      contactNumber: "01322-878292",
      contactPerson: "Md Ariful Islam"
    }
  },
  {
    id: 478,
    division: "Mymensingh",
    district: "Jamalpur",
    thana: "Dewangonj",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Mubashira Electric & Electronics",
      lat: 25.167093,
      lng: 89.766194,
      address: "High School Road Dewanginj Jamalpur",
      contactNumber: "01866-005533",
      contactPerson: "Al Mamun"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Jamalpur Sales Center",
      lat: 24.921049,
      lng: 89.951790,
      address: "Lamba Gach,Oposit Fire Station,Jamalpur",
      contactNumber: "01322-878292",
      contactPerson: "Md Ariful Islam"
    }
  },
  {
    id: 479,
    division: "Mymensingh",
    district: "Jamalpur",
    thana: "Sarishabari",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Sujon Electric",
      lat: 24.751317,
      lng: 89.830472,
      address: "Aramnagor Bazar,Sarashiabari,Jamalpur",
      contactNumber: "01767-620020",
      contactPerson: "Md Sujon Mia"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Jamalpur Sales Center",
      lat: 24.921049,
      lng: 89.951790,
      address: "Lamba Gach,Oposit Fire Station,Jamalpur",
      contactNumber: "01322-878292",
      contactPerson: "Md Ariful Islam"
    }
  },
  {
    id: 480,
    division: "Mymensingh",
    district: "Jamalpur",
    thana: "Madarganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "RLS Electric",
      lat: 24.916517,
      lng: 89.951288,
      address: "Station Road Jamalpur",
      contactNumber: "01713-561715",
      contactPerson: "Md Solaiman Kabir"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Jamalpur Sales Center",
      lat: 24.921049,
      lng: 89.951790,
      address: "Lamba Gach,Oposit Fire Station,Jamalpur",
      contactNumber: "01322-878292",
      contactPerson: "Md Ariful Islam"
    }
  },
  {
    id: 481,
    division: "Mymensingh",
    district: "Jamalpur",
    thana: "Bokshiganj",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Akash Shua Enterprise",
      lat: 25.014378,
      lng: 90.019910,
      address: "Gridha Narayonpur Sherpur",
      contactNumber: "01769-055908",
      contactPerson: "Shamsuddin Ahmed Ripon"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sherpur Sales Center",
      lat: 25.018561,
      lng: 90.014017,
      address: "Tinani Bazaz,College More,Sherpur",
      contactNumber: "01322-878292",
      contactPerson: "Md Ariful Islam"
    }
  },

  // Netrokona District (482-491)
  {
    id: 482,
    division: "Mymensingh",
    district: "Netrokona",
    thana: "Barhatta",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Durjoy Electric",
      lat: 24.898905,
      lng: 90.883408,
      address: "Barhatta Bazar",
      contactNumber: "01322878263",
      contactPerson: "Md Umor faruk"
    },
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Joti Electric",
      lat: 24.898905,
      lng: 90.883408,
      address: "Barhatta Netrokona",
      contactNumber: "01322 878150",
      contactPerson: "Abdus samad gazi"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Netrokona Sales Center",
      lat: 24.898905,
      lng: 90.883408,
      address: "75/1,mullah mension nowmohol ,Mymensingh",
      contactNumber: "129204703",
      contactPerson: "Md Alek hosan"
    }
  },
  {
    id: 483,
    division: "Mymensingh",
    district: "Netrokona",
    thana: "Durgapur",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Milon Maik & electric",
      lat: 25.123144,
      lng: 90.675480,
      address: "durgapur bazar",
      contactNumber: "01324432129",
      contactPerson: "Md.Delwar hossen"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Netrokona Sales Center",
      lat: 25.123144,
      lng: 90.675480,
      address: "22,Tary bazar Netrokona",
      contactNumber: "01700799622",
      contactPerson: "Md mohiuddin"
    }
  },
  {
    id: 484,
    division: "Mymensingh",
    district: "Netrokona",
    thana: "Kendua",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Durjoy Electric",
      lat: 24.662628,
      lng: 90.841485,
      address: "Kandua bazar",
      contactNumber: "01322878263",
      contactPerson: "Md Umor faruk"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Netrokona Sales Center",
      lat: 24.662628,
      lng: 90.841485,
      address: "22,Tary bazar Netrokona",
      contactNumber: "01700799622",
      contactPerson: "Md mohiuddin"
    }
  },
  {
    id: 485,
    division: "Mymensingh",
    district: "Netrokona",
    thana: "Atpara",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Durjoy Electric",
      lat: 24.809353,
      lng: 90.865358,
      address: "Atpara bazar",
      contactNumber: "01322878263",
      contactPerson: "Md Umor faruk"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Netrokona Sales Center",
      lat: 24.809353,
      lng: 90.865358,
      address: "22,Tary bazar Netrokona",
      contactNumber: "01700799622",
      contactPerson: "Md mohiuddin"
    }
  },
  {
    id: 486,
    division: "Mymensingh",
    district: "Netrokona",
    thana: "Madan",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Durjoy Electric",
      lat: 24.716825,
      lng: 90.947445,
      address: "modon bazar",
      contactNumber: "01322878263",
      contactPerson: "Md Umor faruk"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Netrokona Sales Center",
      lat: 24.716825,
      lng: 90.947445,
      address: "22,Tary bazar Netrokona",
      contactNumber: "01700799622",
      contactPerson: "Md mohiuddin"
    }
  },
  {
    id: 487,
    division: "Mymensingh",
    district: "Netrokona",
    thana: "Khaliajuri",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Joti Electric",
      lat: 24.761372,
      lng: 91.101742,
      address: "Khalijori Netrokona",
      contactNumber: "01322 878150",
      contactPerson: "Abdus samad gazi"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Netrokona Sales Center",
      lat: 24.761372,
      lng: 91.101742,
      address: "22,Tary bazar Netrokona",
      contactNumber: "01700799622",
      contactPerson: "Md mohiuddin"
    }
  },
  {
    id: 488,
    division: "Mymensingh",
    district: "Netrokona",
    thana: "Kalmakanda",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Milon Maik & electric",
      lat: 25.077818,
      lng: 90.886749,
      address: "Kalmakanda bazar",
      contactNumber: "01324432129",
      contactPerson: "Md.Delwar hossen"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Netrokona Sales Center",
      lat: 25.077818,
      lng: 90.886749,
      address: "22,Tary bazar Netrokona",
      contactNumber: "01700799622",
      contactPerson: "Md mohiuddin"
    }
  },
  {
    id: 489,
    division: "Mymensingh",
    district: "Netrokona",
    thana: "Mohongonj",
    dbName: null,
    fscName: {
      product: ["Cable", "Ceiling Fan", "Rechargeable Fan", "Lights", "Accessories", "Super Enameled"],
      name: "Joti Electric",
      lat: 24.871941,
      lng: 90.975631,
      address: "Mohongonj baza",
      contactNumber: "01322 878150",
      contactPerson: "Abdus samad gazi"
    },
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Netrokona Sales Center",
      lat: 24.871941,
      lng: 90.975631,
      address: "22,Tary bazar Netrokona",
      contactNumber: "01700799622",
      contactPerson: "Md mohiuddin"
    }
  },
  {
    id: 490,
    division: "Mymensingh",
    district: "Netrokona",
    thana: "Purbadhala",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Durjoy Electric",
      lat: 24.946230,
      lng: 90.599907,
      address: "purbadhala bazar",
      contactNumber: "01322878263",
      contactPerson: "Md Umor faruk"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Netrokona Sales Center",
      lat: 24.946230,
      lng: 90.599907,
      address: "22,Tary bazar Netrokona",
      contactNumber: "01700799622",
      contactPerson: "Md mohiuddin"
    }
  },
  {
    id: 491,
    division: "Mymensingh",
    district: "Netrokona",
    thana: "Netrokona Sadar",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Durjoy Electric",
      lat: 24.884947,
      lng: 90.733131,
      address: "station road netrokona",
      contactNumber: "01322878263",
      contactPerson: "Md Umor faruk"
    },
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Netrokona Sales Center",
      lat: 24.884947,
      lng: 90.733131,
      address: "22,Tary bazar Netrokona",
      contactNumber: "01700799622",
      contactPerson: "Md mohiuddin"
    }
  },

  // Additional entries (492-496)
  {
    id: 492,
    division: "Chattagram",
    district: "Coxsbazar",
    thana: "Eidgaon",
    dbName: {
      product: ["Lights", "Accessories", "Rechargeable Fan"],
      name: "Eidghaw Elc",
      lat: 21.555589,
      lng: 92.065424,
      address: "DC Route,Kamal Tower,Eidghaw",
      contactNumber: "",
      contactPerson: ""
    },
    fscName: null,
    salesCenterName: null
  },
  {
    id: 493,
    division: "Sylhet",
    district: "Sunamganj",
    thana: "Madhyanagar",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Sunamgonj Sales Center",
      lat: 24.892908,
      lng: 91.870583,
      address: "Muktar para,digonto 16,Sunamgonj",
      contactNumber: "01322878207",
      contactPerson: "shushanta Datta"
    }
  },
  {
    id: 494,
    division: "Dhaka",
    district: "Madaripur",
    thana: "Dasar",
    dbName: null,
    fscName: null,
    salesCenterName: {
      product: ["Cable", "Ceiling Fan", "Super Enameled"],
      name: "Magura Sales Center",
      lat: 23.485520,
      lng: 89.411975,
      address: "RS Bhaban, Ground floor, Stadium mor, 88/1, Adarsho para, Magura",
      contactNumber: "01709816816",
      contactPerson: "Md. Khalid Hasan"
    }
  }
];

// Get all unique products from all locations
const getAllProducts = (): string[] => {
  const productSet = new Set<string>();
  locations.forEach((loc) => {
    if (loc.dbName) {
      loc.dbName.product.forEach((p) => productSet.add(p));
    }
    if (loc.fscName) {
      loc.fscName.product.forEach((p) => productSet.add(p));
    }
    if (loc.salesCenterName) {
      loc.salesCenterName.product.forEach((p) => productSet.add(p));
    }
  });
  return Array.from(productSet);
};

const getMatchingShops = (
  location: Location,
  selectedProduct: string | null
): { shopType: string; shopInfo: ShopInfo }[] => {
  const matchingShops: { shopType: string; shopInfo: ShopInfo }[] = [];

  const addShopIfMatch = (shopType: string, shopInfo: ShopInfo | null) => {
    if (!shopInfo) return;

    if (!selectedProduct || shopInfo.product.includes(selectedProduct)) {
      matchingShops.push({ shopType, shopInfo });
    }
  };

  addShopIfMatch("DB", location.dbName);
  addShopIfMatch("Sales Center", location.salesCenterName);
  addShopIfMatch("FSC", location.fscName);

  return matchingShops;
};

function FlyToLocation({
  selection,
  selectedProduct,
}: {
  selection: { location: Location; shopType: string };
  selectedProduct: string | null;
}) {
  const map = useMap();

  useEffect(() => {
    if (selection) {
      const matchingShops = getMatchingShops(
        selection.location,
        selectedProduct
      );
      const targetShop = matchingShops.find(
        (shop) => shop.shopType === selection.shopType
      );

      if (targetShop) {
        map.flyTo([targetShop.shopInfo.lat, targetShop.shopInfo.lng], 17, {
          duration: 2,
        });
      }
    }
  }, [selection, map, selectedProduct]);

  return null;
}

export default function SalesMap() {
  const [division, setDivision] = useState("");
  const [district, setDistrict] = useState("");
  const [thana, setThana] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
  const [selectedSelection, setSelectedSelection] = useState<
    | { location: Location; shopType: string }
    | null
  >(null);

  const allProducts = useMemo(() => getAllProducts(), []);

  const divisions = useMemo(
    () => [...new Set(locations.map((i) => i.division))],
    []
  );

  const districts = useMemo(() => {
    return [
      ...new Set(
        locations
          .filter((i) => (division ? i.division === division : true))
          .map((i) => i.district)
      ),
    ];
  }, [division]);

  const thanas = useMemo(() => {
    return [
      ...new Set(
        locations
          .filter(
            (i) =>
              (!division || i.division === division) &&
              (!district || i.district === district)
          )
          .map((i) => i.thana)
      ),
    ];
  }, [division, district]);

  const locationList = useMemo(() => {
    return locations.filter((item) => {
      const matchDivision = division ? item.division === division : true;
      const matchDistrict = district ? item.district === district : true;
      const matchThana = thana ? item.thana === thana : true;

      if (!matchDivision || !matchDistrict || !matchThana) return false;

      return getMatchingShops(item, selectedProduct).length > 0;
    });
  }, [division, district, thana, selectedProduct]);

  return (
    <div className="bg-slate-100">
      <BannerHeader
        bannerTitle="Sales Networks"
        image={locationImg.src}
      />

      <div className="grid lg:grid-cols-12 min-h-screen">
        {/* Sidebar */}
        <div className="lg:col-span-4 bg-white border-r">
          <div className="sticky top-0 bg-white z-20 p-6 border-b">
            <h1 className="text-2xl font-bold text-orange-500">
              Find a Sales Point
            </h1>
            <p className="text-gray-500 text-sm mt-1">
              Total Locations: {locationList.length}
            </p>
          </div>

          <div className="p-6 space-y-4">
            <select
              value={selectedProduct || ""}
              onChange={(e) => {
                setSelectedProduct(e.target.value || null);
                setSelectedSelection(null);
              }}
              className="w-full p-3 rounded-xl border bg-white"
            >
              <option value="">All Products</option>
              {allProducts.map((product) => (
                <option key={product} value={product}>
                  {product}
                </option>
              ))}
            </select>

            <select
              value={division}
              onChange={(e) => {
                setDivision(e.target.value);
                setDistrict("");
                setThana("");
                setSelectedSelection(null);
              }}
              className="w-full p-3 rounded-xl border bg-white"
            >
              <option value="">All Division</option>
              {divisions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              value={district}
              onChange={(e) => {
                setDistrict(e.target.value);
                setThana("");
                setSelectedSelection(null);
              }}
              className="w-full p-3 rounded-xl border bg-white"
            >
              <option value="">All District</option>
              {districts.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              value={thana}
              onChange={(e) => {
                setThana(e.target.value);
                setSelectedSelection(null);
              }}
              className="w-full p-3 rounded-xl border bg-white"
            >
              <option value="">All Thana</option>
              {thanas.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div className="px-6 pt-2 pb-10 h-150 overflow-y-auto scrollbar-width">
            {locationList.flatMap((item) => {
              const matchingShops = getMatchingShops(item, selectedProduct);

              if (!matchingShops.length) return [];

              return matchingShops.map((shop) => (
                <div
                  key={`${item.id}-${shop.shopType}`}
                  onClick={() =>
                    setSelectedSelection({
                      location: item,
                      shopType: shop.shopType,
                    })
                  }
                  className={`
                    cursor-pointer rounded-2xl border bg-white p-5
                    transition-all duration-300
                    hover:-translate-y-1 hover:shadow-xl hover:border-blue-400 mb-3
                    ${
                      selectedSelection?.location.id === item.id &&
                      selectedSelection?.shopType === shop.shopType
                        ? "border-blue-500 bg-blue-50 shadow-lg"
                        : "border-gray-200"
                    }
                  `}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-bold text-orange-500">
                            {item.thana}
                          </h3>
                          {/* <span className="text-xs bg-orange-100 text-orange-600 px-2 py-0.5 rounded-full">
                            {shop.shopType}
                          </span> */}
                        </div>
                        <p className="mt-1 text-sm bg-orange-400/10 text-orange-600 px-3 py-0.5 rounded-full inline">
                          {shop.shopInfo.name}
                        </p>
                      </div>
                      <div>
                        <MapPinnedIcon className="text-orange-500" />
                      </div>
                    </div>

                    <div className="border-t border-dashed pt-4 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">
                          Contact Person
                        </span>
                        <span className="font-medium text-gray-800">
                          {shop.shopInfo.contactPerson}
                        </span>
                      </div>

                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500">Phone</span>
                        <span className="font-medium text-gray-800">
                          {shop.shopInfo.contactNumber}
                        </span>
                      </div>

                      {selectedProduct && (
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-500">Product</span>
                          <span className="font-medium text-orange-500">
                            {selectedProduct}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ));
            })}
          </div>
        </div>

        <div className="lg:col-span-8 h-full">
          <MapContainer
            center={[23.685, 90.3563]}
            zoom={7}
            className="h-full w-full z-10"
            style={{ height:"100%" }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {selectedSelection && (
              <FlyToLocation
                selection={selectedSelection}
                selectedProduct={selectedProduct}
              />
            )}

            {locationList.flatMap((item) => {
              const matchingShops = getMatchingShops(item, selectedProduct);

              if (!matchingShops.length) return [];

              return matchingShops.map((shop) => (
                <Marker
                  key={`${item.id}-${shop.shopType}`}
                  position={[shop.shopInfo.lat, shop.shopInfo.lng]}
                >
                  <Popup>
                    <div className="space-y-2 min-w-55">
                      <h3 className="font-bold text-orange-500">
                        {item.thana}
                      </h3>
                      <p>
                        <strong>Shop Name:</strong> {shop.shopInfo.name}
                      </p>
                      <p>
                        <strong>Type:</strong> {shop.shopType}
                      </p>
                      <p>
                        <strong>Address:</strong> {shop.shopInfo.address}
                      </p>
                      <p>
                        <strong>Contact:</strong>{" "}
                        {shop.shopInfo.contactPerson}
                      </p>
                      <p>
                        <strong>Phone:</strong>{" "}
                        {shop.shopInfo.contactNumber}
                      </p>
                      {shop.shopInfo.product.length > 0 && (
                        <div>
                          <strong>Products:</strong>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {shop.shopInfo.product.map((p) => (
                              <span
                                key={p}
                                className={`text-xs px-2 py-0.5 rounded-full ${
                                  p === selectedProduct
                                    ? "bg-orange-500 text-white"
                                    : "bg-gray-200 text-gray-700"
                                }`}
                              >
                                {p}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </Popup>
                </Marker>
              ));
            })}
          </MapContainer>
        </div>
      </div>
    </div>
  );
}