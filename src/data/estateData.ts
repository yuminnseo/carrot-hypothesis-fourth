import type { FilterDraft } from "../screens/Filtering/sections/FilterControlsSection/FilterControlsSection";

export type EstateCategory =
  | "원룸"
  | "빌라"
  | "오피스텔"
  | "아파트"
  | "상가"
  | "사무실"
  | "공장";

export type EstateItem = {
  id: string;
  category: EstateCategory;
  building: string;
  transactionType: "월세" | "전세" | "매매" | "단기";
  price: string;
  deposit: number;
  monthlyRent: number;
  salePrice: number;
  areaPyeong: number;
  area: string;
  floorLevel: number;
  totalFloors: number;
  floor: string;
  maintenance: string;
  station: string;
  neighborhood: string;
  comments: number;
  likes: number;
  rooms: number;
  baths: number;
  parking: boolean;
  direct: boolean;
  image?: string;
  description: string;
  adTags?: AdRecommendationTag[];
};

export type EstateEntryCategoryId =
  | "all"
  | "villa"
  | "officetel"
  | "commercial-office"
  | "one-two-room"
  | "apartment";

export type EstateEntryCategoryOption = {
  id: EstateEntryCategoryId;
  label: string;
  analyticsName: string;
  categories: EstateCategory[] | null;
};

export type AdRecommendationTag =
  | "#갓성비월세"
  | "#20대인기"
  | "#안전동네"
  | "#대학생추천"
  | "#당근역";

export const adRecommendationTags: AdRecommendationTag[] = [
  "#갓성비월세",
  "#20대인기",
  "#안전동네",
  "#대학생추천",
  "#당근역",
];

const imageByCategory: Record<EstateCategory, string[]> = {
  원룸: [
    "/estate-photos/room01.png",
    "/estate-photos/room06.png",
    "/estate-photos/room08.jpg",
    "/estate-photos/room09.png",
  ],
  빌라: [
    "/estate-photos/villa01.png",
    "/estate-photos/villa04.jpg",
    "/estate-photos/villa05.jpg",
    "/estate-photos/villa08.png",
  ],
  오피스텔: [
    "/estate-photos/villa01.png",
    "/estate-photos/villa04.jpg",
    "/estate-photos/villa05.jpg",
    "/estate-photos/villa08.png",
  ],
  아파트: [
    "/estate-photos/apartment01.png",
    "/estate-photos/apartment03.jpg",
    "/estate-photos/apartment06.jpg",
  ],
  상가: [
    "/estate-photos/office01.png",
    "/estate-photos/office03.jpg",
    "/estate-photos/office05.jpg",
    "/estate-photos/office06.jpg",
  ],
  사무실: [
    "/estate-photos/office01.png",
    "/estate-photos/office03.jpg",
    "/estate-photos/office05.jpg",
    "/estate-photos/office06.jpg",
  ],
  공장: [
    "/estate-photos/factory01.png",
    "/estate-photos/factory02.png",
    "/estate-photos/factory03.jpg",
  ],
};

export const getImagesForCategory = (category: EstateCategory) =>
  imageByCategory[category];

const neighborhoods = ["당근동", "단추동", "모란동", "하늘동", "새싹동"];
const stations = ["당근역 도보 5분", "단추역 도보 7분", "모란역 도보 3분", "하늘역 도보 9분"];
const buildings: Record<EstateCategory, string[]> = {
  원룸: ["그린 원룸", "라이트 스튜디오", "코지 하우스"],
  빌라: ["동진 빌라", "삼풍 빌라", "하우스 더 힐"],
  오피스텔: ["시티 오피스텔", "루프 스튜디오", "스테이 21"],
  아파트: ["한신 아파트", "센트럴 아파트", "리버파크"],
  상가: ["화이트 네일샵", "코너 상가", "역세권 상가"],
  사무실: ["브릭 오피스", "라운지 사무실", "테라스 오피스"],
  공장: ["정안 공장", "라이트 창고", "스마트 물류동"],
};

