export type OperationEventType =
  | "order"
  | "verify"
  | "delivery"
  | "return"
  | "repair"
  | "online"
  | "dispatch";

export type OperationEvent = {
  id: string;
  brand: "途派熊" | "小嘿象";
  city: string;
  district: string;
  store: string;
  type: OperationEventType;
  label: string;
  time: string;
  orderSuffix: string;
};

export type OperationMetric = {
  key: OperationEventType;
  label: string;
  value: number;
};

export const operationMetrics: OperationMetric[] = [
  { key: "order", label: "今日订单", value: 948 },
  { key: "verify", label: "完成核销", value: 815 },
  { key: "delivery", label: "完成交付", value: 762 },
  { key: "return", label: "今日归还", value: 304 },
  { key: "repair", label: "维修完工", value: 47 },
  { key: "online", label: "新车上线", value: 36 },
  { key: "dispatch", label: "完成调拨", value: 58 }
];

export const operationCities = [
  {
    name: "郑州",
    x: 55.3,
    y: 48.2,
    coordinates: [113.6254, 34.7466] as const,
    hub: true
  },
  {
    name: "北京",
    x: 58.8,
    y: 31.5,
    coordinates: [116.4074, 39.9042] as const
  },
  {
    name: "天津",
    x: 62.1,
    y: 33.8,
    coordinates: [117.201, 39.0842] as const
  },
  {
    name: "石家庄",
    x: 55.8,
    y: 36.6,
    coordinates: [114.5149, 38.0428] as const
  },
  {
    name: "济南",
    x: 62.7,
    y: 39.6,
    coordinates: [117.1201, 36.6512] as const
  },
  {
    name: "西安",
    x: 44.5,
    y: 48.6,
    coordinates: [108.9398, 34.3416] as const
  },
  {
    name: "南京",
    x: 68.5,
    y: 52.9,
    coordinates: [118.7969, 32.0603] as const
  },
  {
    name: "常州",
    x: 71.2,
    y: 53.6,
    coordinates: [119.9741, 31.8112] as const
  },
  {
    name: "杭州",
    x: 72.8,
    y: 59.2,
    coordinates: [120.1551, 30.2741] as const
  },
  {
    name: "温州",
    x: 75.6,
    y: 66.1,
    coordinates: [120.6994, 27.9943] as const
  },
  {
    name: "厦门",
    x: 69.8,
    y: 76.8,
    coordinates: [118.0894, 24.4798] as const
  },
  {
    name: "海口",
    x: 56.2,
    y: 88.3,
    coordinates: [110.1999, 20.044] as const
  },
  {
    name: "成都",
    x: 35.2,
    y: 59.3,
    coordinates: [104.0665, 30.5723] as const
  },
  {
    name: "武汉",
    x: 56.4,
    y: 60.1,
    coordinates: [114.3055, 30.5928] as const
  },
  {
    name: "长沙",
    x: 54.5,
    y: 67.5,
    coordinates: [112.9388, 28.2282] as const
  },
  {
    name: "广州",
    x: 58.6,
    y: 80.2,
    coordinates: [113.2644, 23.1291] as const
  },
  {
    name: "深圳",
    x: 62.2,
    y: 81.5,
    coordinates: [114.0579, 22.5431] as const
  },
  {
    name: "昆明",
    x: 30.2,
    y: 76.8,
    coordinates: [102.8329, 24.8801] as const
  },
  {
    name: "沈阳",
    x: 72.6,
    y: 24.6,
    coordinates: [123.4315, 41.8057] as const
  },
  {
    name: "长春",
    x: 74.4,
    y: 18.5,
    coordinates: [125.3235, 43.8171] as const
  },
  {
    name: "哈尔滨",
    x: 76.1,
    y: 12.4,
    coordinates: [126.5349, 45.8038] as const
  }
] as const;

const cityDistricts: Record<string, string[]> = {
  郑州: ["金水区", "二七区", "郑东新区", "中原区"],
  北京: ["朝阳区", "海淀区", "丰台区"],
  天津: ["南开区", "河西区", "滨海新区"],
  石家庄: ["裕华区", "长安区", "鹿泉区"],
  济南: ["历下区", "槐荫区", "历城区"],
  西安: ["雁塔区", "未央区", "碑林区"],
  南京: ["江宁区", "雨花台区", "建邺区"],
  常州: ["武进区", "新北区", "天宁区"],
  杭州: ["余杭区", "拱墅区", "滨江区"],
  温州: ["鹿城区", "龙湾区", "瓯海区"],
  厦门: ["思明区", "湖里区", "集美区"],
  海口: ["龙华区", "美兰区", "秀英区"],
  成都: ["武侯区", "锦江区", "成华区"],
  武汉: ["洪山区", "武昌区", "江汉区"],
  长沙: ["岳麓区", "雨花区", "芙蓉区"],
  广州: ["天河区", "海珠区", "番禺区"],
  深圳: ["南山区", "龙岗区", "宝安区"],
  昆明: ["五华区", "盘龙区", "官渡区"],
  沈阳: ["和平区", "浑南区", "沈河区"],
  长春: ["朝阳区", "南关区", "宽城区"],
  哈尔滨: ["南岗区", "道里区", "香坊区"]
};

const eventDefinitions: Array<{
  type: OperationEventType;
  label: string;
}> = [
  { type: "order", label: "新订单已确认" },
  { type: "verify", label: "到店核销完成" },
  { type: "delivery", label: "车辆交付完成" },
  { type: "return", label: "车辆归还完成" },
  { type: "repair", label: "维修复检通过" },
  { type: "online", label: "新车辆上线" },
  { type: "dispatch", label: "车辆调拨完成" }
];

const seededNumber = (seed: number) => {
  const value = Math.sin(seed * 9301 + 49297) * 233280;
  return value - Math.floor(value);
};

export function createOperationEvents(count = 1200): OperationEvent[] {
  const cities = operationCities.filter((city) => city.name !== "郑州");
  const events: OperationEvent[] = [];

  for (let index = 0; index < count; index += 1) {
    const city = cities[Math.floor(seededNumber(index + 3) * cities.length)];
    const districts = cityDistricts[city.name] || ["中心城区"];
    const district =
      districts[Math.floor(seededNumber(index + 11) * districts.length)];
    const definition =
      eventDefinitions[
        Math.floor(seededNumber(index + 17) * eventDefinitions.length)
      ];
    const totalMinutes = (21 * 60 + 8 - index * 2) % (24 * 60);
    const normalizedMinutes =
      totalMinutes < 0 ? totalMinutes + 24 * 60 : totalMinutes;
    const hour = String(Math.floor(normalizedMinutes / 60)).padStart(2, "0");
    const minute = String(normalizedMinutes % 60).padStart(2, "0");

    events.push({
      id: "operation-" + String(index + 1),
      brand: index % 3 === 0 ? "途派熊" : "小嘿象",
      city: city.name,
      district,
      store: city.name + district + "合作门店",
      type: definition.type,
      label: definition.label,
      time: hour + ":" + minute,
      orderSuffix: String(
        1000 + Math.floor(seededNumber(index + 29) * 9000)
      )
    });
  }

  return events;
}

export const operationEvents = createOperationEvents();
