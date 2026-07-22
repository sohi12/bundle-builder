import cam1 from "../assets/cam1.png";
import cam2 from "../assets/cam2.png";
import cam3 from "../assets/cam3.png";
import cam4 from "../assets/cam4.png";
// import vector from "../assets/vector.png";

export const stepsData = [
  {
    id: 1,
    category: "CAMERAS",
    title: "Choose your cameras",
    subtitle: "Select at least 1 camera to build your bundle",
    required: true,
    products: [
      {
        id: "cam-1",
        category: "CAMERAS",
        title: "Wyze Cam v4",
        description: "2K HD Wi-Fi Indoor/Outdoor Smart Home Security Camera",
        price: 27.98,
        originalPrice: 35.98,
        discount: "Save 22%",
        image: cam1,
      },
      {
        id: "cam-2",
        category: "CAMERAS",
        title: "Wyze Cam Pan v3",
        description: "1080p HD Pan/Tilt/Zoom Wi-Fi Indoor/Outdoor Camera",
        price: 47.98,
        originalPrice: 57.98,
        discount: "Save 17%",
        image: cam2,
      },
      {
        id: "cam-3",
        category: "CAMERAS",
        title: "Wyze Cam Floodlight v2",
        description: "2K HD Floodlight Camera with 2800 Lumens LEDs",
        price: 84.99,
        originalPrice: 99.99,
        discount: "Save 15%",
        image: cam3,
      },
      {
        id: "cam-4",
        category: "CAMERAS",
        title: "Wyze Duo Cam",
        description: "Dual-lens security camera with ultra wide view",
        price: 39.99,
        originalPrice: 49.99,
        discount: "Save 20%",
        image: cam4,
      },
    ],
  },
  {
    id: 2,
    category: "HOME MONITORING PLAN",
    title: "Choose your plan",
    subtitle: "Select a professional monitoring or cloud recording plan",
    required: false,
    products: [
      {
        id: "plan-1",
        category: "HOME MONITORING PLAN",
        title: "Cam Unlimited",
        description:
          "Unlimited cameras, 24/7 continuous recording & smart alerts",
        price: 9.99,
        originalPrice: 12.99,
        discount: "Save $3/mo",
        image: cam1, // تقدري تحطي اللوجو الخاص بالخطة لو موجود
      },
    ],
  },
  {
    id: 3,
    category: "SENSORS",
    title: "Choose your sensors",
    subtitle: "Add entry or motion sensors for full home coverage",
    required: false,
    products: [
      {
        id: "sensor-1",
        category: "SENSORS",
        title: "Wyze Sense Motion Sensor",
        description: "Detects human motion up to 25 feet away",
        price: 59.98,
        originalPrice: 69.98,
        discount: "Save $10",
        image: cam2,
      },
      {
        id: "sensor-2",
        category: "SENSORS",
        title: "Wyze Sense Hub (Required)",
        description: "Central hub required to connect all your Wyze sensors",
        price: 0,
        originalPrice: 29.92,
        isFree: true,
        discount: "FREE WITH BUNDLE",
        image: cam3,
      },
    ],
  },
  {
    id: 4,
    category: "ACCESSORIES",
    title: "Add extra protection",
    subtitle: "Optional backup storage and mounting kits",
    required: false,
    products: [
      {
        id: "acc-1",
        category: "ACCESSORIES",
        title: "Wyze MicroSD Card (256GB)",
        description: "High-endurance storage for continuous local recording",
        price: 41.96,
        originalPrice: 49.96,
        discount: "Save $8",
        image: cam4,
      },
    ],
  },
];