const categoryBaseArea: Record<EstateCategory, number[]> = {
  원룸: [7, 9, 12, 14],
  빌라: [18, 22, 28, 34],
  오피스텔: [10, 15, 20, 26],
  아파트: [24, 32, 39, 45],
  상가: [36, 52, 68, 80],
  사무실: [30, 48, 64, 90],
  공장: [95, 130, 180, 240],
};

const categoryPool: EstateCategory[] = [
  "원룸",
  "빌라",
  "오피스텔",
  "아파트",
  "상가",
  "사무실",
  "공장",
];

export const defaultEstateEntryCategoryId: EstateEntryCategoryId =
  "one-two-room";

export const estateEntryCategoryOptions: EstateEntryCategoryOption[] = [
  {
    id: "villa",
    label: "주택/빌라",
    analyticsName: "주택/빌라 진입 버튼",
    categories: ["빌라"],
  },
  {
    id: "officetel",
    label: "오피스텔",
    analyticsName: "오피스텔 진입 버튼",
    categories: ["오피스텔"],
  },
  {
    id: "commercial-office",
    label: "상가/사무실",
    analyticsName: "상가/사무실 진입 버튼",
    categories: ["상가", "사무실"],
  },
  {
    id: "one-two-room",
    label: "원/투룸",
    analyticsName: "원/투룸 진입 버튼",
    categories: ["원룸"],
  },
  {
    id: "apartment",
    label: "아파트",
    analyticsName: "아파트 진입 버튼",
    categories: ["아파트"],
  },
];

export const allEstateEntryCategoryOption: EstateEntryCategoryOption = {
  id: "all",
  label: "전체",
  analyticsName: "모든 매물 보기 CTA",
  categories: null,
};

export const getEstateEntryCategoryOption = (
  id: EstateEntryCategoryId,
): EstateEntryCategoryOption =>
  id === "all"
    ? allEstateEntryCategoryOption
    : estateEntryCategoryOptions.find((option) => option.id === id) ??
      estateEntryCategoryOptions.find(
        (option) => option.id === defaultEstateEntryCategoryId,
      )!;

const pick = <T,>(items: T[], index: number) => items[index % items.length];

const isMonthlyResidentialCategory = (category: EstateCategory) =>
  category === "원룸" || category === "오피스텔";

const monthlyResidentialPriceFor = (index: number) => {
  const deposits = [500, 1000, 1500, 2000, 1000];
  const rents = [40, 45, 55, 60, 70];
  const deposit = pick(deposits, index);
  const rent = pick(rents, index);

  return {
    transactionType: "월세" as const,
    price: `${deposit} / ${rent}`,
    deposit,
    monthlyRent: rent,
    salePrice: 0,
  };
};

const priceFor = (category: EstateCategory, index: number) => {
  if (isMonthlyResidentialCategory(category)) {
    return monthlyResidentialPriceFor(index);
  }

  if (category === "아파트") {
    return { transactionType: "매매" as const, price: `${8 + index}억`, deposit: 0, monthlyRent: 0, salePrice: (8 + index) * 10000 };
  }

  if (category === "공장") {
    return { transactionType: "매매" as const, price: `${18 + index * 2}억`, deposit: 0, monthlyRent: 0, salePrice: (18 + index * 2) * 10000 };
  }

  const deposit = 1000 + index * 500;
  const rent = category === "상가" || category === "사무실" ? 45 + index * 10 : 35 + index * 5;

  return {
    transactionType: "월세" as const,
    price: `${deposit} / ${rent}`,
    deposit,
    monthlyRent: rent,
    salePrice: 0,
  };
};

const createItem = (id: string, category: EstateCategory, index: number): EstateItem => {
  const areaPyeong = pick(categoryBaseArea[category], index);
  const totalFloors = category === "공장" ? 2 : category === "상가" || category === "사무실" ? 10 : 15;
  const floorLevel = category === "공장" ? 1 : (index % totalFloors) + 1;
  const price = priceFor(category, index);

  return {
    id,
    category,
    building: pick(buildings[category], index),
    ...price,
    areaPyeong,
    area: `${areaPyeong}평`,
    floorLevel,
    totalFloors,
    floor: `${floorLevel}층`,
    maintenance: `관리비 ${5 + (index % 6)}만원`,
    station: pick(stations, index),
    neighborhood: pick(neighborhoods, index),
    comments: index % 4,
    likes: 1 + (index % 8),
    rooms: category === "원룸" ? 1 : category === "공장" || category === "상가" || category === "사무실" ? 0 : 2 + (index % 3),
    baths: category === "원룸" ? 1 : 1 + (index % 2),
    parking: index % 2 === 0 || category === "공장",
    direct: index % 3 !== 0,
    image: pick(imageByCategory[category], index),
    description: `${pick(buildings[category], index)} 매물입니다. 채광과 접근성이 좋고 바로 확인 가능한 공간이에요.`,
  };
};

const createAdItem = (
  tag: AdRecommendationTag,
  index: number,
  overrides: Partial<EstateItem>,
): EstateItem => {
  const base = createItem(
    `ad-${tag.replace("#", "")}-${index + 1}`,
    overrides.category ?? "원룸",
    index + 1,
  );

  const item = {
    ...base,
    ...overrides,
    id: `ad-${tag.replace("#", "")}-${index + 1}`,
    adTags: [tag],
    description:
      overrides.description ??
      `${tag} 조건에 맞춘 추천 매물입니다. 주거 편의성과 접근성을 함께 살펴볼 수 있어요.`,
  };

  return isMonthlyResidentialCategory(item.category)
    ? { ...item, ...monthlyResidentialPriceFor(index) }
    : item;
};

const adRecommendationsByTag: Record<AdRecommendationTag, EstateItem[]> = {
  "#갓성비월세": [
    createAdItem("#갓성비월세", 0, {
      category: "원룸",
      building: "라이트 스튜디오",
      transactionType: "월세",
      price: "500 / 40",
      deposit: 500,
      monthlyRent: 40,
      areaPyeong: 7,
      area: "7평",
      floorLevel: 3,
      totalFloors: 12,
      floor: "3층",
      maintenance: "관리비 4만원",
      station: "당근역 도보 8분",
      neighborhood: "당근동",
      rooms: 1,
      baths: 1,
      parking: false,
      direct: true,
      image: "/estate-photos/room01.png",
    }),
    createAdItem("#갓성비월세", 1, {
      category: "빌라",
      building: "코지 빌라",
      transactionType: "월세",
      price: "1000 / 38",
      deposit: 1000,
      monthlyRent: 38,
      areaPyeong: 12,
      area: "12평",
      floorLevel: 2,
      totalFloors: 5,
      floor: "2층",
      maintenance: "관리비 5만원",
      station: "단추역 도보 7분",
      neighborhood: "단추동",
      rooms: 2,
      baths: 1,
      parking: false,
      direct: true,
      image: "/estate-photos/villa01.png",
    }),
    createAdItem("#갓성비월세", 2, {
      category: "오피스텔",
      building: "스테이 21",
      transactionType: "월세",
      price: "1000 / 42",
      deposit: 1000,
      monthlyRent: 42,
      areaPyeong: 10,
      area: "10평",
      floorLevel: 6,
      totalFloors: 15,
      floor: "6층",
      maintenance: "관리비 6만원",
      station: "모란역 도보 5분",
      neighborhood: "모란동",
      rooms: 1,
      baths: 1,
      parking: true,
      direct: false,
      image: "/estate-photos/villa04.jpg",
    }),
    createAdItem("#갓성비월세", 3, {
      category: "원룸",
      building: "그린 원룸",
      transactionType: "월세",
      price: "500 / 40",
      deposit: 500,
      monthlyRent: 40,
      areaPyeong: 8,
      area: "8평",
      floorLevel: 4,
      totalFloors: 10,
      floor: "4층",
      maintenance: "관리비 3만원",
      station: "하늘역 도보 9분",
      neighborhood: "하늘동",
      rooms: 1,
      baths: 1,
      parking: false,
      direct: true,
      image: "/estate-photos/room06.png",
    }),
    createAdItem("#갓성비월세", 4, {
      category: "빌라",
      building: "동진 빌라",
      transactionType: "월세",
      price: "1500 / 40",
      deposit: 1500,
      monthlyRent: 40,
      areaPyeong: 16,
      area: "16평",
      floorLevel: 3,
      totalFloors: 5,
      floor: "3층",
      maintenance: "관리비 5만원",
      station: "당근역 도보 10분",
      neighborhood: "새싹동",
      rooms: 2,
      baths: 1,
      parking: true,
      direct: true,
      image: "/estate-photos/villa05.jpg",
    }),
  ],
  "#20대인기": [
    createAdItem("#20대인기", 0, {
      category: "오피스텔",
      building: "시티 오피스텔",
      transactionType: "월세",
      price: "1000 / 55",
      deposit: 1000,
      monthlyRent: 55,
      areaPyeong: 11,
      area: "11평",
      floorLevel: 9,
      totalFloors: 15,
      floor: "9층",
      maintenance: "관리비 7만원",
      station: "당근역 도보 3분",
      neighborhood: "당근동",
      rooms: 1,
      baths: 1,
      parking: true,
      image: "/estate-photos/villa08.png",
    }),
    createAdItem("#20대인기", 1, {
      category: "원룸",
      building: "루프 스튜디오",
      transactionType: "월세",
      price: "500 / 48",
      deposit: 500,
      monthlyRent: 48,
      areaPyeong: 9,
      area: "9평",
      floorLevel: 7,
      totalFloors: 12,
      floor: "7층",
      maintenance: "관리비 5만원",
      station: "모란역 도보 4분",
      neighborhood: "모란동",
      rooms: 1,
      baths: 1,
      image: "/estate-photos/room08.jpg",
    }),
    createAdItem("#20대인기", 2, {
      category: "오피스텔",
      building: "스테이 21",
      transactionType: "월세",
      price: "2000 / 52",
      deposit: 2000,
      monthlyRent: 52,
      areaPyeong: 12,
      area: "12평",
      floorLevel: 11,
      totalFloors: 18,
      floor: "11층",
      maintenance: "관리비 8만원",
      station: "단추역 도보 5분",
      neighborhood: "단추동",
      rooms: 1,
      baths: 1,
      parking: true,
      image: "/estate-photos/villa04.jpg",
    }),
    createAdItem("#20대인기", 3, {
      category: "원룸",
      building: "코지 하우스",
      transactionType: "월세",
      price: "1000 / 45",
      deposit: 1000,
      monthlyRent: 45,
      areaPyeong: 10,
      area: "10평",
      floorLevel: 5,
      totalFloors: 10,
      floor: "5층",
      maintenance: "관리비 5만원",
      station: "하늘역 도보 6분",
      neighborhood: "하늘동",
      rooms: 1,
      baths: 1,
      image: "/estate-photos/room09.png",
    }),
    createAdItem("#20대인기", 4, {
      category: "빌라",
      building: "하우스 더 힐",
      transactionType: "월세",
      price: "1500 / 50",
      deposit: 1500,
      monthlyRent: 50,
      areaPyeong: 15,
      area: "15평",
      floorLevel: 4,
      totalFloors: 6,
      floor: "4층",
      maintenance: "관리비 6만원",
      station: "당근역 도보 7분",
      neighborhood: "당근동",
      rooms: 2,
      baths: 1,
      parking: true,
      image: "/estate-photos/villa01.png",
    }),
  ],
  "#안전동네": [
    createAdItem("#안전동네", 0, {
      category: "빌라",
      building: "하우스 더 힐",
      transactionType: "월세",
      price: "2000 / 55",
      deposit: 2000,
      monthlyRent: 55,
      areaPyeong: 18,
      area: "18평",
      floorLevel: 3,
      totalFloors: 5,
      floor: "3층",
      maintenance: "관리비 6만원",
      station: "당근역 도보 9분",
      neighborhood: "새싹동",
      rooms: 2,
      baths: 1,
      parking: true,
      image: "/estate-photos/villa05.jpg",
    }),
    createAdItem("#안전동네", 1, {
      category: "아파트",
      building: "리버파크",
      transactionType: "전세",
      price: "2억 8000",
      deposit: 28000,
      monthlyRent: 0,
      salePrice: 0,
      areaPyeong: 24,
      area: "24평",
      floorLevel: 8,
      totalFloors: 18,
      floor: "8층",
      maintenance: "관리비 10만원",
      station: "하늘역 도보 8분",
      neighborhood: "하늘동",
      rooms: 3,
      baths: 1,
      parking: true,
      image: "/estate-photos/apartment01.png",
    }),
    createAdItem("#안전동네", 2, {
      category: "빌라",
      building: "삼풍 빌라",
      transactionType: "월세",
      price: "1500 / 48",
      deposit: 1500,
      monthlyRent: 48,
      areaPyeong: 16,
      area: "16평",
      floorLevel: 2,
      totalFloors: 5,
      floor: "2층",
      maintenance: "관리비 5만원",
      station: "단추역 도보 8분",
      neighborhood: "단추동",
      rooms: 2,
      baths: 1,
      parking: true,
      image: "/estate-photos/villa08.png",
    }),
    createAdItem("#안전동네", 3, {
      category: "오피스텔",
      building: "시티 오피스텔",
      transactionType: "월세",
      price: "1000 / 58",
      deposit: 1000,
      monthlyRent: 58,
      areaPyeong: 13,
      area: "13평",
      floorLevel: 12,
      totalFloors: 16,
      floor: "12층",
      maintenance: "관리비 8만원",
      station: "모란역 도보 6분",
      neighborhood: "모란동",
      rooms: 1,
      baths: 1,
      parking: true,
      image: "/estate-photos/villa04.jpg",
    }),
    createAdItem("#안전동네", 4, {
      category: "빌라",
      building: "동진 빌라",
      transactionType: "전세",
      price: "1억 9000",
      deposit: 19000,
      monthlyRent: 0,
      salePrice: 0,
      areaPyeong: 20,
      area: "20평",
      floorLevel: 4,
      totalFloors: 5,
      floor: "4층",
      maintenance: "관리비 6만원",
      station: "당근역 도보 11분",
      neighborhood: "새싹동",
      rooms: 3,
      baths: 1,
      parking: true,
      image: "/estate-photos/villa01.png",
    }),
  ],
  "#대학생추천": [
    createAdItem("#대학생추천", 0, {
      category: "원룸",
      building: "그린 원룸",
      transactionType: "월세",
      price: "500 / 40",
      deposit: 500,
      monthlyRent: 40,
      areaPyeong: 7,
      area: "7평",
      floorLevel: 3,
      totalFloors: 8,
      floor: "3층",
      maintenance: "관리비 3만원",
      station: "당근역 도보 6분",
      neighborhood: "당근동",
      rooms: 1,
      baths: 1,
      image: "/estate-photos/room01.png",
    }),
    createAdItem("#대학생추천", 1, {
      category: "원룸",
      building: "코지 하우스",
      transactionType: "월세",
      price: "500 / 40",
      deposit: 500,
      monthlyRent: 40,
      areaPyeong: 8,
      area: "8평",
      floorLevel: 2,
      totalFloors: 9,
      floor: "2층",
      maintenance: "관리비 4만원",
      station: "단추역 도보 5분",
      neighborhood: "단추동",
      rooms: 1,
      baths: 1,
      image: "/estate-photos/room06.png",
    }),
    createAdItem("#대학생추천", 2, {
      category: "오피스텔",
      building: "스테이 21",
      transactionType: "월세",
      price: "500 / 43",
      deposit: 500,
      monthlyRent: 43,
      areaPyeong: 9,
      area: "9평",
      floorLevel: 5,
      totalFloors: 14,
      floor: "5층",
      maintenance: "관리비 6만원",
      station: "모란역 도보 4분",
      neighborhood: "모란동",
      rooms: 1,
      baths: 1,
      parking: true,
      image: "/estate-photos/villa04.jpg",
    }),
    createAdItem("#대학생추천", 3, {
      category: "원룸",
      building: "라이트 스튜디오",
      transactionType: "월세",
      price: "1000 / 40",
      deposit: 1000,
      monthlyRent: 40,
      areaPyeong: 9,
      area: "9평",
      floorLevel: 6,
      totalFloors: 10,
      floor: "6층",
      maintenance: "관리비 4만원",
      station: "하늘역 도보 7분",
      neighborhood: "하늘동",
      rooms: 1,
      baths: 1,
      image: "/estate-photos/room08.jpg",
    }),
    createAdItem("#대학생추천", 4, {
      category: "빌라",
      building: "코지 빌라",
      transactionType: "월세",
      price: "500 / 41",
      deposit: 500,
      monthlyRent: 41,
      areaPyeong: 12,
      area: "12평",
      floorLevel: 3,
      totalFloors: 5,
      floor: "3층",
      maintenance: "관리비 5만원",
      station: "당근역 도보 9분",
      neighborhood: "새싹동",
      rooms: 2,
      baths: 1,
      image: "/estate-photos/villa05.jpg",
    }),
  ],
  "#당근역": [
    createAdItem("#당근역", 0, {
      category: "오피스텔",
      building: "당근역 시티 오피스텔",
      transactionType: "월세",
      price: "1000 / 57",
      deposit: 1000,
      monthlyRent: 57,
      areaPyeong: 12,
      area: "12평",
      floorLevel: 10,
      totalFloors: 16,
      floor: "10층",
      maintenance: "관리비 8만원",
      station: "당근역 도보 2분",
      neighborhood: "당근동",
      rooms: 1,
      baths: 1,
      parking: true,
      image: "/estate-photos/villa08.png",
    }),
    createAdItem("#당근역", 1, {
      category: "원룸",
      building: "당근역 라이트 스튜디오",
      transactionType: "월세",
      price: "500 / 46",
      deposit: 500,
      monthlyRent: 46,
      areaPyeong: 9,
      area: "9평",
      floorLevel: 5,
      totalFloors: 10,
      floor: "5층",
      maintenance: "관리비 5만원",
      station: "당근역 도보 4분",
      neighborhood: "당근동",
      rooms: 1,
      baths: 1,
      image: "/estate-photos/room09.png",
    }),
    createAdItem("#당근역", 2, {
      category: "빌라",
      building: "당근역 동진 빌라",
      transactionType: "월세",
      price: "1500 / 52",
      deposit: 1500,
      monthlyRent: 52,
      areaPyeong: 16,
      area: "16평",
      floorLevel: 4,
      totalFloors: 5,
      floor: "4층",
      maintenance: "관리비 6만원",
      station: "당근역 도보 5분",
      neighborhood: "당근동",
      rooms: 2,
      baths: 1,
      parking: true,
      image: "/estate-photos/villa01.png",
    }),
    createAdItem("#당근역", 3, {
      category: "오피스텔",
      building: "당근역 스테이 21",
      transactionType: "월세",
      price: "2000 / 60",
      deposit: 2000,
      monthlyRent: 60,
      areaPyeong: 14,
      area: "14평",
      floorLevel: 13,
      totalFloors: 18,
      floor: "13층",
      maintenance: "관리비 8만원",
      station: "당근역 도보 3분",
      neighborhood: "당근동",
      rooms: 1,
      baths: 1,
      parking: true,
      image: "/estate-photos/villa04.jpg",
    }),
    createAdItem("#당근역", 4, {
      category: "아파트",
      building: "당근역 센트럴 아파트",
      transactionType: "전세",
      price: "3억 2000",
      deposit: 32000,
      monthlyRent: 0,
      salePrice: 0,
      areaPyeong: 24,
      area: "24평",
      floorLevel: 7,
      totalFloors: 20,
      floor: "7층",
      maintenance: "관리비 11만원",
      station: "당근역 도보 5분",
      neighborhood: "당근동",
      rooms: 3,
      baths: 1,
      parking: true,
      image: "/estate-photos/apartment03.jpg",
    }),
  ],
};

export const baseListings: EstateItem[] = Array.from({ length: 84 }, (_, index) =>
  createItem(`listing-${index + 1}`, pick(categoryPool, index + 2), index + 3),
);

const normalizeCategory = (value: string): EstateCategory | null => {
  if (value.includes("빌라")) return "빌라";
  if (value.includes("오피스텔")) return "오피스텔";
  if (value.includes("공장") || value.includes("창고")) return "공장";
  if (categoryPool.includes(value as EstateCategory)) return value as EstateCategory;
  return null;
};

const splitLabel = (label?: string) =>
  label
    ? label
        .split(",")
        .map((value) => value.trim())
        .filter(Boolean)
    : [];

const parseRange = (label: string | undefined, fieldLabel: string) => {
  const match = label?.match(new RegExp(`${fieldLabel} ([^,]+)`));
  const value = match?.[1];

  if (!value || value === "전체") {
    return null;
  }

  const [min, max] = value.split("~");
  return { min, max };
};

const toNumber = (value: string) => {
  if (value.endsWith("억")) return Number.parseFloat(value) * 10000;
  if (value.endsWith("만")) return Number.parseFloat(value);
  return Number.parseFloat(value) || 0;
};

const filterItems = (items: EstateItem[], filters: FilterDraft): EstateItem[] => {
  const selectedCategories = splitLabel(filters.labels["매물 종류"])
    .map(normalizeCategory)
    .filter((category): category is EstateCategory => Boolean(category));
  const selectedTransactions = splitLabel(filters.labels["거래 유형"]);
  const areaRange = filters.labels["평수"]?.split("~");
  const depositRange = parseRange(filters.labels["가격"], "보증금");
  const rentRange = parseRange(filters.labels["가격"], "월세");
  const saleRange = parseRange(filters.labels["가격"], "매매가");

  return items.filter((item) => {
    if (selectedCategories.length > 0 && !selectedCategories.includes(item.category)) {
      return false;
    }

    if (selectedTransactions.length > 0 && !selectedTransactions.includes(item.transactionType)) {
      return false;
    }

    if (areaRange?.length === 2) {
      const min = toNumber(areaRange[0]);
      const max = toNumber(areaRange[1]);
      if (item.areaPyeong < min || item.areaPyeong > max) return false;
    }

    if (depositRange && (item.deposit < toNumber(depositRange.min) || item.deposit > toNumber(depositRange.max))) {
      return false;
    }

    if (rentRange && (item.monthlyRent < toNumber(rentRange.min) || item.monthlyRent > toNumber(rentRange.max))) {
      return false;
    }

    if (saleRange && (item.salePrice < toNumber(saleRange.min) || item.salePrice > toNumber(saleRange.max))) {
      return false;
    }

    return true;
  });
};

export const generateListings = (
  filters: FilterDraft,
  entryCategories: EstateCategory[] | null = getEstateEntryCategoryOption(
    defaultEstateEntryCategoryId,
  ).categories,
): EstateItem[] => {
  const entryItems = entryCategories
    ? baseListings.filter((item) => entryCategories.includes(item.category))
    : baseListings;
  const filtered = filterItems(entryItems, filters);

  return (filtered.length > 0 ? filtered : entryItems).slice(0, 12);
};

export const generateAdRecommendations = (
  roundIndex: number,
  tag: AdRecommendationTag = adRecommendationTags[0],
): EstateItem[] => {
  const source = adRecommendationsByTag[tag];
  const offset = roundIndex % source.length;

  return Array.from({ length: 5 }, (_, index) => {
    const item = source[(offset + index) % source.length];

    return {
      ...item,
      id: `${item.id}-round-${roundIndex + 1}`,
    };
  });
};

export const fallbackEstate = baseListings[0];
