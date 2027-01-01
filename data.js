// Approximate India prices (₹) — indicative launch/typical prices only, not live prices.
const DEVICES = [
 {
  "id": "iphone-2g",
  "category": "mobile",
  "name": "Apple iPhone (original)",
  "brand": "Apple",
  "price": 25000,
  "specs": {
   "Year": "2007",
   "Display": "3.5\" LCD",
   "Processor": "Samsung 412 MHz",
   "RAM": "0.125 GB",
   "Storage": "4 GB",
   "Camera": "2 MP",
   "Battery": "1400 mAh"
  },
  "ram": 0.125,
  "storage": 4
 },
 {
  "id": "iphone-3g",
  "category": "mobile",
  "name": "Apple iPhone 3G",
  "brand": "Apple",
  "price": 31000,
  "specs": {
   "Year": "2008",
   "Display": "3.5\" LCD",
   "Processor": "Samsung 412 MHz",
   "RAM": "0.125 GB",
   "Storage": "8 GB",
   "Camera": "2 MP",
   "Battery": "1150 mAh"
  },
  "ram": 0.125,
  "storage": 8
 },
 {
  "id": "iphone-3gs",
  "category": "mobile",
  "name": "Apple iPhone 3GS",
  "brand": "Apple",
  "price": 36000,
  "specs": {
   "Year": "2009",
   "Display": "3.5\" LCD",
   "Processor": "Samsung 600 MHz",
   "RAM": "0.25 GB",
   "Storage": "16 GB",
   "Camera": "3 MP",
   "Battery": "1220 mAh"
  },
  "ram": 0.25,
  "storage": 16
 },
 {
  "id": "iphone-4",
  "category": "mobile",
  "name": "Apple iPhone 4",
  "brand": "Apple",
  "price": 34500,
  "specs": {
   "Year": "2010",
   "Display": "3.5\" Retina",
   "Processor": "Apple A4",
   "RAM": "0.5 GB",
   "Storage": "16 GB",
   "Camera": "5 MP",
   "Battery": "1420 mAh"
  },
  "ram": 0.5,
  "storage": 16
 },
 {
  "id": "iphone-4s",
  "category": "mobile",
  "name": "Apple iPhone 4S",
  "brand": "Apple",
  "price": 44500,
  "specs": {
   "Year": "2011",
   "Display": "3.5\" Retina",
   "Processor": "Apple A5",
   "RAM": "0.5 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "1432 mAh"
  },
  "ram": 0.5,
  "storage": 16
 },
 {
  "id": "iphone-5",
  "category": "mobile",
  "name": "Apple iPhone 5",
  "brand": "Apple",
  "price": 45500,
  "specs": {
   "Year": "2012",
   "Display": "4\" Retina",
   "Processor": "Apple A6",
   "RAM": "1 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "1440 mAh"
  },
  "ram": 1,
  "storage": 16
 },
 {
  "id": "iphone-5c",
  "category": "mobile",
  "name": "Apple iPhone 5c",
  "brand": "Apple",
  "price": 41900,
  "specs": {
   "Year": "2013",
   "Display": "4\" Retina",
   "Processor": "Apple A6",
   "RAM": "1 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "1507 mAh"
  },
  "ram": 1,
  "storage": 16
 },
 {
  "id": "iphone-5s",
  "category": "mobile",
  "name": "Apple iPhone 5s",
  "brand": "Apple",
  "price": 53500,
  "specs": {
   "Year": "2013",
   "Display": "4\" Retina",
   "Processor": "Apple A7",
   "RAM": "1 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "1560 mAh"
  },
  "ram": 1,
  "storage": 16
 },
 {
  "id": "iphone-6",
  "category": "mobile",
  "name": "Apple iPhone 6",
  "brand": "Apple",
  "price": 53500,
  "specs": {
   "Year": "2014",
   "Display": "4.7\" Retina HD",
   "Processor": "Apple A8",
   "RAM": "1 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "1810 mAh"
  },
  "ram": 1,
  "storage": 16
 },
 {
  "id": "iphone-6-plus",
  "category": "mobile",
  "name": "Apple iPhone 6 Plus",
  "brand": "Apple",
  "price": 62500,
  "specs": {
   "Year": "2014",
   "Display": "5.5\" Retina HD",
   "Processor": "Apple A8",
   "RAM": "1 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "2915 mAh"
  },
  "ram": 1,
  "storage": 16
 },
 {
  "id": "iphone-6s",
  "category": "mobile",
  "name": "Apple iPhone 6s",
  "brand": "Apple",
  "price": 62000,
  "specs": {
   "Year": "2015",
   "Display": "4.7\" Retina HD",
   "Processor": "Apple A9",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "12 MP",
   "Battery": "1715 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "iphone-6s-plus",
  "category": "mobile",
  "name": "Apple iPhone 6s Plus",
  "brand": "Apple",
  "price": 72000,
  "specs": {
   "Year": "2015",
   "Display": "5.5\" Retina HD",
   "Processor": "Apple A9",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "12 MP",
   "Battery": "2750 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "iphone-7",
  "category": "mobile",
  "name": "Apple iPhone 7",
  "brand": "Apple",
  "price": 60000,
  "specs": {
   "Year": "2016",
   "Display": "4.7\" Retina HD",
   "Processor": "Apple A10 Fusion",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "12 MP",
   "Battery": "1960 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "iphone-7-plus",
  "category": "mobile",
  "name": "Apple iPhone 7 Plus",
  "brand": "Apple",
  "price": 72000,
  "specs": {
   "Year": "2016",
   "Display": "5.5\" Retina HD",
   "Processor": "Apple A10 Fusion",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "12 MP + 12 MP",
   "Battery": "2900 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "iphone-se-1",
  "category": "mobile",
  "name": "Apple iPhone SE (1st gen)",
  "brand": "Apple",
  "price": 39000,
  "specs": {
   "Year": "2016",
   "Display": "4\" Retina",
   "Processor": "Apple A9",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "12 MP",
   "Battery": "1624 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "iphone-8",
  "category": "mobile",
  "name": "Apple iPhone 8",
  "brand": "Apple",
  "price": 64000,
  "specs": {
   "Year": "2017",
   "Display": "4.7\" Retina HD",
   "Processor": "Apple A11 Bionic",
   "RAM": "2 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "1821 mAh"
  },
  "ram": 2,
  "storage": 64
 },
 {
  "id": "iphone-8-plus",
  "category": "mobile",
  "name": "Apple iPhone 8 Plus",
  "brand": "Apple",
  "price": 73000,
  "specs": {
   "Year": "2017",
   "Display": "5.5\" Retina HD",
   "Processor": "Apple A11 Bionic",
   "RAM": "3 GB",
   "Storage": "64 GB",
   "Camera": "12 MP + 12 MP",
   "Battery": "2691 mAh"
  },
  "ram": 3,
  "storage": 64
 },
 {
  "id": "iphone-x",
  "category": "mobile",
  "name": "Apple iPhone X",
  "brand": "Apple",
  "price": 89000,
  "specs": {
   "Year": "2017",
   "Display": "5.8\" OLED",
   "Processor": "Apple A11 Bionic",
   "RAM": "3 GB",
   "Storage": "64 GB",
   "Camera": "12 MP + 12 MP",
   "Battery": "2716 mAh"
  },
  "ram": 3,
  "storage": 64
 },
 {
  "id": "iphone-xr",
  "category": "mobile",
  "name": "Apple iPhone XR",
  "brand": "Apple",
  "price": 76900,
  "specs": {
   "Year": "2018",
   "Display": "6.1\" LCD",
   "Processor": "Apple A12 Bionic",
   "RAM": "3 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "2942 mAh"
  },
  "ram": 3,
  "storage": 64
 },
 {
  "id": "iphone-xs",
  "category": "mobile",
  "name": "Apple iPhone XS",
  "brand": "Apple",
  "price": 99900,
  "specs": {
   "Year": "2018",
   "Display": "5.8\" OLED",
   "Processor": "Apple A12 Bionic",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP + 12 MP",
   "Battery": "2658 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "iphone-xs-max",
  "category": "mobile",
  "name": "Apple iPhone XS Max",
  "brand": "Apple",
  "price": 109900,
  "specs": {
   "Year": "2018",
   "Display": "6.5\" OLED",
   "Processor": "Apple A12 Bionic",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP + 12 MP",
   "Battery": "3174 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "iphone-11",
  "category": "mobile",
  "name": "Apple iPhone 11",
  "brand": "Apple",
  "price": 64900,
  "specs": {
   "Year": "2019",
   "Display": "6.1\" LCD",
   "Processor": "Apple A13 Bionic",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP + 12 MP",
   "Battery": "3110 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "iphone-11-pro",
  "category": "mobile",
  "name": "Apple iPhone 11 Pro",
  "brand": "Apple",
  "price": 99900,
  "specs": {
   "Year": "2019",
   "Display": "5.8\" OLED",
   "Processor": "Apple A13 Bionic",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP x3",
   "Battery": "3046 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "iphone-11-pro-max",
  "category": "mobile",
  "name": "Apple iPhone 11 Pro Max",
  "brand": "Apple",
  "price": 109900,
  "specs": {
   "Year": "2019",
   "Display": "6.5\" OLED",
   "Processor": "Apple A13 Bionic",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP x3",
   "Battery": "3969 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "iphone-12",
  "category": "mobile",
  "name": "Apple iPhone 12",
  "brand": "Apple",
  "price": 79900,
  "specs": {
   "Year": "2020",
   "Display": "6.1\" OLED",
   "Processor": "Apple A14 Bionic",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP + 12 MP",
   "Battery": "2815 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "iphone-12-pro",
  "category": "mobile",
  "name": "Apple iPhone 12 Pro",
  "brand": "Apple",
  "price": 119900,
  "specs": {
   "Year": "2020",
   "Display": "6.1\" OLED",
   "Processor": "Apple A14 Bionic",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "12 MP x3 + LiDAR",
   "Battery": "2815 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "iphone-12-pro-max",
  "category": "mobile",
  "name": "Apple iPhone 12 Pro Max",
  "brand": "Apple",
  "price": 129900,
  "specs": {
   "Year": "2020",
   "Display": "6.7\" OLED",
   "Processor": "Apple A14 Bionic",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "12 MP x3 + LiDAR",
   "Battery": "3687 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "iphone-12-mini",
  "category": "mobile",
  "name": "Apple iPhone 12 mini",
  "brand": "Apple",
  "price": 69900,
  "specs": {
   "Year": "2020",
   "Display": "5.4\" OLED",
   "Processor": "Apple A14 Bionic",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP + 12 MP",
   "Battery": "2227 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "iphone-se-2",
  "category": "mobile",
  "name": "Apple iPhone SE (2nd gen)",
  "brand": "Apple",
  "price": 42500,
  "specs": {
   "Year": "2020",
   "Display": "4.7\" Retina HD",
   "Processor": "Apple A13 Bionic",
   "RAM": "3 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "1821 mAh"
  },
  "ram": 3,
  "storage": 64
 },
 {
  "id": "iphone-13",
  "category": "mobile",
  "name": "Apple iPhone 13",
  "brand": "Apple",
  "price": 79900,
  "specs": {
   "Year": "2021",
   "Display": "6.1\" OLED",
   "Processor": "Apple A15 Bionic",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "12 MP + 12 MP",
   "Battery": "3240 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "iphone-13-pro",
  "category": "mobile",
  "name": "Apple iPhone 13 Pro",
  "brand": "Apple",
  "price": 119900,
  "specs": {
   "Year": "2021",
   "Display": "6.1\" OLED 120Hz",
   "Processor": "Apple A15 Bionic",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "12 MP x3 + LiDAR",
   "Battery": "3095 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "iphone-13-pro-max",
  "category": "mobile",
  "name": "Apple iPhone 13 Pro Max",
  "brand": "Apple",
  "price": 129900,
  "specs": {
   "Year": "2021",
   "Display": "6.7\" OLED 120Hz",
   "Processor": "Apple A15 Bionic",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "12 MP x3 + LiDAR",
   "Battery": "4352 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "iphone-13-mini",
  "category": "mobile",
  "name": "Apple iPhone 13 mini",
  "brand": "Apple",
  "price": 69900,
  "specs": {
   "Year": "2021",
   "Display": "5.4\" OLED",
   "Processor": "Apple A15 Bionic",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "12 MP + 12 MP",
   "Battery": "2438 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "iphone-14",
  "category": "mobile",
  "name": "Apple iPhone 14",
  "brand": "Apple",
  "price": 79900,
  "specs": {
   "Year": "2022",
   "Display": "6.1\" OLED",
   "Processor": "Apple A15 Bionic",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "12 MP + 12 MP",
   "Battery": "3279 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "iphone-14-plus",
  "category": "mobile",
  "name": "Apple iPhone 14 Plus",
  "brand": "Apple",
  "price": 89900,
  "specs": {
   "Year": "2022",
   "Display": "6.7\" OLED",
   "Processor": "Apple A15 Bionic",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "12 MP + 12 MP",
   "Battery": "4325 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "iphone-14-pro",
  "category": "mobile",
  "name": "Apple iPhone 14 Pro",
  "brand": "Apple",
  "price": 129900,
  "specs": {
   "Year": "2022",
   "Display": "6.1\" OLED 120Hz",
   "Processor": "Apple A16 Bionic",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48 MP + 12 MP + 12 MP",
   "Battery": "3200 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "iphone-14-pro-max",
  "category": "mobile",
  "name": "Apple iPhone 14 Pro Max",
  "brand": "Apple",
  "price": 139900,
  "specs": {
   "Year": "2022",
   "Display": "6.7\" OLED 120Hz",
   "Processor": "Apple A16 Bionic",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48 MP + 12 MP + 12 MP",
   "Battery": "4323 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "iphone-se-3",
  "category": "mobile",
  "name": "Apple iPhone SE (3rd gen)",
  "brand": "Apple",
  "price": 43900,
  "specs": {
   "Year": "2022",
   "Display": "4.7\" Retina HD",
   "Processor": "Apple A15 Bionic",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "2018 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "iphone-15",
  "category": "mobile",
  "name": "Apple iPhone 15",
  "brand": "Apple",
  "price": 79900,
  "specs": {
   "Year": "2023",
   "Display": "6.1\" OLED",
   "Processor": "Apple A16 Bionic",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48 MP + 12 MP",
   "Battery": "3349 mAh",
   "Announced": "2023, September 12",
   "Bluetooth": "5.3",
   "Build": "Ceramic Shield glass front, colour-infused glass back, aluminium frame",
   "CPU": "Apple A16 Bionic, 6-core (2 performance + 4 efficiency)",
   "Card slot": "No",
   "Charging": "USB-C wired, MagSafe/Qi2 wireless up to 15W",
   "Dimensions": "147.6 x 71.6 x 7.8 mm",
   "GPU": "Apple GPU, 5-core",
   "Main camera": "Dual: 48 MP f/1.6 wide (OIS) + 12 MP f/2.4 ultrawide",
   "OS": "iOS 17",
   "Protection": "Ceramic Shield glass",
   "Resolution": "1179 x 2556 pixels",
   "Selfie camera": "12 MP f/1.9",
   "USB": "USB-C 2.0",
   "Video": "4K up to 60fps",
   "WLAN": "Wi-Fi 6, dual-band",
   "Water resistance": "IP68 (up to 6m for 30 min)",
   "Weight": "171 g"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "iphone-15-plus",
  "category": "mobile",
  "name": "Apple iPhone 15 Plus",
  "brand": "Apple",
  "price": 89900,
  "specs": {
   "Year": "2023",
   "Display": "6.7\" OLED",
   "Processor": "Apple A16 Bionic",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48 MP + 12 MP",
   "Battery": "4383 mAh",
   "Announced": "2023, September 12",
   "Bluetooth": "5.3",
   "Build": "Ceramic Shield glass front, colour-infused glass back, aluminium frame",
   "CPU": "Apple A16 Bionic, 6-core (2 performance + 4 efficiency)",
   "Card slot": "No",
   "Charging": "USB-C wired, MagSafe/Qi2 wireless up to 15W",
   "Dimensions": "160.9 x 77.8 x 7.8 mm",
   "GPU": "Apple GPU, 5-core",
   "Main camera": "Dual: 48 MP f/1.6 wide (OIS) + 12 MP f/2.4 ultrawide",
   "OS": "iOS 17",
   "Protection": "Ceramic Shield glass",
   "Resolution": "1290 x 2796 pixels",
   "Selfie camera": "12 MP f/1.9",
   "USB": "USB-C 2.0",
   "Video": "4K up to 60fps",
   "WLAN": "Wi-Fi 6, dual-band",
   "Water resistance": "IP68 (up to 6m for 30 min)",
   "Weight": "201 g"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "iphone-15-pro",
  "category": "mobile",
  "name": "Apple iPhone 15 Pro",
  "brand": "Apple",
  "price": 134900,
  "specs": {
   "Year": "2023",
   "Display": "6.1\" OLED 120Hz",
   "Processor": "Apple A17 Pro",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48 MP + 12 MP + 12 MP",
   "Battery": "3274 mAh",
   "Announced": "2023, September 12",
   "Bluetooth": "5.3",
   "Build": "Grade 5 titanium",
   "Charging": "MagSafe / Qi2 wireless, 50% in 30 min with 20W+ adapter",
   "Colors": "White Titanium, Blue Titanium, Natural Titanium, Black Titanium",
   "Dimensions": "146.6 x 70.6 x 8.25 mm",
   "Loudspeaker": "Stereo speakers, Spatial Audio",
   "Main camera": "48 MP f/1.78 24mm + 12 MP f/2.2 13mm ultrawide + 12 MP f/2.8 77mm 3x telephoto, LiDAR",
   "NFC": "Yes",
   "OS": "iOS 17",
   "Positioning": "Dual-frequency GPS, GLONASS, Galileo, QZSS, BeiDou, NavIC",
   "Resolution": "2556 x 1179 pixels",
   "SIM": "Dual eSIM / nano-SIM + eSIM (region dependent)",
   "Selfie camera": "12 MP f/1.9",
   "Sensors": "Face ID, LiDAR, gyro, accelerometer, barometer, compass, proximity",
   "Technology": "GSM / EDGE, UMTS / HSPA+, LTE, 5G NR",
   "USB": "USB-C, USB 10Gbps",
   "WLAN": "Wi-Fi 6E tri-band",
   "Water resistance": "IP68, up to 6m for 30 min",
   "Weight": "187 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "iphone-15-pro-max",
  "category": "mobile",
  "name": "Apple iPhone 15 Pro Max",
  "brand": "Apple",
  "price": 159900,
  "specs": {
   "Year": "2023",
   "Display": "6.7\" OLED 120Hz",
   "Processor": "Apple A17 Pro",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "48 MP + 12 MP + 12 MP",
   "Battery": "4422 mAh",
   "Announced": "2023, September 12",
   "Bluetooth": "5.3",
   "Build": "Grade 5 titanium",
   "Charging": "MagSafe / Qi2 wireless, 50% in 30 min with 20W+ adapter",
   "Colors": "White Titanium, Blue Titanium, Natural Titanium, Black Titanium",
   "Dimensions": "159.9 x 76.7 x 8.25 mm",
   "Loudspeaker": "Stereo speakers, Spatial Audio",
   "Main camera": "48 MP f/1.78 24mm + 12 MP f/2.2 13mm ultrawide + 12 MP f/2.8 120mm 5x telephoto, LiDAR",
   "NFC": "Yes",
   "OS": "iOS 17",
   "Positioning": "Dual-frequency GPS, GLONASS, Galileo, QZSS, BeiDou, NavIC",
   "Resolution": "2796 x 1290 pixels",
   "SIM": "Dual eSIM / nano-SIM + eSIM (region dependent)",
   "Selfie camera": "12 MP f/1.9",
   "Sensors": "Face ID, LiDAR, gyro, accelerometer, barometer, compass, proximity",
   "Technology": "GSM / EDGE, UMTS / HSPA+, LTE, 5G NR",
   "USB": "USB-C, USB 10Gbps",
   "WLAN": "Wi-Fi 6E tri-band",
   "Water resistance": "IP68, up to 6m for 30 min",
   "Weight": "221 g"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "iphone-16",
  "category": "mobile",
  "name": "Apple iPhone 16",
  "brand": "Apple",
  "price": 79900,
  "specs": {
   "Year": "2024",
   "Display": "6.1\" OLED",
   "Processor": "Apple A18",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48 MP + 12 MP",
   "Battery": "3561 mAh",
   "Announced": "2024, September 9",
   "Bluetooth": "5.3",
   "Build": "Aluminum, color-infused glass back",
   "Charging": "MagSafe 25W / Qi2 wireless, USB-C fast-charge",
   "Colors": "Ultramarine, Teal, Pink, White, Black",
   "Dimensions": "147.6 x 71.6 x 7.8 mm",
   "Loudspeaker": "Stereo speakers, Spatial Audio",
   "Main camera": "48 MP f/1.6 26mm wide + 12 MP f/2.2 13mm ultrawide",
   "NFC": "Yes",
   "OS": "iOS 18",
   "Positioning": "GPS, GLONASS, Galileo, QZSS, BeiDou",
   "Resolution": "2556 x 1179 pixels",
   "SIM": "Dual eSIM / nano-SIM + eSIM (region dependent)",
   "Selfie camera": "12 MP f/1.9",
   "Technology": "GSM / EDGE, UMTS / HSPA+, LTE, 5G NR",
   "USB": "USB-C, USB 2.0",
   "WLAN": "Wi-Fi 7 tri-band",
   "Water resistance": "IP68, up to 6m for 30 min",
   "Weight": "170 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "iphone-16-plus",
  "category": "mobile",
  "name": "Apple iPhone 16 Plus",
  "brand": "Apple",
  "price": 89900,
  "specs": {
   "Year": "2024",
   "Display": "6.7\" OLED",
   "Processor": "Apple A18",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48 MP + 12 MP",
   "Battery": "4674 mAh",
   "Announced": "2024, September 9",
   "Bluetooth": "5.3",
   "CPU": "Apple A18, 6-core (2 performance + 4 efficiency)",
   "Card slot": "No",
   "Charging": "USB-C wired, MagSafe/Qi2 wireless",
   "Colors": "Black, White, Pink, Teal, Ultramarine",
   "Dimensions": "160.9 x 77.8 x 7.8 mm",
   "GPU": "Apple GPU, 5-core",
   "Main camera": "Dual: 48 MP f/1.6 wide (OIS) + 12 MP f/2.2 ultrawide",
   "OS": "iOS 18",
   "Protection": "Ceramic Shield glass",
   "Resolution": "1290 x 2796 pixels",
   "Selfie camera": "12 MP f/1.9",
   "USB": "USB-C 2.0",
   "Video": "4K up to 60fps",
   "WLAN": "Wi-Fi 7, dual-band",
   "Water resistance": "IP68 (up to 6m for 30 min)",
   "Weight": "199 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "iphone-16-pro",
  "category": "mobile",
  "name": "Apple iPhone 16 Pro",
  "brand": "Apple",
  "price": 119900,
  "specs": {
   "Year": "2024",
   "Display": "6.3\" OLED 120Hz",
   "Processor": "Apple A18 Pro",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48 MP + 48 MP + 12 MP",
   "Battery": "3582 mAh",
   "Announced": "2024, September 9",
   "Bluetooth": "5.3",
   "Build": "Titanium, textured matte glass back",
   "Charging": "MagSafe 25W, Qi 7.5W, 50% in ~30 min with 20W+ adapter",
   "Colors": "Black Titanium, White Titanium, Natural Titanium, Desert Titanium",
   "Dimensions": "149.6 x 71.5 x 8.25 mm",
   "Main camera": "48 MP f/1.78 24mm + 48 MP f/2.2 13mm ultrawide + 12 MP f/2.8 120mm 5x telephoto",
   "NFC": "Yes",
   "OS": "iOS 18",
   "Positioning": "Dual-frequency GPS, GLONASS, Galileo, QZSS, BeiDou, NavIC",
   "Protection": "Ceramic Shield",
   "Resolution": "2622 x 1206 pixels",
   "SIM": "Nano-SIM + eSIM / dual eSIM",
   "Selfie camera": "12 MP f/1.9 autofocus",
   "Selfie video": "4K Dolby Vision at 24/25/30/60fps",
   "Sensors": "Face ID, LiDAR, barometer, gyro, accelerometer, proximity, compass",
   "Technology": "GSM / EDGE, UMTS / HSPA+, LTE, 5G",
   "USB": "USB-C, USB 3 up to 10Gb/s",
   "Video": "4K Dolby Vision at 24/25/30/60/100/120fps",
   "WLAN": "Wi-Fi 7",
   "Water resistance": "IP68, up to 6m for 30 min",
   "Weight": "199 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "iphone-16-pro-max",
  "category": "mobile",
  "name": "Apple iPhone 16 Pro Max",
  "brand": "Apple",
  "price": 144900,
  "specs": {
   "Year": "2024",
   "Display": "6.9\" OLED 120Hz",
   "Processor": "Apple A18 Pro",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "48 MP + 48 MP + 12 MP",
   "Battery": "4685 mAh",
   "Announced": "2024, September 9",
   "Bluetooth": "5.3",
   "Build": "Titanium, textured matte glass back",
   "Charging": "MagSafe 25W, Qi 7.5W, 50% in ~30 min with 20W+ adapter",
   "Colors": "Black Titanium, White Titanium, Natural Titanium, Desert Titanium",
   "Dimensions": "163 x 77.6 x 8.25 mm",
   "Main camera": "48 MP f/1.78 24mm + 48 MP f/2.2 13mm ultrawide + 12 MP f/2.8 120mm 5x telephoto",
   "NFC": "Yes",
   "OS": "iOS 18",
   "Positioning": "Dual-frequency GPS, GLONASS, Galileo, QZSS, BeiDou, NavIC",
   "Protection": "Ceramic Shield",
   "Resolution": "2868 x 1320 pixels",
   "SIM": "Nano-SIM + eSIM / dual eSIM (region dependent)",
   "Selfie camera": "12 MP f/1.9",
   "USB": "USB-C, USB 3 up to 10Gb/s",
   "Video": "4K Dolby Vision at 24/25/30/60/100/120fps",
   "WLAN": "Wi-Fi 7",
   "Water resistance": "IP68, up to 6m for 30 min",
   "Weight": "227 g"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "iphone-16e",
  "category": "mobile",
  "name": "Apple iPhone 16e",
  "brand": "Apple",
  "price": 59900,
  "specs": {
   "Year": "2025",
   "Display": "6.1\" OLED",
   "Processor": "Apple A18",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "4005 mAh",
   "Announced": "2025, February 19",
   "Bluetooth": "5.3",
   "Build": "Glass front and matte glass back, aluminium frame",
   "CPU": "Apple A18, 6-core",
   "Card slot": "No",
   "Charging": "USB-C wired, Qi wireless up to 7.5W (no MagSafe)",
   "Colors": "Black, White",
   "Dimensions": "146.7 x 71.5 x 7.8 mm",
   "GPU": "Apple GPU, 4-core",
   "Main camera": "Single: 48 MP f/1.6 wide (OIS)",
   "OS": "iOS 18.3",
   "Resolution": "1170 x 2532 pixels",
   "Selfie camera": "12 MP f/1.9",
   "USB": "USB-C 2.0",
   "Video": "4K up to 60fps",
   "WLAN": "Wi-Fi 6, dual-band",
   "Water resistance": "IP68 (up to 6m for 30 min)",
   "Weight": "167 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "iphone-17",
  "category": "mobile",
  "name": "Apple iPhone 17",
  "brand": "Apple",
  "price": 82900,
  "specs": {
   "Year": "2025",
   "Display": "6.3\" OLED 120Hz",
   "Processor": "Apple A19",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "48 MP + 48 MP",
   "Battery": "3692 mAh",
   "Announced": "2025, September 9",
   "Bluetooth": "6.0",
   "CPU": "Apple A19, 6-core",
   "Card slot": "No",
   "Charging": "USB-C wired, MagSafe/Qi2 wireless",
   "Colors": "Lavender, Sage, Mist Blue, White, Black",
   "Dimensions": "149.6 x 71.5 x 7.95 mm",
   "GPU": "Apple GPU, 5-core",
   "Main camera": "Dual: 48 MP f/1.6 wide (OIS) + 48 MP f/2.2 ultrawide",
   "OS": "iOS 26",
   "Protection": "Ceramic Shield 2",
   "Resolution": "1206 x 2622 pixels",
   "Selfie camera": "18 MP f/1.9 Center Stage",
   "USB": "USB-C 2.0",
   "Video": "4K up to 60fps",
   "WLAN": "Wi-Fi 7, tri-band",
   "Water resistance": "IP68 (up to 6m for 30 min)",
   "Weight": "177 g"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "iphone-17-pro",
  "category": "mobile",
  "name": "Apple iPhone 17 Pro",
  "brand": "Apple",
  "price": 134900,
  "specs": {
   "Year": "2025",
   "Display": "6.3\" OLED 120Hz",
   "Processor": "Apple A19 Pro",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "48 MP x3",
   "Battery": "4252 mAh",
   "Announced": "2025, September 9",
   "Bluetooth": "6.0",
   "Build": "Aluminum unibody, glass back",
   "Charging": "MagSafe / Qi2 wireless, 50% in 20 min with 40W+ adapter",
   "Colors": "Cosmic Orange, Deep Blue, Silver",
   "Dimensions": "150 x 71.9 x 8.75 mm",
   "Loudspeaker": "Stereo speakers",
   "Main camera": "48 MP f/1.78 wide + 48 MP f/2.2 ultrawide + 48 MP f/2.8 100mm periscope telephoto, LiDAR",
   "NFC": "Yes",
   "OS": "iOS 26",
   "Positioning": "Dual-frequency GPS, GLONASS, Galileo, QZSS, BeiDou, NavIC",
   "Resolution": "2622 x 1206 pixels",
   "SIM": "Dual eSIM / nano-SIM + eSIM (region dependent)",
   "Selfie camera": "18 MP f/1.9 Center Stage",
   "Technology": "GSM / EDGE, UMTS / HSPA+, LTE, 5G NR",
   "USB": "USB-C, USB 10Gbps",
   "Video": "4K Dolby Vision, ProRes RAW",
   "WLAN": "Wi-Fi 7 tri-band",
   "Water resistance": "IP68, up to 6m for 30 min",
   "Weight": "206 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "iphone-17-pro-max",
  "category": "mobile",
  "name": "Apple iPhone 17 Pro Max",
  "brand": "Apple",
  "price": 149900,
  "specs": {
   "Year": "2025",
   "Display": "6.9\" OLED 120Hz",
   "Processor": "Apple A19 Pro",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "48 MP x3",
   "Battery": "5088 mAh",
   "Announced": "2025, September 9",
   "Bluetooth": "6.0",
   "Build": "Aluminum unibody, glass back",
   "Charging": "MagSafe / Qi2 wireless, 50% in 20 min with 40W+ adapter",
   "Colors": "Cosmic Orange, Deep Blue, Silver",
   "Dimensions": "163.4 x 78 x 8.75 mm",
   "Loudspeaker": "Stereo speakers",
   "Main camera": "48 MP f/1.78 wide + 48 MP f/2.2 ultrawide + 48 MP f/2.8 100mm periscope telephoto, LiDAR",
   "NFC": "Yes",
   "OS": "iOS 26",
   "Positioning": "Dual-frequency GPS, GLONASS, Galileo, QZSS, BeiDou, NavIC",
   "Resolution": "2868 x 1320 pixels",
   "SIM": "Dual eSIM / nano-SIM + eSIM (region dependent)",
   "Selfie camera": "18 MP f/1.9 Center Stage",
   "Technology": "GSM / EDGE, UMTS / HSPA+, LTE, 5G NR",
   "USB": "USB-C, USB 10Gbps",
   "Video": "4K Dolby Vision, ProRes RAW",
   "WLAN": "Wi-Fi 7 tri-band",
   "Water resistance": "IP68, up to 6m for 30 min",
   "Weight": "233 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "iphone-air",
  "category": "mobile",
  "name": "Apple iPhone Air",
  "brand": "Apple",
  "price": 119900,
  "specs": {
   "Year": "2025",
   "Display": "6.5\" OLED 120Hz",
   "Processor": "Apple A19 Pro",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "48 MP",
   "Battery": "3149 mAh",
   "Announced": "2025, September 9",
   "Bluetooth": "6.0",
   "Build": "Titanium frame, Ceramic Shield back",
   "Charging": "MagSafe / Qi2 wireless, USB-C fast-charge",
   "Colors": "Sky Blue, Light Gold, Cloud White, Space Black",
   "Dimensions": "156.2 x 74.7 x 5.64 mm",
   "Loudspeaker": "Mono speaker",
   "Main camera": "48 MP f/1.6 26mm wide",
   "NFC": "Yes",
   "OS": "iOS 26",
   "Positioning": "Dual-frequency GPS, GLONASS, Galileo, QZSS, BeiDou, NavIC",
   "Protection": "Ceramic Shield 2",
   "Resolution": "2736 x 1260 pixels",
   "SIM": "Dual eSIM",
   "Selfie camera": "18 MP f/1.9 Center Stage",
   "Technology": "GSM / EDGE, UMTS / HSPA+, LTE, 5G NR",
   "USB": "USB-C, USB 2.0",
   "WLAN": "Wi-Fi 7 tri-band",
   "Water resistance": "IP68, up to 6m for 30 min",
   "Weight": "165 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "pixel-1",
  "category": "mobile",
  "name": "Google Pixel",
  "brand": "Google",
  "price": 57000,
  "specs": {
   "Year": "2016",
   "Display": "5\" AMOLED",
   "Processor": "Snapdragon 821",
   "RAM": "4 GB",
   "Storage": "32 GB",
   "Camera": "12.3 MP",
   "Battery": "2770 mAh"
  },
  "ram": 4,
  "storage": 32
 },
 {
  "id": "pixel-2",
  "category": "mobile",
  "name": "Google Pixel 2",
  "brand": "Google",
  "price": 61000,
  "specs": {
   "Year": "2017",
   "Display": "5\" AMOLED",
   "Processor": "Snapdragon 835",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12.2 MP",
   "Battery": "2700 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "pixel-2-xl",
  "category": "mobile",
  "name": "Google Pixel 2 XL",
  "brand": "Google",
  "price": 73000,
  "specs": {
   "Year": "2017",
   "Display": "6\" OLED",
   "Processor": "Snapdragon 835",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12.2 MP",
   "Battery": "3520 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "pixel-3",
  "category": "mobile",
  "name": "Google Pixel 3",
  "brand": "Google",
  "price": 71000,
  "specs": {
   "Year": "2018",
   "Display": "5.5\" OLED",
   "Processor": "Snapdragon 845",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12.2 MP",
   "Battery": "2915 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "pixel-3-xl",
  "category": "mobile",
  "name": "Google Pixel 3 XL",
  "brand": "Google",
  "price": 83000,
  "specs": {
   "Year": "2018",
   "Display": "6.3\" OLED",
   "Processor": "Snapdragon 845",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12.2 MP",
   "Battery": "3430 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "pixel-3a",
  "category": "mobile",
  "name": "Google Pixel 3a",
  "brand": "Google",
  "price": 39999,
  "specs": {
   "Year": "2019",
   "Display": "5.6\" OLED",
   "Processor": "Snapdragon 670",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12.2 MP",
   "Battery": "3000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "pixel-3a-xl",
  "category": "mobile",
  "name": "Google Pixel 3a XL",
  "brand": "Google",
  "price": 44999,
  "specs": {
   "Year": "2019",
   "Display": "6\" OLED",
   "Processor": "Snapdragon 670",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12.2 MP",
   "Battery": "3700 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "pixel-4",
  "category": "mobile",
  "name": "Google Pixel 4",
  "brand": "Google",
  "price": 66999,
  "specs": {
   "Year": "2019",
   "Display": "5.7\" OLED 90Hz",
   "Processor": "Snapdragon 855",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "12.2+16 MP",
   "Battery": "2800 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "pixel-4-xl",
  "category": "mobile",
  "name": "Google Pixel 4 XL",
  "brand": "Google",
  "price": 76999,
  "specs": {
   "Year": "2019",
   "Display": "6.3\" OLED 90Hz",
   "Processor": "Snapdragon 855",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "12.2+16 MP",
   "Battery": "3700 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "pixel-4a",
  "category": "mobile",
  "name": "Google Pixel 4a",
  "brand": "Google",
  "price": 31999,
  "specs": {
   "Year": "2020",
   "Display": "5.81\" OLED",
   "Processor": "Snapdragon 730G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "12.2 MP",
   "Battery": "3140 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "pixel-4a-5g",
  "category": "mobile",
  "name": "Google Pixel 4a 5G",
  "brand": "Google",
  "price": 44999,
  "specs": {
   "Year": "2020",
   "Display": "6.2\" OLED",
   "Processor": "Snapdragon 765G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "12.2+16 MP",
   "Battery": "3885 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "pixel-5",
  "category": "mobile",
  "name": "Google Pixel 5",
  "brand": "Google",
  "price": 59999,
  "specs": {
   "Year": "2020",
   "Display": "6\" OLED 90Hz",
   "Processor": "Snapdragon 765G",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "12.2+16 MP",
   "Battery": "4080 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "pixel-5a",
  "category": "mobile",
  "name": "Google Pixel 5a",
  "brand": "Google",
  "price": 44999,
  "specs": {
   "Year": "2021",
   "Display": "6.34\" OLED",
   "Processor": "Snapdragon 765G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "12.2+16 MP",
   "Battery": "4680 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "pixel-6",
  "category": "mobile",
  "name": "Google Pixel 6",
  "brand": "Google",
  "price": 59999,
  "specs": {
   "Year": "2021",
   "Display": "6.4\" OLED 90Hz",
   "Processor": "Google Tensor",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+12 MP",
   "Battery": "4614 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "pixel-6-pro",
  "category": "mobile",
  "name": "Google Pixel 6 Pro",
  "brand": "Google",
  "price": 84999,
  "specs": {
   "Year": "2021",
   "Display": "6.7\" OLED 120Hz",
   "Processor": "Google Tensor",
   "RAM": "12 GB",
   "Storage": "128 GB",
   "Camera": "50+48+12 MP",
   "Battery": "5003 mAh"
  },
  "ram": 12,
  "storage": 128
 },
 {
  "id": "pixel-6a",
  "category": "mobile",
  "name": "Google Pixel 6a",
  "brand": "Google",
  "price": 43999,
  "specs": {
   "Year": "2022",
   "Display": "6.1\" OLED",
   "Processor": "Google Tensor",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "12.2+12 MP",
   "Battery": "4410 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "pixel-7",
  "category": "mobile",
  "name": "Google Pixel 7",
  "brand": "Google",
  "price": 59999,
  "specs": {
   "Year": "2022",
   "Display": "6.3\" OLED 90Hz",
   "Processor": "Google Tensor G2",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+12 MP",
   "Battery": "4355 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "pixel-7-pro",
  "category": "mobile",
  "name": "Google Pixel 7 Pro",
  "brand": "Google",
  "price": 84999,
  "specs": {
   "Year": "2022",
   "Display": "6.7\" OLED 120Hz",
   "Processor": "Google Tensor G2",
   "RAM": "12 GB",
   "Storage": "128 GB",
   "Camera": "50+48+12 MP",
   "Battery": "5000 mAh"
  },
  "ram": 12,
  "storage": 128
 },
 {
  "id": "pixel-7a",
  "category": "mobile",
  "name": "Google Pixel 7a",
  "brand": "Google",
  "price": 43999,
  "specs": {
   "Year": "2023",
   "Display": "6.1\" OLED 90Hz",
   "Processor": "Google Tensor G2",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64+13 MP",
   "Battery": "4385 mAh",
   "Announced": "2023, May 10",
   "Bluetooth": "5.3",
   "Build": "Gorilla Glass 3 front, plastic back, aluminium frame",
   "CPU": "Google Tensor G2, octa-core (2x2.85 GHz Cortex-X1 + 2x2.35 GHz Cortex-A78 + 4x1.80 GHz Cortex-A55)",
   "Card slot": "No",
   "Charging": "18W wired, 7.5W wireless",
   "Dimensions": "152 x 72.9 x 9 mm",
   "GPU": "Mali-G710 MP7",
   "Main camera": "Dual: 64 MP f/1.9 wide (OIS) + 13 MP f/2.2 ultrawide",
   "OS": "Android 13",
   "Protection": "Corning Gorilla Glass 3",
   "Resolution": "1080 x 2400 pixels",
   "Selfie camera": "13 MP f/2.2",
   "USB": "USB-C (USB 10Gbps)",
   "Video": "4K up to 60fps",
   "WLAN": "Wi-Fi 6E",
   "Water resistance": "IP67 (up to 1m for 30 min)",
   "Weight": "193.5 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "pixel-8",
  "category": "mobile",
  "name": "Google Pixel 8",
  "brand": "Google",
  "price": 75999,
  "specs": {
   "Year": "2023",
   "Display": "6.2\" OLED 120Hz",
   "Processor": "Google Tensor G3",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+12 MP",
   "Battery": "4575 mAh",
   "Announced": "2023, October 4",
   "Bluetooth": "5.3",
   "Build": "Gorilla Glass Victus front and back, aluminium frame",
   "CPU": "Google Tensor G3, nona-core (1x3.0 GHz Cortex-X3 + 4x2.45 GHz Cortex-A715 + 4x2.15 GHz Cortex-A510)",
   "Card slot": "No",
   "Charging": "27W wired, wireless charging",
   "Dimensions": "150.5 x 70.8 x 8.9 mm",
   "GPU": "Immortalis-G715s MC10",
   "Main camera": "Dual: 50 MP f/1.68 wide (OIS) + 12 MP f/2.2 ultrawide",
   "OS": "Android 14",
   "Protection": "Corning Gorilla Glass Victus",
   "Resolution": "1080 x 2400 pixels",
   "Selfie camera": "10.5 MP f/2.2",
   "USB": "USB-C 3.2",
   "Video": "4K up to 60fps",
   "WLAN": "Wi-Fi 6E",
   "Water resistance": "IP68",
   "Weight": "187 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "pixel-8-pro",
  "category": "mobile",
  "name": "Google Pixel 8 Pro",
  "brand": "Google",
  "price": 106999,
  "specs": {
   "Year": "2023",
   "Display": "6.7\" OLED 120Hz",
   "Processor": "Google Tensor G3",
   "RAM": "12 GB",
   "Storage": "128 GB",
   "Camera": "50+48+48 MP",
   "Battery": "5050 mAh",
   "Announced": "2023, October 4",
   "Bluetooth": "5.3",
   "Build": "Gorilla Glass Victus 2 front/back",
   "Charging": "30W wired, 23W Qi wireless",
   "Colors": "Bay, Obsidian, Porcelain, Mint",
   "Dimensions": "162.6 x 76.5 x 8.8 mm",
   "Loudspeaker": "Stereo speakers",
   "Main camera": "50 MP f/1.68 wide + 48 MP f/1.95 ultrawide + 48 MP f/2.8 5x telephoto",
   "NFC": "Yes",
   "OS": "Android 14",
   "Positioning": "GPS, GLONASS, Galileo, QZSS",
   "Protection": "Gorilla Glass Victus 2",
   "Resolution": "2992 x 1344 pixels",
   "SIM": "Nano-SIM + eSIM",
   "Selfie camera": "10.5 MP f/2.2 ultrawide",
   "Selfie video": "4K at 24/30/60fps",
   "Sensors": "Fingerprint, accelerometer, gyro, barometer, compass, proximity, temperature",
   "Technology": "GSM / HSPA / LTE / 5G",
   "USB": "USB-C 3.2",
   "Video": "4K at 24/30/60fps",
   "WLAN": "Wi-Fi 7",
   "Water resistance": "IP68",
   "Weight": "213 g"
  },
  "ram": 12,
  "storage": 128
 },
 {
  "id": "pixel-fold",
  "category": "mobile",
  "name": "Google Pixel Fold",
  "brand": "Google",
  "price": 179999,
  "specs": {
   "Year": "2023",
   "Display": "7.6\" foldable OLED 120Hz",
   "Processor": "Google Tensor G2",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "48+10.8+10.8 MP",
   "Battery": "4821 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "pixel-8a",
  "category": "mobile",
  "name": "Google Pixel 8a",
  "brand": "Google",
  "price": 37999,
  "specs": {
   "Year": "2024",
   "Display": "6.1\" OLED 120Hz",
   "Processor": "Google Tensor G3",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64+13 MP",
   "Battery": "4492 mAh",
   "Announced": "2024, May 7",
   "Bluetooth": "5.3",
   "Build": "Gorilla Glass 3 front, plastic back, aluminium frame",
   "CPU": "Google Tensor G3, nona-core (1x3.0 GHz Cortex-X3 + 4x2.45 GHz Cortex-A715 + 4x2.15 GHz Cortex-A510)",
   "Card slot": "No",
   "Charging": "18W wired, 7.5W Qi wireless",
   "Dimensions": "152.1 x 72.7 x 8.9 mm",
   "GPU": "Immortalis-G715s MC10",
   "Main camera": "Dual: 64 MP f/1.9 wide (OIS) + 13 MP f/2.2 ultrawide",
   "OS": "Android 14",
   "Protection": "Corning Gorilla Glass 3",
   "Resolution": "1080 x 2400 pixels",
   "Selfie camera": "13 MP f/2.2",
   "USB": "USB-C (USB 10Gbps)",
   "Video": "4K up to 60fps",
   "WLAN": "Wi-Fi 6E",
   "Water resistance": "IP67",
   "Weight": "188 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "pixel-9",
  "category": "mobile",
  "name": "Google Pixel 9",
  "brand": "Google",
  "price": 79999,
  "specs": {
   "Year": "2024",
   "Display": "6.3\" OLED 120Hz",
   "Processor": "Google Tensor G4",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50+48 MP",
   "Battery": "4700 mAh",
   "Announced": "2024, August 13",
   "Bluetooth": "5.3",
   "Build": "Gorilla Glass Victus 2 front/back",
   "Charging": "27W wired, 15W Qi wireless",
   "Colors": "Peony, Wintergreen, Porcelain, Obsidian",
   "Dimensions": "152.8 x 72 x 8.5 mm",
   "Loudspeaker": "Stereo speakers",
   "Main camera": "50 MP f/1.68 wide + 48 MP f/1.7 ultrawide",
   "NFC": "Yes",
   "OS": "Android 14",
   "Positioning": "GPS, GLONASS, Galileo",
   "Protection": "Gorilla Glass Victus 2",
   "Resolution": "2424 x 1080 pixels",
   "SIM": "Nano-SIM + eSIM",
   "Selfie camera": "10.5 MP f/2.2 ultrawide",
   "Selfie video": "4K at 30/60fps",
   "Sensors": "Fingerprint, accelerometer, gyro, barometer, compass, proximity",
   "Technology": "GSM / HSPA / LTE / 5G",
   "USB": "USB-C 3.2",
   "Video": "4K at 24/30/60fps",
   "WLAN": "Wi-Fi 7",
   "Water resistance": "IP68",
   "Weight": "198 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "pixel-9-pro",
  "category": "mobile",
  "name": "Google Pixel 9 Pro",
  "brand": "Google",
  "price": 109999,
  "specs": {
   "Year": "2024",
   "Display": "6.3\" OLED 120Hz",
   "Processor": "Google Tensor G4",
   "RAM": "16 GB",
   "Storage": "256 GB",
   "Camera": "50+48+48 MP",
   "Battery": "4700 mAh",
   "Announced": "2024, August 13",
   "Bluetooth": "5.3",
   "Build": "Gorilla Glass Victus 2 front/back",
   "Charging": "27W wired, 21W Qi wireless",
   "Colors": "Porcelain, Rose Quartz, Hazel, Obsidian",
   "Dimensions": "152.8 x 72 x 8.5 mm",
   "Loudspeaker": "Stereo speakers",
   "Main camera": "50 MP f/1.68 wide + 48 MP f/1.7 ultrawide + 48 MP f/2.8 5x telephoto",
   "NFC": "Yes",
   "OS": "Android 14",
   "Positioning": "GPS, GLONASS, Galileo",
   "Protection": "Gorilla Glass Victus 2",
   "Resolution": "2856 x 1280 pixels",
   "SIM": "Nano-SIM + eSIM",
   "Selfie camera": "42 MP f/2.2 ultrawide",
   "Selfie video": "4K at 30/60fps",
   "Sensors": "Fingerprint, accelerometer, gyro, barometer, compass, proximity, temperature",
   "Technology": "GSM / HSPA / LTE / 5G",
   "USB": "USB-C 3.2",
   "Video": "8K at 30fps, 4K at 24/30/60fps",
   "WLAN": "Wi-Fi 7",
   "Water resistance": "IP68",
   "Weight": "199 g"
  },
  "ram": 16,
  "storage": 256
 },
 {
  "id": "pixel-9-pro-fold",
  "category": "mobile",
  "name": "Google Pixel 9 Pro Fold",
  "brand": "Google",
  "price": 172999,
  "specs": {
   "Year": "2024",
   "Display": "8\" foldable OLED 120Hz",
   "Processor": "Google Tensor G4",
   "RAM": "16 GB",
   "Storage": "256 GB",
   "Camera": "48+10.5+10.5 MP",
   "Battery": "4650 mAh",
   "Announced": "2024, August 13",
   "Charging": "30W wired, Qi wireless",
   "Colors": "Porcelain, Obsidian",
   "Main camera": "48 MP f/1.7 wide OIS + 10.5 MP f/2.2 ultrawide + 10.8 MP f/3.1 5x telephoto OIS",
   "OS": "Android 14",
   "SIM": "Nano-SIM + eSIM",
   "Selfie camera": "10 MP f/2.2",
   "Technology": "GSM / HSPA / LTE / 5G",
   "Water resistance": "IPX8"
  },
  "ram": 16,
  "storage": 256
 },
 {
  "id": "pixel-9-pro-xl",
  "category": "mobile",
  "name": "Google Pixel 9 Pro XL",
  "brand": "Google",
  "price": 124999,
  "specs": {
   "Year": "2024",
   "Display": "6.8\" OLED 120Hz",
   "Processor": "Google Tensor G4",
   "RAM": "16 GB",
   "Storage": "256 GB",
   "Camera": "50+48+48 MP",
   "Battery": "5060 mAh",
   "Announced": "2024, August 13",
   "Bluetooth": "5.3",
   "Build": "Gorilla Glass Victus 2 front/back",
   "Charging": "37W wired, 23W Qi wireless",
   "Colors": "Porcelain, Rose Quartz, Hazel, Obsidian",
   "Dimensions": "162.8 x 76.6 x 8.5 mm",
   "Loudspeaker": "Stereo speakers",
   "Main camera": "50 MP f/1.68 wide + 48 MP f/1.7 ultrawide + 48 MP f/2.8 5x telephoto",
   "NFC": "Yes",
   "OS": "Android 14",
   "Positioning": "GPS, GLONASS, Galileo",
   "Protection": "Gorilla Glass Victus 2",
   "Resolution": "2992 x 1344 pixels",
   "SIM": "Nano-SIM + eSIM",
   "Selfie camera": "42 MP f/2.2 ultrawide",
   "Selfie video": "4K at 30/60fps",
   "Sensors": "Fingerprint, accelerometer, gyro, barometer, compass, proximity, temperature",
   "Technology": "GSM / HSPA / LTE / 5G",
   "USB": "USB-C 3.2",
   "Video": "8K at 30fps, 4K at 24/30/60fps",
   "WLAN": "Wi-Fi 7",
   "Water resistance": "IP68",
   "Weight": "221 g"
  },
  "ram": 16,
  "storage": 256
 },
 {
  "id": "pixel-10",
  "category": "mobile",
  "name": "Google Pixel 10",
  "brand": "Google",
  "price": 79999,
  "specs": {
   "Year": "2025",
   "Display": "6.3\" OLED 120Hz",
   "Processor": "Google Tensor G5",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "48+13+10.8 MP",
   "Battery": "4970 mAh",
   "Announced": "2025, August 20",
   "Bluetooth": "6.0",
   "Build": "Gorilla Glass Victus 2 front and back",
   "CPU": "Google Tensor G5, octa-core (1x3.78 GHz Cortex-X4 + 5x3.05 GHz Cortex-A725 + 2x2.25 GHz Cortex-A520)",
   "Card slot": "No",
   "Charging": "29W wired, 15W Qi2 wireless",
   "Dimensions": "152.8 x 72 x 8.6 mm",
   "GPU": "PowerVR DXT-48-1536",
   "Main camera": "Triple: 48 MP f/1.7 wide + 13 MP f/2.2 ultrawide + 10.8 MP f/3.1 telephoto (5x)",
   "OS": "Android 16",
   "Protection": "Corning Gorilla Glass Victus 2",
   "Resolution": "1080 x 2424 pixels",
   "Selfie camera": "10.5 MP f/2.2",
   "USB": "USB-C 3.2",
   "Video": "4K up to 60fps",
   "WLAN": "Wi-Fi 6E",
   "Water resistance": "IP68",
   "Weight": "204 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "pixel-10-pro",
  "category": "mobile",
  "name": "Google Pixel 10 Pro",
  "brand": "Google",
  "price": 109999,
  "specs": {
   "Year": "2025",
   "Display": "6.3\" OLED 120Hz",
   "Processor": "Google Tensor G5",
   "RAM": "16 GB",
   "Storage": "256 GB",
   "Camera": "50+48+48 MP",
   "Battery": "4870 mAh",
   "Announced": "2025, August 20",
   "Bluetooth": "6.0",
   "Build": "Gorilla Glass Victus 2 front/back",
   "Charging": "30W wired, 15W Qi2 wireless",
   "Colors": "Obsidian, Porcelain, Jade, Moonstone",
   "Dimensions": "152.8 x 72 x 8.6 mm",
   "Loudspeaker": "Stereo speakers",
   "Main camera": "50 MP f/1.68 wide + 48 MP f/1.7 ultrawide + 48 MP f/2.8 5x telephoto",
   "NFC": "Yes",
   "OS": "Android 16",
   "Positioning": "GPS, GLONASS, Galileo",
   "Protection": "Gorilla Glass Victus 2",
   "Resolution": "2856 x 1280 pixels",
   "SIM": "Nano-SIM + eSIM / dual eSIM (region dependent)",
   "Selfie camera": "42 MP f/2.2 ultrawide",
   "Selfie video": "4K at 30/60fps",
   "Sensors": "Fingerprint, accelerometer, gyro, barometer, compass, proximity, temperature",
   "Technology": "GSM / HSPA / LTE / 5G",
   "USB": "USB-C 3.2",
   "Video": "8K at 30fps, 4K at 24/30/60fps",
   "WLAN": "Wi-Fi 7",
   "Water resistance": "IP68",
   "Weight": "207 g"
  },
  "ram": 16,
  "storage": 256
 },
 {
  "id": "pixel-10-pro-xl",
  "category": "mobile",
  "name": "Google Pixel 10 Pro XL",
  "brand": "Google",
  "price": 124999,
  "specs": {
   "Year": "2025",
   "Display": "6.8\" OLED 120Hz",
   "Processor": "Google Tensor G5",
   "RAM": "16 GB",
   "Storage": "256 GB",
   "Camera": "50+48+48 MP",
   "Battery": "5200 mAh",
   "Announced": "2025, August 20",
   "Bluetooth": "6.0",
   "Build": "Gorilla Glass Victus 2 front/back",
   "Charging": "45W wired, 25W Qi2.2 wireless",
   "Colors": "Obsidian, Porcelain, Jade, Moonstone",
   "Dimensions": "162.8 x 76.6 x 8.5 mm",
   "Loudspeaker": "Stereo speakers",
   "Main camera": "50 MP f/1.68 wide + 48 MP f/1.7 ultrawide + 48 MP f/2.8 5x telephoto",
   "NFC": "Yes",
   "OS": "Android 16",
   "Positioning": "GPS, GLONASS, Galileo",
   "Protection": "Gorilla Glass Victus 2",
   "Resolution": "2992 x 1344 pixels",
   "SIM": "Nano-SIM + eSIM / dual eSIM (region dependent)",
   "Selfie camera": "42 MP f/2.2 ultrawide",
   "Selfie video": "4K at 30/60fps",
   "Sensors": "Fingerprint, accelerometer, gyro, barometer, compass, proximity, temperature",
   "Technology": "GSM / HSPA / LTE / 5G",
   "USB": "USB-C 3.2",
   "Video": "8K at 30fps, 4K at 24/30/60fps",
   "WLAN": "Wi-Fi 7",
   "Water resistance": "IP68",
   "Weight": "232 g"
  },
  "ram": 16,
  "storage": 256
 },
 {
  "id": "pixel-9a",
  "category": "mobile",
  "name": "Google Pixel 9a",
  "brand": "Google",
  "price": 49999,
  "specs": {
   "Year": "2025",
   "Display": "6.3\" OLED 120Hz",
   "Processor": "Google Tensor G4",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "48+13 MP",
   "Battery": "5100 mAh",
   "Announced": "2025, March 19",
   "Bluetooth": "5.3",
   "CPU": "Google Tensor G4, octa-core (1x3.1 GHz Cortex-X4 + 3x2.6 GHz Cortex-A720 + 4x1.92 GHz Cortex-A520)",
   "Card slot": "No",
   "Charging": "23W wired, 7.5W Qi wireless",
   "Colors": "Iris, Peony, Porcelain, Obsidian",
   "Dimensions": "154.7 x 73.3 x 8.9 mm",
   "GPU": "Mali-G715 MC7",
   "Main camera": "Dual: 48 MP f/1.7 wide (OIS) + 13 MP f/2.2 ultrawide",
   "OS": "Android 15",
   "Protection": "Corning Gorilla Glass 3",
   "Resolution": "1080 x 2424 pixels",
   "Selfie camera": "13 MP f/2.2",
   "USB": "USB-C 3.2",
   "Video": "4K up to 60fps",
   "WLAN": "Wi-Fi 6E",
   "Water resistance": "IP68",
   "Weight": "186 g"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "moto-g-2015",
  "category": "mobile",
  "name": "Motorola Moto G (3rd gen)",
  "brand": "Motorola",
  "price": 11999,
  "specs": {
   "Year": "2015",
   "Display": "5\" LCD",
   "Processor": "Snapdragon 410",
   "RAM": "1 GB",
   "Storage": "8 GB",
   "Camera": "13 MP",
   "Battery": "2470 mAh"
  },
  "ram": 1,
  "storage": 8
 },
 {
  "id": "moto-g4-plus",
  "category": "mobile",
  "name": "Motorola Moto G4 Plus",
  "brand": "Motorola",
  "price": 13499,
  "specs": {
   "Year": "2016",
   "Display": "5.5\" LCD",
   "Processor": "Snapdragon 617",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "16 MP",
   "Battery": "3000 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "moto-g5-plus",
  "category": "mobile",
  "name": "Motorola Moto G5 Plus",
  "brand": "Motorola",
  "price": 14999,
  "specs": {
   "Year": "2017",
   "Display": "5.2\" LCD",
   "Processor": "Snapdragon 625",
   "RAM": "3 GB",
   "Storage": "16 GB",
   "Camera": "12 MP",
   "Battery": "3000 mAh"
  },
  "ram": 3,
  "storage": 16
 },
 {
  "id": "moto-g5s-plus",
  "category": "mobile",
  "name": "Motorola Moto G5S Plus",
  "brand": "Motorola",
  "price": 15999,
  "specs": {
   "Year": "2017",
   "Display": "5.5\" LCD",
   "Processor": "Snapdragon 625",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13+13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "moto-g6",
  "category": "mobile",
  "name": "Motorola Moto G6",
  "brand": "Motorola",
  "price": 13999,
  "specs": {
   "Year": "2018",
   "Display": "5.7\" LCD",
   "Processor": "Snapdragon 450",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "12+5 MP",
   "Battery": "3000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "moto-g6-plus",
  "category": "mobile",
  "name": "Motorola Moto G6 Plus",
  "brand": "Motorola",
  "price": 21499,
  "specs": {
   "Year": "2018",
   "Display": "5.93\" LCD",
   "Processor": "Snapdragon 630",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "12+5 MP",
   "Battery": "3200 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "moto-one-power",
  "category": "mobile",
  "name": "Motorola One Power",
  "brand": "Motorola",
  "price": 15999,
  "specs": {
   "Year": "2018",
   "Display": "6.2\" LCD",
   "Processor": "Snapdragon 636",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "16+5 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "moto-g7",
  "category": "mobile",
  "name": "Motorola Moto G7",
  "brand": "Motorola",
  "price": 16999,
  "specs": {
   "Year": "2019",
   "Display": "6.24\" LCD",
   "Processor": "Snapdragon 632",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12+5 MP",
   "Battery": "3000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "moto-g8-plus",
  "category": "mobile",
  "name": "Motorola Moto G8 Plus",
  "brand": "Motorola",
  "price": 13999,
  "specs": {
   "Year": "2019",
   "Display": "6.3\" LCD",
   "Processor": "Snapdragon 665",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48+16+5 MP",
   "Battery": "4000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "moto-g9-power",
  "category": "mobile",
  "name": "Motorola Moto G9 Power",
  "brand": "Motorola",
  "price": 11999,
  "specs": {
   "Year": "2020",
   "Display": "6.8\" LCD",
   "Processor": "Snapdragon 662",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "64+2+2 MP",
   "Battery": "6000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "moto-one-fusion-plus",
  "category": "mobile",
  "name": "Motorola One Fusion+",
  "brand": "Motorola",
  "price": 16999,
  "specs": {
   "Year": "2020",
   "Display": "6.5\" LCD",
   "Processor": "Snapdragon 730G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64+8+5+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "moto-g31",
  "category": "mobile",
  "name": "Motorola Moto G31",
  "brand": "Motorola",
  "price": 12999,
  "specs": {
   "Year": "2021",
   "Display": "6.4\" OLED",
   "Processor": "Helio G85",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50+8+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "moto-g40-fusion",
  "category": "mobile",
  "name": "Motorola Moto G40 Fusion",
  "brand": "Motorola",
  "price": 13999,
  "specs": {
   "Year": "2021",
   "Display": "6.8\" LCD 120Hz",
   "Processor": "Snapdragon 732G",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "64+8+2 MP",
   "Battery": "6000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "moto-g51",
  "category": "mobile",
  "name": "Motorola Moto G51",
  "brand": "Motorola",
  "price": 14999,
  "specs": {
   "Year": "2021",
   "Display": "6.8\" LCD 120Hz",
   "Processor": "Snapdragon 480+",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50+8+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "moto-edge-30",
  "category": "mobile",
  "name": "Motorola Edge 30",
  "brand": "Motorola",
  "price": 27999,
  "specs": {
   "Year": "2022",
   "Display": "6.5\" OLED 144Hz",
   "Processor": "Snapdragon 778G+",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+50+2 MP",
   "Battery": "4020 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "moto-g52",
  "category": "mobile",
  "name": "Motorola Moto G52",
  "brand": "Motorola",
  "price": 14999,
  "specs": {
   "Year": "2022",
   "Display": "6.6\" OLED 90Hz",
   "Processor": "Snapdragon 680",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50+8+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "moto-g62",
  "category": "mobile",
  "name": "Motorola Moto G62",
  "brand": "Motorola",
  "price": 17999,
  "specs": {
   "Year": "2022",
   "Display": "6.5\" LCD 120Hz",
   "Processor": "Snapdragon 695",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "moto-g72",
  "category": "mobile",
  "name": "Motorola Moto G72",
  "brand": "Motorola",
  "price": 18999,
  "specs": {
   "Year": "2022",
   "Display": "6.6\" OLED 120Hz",
   "Processor": "Helio G99",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "108+8+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "moto-edge-40",
  "category": "mobile",
  "name": "Motorola Edge 40",
  "brand": "Motorola",
  "price": 29999,
  "specs": {
   "Year": "2023",
   "Display": "6.55\" OLED 144Hz",
   "Processor": "Dimensity 8020",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50+13 MP",
   "Battery": "4400 mAh",
   "Announced": "2023",
   "Bluetooth": "5.2",
   "Charging": "Wireless charging supported",
   "Main camera": "Main camera + ultra-wide/macro camera",
   "NFC": "Yes",
   "OS": "Android 13",
   "Positioning": "GPS, AGPS, GLONASS, Galileo",
   "Sensors": "Proximity, ambient light, fingerprint",
   "Technology": "GSM, UMTS, LTE, 5G NR",
   "USB": "USB-C port",
   "WLAN": "IEEE 802.11a/b/g/n/ac/ax",
   "Water resistance": "IP68 (up to 1.5 m fresh water, 30 minutes)"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "moto-g54",
  "category": "mobile",
  "name": "Motorola Moto G54",
  "brand": "Motorola",
  "price": 15999,
  "specs": {
   "Year": "2023",
   "Display": "6.5\" LCD 120Hz",
   "Processor": "Dimensity 7020",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8 MP",
   "Battery": "6000 mAh",
   "Announced": "5 September 2023",
   "Build": "Glass front, plastic/vegan leather back",
   "CPU": "MediaTek Dimensity 7020, octa-core",
   "Card slot": "microSDXC expandable storage",
   "Charging": "33 W wired",
   "Colors": "Midnight Blue, Glacier Blue, Mint Green, Indigo Blue (vegan-leather edition)",
   "Dimensions": "161.6 x 73.8 x 8 mm",
   "GPU": "IMG BXM-8-256",
   "Main camera": "50 MP f/1.8 PDAF OIS, dual-camera setup",
   "NFC": "Yes",
   "OS": "Android 13 originally",
   "Positioning": "GPS, GLONASS, Galileo, BDS, QZSS",
   "Resolution": "1080 x 2400 IPS LCD, 120 Hz",
   "Selfie camera": "16 MP f/2.4",
   "WLAN": "Wi-Fi a/b/g/n/ac, dual-band",
   "Water resistance": "IP54 water-repellent design"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "moto-g73",
  "category": "mobile",
  "name": "Motorola Moto G73",
  "brand": "Motorola",
  "price": 18999,
  "specs": {
   "Year": "2023",
   "Display": "6.5\" LCD 120Hz",
   "Processor": "Dimensity 930",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "moto-g84",
  "category": "mobile",
  "name": "Motorola Moto G84",
  "brand": "Motorola",
  "price": 19999,
  "specs": {
   "Year": "2023",
   "Display": "6.5\" OLED 120Hz",
   "Processor": "Snapdragon 695",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50+8 MP",
   "Battery": "5000 mAh",
   "Bluetooth": "5.1",
   "Build": "Vegan leather finish on Marshmallow Blue and Viva Magenta",
   "CPU": "Snapdragon 695 5G",
   "Card slot": "microSD up to 128 GB",
   "Charging": "TurboPower 30",
   "Colors": "Midnight Blue, Marshmallow Blue, Viva Magenta",
   "Loudspeaker": "Stereo speakers, Dolby Atmos",
   "Main camera": "50 MP OIS + 8 MP ultrawide/macro",
   "NFC": "Yes",
   "Positioning": "GPS, GLONASS, BDS, Galileo",
   "Resolution": "pOLED, 120 Hz",
   "SIM": "Dual SIM",
   "Selfie camera": "16 MP",
   "Technology": "GSM, UMTS, LTE, 5G NR",
   "WLAN": "IEEE 802.11a/b/g/n/ac",
   "Water resistance": "Water-repellent design"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "moto-razr-40",
  "category": "mobile",
  "name": "Motorola Razr 40",
  "brand": "Motorola",
  "price": 59999,
  "specs": {
   "Year": "2023",
   "Display": "6.9\" foldable OLED 144Hz",
   "Processor": "Snapdragon 7 Gen 1",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "64+13 MP",
   "Battery": "4200 mAh",
   "Announced": "June 2023",
   "Build": "Synthetic leather and aluminum exterior, clamshell foldable",
   "CPU": "Qualcomm Snapdragon 7 Gen 1",
   "Charging": "5 W wireless charging supported",
   "OS": "Android 13",
   "Technology": "GSM, UMTS, LTE, 5G NR"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "moto-edge-50",
  "category": "mobile",
  "name": "Motorola Edge 50",
  "brand": "Motorola",
  "price": 27999,
  "specs": {
   "Year": "2024",
   "Display": "6.67\" OLED 120Hz",
   "Processor": "Snapdragon 7 Gen 1",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50+13+10 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "moto-edge-50-pro",
  "category": "mobile",
  "name": "Motorola Edge 50 Pro",
  "brand": "Motorola",
  "price": 31999,
  "specs": {
   "Year": "2024",
   "Display": "6.7\" OLED 144Hz",
   "Processor": "Snapdragon 7 Gen 3",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50+13+10 MP",
   "Battery": "4500 mAh",
   "Bluetooth": "5.4",
   "Build": "Sandblasted aluminum frame, silicone vegan leather rear (Blue/Black)",
   "CPU": "Snapdragon 7 Gen 3",
   "Charging": "125 W TurboPower wired, up to 50 W wireless, 10 W wireless power sharing",
   "Colors": "Luxe Lavender, Moonlight Pearl, Black Beauty",
   "Dimensions": "161.23 x 72.4 x 8.19 mm",
   "Loudspeaker": "Dual stereo speakers, Dolby Atmos",
   "Main camera": "50 MP f/1.4 OIS + 13 MP ultrawide/macro f/2.2 + 10 MP telephoto f/2.0 OIS, 3x optical zoom",
   "NFC": "Yes",
   "OS": "Hello UI, based on Android 14",
   "Positioning": "GPS, AGPS, LTEPP, SUPL, GLONASS, Galileo, NavIC",
   "Resolution": "2712 x 1220 pOLED, 144 Hz",
   "SIM": "Dual SIM, pSIM + pSIM",
   "Selfie camera": "50 MP f/1.9 AF",
   "Sensors": "Proximity, time of flight, accelerometer, gyroscope, SAR, magnetometer/compass, on-screen fingerprint/face unlock",
   "Technology": "5G/4G/3G/2G",
   "USB": "Type-C, USB 3.1, DisplayPort 1.4",
   "Video": "Rear 4K UHD 30fps, FHD 60/30fps (main/telephoto)",
   "WLAN": "Wi-Fi 802.11 a/b/g/n/ac/ax, 2.4/5/6 GHz, Wi-Fi 6E",
   "Water resistance": "IP68",
   "Weight": "186 g"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "moto-g85",
  "category": "mobile",
  "name": "Motorola Moto G85",
  "brand": "Motorola",
  "price": 17999,
  "specs": {
   "Year": "2024",
   "Display": "6.67\" OLED 120Hz",
   "Processor": "Snapdragon 6s Gen 3",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "moto-razr-50",
  "category": "mobile",
  "name": "Motorola Razr 50",
  "brand": "Motorola",
  "price": 64999,
  "specs": {
   "Year": "2024",
   "Display": "6.9\" foldable OLED 120Hz",
   "Processor": "Dimensity 7300X",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50+13 MP",
   "Battery": "4200 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "nothing-1",
  "category": "mobile",
  "name": "Nothing Phone (1)",
  "brand": "Nothing",
  "price": 31999,
  "specs": {
   "Year": "2022",
   "Display": "6.55\" OLED 120Hz",
   "Processor": "Snapdragon 778G+",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+50 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "nothing-2",
  "category": "mobile",
  "name": "Nothing Phone (2)",
  "brand": "Nothing",
  "price": 44999,
  "specs": {
   "Year": "2023",
   "Display": "6.7\" OLED 120Hz",
   "Processor": "Snapdragon 8+ Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+50 MP",
   "Battery": "4700 mAh",
   "Announced": "2023, July 11",
   "Bluetooth": "5.3",
   "Build": "Gorilla Glass 5 front and back, aluminium frame",
   "CPU": "Snapdragon 8+ Gen 1, octa-core (1x3.0 GHz Cortex-X2 + 3x2.5 GHz Cortex-A710 + 4x1.80 GHz Cortex-A510)",
   "Card slot": "No",
   "Charging": "45W wired, 15W Qi wireless, 5W reverse wireless",
   "Dimensions": "162.1 x 76.4 x 8.6 mm",
   "GPU": "Adreno 730",
   "Main camera": "Dual: 50 MP f/1.88 wide (OIS) + 50 MP f/2.2 ultrawide",
   "OS": "Android 13, Nothing OS 2.0",
   "Protection": "Corning Gorilla Glass 5",
   "Resolution": "1080 x 2412 pixels",
   "Selfie camera": "32 MP f/2.45",
   "USB": "USB-C 2.0",
   "Video": "4K up to 60fps",
   "WLAN": "Wi-Fi 6, dual-band",
   "Water resistance": "IP54",
   "Weight": "201.2 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "cmf-phone-1",
  "category": "mobile",
  "name": "CMF Phone 1",
  "brand": "Nothing",
  "price": 15999,
  "specs": {
   "Year": "2024",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Dimensity 7300",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "50+2 MP",
   "Battery": "5000 mAh",
   "Announced": "2024, July 8",
   "Bluetooth": "5.3",
   "Build": "Glass front, plastic or vegan-leather replaceable back, plastic frame",
   "CPU": "MediaTek Dimensity 7300, octa-core (4x2.5 GHz Cortex-A78 + 4x2.0 GHz Cortex-A55)",
   "Card slot": "microSDXC (hybrid slot)",
   "Charging": "33W wired, 5W reverse wired",
   "Colors": "Black, Light Green, Orange",
   "Dimensions": "164 x 77 x 8.2 mm",
   "GPU": "Mali-G615 MC2",
   "Main camera": "Dual: 50 MP f/1.8 wide + 2 MP depth",
   "OS": "Android 14, Nothing OS 2.6",
   "Resolution": "1080 x 2400 pixels",
   "Selfie camera": "16 MP f/2.0",
   "USB": "USB-C 2.0",
   "Video": "4K up to 30fps",
   "WLAN": "Wi-Fi 6, dual-band",
   "Water resistance": "IP52",
   "Weight": "197 g (202 g vegan leather)"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "nothing-2a",
  "category": "mobile",
  "name": "Nothing Phone (2a)",
  "brand": "Nothing",
  "price": 23999,
  "specs": {
   "Year": "2024",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Dimensity 7200 Pro",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+50 MP",
   "Battery": "5000 mAh",
   "Announced": "2024, March 5",
   "Bluetooth": "5.3",
   "Build": "Gorilla Glass 5 front, plastic frame and back",
   "CPU": "MediaTek Dimensity 7200 Pro, octa-core (2x2.8 GHz Cortex-A715 + 6x2.0 GHz Cortex-A510)",
   "Card slot": "No",
   "Charging": "45W wired",
   "Dimensions": "161.74 x 76.32 x 8.55 mm",
   "GPU": "Mali-G610 MC4",
   "Main camera": "Dual: 50 MP f/1.88 wide (OIS) + 50 MP f/2.2 ultrawide",
   "OS": "Android 14, Nothing OS 2.5",
   "Protection": "Corning Gorilla Glass 5",
   "Resolution": "1080 x 2412 pixels",
   "Selfie camera": "32 MP f/2.2",
   "USB": "USB-C 2.0",
   "Video": "4K up to 30fps",
   "WLAN": "Wi-Fi 6, dual-band",
   "Water resistance": "IP54",
   "Weight": "190 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "cmf-phone-2-pro",
  "category": "mobile",
  "name": "CMF Phone 2 Pro",
  "brand": "Nothing",
  "price": 18999,
  "specs": {
   "Year": "2025",
   "Display": "6.77\" AMOLED 120Hz",
   "Processor": "Dimensity 7300 Pro",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+50+8 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "nothing-3",
  "category": "mobile",
  "name": "Nothing Phone (3)",
  "brand": "Nothing",
  "price": 79999,
  "specs": {
   "Year": "2025",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Snapdragon 8s Gen 4",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP x3",
   "Battery": "5150 mAh",
   "Announced": "2025, July 1",
   "Bluetooth": "6.0",
   "CPU": "Snapdragon 8s Gen 4, octa-core (1x3.21 GHz Cortex-X4 + 3x3.0 GHz Cortex-A720 + 2x2.8 GHz Cortex-A720 + 2x2.0 GHz Cortex-A720)",
   "Card slot": "No",
   "Charging": "65W wired, 15W wireless, 5W reverse wireless",
   "Colors": "White, Black",
   "Dimensions": "160.6 x 75.6 x 9 mm",
   "GPU": "Adreno 825",
   "Main camera": "Triple: 50 MP f/1.7 wide (OIS) + 50 MP ultrawide + 50 MP periscope telephoto (3x, OIS)",
   "OS": "Android 15, Nothing OS 3.5",
   "Protection": "Corning Gorilla Glass 7i",
   "Resolution": "1260 x 2800 pixels",
   "Selfie camera": "50 MP",
   "USB": "USB-C 2.0",
   "Video": "4K up to 60fps",
   "WLAN": "Wi-Fi 7",
   "Water resistance": "IP68",
   "Weight": "218 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "nothing-3a",
  "category": "mobile",
  "name": "Nothing Phone (3a)",
  "brand": "Nothing",
  "price": 24999,
  "specs": {
   "Year": "2025",
   "Display": "6.77\" AMOLED 120Hz",
   "Processor": "Snapdragon 7s Gen 3",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+50+8 MP",
   "Battery": "5000 mAh",
   "Announced": "2025, March 4",
   "Bluetooth": "5.4",
   "Build": "Panda Glass front, plastic frame, glass back",
   "CPU": "Snapdragon 7s Gen 3, octa-core (1x2.5 GHz Cortex-A720 + 3x2.4 GHz Cortex-A720 + 4x1.8 GHz Cortex-A520)",
   "Card slot": "No",
   "Charging": "50W wired",
   "Dimensions": "163.5 x 77.5 x 8.35 mm",
   "GPU": "Adreno 710",
   "Main camera": "Triple: 50 MP f/1.88 wide (OIS) + 50 MP f/2.0 telephoto (2x) + 8 MP f/2.2 ultrawide",
   "OS": "Android 15, Nothing OS 3.1",
   "Protection": "Panda Glass",
   "Resolution": "1080 x 2392 pixels",
   "Selfie camera": "32 MP f/2.2",
   "USB": "USB-C 2.0",
   "Video": "4K up to 30fps",
   "WLAN": "Wi-Fi 6, dual-band",
   "Water resistance": "IP64",
   "Weight": "201 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oneplus-1",
  "category": "mobile",
  "name": "OnePlus One",
  "brand": "OnePlus",
  "price": 21999,
  "specs": {
   "Year": "2014",
   "Display": "5.5\" LCD",
   "Processor": "Snapdragon 801",
   "RAM": "3 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "3100 mAh"
  },
  "ram": 3,
  "storage": 64
 },
 {
  "id": "oneplus-2",
  "category": "mobile",
  "name": "OnePlus 2",
  "brand": "OnePlus",
  "price": 24999,
  "specs": {
   "Year": "2015",
   "Display": "5.5\" LCD",
   "Processor": "Snapdragon 810",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "3300 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "oneplus-3",
  "category": "mobile",
  "name": "OnePlus 3",
  "brand": "OnePlus",
  "price": 27999,
  "specs": {
   "Year": "2016",
   "Display": "5.5\" AMOLED",
   "Processor": "Snapdragon 820",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "16 MP",
   "Battery": "3000 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "oneplus-3t",
  "category": "mobile",
  "name": "OnePlus 3T",
  "brand": "OnePlus",
  "price": 29999,
  "specs": {
   "Year": "2016",
   "Display": "5.5\" AMOLED",
   "Processor": "Snapdragon 821",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "16 MP",
   "Battery": "3400 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "oneplus-5",
  "category": "mobile",
  "name": "OnePlus 5",
  "brand": "OnePlus",
  "price": 32999,
  "specs": {
   "Year": "2017",
   "Display": "5.5\" AMOLED",
   "Processor": "Snapdragon 835",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "16+20 MP",
   "Battery": "3300 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "oneplus-5t",
  "category": "mobile",
  "name": "OnePlus 5T",
  "brand": "OnePlus",
  "price": 32999,
  "specs": {
   "Year": "2017",
   "Display": "6.01\" AMOLED",
   "Processor": "Snapdragon 835",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "16+20 MP",
   "Battery": "3300 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "oneplus-6",
  "category": "mobile",
  "name": "OnePlus 6",
  "brand": "OnePlus",
  "price": 34999,
  "specs": {
   "Year": "2018",
   "Display": "6.28\" AMOLED",
   "Processor": "Snapdragon 845",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "16+20 MP",
   "Battery": "3300 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "oneplus-6t",
  "category": "mobile",
  "name": "OnePlus 6T",
  "brand": "OnePlus",
  "price": 37999,
  "specs": {
   "Year": "2018",
   "Display": "6.41\" AMOLED",
   "Processor": "Snapdragon 845",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "16+20 MP",
   "Battery": "3700 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "oneplus-7",
  "category": "mobile",
  "name": "OnePlus 7",
  "brand": "OnePlus",
  "price": 32999,
  "specs": {
   "Year": "2019",
   "Display": "6.41\" AMOLED",
   "Processor": "Snapdragon 855",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48+5 MP",
   "Battery": "3700 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "oneplus-7-pro",
  "category": "mobile",
  "name": "OnePlus 7 Pro",
  "brand": "OnePlus",
  "price": 48999,
  "specs": {
   "Year": "2019",
   "Display": "6.67\" AMOLED 90Hz",
   "Processor": "Snapdragon 855",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48+8+16 MP",
   "Battery": "4000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "oneplus-7t",
  "category": "mobile",
  "name": "OnePlus 7T",
  "brand": "OnePlus",
  "price": 37999,
  "specs": {
   "Year": "2019",
   "Display": "6.55\" AMOLED 90Hz",
   "Processor": "Snapdragon 855+",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48+12+16 MP",
   "Battery": "3800 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oneplus-7t-pro",
  "category": "mobile",
  "name": "OnePlus 7T Pro",
  "brand": "OnePlus",
  "price": 53999,
  "specs": {
   "Year": "2019",
   "Display": "6.67\" AMOLED 90Hz",
   "Processor": "Snapdragon 855+",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "48+8+16 MP",
   "Battery": "4085 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "oneplus-8",
  "category": "mobile",
  "name": "OnePlus 8",
  "brand": "OnePlus",
  "price": 41999,
  "specs": {
   "Year": "2020",
   "Display": "6.55\" AMOLED 90Hz",
   "Processor": "Snapdragon 865",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48+16+2 MP",
   "Battery": "4300 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oneplus-8-pro",
  "category": "mobile",
  "name": "OnePlus 8 Pro",
  "brand": "OnePlus",
  "price": 54999,
  "specs": {
   "Year": "2020",
   "Display": "6.78\" AMOLED 120Hz",
   "Processor": "Snapdragon 865",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48+8+48+5 MP",
   "Battery": "4510 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oneplus-8t",
  "category": "mobile",
  "name": "OnePlus 8T",
  "brand": "OnePlus",
  "price": 42999,
  "specs": {
   "Year": "2020",
   "Display": "6.55\" AMOLED 120Hz",
   "Processor": "Snapdragon 865",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48+16+5+2 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oneplus-nord",
  "category": "mobile",
  "name": "OnePlus Nord",
  "brand": "OnePlus",
  "price": 24999,
  "specs": {
   "Year": "2020",
   "Display": "6.44\" AMOLED 90Hz",
   "Processor": "Snapdragon 765G",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "48+8+5+2 MP",
   "Battery": "4115 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "oneplus-9",
  "category": "mobile",
  "name": "OnePlus 9",
  "brand": "OnePlus",
  "price": 49999,
  "specs": {
   "Year": "2021",
   "Display": "6.55\" AMOLED 120Hz",
   "Processor": "Snapdragon 888",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48+50+2 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oneplus-9-pro",
  "category": "mobile",
  "name": "OnePlus 9 Pro",
  "brand": "OnePlus",
  "price": 64999,
  "specs": {
   "Year": "2021",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Snapdragon 888",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48+8+50+2 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oneplus-9r",
  "category": "mobile",
  "name": "OnePlus 9R",
  "brand": "OnePlus",
  "price": 39999,
  "specs": {
   "Year": "2021",
   "Display": "6.55\" AMOLED 120Hz",
   "Processor": "Snapdragon 870",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48+16+5+2 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oneplus-nord-2",
  "category": "mobile",
  "name": "OnePlus Nord 2",
  "brand": "OnePlus",
  "price": 29999,
  "specs": {
   "Year": "2021",
   "Display": "6.43\" AMOLED 90Hz",
   "Processor": "Dimensity 1200",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oneplus-nord-ce",
  "category": "mobile",
  "name": "OnePlus Nord CE",
  "brand": "OnePlus",
  "price": 24999,
  "specs": {
   "Year": "2021",
   "Display": "6.43\" AMOLED 90Hz",
   "Processor": "Snapdragon 750G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64+8+2 MP",
   "Battery": "4500 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "oneplus-10-pro",
  "category": "mobile",
  "name": "OnePlus 10 Pro",
  "brand": "OnePlus",
  "price": 66999,
  "specs": {
   "Year": "2022",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48+8+50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oneplus-10r",
  "category": "mobile",
  "name": "OnePlus 10R",
  "brand": "OnePlus",
  "price": 38999,
  "specs": {
   "Year": "2022",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Dimensity 8100 Max",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oneplus-10t",
  "category": "mobile",
  "name": "OnePlus 10T",
  "brand": "OnePlus",
  "price": 49999,
  "specs": {
   "Year": "2022",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Snapdragon 8+ Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "4800 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oneplus-nord-2t",
  "category": "mobile",
  "name": "OnePlus Nord 2T",
  "brand": "OnePlus",
  "price": 28999,
  "specs": {
   "Year": "2022",
   "Display": "6.43\" AMOLED 90Hz",
   "Processor": "Dimensity 1300",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oneplus-nord-ce2",
  "category": "mobile",
  "name": "OnePlus Nord CE 2",
  "brand": "OnePlus",
  "price": 24999,
  "specs": {
   "Year": "2022",
   "Display": "6.43\" AMOLED 90Hz",
   "Processor": "Dimensity 900",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64+8+2 MP",
   "Battery": "4500 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "oneplus-11",
  "category": "mobile",
  "name": "OnePlus 11",
  "brand": "OnePlus",
  "price": 56999,
  "specs": {
   "Year": "2023",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 2",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+32+48 MP",
   "Battery": "5000 mAh",
   "Announced": "9 January 2023",
   "Build": "Gorilla Glass Victus front, Gorilla Glass 5 back, aluminium frame",
   "CPU": "Snapdragon 8 Gen 2, octa-core (1x3.2 GHz Cortex-X3 + 2x2.8 GHz A715 + 2x2.8 GHz A710 + 3x2.0 GHz A510)",
   "Charging": "100W wired (India/international; 80W USA)",
   "Colors": "Titan Black, Eternal Green",
   "Dimensions": "163.1 x 74.1 x 8.5 mm",
   "GPU": "Adreno 740",
   "Main camera": "50 MP f/1.8 OIS + 32 MP 2x telephoto + 48 MP ultrawide",
   "OS": "Android 13, OxygenOS 13 (original)",
   "Protection": "Corning Gorilla Glass Victus",
   "Resolution": "1440 x 3216 pixels",
   "SIM": "Dual nano-SIM (+ eSIM on some variants)",
   "Selfie camera": "16 MP f/2.5",
   "Selfie video": "1080p@30fps",
   "Technology": "2G / 3G / 4G LTE / 5G NR",
   "Video": "8K@24fps, 4K@30/60fps, 1080p@30/60/240fps",
   "Water resistance": "IP64",
   "Weight": "205 g (203 g Marble Odyssey)"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oneplus-11r",
  "category": "mobile",
  "name": "OnePlus 11R",
  "brand": "OnePlus",
  "price": 39999,
  "specs": {
   "Year": "2023",
   "Display": "6.74\" AMOLED 120Hz",
   "Processor": "Snapdragon 8+ Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "5000 mAh",
   "Bluetooth": "5.3",
   "CPU": "Snapdragon 8+ Gen 1",
   "Charging": "100W SUPERVOOC wired",
   "Dimensions": "163.4 x 74.3 x 8.7 mm (Solar Red 8.96 mm)",
   "GPU": "Adreno 730",
   "Loudspeaker": "Dual stereo speakers",
   "Main camera": "50 MP Sony IMX890 f/1.8 OIS + 8 MP ultrawide f/2.2 + 2 MP macro",
   "NFC": "Yes",
   "OS": "Android 13, OxygenOS 13 (original)",
   "Positioning": "GPS (L1+L5), GLONASS, BeiDou, Galileo, QZSS, A-GPS",
   "Resolution": "2772 x 1240 pixels",
   "SIM": "Dual nano-SIM",
   "Selfie camera": "16 MP f/2.4",
   "Selfie video": "1080p/720p@30fps",
   "Technology": "GSM / CDMA / WCDMA / LTE / 5G NR",
   "Video": "4K@30/60fps, 1080p@30/60fps",
   "WLAN": "Wi-Fi 802.11 a/b/g/n/ac/ax",
   "Weight": "204 g (Solar Red 202 g)"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oneplus-nord-3",
  "category": "mobile",
  "name": "OnePlus Nord 3",
  "brand": "OnePlus",
  "price": 33999,
  "specs": {
   "Year": "2023",
   "Display": "6.74\" AMOLED 120Hz",
   "Processor": "Dimensity 9000",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "5000 mAh",
   "Announced": "5 July 2023 (first release)",
   "Bluetooth": "5.2",
   "CPU": "Dimensity 9000, octa-core (1x3.05 GHz Cortex-X2 + 3x2.85 GHz A710 + 4x1.8 GHz A510)",
   "Charging": "80W SUPERVOOC wired",
   "Colors": "Misty Green, Tempest Gray",
   "Dimensions": "162.6 x 75.1 x 8.15 mm",
   "GPU": "Mali-G710 MC10",
   "Loudspeaker": "Stereo speakers",
   "Main camera": "50 MP Sony IMX890 f/1.8 OIS",
   "OS": "Android 13, OxygenOS 13.1 (original)",
   "Resolution": "2772 x 1240 pixels",
   "SIM": "Dual nano-SIM",
   "Selfie camera": "16 MP f/2.4",
   "Selfie video": "1080p@30fps",
   "Technology": "GSM / 3G / 4G LTE / 5G",
   "Video": "4K@30/60fps",
   "WLAN": "Wi-Fi 6, dual-band",
   "Weight": "193.5 g (India listing)"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oneplus-nord-ce3",
  "category": "mobile",
  "name": "OnePlus Nord CE 3",
  "brand": "OnePlus",
  "price": 26999,
  "specs": {
   "Year": "2023",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Snapdragon 782G",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oneplus-nord-ce3-lite",
  "category": "mobile",
  "name": "OnePlus Nord CE 3 Lite",
  "brand": "OnePlus",
  "price": 19999,
  "specs": {
   "Year": "2023",
   "Display": "6.72\" LCD 120Hz",
   "Processor": "Snapdragon 695",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "108+2+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oneplus-open",
  "category": "mobile",
  "name": "OnePlus Open",
  "brand": "OnePlus",
  "price": 139999,
  "specs": {
   "Year": "2023",
   "Display": "7.82\" foldable AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 2",
   "RAM": "16 GB",
   "Storage": "512 GB",
   "Camera": "48+64+48 MP",
   "Battery": "4805 mAh",
   "Bluetooth": "5.3",
   "Charging": "67W SUPERVOOC",
   "Colors": "Emerald Dusk, Voyager Black, Crimson Shadow",
   "Dimensions": "153.4 x 143.1 x 5.8 mm open, 153.4 x 73.3 x 11.7 mm closed",
   "Loudspeaker": "Stereo speakers, Dolby Atmos",
   "Main camera": "48 MP f/1.7 24mm OIS + 64 MP f/2.6 70mm 3x telephoto OIS + 48 MP f/2.2 ultrawide",
   "NFC": "Yes",
   "OS": "Android 13, OxygenOS 13.2",
   "Positioning": "GPS, GLONASS, Galileo, BeiDou, QZSS",
   "Protection": "Ultra Thin Glass main, Ceramic Guard cover",
   "Resolution": "2440 x 2268 main, 2484 x 1116 cover",
   "SIM": "Dual nano-SIM, eSIM (region dependent)",
   "Selfie camera": "20 MP main + 32 MP cover",
   "Selfie video": "4K at 30fps",
   "Sensors": "Side fingerprint, accelerometer, gyro, compass, proximity",
   "Technology": "GSM / HSPA / LTE / 5G NR",
   "USB": "USB Type-C 3.1",
   "Video": "4K at 30/60fps",
   "WLAN": "Wi-Fi 7",
   "Weight": "239/245 g"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "oneplus-12",
  "category": "mobile",
  "name": "OnePlus 12",
  "brand": "OnePlus",
  "price": 64999,
  "specs": {
   "Year": "2024",
   "Display": "6.82\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 3",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50+64+48 MP",
   "Battery": "5400 mAh",
   "Announced": "2023, December 5",
   "Bluetooth": "5.4",
   "Build": "Aluminium frame, glass back",
   "Charging": "100W wired, 50W wireless",
   "Colors": "Flowy Emerald, Silky Black",
   "Dimensions": "164.3 x 75.8 x 9.2 mm",
   "Main camera": "50 MP f/1.6 23mm OIS + 64 MP f/2.6 70mm 3x periscope OIS + 48 MP f/2.2 ultrawide",
   "NFC": "Yes",
   "OS": "Android 14, OxygenOS 14",
   "Positioning": "GPS, GLONASS, BDS, Galileo, QZSS, NavIC",
   "Protection": "Gorilla Glass Victus 2",
   "Resolution": "1440 x 3168 pixels",
   "Selfie camera": "32 MP f/2.4",
   "Selfie video": "4K at 30fps",
   "Technology": "GSM / HSPA / LTE / 5G NR",
   "Video": "8K at 24fps, 4K at 30/60fps",
   "WLAN": "Wi-Fi 7 tri-band",
   "Water resistance": "IP65",
   "Weight": "220 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "oneplus-12r",
  "category": "mobile",
  "name": "OnePlus 12R",
  "brand": "OnePlus",
  "price": 39999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 2",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "5500 mAh",
   "Announced": "23 January 2024",
   "Build": "Gorilla Glass Victus 2 front, matte glass back, aluminium frame",
   "CPU": "Snapdragon 8 Gen 2, octa-core (1x3.2 GHz Cortex-X3 + 2x2.8 GHz A715 + 2x2.8 GHz A710 + 3x2.0 GHz A510)",
   "Charging": "100W SUPERVOOC wired",
   "Colors": "Iron Gray, Cool Blue",
   "Dimensions": "163.3 x 75.3 x 8.8 mm",
   "GPU": "Adreno 740",
   "Main camera": "50 MP Sony IMX890 f/1.8 OIS + 8 MP ultrawide f/2.2 + 2 MP macro",
   "OS": "Android 14, OxygenOS 14 (original)",
   "Protection": "Corning Gorilla Glass Victus 2",
   "Resolution": "2780 x 1264 pixels",
   "SIM": "Dual nano-SIM, no eSIM",
   "Selfie camera": "16 MP f/2.4",
   "Selfie video": "1080p@30fps",
   "Technology": "GSM / WCDMA / LTE / 5G NR",
   "Video": "4K@30/60fps, 1080p@30/60fps",
   "Water resistance": "IP64",
   "Weight": "207 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oneplus-nord-4",
  "category": "mobile",
  "name": "OnePlus Nord 4",
  "brand": "OnePlus",
  "price": 29999,
  "specs": {
   "Year": "2024",
   "Display": "6.74\" AMOLED 120Hz",
   "Processor": "Snapdragon 7+ Gen 3",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50+8 MP",
   "Battery": "5500 mAh",
   "Bluetooth": "5.4",
   "CPU": "Snapdragon 7+ Gen 3",
   "Charging": "100W SUPERVOOC wired",
   "Colors": "Mercurial Silver, Oasis Green, Obsidian Midnight",
   "Dimensions": "162.6 x 75.0 x 7.99 mm",
   "GPU": "Adreno 732",
   "Loudspeaker": "Dual stereo speakers",
   "Main camera": "50 MP f/1.8 OIS + 8 MP ultrawide f/2.2",
   "NFC": "Yes",
   "OS": "Android 14, OxygenOS 14.1 (original)",
   "Positioning": "GPS, GLONASS, BeiDou, Galileo, QZSS",
   "Resolution": "2772 x 1240 pixels",
   "SIM": "Dual nano-SIM",
   "Selfie camera": "16 MP f/2.4",
   "Technology": "GSM / WCDMA / LTE / 5G NR",
   "Video": "4K@30/60fps, 1080p@30/60fps",
   "WLAN": "Wi-Fi 6/5, 802.11 a/b/g/n/ac/ax",
   "Weight": "199.5 g"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "oneplus-nord-ce4",
  "category": "mobile",
  "name": "OnePlus Nord CE 4",
  "brand": "OnePlus",
  "price": 24999,
  "specs": {
   "Year": "2024",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Snapdragon 7 Gen 3",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8 MP",
   "Battery": "5500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oneplus-nord-ce4-lite",
  "category": "mobile",
  "name": "OnePlus Nord CE 4 Lite",
  "brand": "OnePlus",
  "price": 19999,
  "specs": {
   "Year": "2024",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Snapdragon 695",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+2 MP",
   "Battery": "5500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oneplus-13",
  "category": "mobile",
  "name": "OnePlus 13",
  "brand": "OnePlus",
  "price": 69999,
  "specs": {
   "Year": "2025",
   "Display": "6.82\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Elite",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP x3",
   "Battery": "6000 mAh",
   "Announced": "2024, October 31",
   "Bluetooth": "5.4",
   "Build": "Glass or vegan leather back",
   "Charging": "100W wired, 50W wireless",
   "Colors": "Black, Blue, White",
   "Dimensions": "162.9 x 76.5 x 8.5/8.9 mm",
   "Main camera": "50 MP f/1.6 23mm OIS + 50 MP f/2.6 73mm 3x periscope OIS + 50 MP f/2.0 ultrawide",
   "NFC": "Yes",
   "OS": "Android 15, OxygenOS 15",
   "Positioning": "GPS, GLONASS, BDS, Galileo, QZSS, NavIC",
   "Protection": "Crystal Shield glass",
   "Resolution": "1440 x 3168 pixels",
   "SIM": "Dual SIM",
   "Selfie camera": "32 MP f/2.4",
   "Technology": "GSM / HSPA / LTE / 5G NR",
   "WLAN": "Wi-Fi 7",
   "Water resistance": "IP68/IP69",
   "Weight": "210/213 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "oneplus-13r",
  "category": "mobile",
  "name": "OnePlus 13R",
  "brand": "OnePlus",
  "price": 42999,
  "specs": {
   "Year": "2025",
   "Display": "6.78\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 3",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50+50+8 MP",
   "Battery": "6000 mAh",
   "Announced": "7 January 2025 (global launch)",
   "Bluetooth": "5.4",
   "CPU": "Snapdragon 8 Gen 3, octa-core (1x3.3 GHz Cortex-X4 + 3x3.2 GHz A720 + 2x3.0 GHz A720 + 2x2.3 GHz A520)",
   "Charging": "80W SUPERVOOC wired (India; 55W North America)",
   "Colors": "Astral Trail, Nebula Noir",
   "Dimensions": "161.7 x 75.8 x 8.0 mm",
   "GPU": "Adreno 750",
   "Main camera": "50 MP Sony LYT-700 f/1.8 OIS + 50 MP 2x telephoto f/2.0 + 8 MP ultrawide f/2.2",
   "NFC": "Yes",
   "OS": "Android 15, OxygenOS 15 (original)",
   "Resolution": "2780 x 1264 pixels",
   "Selfie camera": "16 MP f/2.4",
   "Technology": "GSM / CDMA / HSPA / LTE / 5G",
   "WLAN": "Wi-Fi 7 / 6 / 5",
   "Water resistance": "IP65",
   "Weight": "206 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "oneplus-13s",
  "category": "mobile",
  "name": "OnePlus 13s",
  "brand": "OnePlus",
  "price": 54999,
  "specs": {
   "Year": "2025",
   "Display": "6.32\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Elite",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50+50 MP",
   "Battery": "5850 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "oneplus-15",
  "category": "mobile",
  "name": "OnePlus 15",
  "brand": "OnePlus",
  "price": 72999,
  "specs": {
   "Year": "2025",
   "Display": "6.78\" AMOLED 165Hz",
   "Processor": "Snapdragon 8 Elite Gen 5",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP x3",
   "Battery": "7300 mAh",
   "Announced": "13 November 2025 (India)",
   "Bluetooth": "6.0",
   "Charging": "120W wired, 50W wireless",
   "Colors": "Infinite Black, Sand Storm",
   "Main camera": "50 MP + 50 MP ultrawide + 50 MP telephoto",
   "OS": "Android 16, OxygenOS 16",
   "Selfie camera": "32 MP",
   "Technology": "GSM / HSPA / LTE / 5G",
   "WLAN": "Wi-Fi 7",
   "Water resistance": "IP66/IP68/IP69/IP69K"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "oneplus-15r",
  "category": "mobile",
  "name": "OnePlus 15R",
  "brand": "OnePlus",
  "price": 47999,
  "specs": {
   "Year": "2025",
   "Display": "6.83\" AMOLED 165Hz",
   "Processor": "Snapdragon 8 Gen 5",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50+8 MP",
   "Battery": "7400 mAh",
   "Announced": "17 December 2025 (India)",
   "Bluetooth": "6.0",
   "Charging": "80W wired",
   "Colors": "Charcoal Black, Mint Breeze, Electric Violet",
   "Dimensions": "163.4 x 77 x 8.3 mm",
   "Main camera": "50 MP Sony IMX906 OIS + 8 MP ultrawide",
   "NFC": "Yes",
   "OS": "Android 16, OxygenOS 16",
   "Protection": "Corning Gorilla Glass 7i",
   "Resolution": "1272 x 2800 pixels",
   "Selfie camera": "32 MP",
   "Technology": "GSM / HSPA / LTE / 5G",
   "WLAN": "Wi-Fi 7",
   "Water resistance": "IP66/IP68/IP69/IP69K",
   "Weight": "218 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "oneplus-nord-5",
  "category": "mobile",
  "name": "OnePlus Nord 5",
  "brand": "OnePlus",
  "price": 31999,
  "specs": {
   "Year": "2025",
   "Display": "6.83\" AMOLED 144Hz",
   "Processor": "Snapdragon 8s Gen 3",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50+8 MP",
   "Battery": "6800 mAh",
   "Announced": "July 2025 (India)",
   "Charging": "80W wired",
   "Main camera": "50 MP + 8 MP ultrawide",
   "OS": "Android 15, OxygenOS",
   "Resolution": "1272 x 2800 pixels",
   "Selfie camera": "50 MP",
   "Technology": "GSM / HSPA / LTE / 5G"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "oneplus-nord-ce5",
  "category": "mobile",
  "name": "OnePlus Nord CE5",
  "brand": "OnePlus",
  "price": 24999,
  "specs": {
   "Year": "2025",
   "Display": "6.77\" AMOLED 120Hz",
   "Processor": "Dimensity 8350 Apex",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8 MP",
   "Battery": "7100 mAh",
   "Announced": "8 July 2025 (India)",
   "Charging": "80W wired",
   "Main camera": "50 MP Sony LYT-600 OIS + 8 MP ultrawide",
   "OS": "Android 15, OxygenOS 15",
   "Resolution": "1080 x 2392 pixels",
   "Selfie camera": "16 MP",
   "Technology": "GSM / HSPA / LTE / 5G"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oppo-a37",
  "category": "mobile",
  "name": "Oppo A37",
  "brand": "Oppo",
  "price": 11990,
  "specs": {
   "Year": "2016",
   "Display": "5\" LCD",
   "Processor": "Snapdragon 410",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "2630 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "oppo-f1s",
  "category": "mobile",
  "name": "Oppo F1s",
  "brand": "Oppo",
  "price": 17990,
  "specs": {
   "Year": "2016",
   "Display": "5.5\" LCD",
   "Processor": "Helio P10",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3075 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "oppo-a57",
  "category": "mobile",
  "name": "Oppo A57",
  "brand": "Oppo",
  "price": 14990,
  "specs": {
   "Year": "2017",
   "Display": "5.2\" LCD",
   "Processor": "Snapdragon 435",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "2900 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "oppo-a83",
  "category": "mobile",
  "name": "Oppo A83",
  "brand": "Oppo",
  "price": 13990,
  "specs": {
   "Year": "2018",
   "Display": "5.7\" LCD",
   "Processor": "Helio P23",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3180 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "oppo-f7",
  "category": "mobile",
  "name": "Oppo F7",
  "brand": "Oppo",
  "price": 21990,
  "specs": {
   "Year": "2018",
   "Display": "6.23\" LCD",
   "Processor": "Helio P60",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "16 MP",
   "Battery": "3400 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "oppo-f9-pro",
  "category": "mobile",
  "name": "Oppo F9 Pro",
  "brand": "Oppo",
  "price": 23990,
  "specs": {
   "Year": "2018",
   "Display": "6.3\" LCD",
   "Processor": "Helio P60",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "16+2 MP",
   "Battery": "3500 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "oppo-a5-2020",
  "category": "mobile",
  "name": "Oppo A5 2020",
  "brand": "Oppo",
  "price": 12490,
  "specs": {
   "Year": "2019",
   "Display": "6.5\" LCD",
   "Processor": "Snapdragon 665",
   "RAM": "3 GB",
   "Storage": "64 GB",
   "Camera": "12+8+2+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 3,
  "storage": 64
 },
 {
  "id": "oppo-a9-2020",
  "category": "mobile",
  "name": "Oppo A9 2020",
  "brand": "Oppo",
  "price": 16990,
  "specs": {
   "Year": "2019",
   "Display": "6.5\" LCD",
   "Processor": "Snapdragon 665",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "48+8+2+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "oppo-f11-pro",
  "category": "mobile",
  "name": "Oppo F11 Pro",
  "brand": "Oppo",
  "price": 24990,
  "specs": {
   "Year": "2019",
   "Display": "6.53\" LCD",
   "Processor": "Helio P70",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "48+5 MP",
   "Battery": "4000 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "oppo-reno",
  "category": "mobile",
  "name": "Oppo Reno",
  "brand": "Oppo",
  "price": 32990,
  "specs": {
   "Year": "2019",
   "Display": "6.4\" AMOLED",
   "Processor": "Snapdragon 710",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48+5 MP",
   "Battery": "3765 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oppo-reno2",
  "category": "mobile",
  "name": "Oppo Reno2",
  "brand": "Oppo",
  "price": 36990,
  "specs": {
   "Year": "2019",
   "Display": "6.5\" AMOLED",
   "Processor": "Snapdragon 730G",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "48+13+8+2 MP",
   "Battery": "4000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "oppo-find-x2",
  "category": "mobile",
  "name": "Oppo Find X2",
  "brand": "Oppo",
  "price": 64990,
  "specs": {
   "Year": "2020",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Snapdragon 865",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "48+13+12 MP",
   "Battery": "4200 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "oppo-reno3",
  "category": "mobile",
  "name": "Oppo Reno3",
  "brand": "Oppo",
  "price": 29990,
  "specs": {
   "Year": "2020",
   "Display": "6.4\" AMOLED",
   "Processor": "Helio P90",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64+13+8+2 MP",
   "Battery": "4025 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oppo-reno3-pro",
  "category": "mobile",
  "name": "Oppo Reno3 Pro",
  "brand": "Oppo",
  "price": 29990,
  "specs": {
   "Year": "2020",
   "Display": "6.4\" AMOLED",
   "Processor": "Helio P95",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64+13+8+2 MP",
   "Battery": "4025 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oppo-reno4-pro",
  "category": "mobile",
  "name": "Oppo Reno4 Pro",
  "brand": "Oppo",
  "price": 34990,
  "specs": {
   "Year": "2020",
   "Display": "6.5\" AMOLED 90Hz",
   "Processor": "Snapdragon 720G",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48+8+2+2 MP",
   "Battery": "4000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oppo-reno5-pro",
  "category": "mobile",
  "name": "Oppo Reno5 Pro",
  "brand": "Oppo",
  "price": 35990,
  "specs": {
   "Year": "2021",
   "Display": "6.55\" AMOLED 90Hz",
   "Processor": "Dimensity 1000+",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64+8+2+2 MP",
   "Battery": "4350 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oppo-reno6",
  "category": "mobile",
  "name": "Oppo Reno6",
  "brand": "Oppo",
  "price": 29990,
  "specs": {
   "Year": "2021",
   "Display": "6.43\" AMOLED 90Hz",
   "Processor": "Dimensity 900",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64+8+2 MP",
   "Battery": "4300 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oppo-reno6-pro",
  "category": "mobile",
  "name": "Oppo Reno6 Pro",
  "brand": "Oppo",
  "price": 39990,
  "specs": {
   "Year": "2021",
   "Display": "6.55\" AMOLED 90Hz",
   "Processor": "Dimensity 1200",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "64+8+2+2 MP",
   "Battery": "4500 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "oppo-find-x5",
  "category": "mobile",
  "name": "Oppo Find X5",
  "brand": "Oppo",
  "price": 59999,
  "specs": {
   "Year": "2022",
   "Display": "6.55\" AMOLED 120Hz",
   "Processor": "Snapdragon 888",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50+13+50 MP",
   "Battery": "4800 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "oppo-reno7",
  "category": "mobile",
  "name": "Oppo Reno7",
  "brand": "Oppo",
  "price": 28999,
  "specs": {
   "Year": "2022",
   "Display": "6.43\" AMOLED 90Hz",
   "Processor": "Dimensity 900",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "64+8+2 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "oppo-reno8",
  "category": "mobile",
  "name": "Oppo Reno8",
  "brand": "Oppo",
  "price": 29999,
  "specs": {
   "Year": "2022",
   "Display": "6.43\" AMOLED 90Hz",
   "Processor": "Dimensity 1300",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oppo-reno8-pro",
  "category": "mobile",
  "name": "Oppo Reno8 Pro",
  "brand": "Oppo",
  "price": 45999,
  "specs": {
   "Year": "2022",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Dimensity 8100 Max",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50+8+2 MP",
   "Battery": "4500 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "oppo-a78",
  "category": "mobile",
  "name": "Oppo A78",
  "brand": "Oppo",
  "price": 18999,
  "specs": {
   "Year": "2023",
   "Display": "6.43\" AMOLED",
   "Processor": "Snapdragon 680",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oppo-a79",
  "category": "mobile",
  "name": "Oppo A79",
  "brand": "Oppo",
  "price": 19999,
  "specs": {
   "Year": "2023",
   "Display": "6.72\" LCD 90Hz",
   "Processor": "Dimensity 6020",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oppo-find-n3-flip",
  "category": "mobile",
  "name": "Oppo Find N3 Flip",
  "brand": "Oppo",
  "price": 94999,
  "specs": {
   "Year": "2023",
   "Display": "6.8\" foldable AMOLED 120Hz",
   "Processor": "Dimensity 9200",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50+32+48 MP",
   "Battery": "4300 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "oppo-reno10",
  "category": "mobile",
  "name": "Oppo Reno10",
  "brand": "Oppo",
  "price": 32999,
  "specs": {
   "Year": "2023",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Dimensity 7050",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "64+32+8 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "oppo-reno10-pro",
  "category": "mobile",
  "name": "Oppo Reno10 Pro",
  "brand": "Oppo",
  "price": 39999,
  "specs": {
   "Year": "2023",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Snapdragon 778G",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50+32+8 MP",
   "Battery": "4600 mAh",
   "Bluetooth": "v5.2, BLE",
   "CPU": "Qualcomm Snapdragon 778G, 8 cores",
   "Charging": "80 W SUPERVOOC",
   "Colors": "Silvery Grey, Glossy Purple",
   "Dimensions": "About 162.3 x 74.2 x 7.9 mm",
   "GPU": "Adreno 642L",
   "Main camera": "50 MP f/1.8 AF OIS + 32 MP telephoto f/2.0 AF + 8 MP ultra-wide f/2.2, 2x optical zoom",
   "NFC": "Supported",
   "OS": "ColorOS 13.1",
   "Positioning": "GPS, GLONASS, BDS, Galileo, QZSS",
   "Protection": "AGC DT-Star2 cover glass",
   "Resolution": "2412 x 1080 FHD+",
   "SIM": "Dual SIM, nano-SIM/nano-USIM",
   "Selfie camera": "32 MP f/2.4 AF",
   "Selfie video": "Up to 1080p/720p@30fps",
   "Sensors": "Geomagnetic, light, proximity, acceleration, gravity, gyroscope, fingerprint, facial recognition",
   "Technology": "GSM, WCDMA, LTE FDD/TDD, 5G NR",
   "USB": "Type-C (earphone jack Type-C)",
   "Video": "Rear 4K@30fps, 1080p@60/30fps, 720p@60/30fps",
   "WLAN": "Wi-Fi 6/5, 802.11a/b/g/n, 2.4/5 GHz",
   "Weight": "About 185 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "oppo-find-x7",
  "category": "mobile",
  "name": "Oppo Find X7",
  "brand": "Oppo",
  "price": 69999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\" AMOLED 120Hz",
   "Processor": "Dimensity 9300",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50+64+50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "oppo-find-x8",
  "category": "mobile",
  "name": "Oppo Find X8",
  "brand": "Oppo",
  "price": 69999,
  "specs": {
   "Year": "2024",
   "Display": "6.59\" AMOLED 120Hz",
   "Processor": "Dimensity 9400",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP x3",
   "Battery": "5630 mAh",
   "Announced": "30 October 2024",
   "Bluetooth": "5.4 LE",
   "Build": "Glass and aluminum",
   "CPU": "MediaTek Dimensity 9400, 8 cores",
   "Charging": "80 W SUPERVOOC, 50 W AIRVOOC wireless",
   "Colors": "Space Black, Star Grey (India)",
   "Dimensions": "About 157.4 x 74.3 x 7.9 mm",
   "GPU": "Immortalis G925 MC12",
   "Loudspeaker": "Dolby Atmos stereo speakers",
   "Main camera": "50 MP f/1.8 wide OIS + 50 MP f/2.0 ultra-wide + 50 MP f/2.6 telephoto OIS, 3x optical zoom",
   "NFC": "Supported, HCE payment, eSE",
   "OS": "ColorOS 15.0, based on Android 15",
   "Positioning": "Dual-band GPS L1+L5, GLONASS, BDS, Galileo, QZSS, NavIC L5",
   "Protection": "Corning Gorilla Glass 7i",
   "Resolution": "2760 x 1256 AMOLED, 120 Hz",
   "SIM": "nano-SIM/nano-USIM + eSIM, dual SIM",
   "Selfie camera": "32 MP f/2.4",
   "Selfie video": "4K@30/60fps, 1080p@30/60fps, 720p@30fps",
   "Sensors": "Proximity, ambient light, color temperature, e-compass, accelerometer, gyroscope, optical fingerprint, hall, laser focusing, spectral, infrared remote",
   "Technology": "GSM, WCDMA, LTE FDD/TDD, 5G NR",
   "USB": "Type-C (digital headphones only)",
   "Video": "Rear 4K@30/60fps, 1080p@30/60fps, 720p@30fps",
   "WLAN": "Wi-Fi 6/5, 802.11a/b/g/n, dual-band simultaneous, 2x2 MIMO",
   "Water resistance": "IP68 and IP69",
   "Weight": "About 193 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "oppo-reno11",
  "category": "mobile",
  "name": "Oppo Reno11",
  "brand": "Oppo",
  "price": 29999,
  "specs": {
   "Year": "2024",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Dimensity 7050",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+32+8 MP",
   "Battery": "5000 mAh",
   "CPU": "MediaTek Dimensity 7050, 8 cores",
   "Card slot": "Phone storage card supported",
   "Charging": "67 W SUPERVOOC",
   "Colors": "Wave Green, Rock Grey",
   "Dimensions": "About 162.4 x 74.3 x 7.99 mm (Rock Grey), 8.04 mm thick (Wave Green)",
   "GPU": "ARM Mali-G68 MC4",
   "Loudspeaker": "Dual stereo speakers",
   "Main camera": "50 MP f/1.8 AF OIS + 8 MP wide f/2.2 + 32 MP telephoto f/2.0 AF",
   "OS": "ColorOS 14.0",
   "Protection": "AGC DT-Star2 cover glass",
   "Resolution": "FHD+ 2412 x 1080, 120 Hz, 3D flexible OLED",
   "SIM": "nano-SIM/nano-USIM",
   "Selfie camera": "32 MP f/2.4",
   "Video": "Rear 4K@30fps, 1080p@60/30fps, 720p@60/30fps",
   "Weight": "About 182 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oppo-reno12",
  "category": "mobile",
  "name": "Oppo Reno12",
  "brand": "Oppo",
  "price": 32999,
  "specs": {
   "Year": "2024",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Dimensity 7300",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50+8+2 MP",
   "Battery": "5000 mAh",
   "Bluetooth": "5.4",
   "CPU": "MediaTek Dimensity 7300-Energy, 8 cores",
   "Card slot": "SD 3.0 phone storage card",
   "Charging": "SUPERVOOC 2.0 / SUPERVOOC / VOOC 3.0 / PD2.0 protocols",
   "Colors": "Sunset Peach, Matte Brown, Astro Silver",
   "Dimensions": "About 161.4 x 74.1 x 7.6 mm",
   "GPU": "Arm Mali-G615",
   "Main camera": "50 MP f/1.8 AF OIS + 8 MP ultra-wide f/2.2 + 2 MP macro f/2.4",
   "NFC": "Not supported",
   "OS": "ColorOS 14.1",
   "Positioning": "BeiDou, GPS, GLONASS, Galileo, QZSS",
   "Protection": "Corning Gorilla Glass 7i",
   "Resolution": "FHD+ 2412 x 1080, 120 Hz, 3D flexible AMOLED",
   "SIM": "Dual SIM, nano-SIM",
   "Selfie camera": "32 MP f/2.0 AF",
   "Selfie video": "4K/1080p/720p@30fps",
   "Sensors": "Geomagnetic, in-display proximity/optical, acceleration, gravity, gyroscope, infrared remote, fingerprint, facial recognition",
   "Technology": "GSM, WCDMA, LTE FDD/TDD, 5G NR",
   "USB": "Type-C, OTG (earphone jack Type-C)",
   "Video": "Rear 4K@30fps, 1080p@60/30fps, 720p@30fps, EIS/OIS",
   "WLAN": "Wi-Fi 6/5, 802.11a/b/g/n, 2.4/5 GHz, 2x2 MIMO",
   "Weight": "About 177 g"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "oppo-reno12-pro",
  "category": "mobile",
  "name": "Oppo Reno12 Pro",
  "brand": "Oppo",
  "price": 36999,
  "specs": {
   "Year": "2024",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Dimensity 7300",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50+50+8 MP",
   "Battery": "5000 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "oppo-reno13",
  "category": "mobile",
  "name": "Oppo Reno13",
  "brand": "Oppo",
  "price": 37999,
  "specs": {
   "Year": "2025",
   "Display": "6.59\" AMOLED 120Hz",
   "Processor": "Dimensity 8350",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "5600 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "poco-f1",
  "category": "mobile",
  "name": "Poco F1",
  "brand": "Poco",
  "price": 20999,
  "specs": {
   "Year": "2018",
   "Display": "6.18\" LCD",
   "Processor": "Snapdragon 845",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "12+5 MP",
   "Battery": "4000 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "poco-m2",
  "category": "mobile",
  "name": "Poco M2",
  "brand": "Poco",
  "price": 10999,
  "specs": {
   "Year": "2020",
   "Display": "6.53\" LCD",
   "Processor": "Helio G80",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "13+8+5+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "poco-x2",
  "category": "mobile",
  "name": "Poco X2",
  "brand": "Poco",
  "price": 15999,
  "specs": {
   "Year": "2020",
   "Display": "6.67\" LCD 120Hz",
   "Processor": "Snapdragon 730G",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "64+8+2+2 MP",
   "Battery": "4500 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "poco-x3",
  "category": "mobile",
  "name": "Poco X3",
  "brand": "Poco",
  "price": 16999,
  "specs": {
   "Year": "2020",
   "Display": "6.67\" LCD 120Hz",
   "Processor": "Snapdragon 732G",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "64+13+2+2 MP",
   "Battery": "6000 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "poco-f3",
  "category": "mobile",
  "name": "Poco F3",
  "brand": "Poco",
  "price": 27999,
  "specs": {
   "Year": "2021",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Snapdragon 870",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48+8+5 MP",
   "Battery": "4520 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "poco-m3",
  "category": "mobile",
  "name": "Poco M3",
  "brand": "Poco",
  "price": 10999,
  "specs": {
   "Year": "2021",
   "Display": "6.53\" LCD",
   "Processor": "Snapdragon 662",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "48+2+2 MP",
   "Battery": "6000 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "poco-f4",
  "category": "mobile",
  "name": "Poco F4",
  "brand": "Poco",
  "price": 27999,
  "specs": {
   "Year": "2022",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Snapdragon 870",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64+8+2 MP",
   "Battery": "4500 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "poco-m4-pro",
  "category": "mobile",
  "name": "Poco M4 Pro",
  "brand": "Poco",
  "price": 14999,
  "specs": {
   "Year": "2022",
   "Display": "6.43\" AMOLED 90Hz",
   "Processor": "Helio G96",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "64+8+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "poco-x4-pro",
  "category": "mobile",
  "name": "Poco X4 Pro",
  "brand": "Poco",
  "price": 18999,
  "specs": {
   "Year": "2022",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Snapdragon 695",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "64+8+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "poco-f5",
  "category": "mobile",
  "name": "Poco F5",
  "brand": "Poco",
  "price": 29999,
  "specs": {
   "Year": "2023",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Snapdragon 7+ Gen 2",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "64+8+2 MP",
   "Battery": "5000 mAh",
   "Announced": "9 May 2023 (first release)",
   "Build": "Gorilla Glass 5 front, polycarbonate back and frame",
   "CPU": "Snapdragon 7+ Gen 2, octa-core (1x2.91 GHz Cortex-X2 + 3x2.49 GHz A710 + 4x1.8 GHz A510)",
   "Card slot": "No",
   "Charging": "67W wired",
   "Dimensions": "161.1 x 75 x 7.9 mm",
   "GPU": "Adreno 725",
   "Main camera": "64 MP f/1.79 OIS + 8 MP ultrawide + 2 MP macro",
   "OS": "Android 13, MIUI 14 for POCO (original)",
   "Protection": "Corning Gorilla Glass 5",
   "Resolution": "1080 x 2400 pixels",
   "SIM": "Dual nano-SIM",
   "Selfie camera": "16 MP f/2.45",
   "Selfie video": "1080p@30/60fps",
   "Technology": "GSM / CDMA / HSPA / EVDO / LTE / 5G",
   "Video": "4K@30fps, 1080p@30/60fps",
   "Water resistance": "IP53",
   "Weight": "181 g"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "poco-x5-pro",
  "category": "mobile",
  "name": "Poco X5 Pro",
  "brand": "Poco",
  "price": 22999,
  "specs": {
   "Year": "2023",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Snapdragon 778G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "108+8+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "poco-f6",
  "category": "mobile",
  "name": "Poco F6",
  "brand": "Poco",
  "price": 29999,
  "specs": {
   "Year": "2024",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Snapdragon 8s Gen 3",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50+8 MP",
   "Battery": "5000 mAh",
   "Announced": "23 May 2024",
   "Bluetooth": "5.4",
   "CPU": "Snapdragon 8s Gen 3, octa-core up to 3.0 GHz",
   "Charging": "90W turbo wired",
   "Dimensions": "160.5 x 74.4 x 7.8 mm",
   "Main camera": "50 MP Sony IMX882 f/1.59 OIS + 8 MP ultrawide",
   "OS": "Xiaomi HyperOS (original)",
   "Protection": "Corning Gorilla Glass Victus",
   "Resolution": "2712 x 1220 pixels",
   "SIM": "Dual SIM, dual standby",
   "Selfie camera": "20 MP",
   "Technology": "2G GSM / 3G WCDMA / 4G LTE / 5G",
   "WLAN": "Wi-Fi 802.11 a/b/g/n/ac/ax",
   "Weight": "179 g"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "poco-m6-pro",
  "category": "mobile",
  "name": "Poco M6 Pro",
  "brand": "Poco",
  "price": 11999,
  "specs": {
   "Year": "2024",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Helio G99 Ultra",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64+8+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "poco-x6-pro",
  "category": "mobile",
  "name": "Poco X6 Pro",
  "brand": "Poco",
  "price": 26999,
  "specs": {
   "Year": "2024",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Dimensity 8300 Ultra",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "64+8+2 MP",
   "Battery": "5000 mAh",
   "Bluetooth": "5.4",
   "CPU": "Dimensity 8300-Ultra, octa-core up to 3.35 GHz",
   "Charging": "67W wired",
   "Dimensions": "160.45 x 74.34 x 8.25 mm (vegan leather 8.35 mm)",
   "GPU": "Mali-G615",
   "Loudspeaker": "Dual speakers, Dolby Atmos",
   "Main camera": "64 MP f/1.7 + 8 MP ultrawide + 2 MP macro",
   "OS": "Xiaomi HyperOS (original)",
   "Protection": "Corning Gorilla Glass 5",
   "Resolution": "2712 x 1220 pixels",
   "SIM": "Dual SIM, dual standby",
   "Selfie camera": "16 MP f/2.4",
   "Selfie video": "1080p@30/60fps",
   "Technology": "2G / 3G / 4G / 5G",
   "Video": "4K@24/30fps, 1080p@30/60fps",
   "WLAN": "Wi-Fi 802.11 a/b/g/n/ac/ax",
   "Water resistance": "IP54",
   "Weight": "186 g (vegan leather 190 g)"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "poco-f7",
  "category": "mobile",
  "name": "Poco F7",
  "brand": "Poco",
  "price": 31999,
  "specs": {
   "Year": "2025",
   "Display": "6.83\" AMOLED 120Hz",
   "Processor": "Snapdragon 8s Gen 4",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50+8 MP",
   "Battery": "7550 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "poco-x7-pro",
  "category": "mobile",
  "name": "Poco X7 Pro",
  "brand": "Poco",
  "price": 27999,
  "specs": {
   "Year": "2025",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Dimensity 8400 Ultra",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50+8 MP",
   "Battery": "6550 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "realme-1",
  "category": "mobile",
  "name": "Realme 1",
  "brand": "Realme",
  "price": 8990,
  "specs": {
   "Year": "2018",
   "Display": "6\" LCD",
   "Processor": "Helio P60",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3410 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "realme-2",
  "category": "mobile",
  "name": "Realme 2",
  "brand": "Realme",
  "price": 8990,
  "specs": {
   "Year": "2018",
   "Display": "6.2\" LCD",
   "Processor": "Snapdragon 450",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13+2 MP",
   "Battery": "4230 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "realme-2-pro",
  "category": "mobile",
  "name": "Realme 2 Pro",
  "brand": "Realme",
  "price": 13990,
  "specs": {
   "Year": "2018",
   "Display": "6.3\" LCD",
   "Processor": "Snapdragon 660",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "16+2 MP",
   "Battery": "3500 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "realme-3",
  "category": "mobile",
  "name": "Realme 3",
  "brand": "Realme",
  "price": 8999,
  "specs": {
   "Year": "2019",
   "Display": "6.22\" LCD",
   "Processor": "Helio P70",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13+2 MP",
   "Battery": "4230 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "realme-3-pro",
  "category": "mobile",
  "name": "Realme 3 Pro",
  "brand": "Realme",
  "price": 13999,
  "specs": {
   "Year": "2019",
   "Display": "6.3\" LCD",
   "Processor": "Snapdragon 710",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "16+5 MP",
   "Battery": "4045 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "realme-5",
  "category": "mobile",
  "name": "Realme 5",
  "brand": "Realme",
  "price": 9999,
  "specs": {
   "Year": "2019",
   "Display": "6.5\" LCD",
   "Processor": "Snapdragon 665",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "12+8+2+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "realme-5-pro",
  "category": "mobile",
  "name": "Realme 5 Pro",
  "brand": "Realme",
  "price": 13999,
  "specs": {
   "Year": "2019",
   "Display": "6.3\" LCD",
   "Processor": "Snapdragon 712",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48+8+2+2 MP",
   "Battery": "4035 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "realme-x2-pro",
  "category": "mobile",
  "name": "Realme X2 Pro",
  "brand": "Realme",
  "price": 29999,
  "specs": {
   "Year": "2019",
   "Display": "6.5\" AMOLED 90Hz",
   "Processor": "Snapdragon 855+",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64+13+8+2 MP",
   "Battery": "4000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "realme-xt",
  "category": "mobile",
  "name": "Realme XT",
  "brand": "Realme",
  "price": 15999,
  "specs": {
   "Year": "2019",
   "Display": "6.4\" AMOLED",
   "Processor": "Snapdragon 712",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "64+8+2+2 MP",
   "Battery": "4000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "realme-6",
  "category": "mobile",
  "name": "Realme 6",
  "brand": "Realme",
  "price": 12999,
  "specs": {
   "Year": "2020",
   "Display": "6.5\" LCD 90Hz",
   "Processor": "Helio G90T",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "64+8+2+2 MP",
   "Battery": "4300 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "realme-6-pro",
  "category": "mobile",
  "name": "Realme 6 Pro",
  "brand": "Realme",
  "price": 16999,
  "specs": {
   "Year": "2020",
   "Display": "6.6\" LCD 90Hz",
   "Processor": "Snapdragon 720G",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "64+12+8+2 MP",
   "Battery": "4300 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "realme-7",
  "category": "mobile",
  "name": "Realme 7",
  "brand": "Realme",
  "price": 14999,
  "specs": {
   "Year": "2020",
   "Display": "6.5\" LCD 90Hz",
   "Processor": "Helio G95",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "64+8+2+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "realme-7-pro",
  "category": "mobile",
  "name": "Realme 7 Pro",
  "brand": "Realme",
  "price": 19999,
  "specs": {
   "Year": "2020",
   "Display": "6.4\" AMOLED",
   "Processor": "Snapdragon 720G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64+8+2+2 MP",
   "Battery": "4500 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "realme-narzo-20",
  "category": "mobile",
  "name": "Realme Narzo 20",
  "brand": "Realme",
  "price": 10499,
  "specs": {
   "Year": "2020",
   "Display": "6.5\" LCD",
   "Processor": "Helio G85",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48+8+2 MP",
   "Battery": "6000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "realme-8",
  "category": "mobile",
  "name": "Realme 8",
  "brand": "Realme",
  "price": 14999,
  "specs": {
   "Year": "2021",
   "Display": "6.4\" AMOLED",
   "Processor": "Helio G95",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "64+8+2+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "realme-8-pro",
  "category": "mobile",
  "name": "Realme 8 Pro",
  "brand": "Realme",
  "price": 17999,
  "specs": {
   "Year": "2021",
   "Display": "6.4\" AMOLED",
   "Processor": "Snapdragon 720G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "108+8+2+2 MP",
   "Battery": "4500 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "realme-gt",
  "category": "mobile",
  "name": "Realme GT",
  "brand": "Realme",
  "price": 37999,
  "specs": {
   "Year": "2021",
   "Display": "6.43\" AMOLED 120Hz",
   "Processor": "Snapdragon 888",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64+8+2 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "realme-narzo-30",
  "category": "mobile",
  "name": "Realme Narzo 30",
  "brand": "Realme",
  "price": 12499,
  "specs": {
   "Year": "2021",
   "Display": "6.5\" LCD 90Hz",
   "Processor": "Helio G95",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48+2+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "realme-9",
  "category": "mobile",
  "name": "Realme 9",
  "brand": "Realme",
  "price": 17500,
  "specs": {
   "Year": "2022",
   "Display": "6.4\" AMOLED 90Hz",
   "Processor": "Snapdragon 680",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "108+8+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "realme-9-pro-plus",
  "category": "mobile",
  "name": "Realme 9 Pro+",
  "brand": "Realme",
  "price": 24999,
  "specs": {
   "Year": "2022",
   "Display": "6.4\" AMOLED 90Hz",
   "Processor": "Dimensity 920",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "4500 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "realme-gt2-pro",
  "category": "mobile",
  "name": "Realme GT 2 Pro",
  "brand": "Realme",
  "price": 49999,
  "specs": {
   "Year": "2022",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+50+3 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "realme-narzo-50",
  "category": "mobile",
  "name": "Realme Narzo 50",
  "brand": "Realme",
  "price": 12999,
  "specs": {
   "Year": "2022",
   "Display": "6.6\" LCD 120Hz",
   "Processor": "Helio G96",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50+2+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "realme-10",
  "category": "mobile",
  "name": "Realme 10",
  "brand": "Realme",
  "price": 13999,
  "specs": {
   "Year": "2023",
   "Display": "6.4\" AMOLED 90Hz",
   "Processor": "Helio G99",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "realme-10-pro-plus",
  "category": "mobile",
  "name": "Realme 10 Pro+",
  "brand": "Realme",
  "price": 24999,
  "specs": {
   "Year": "2023",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Dimensity 1080",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "108+8+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "realme-11",
  "category": "mobile",
  "name": "Realme 11",
  "brand": "Realme",
  "price": 18999,
  "specs": {
   "Year": "2023",
   "Display": "6.72\" LCD 120Hz",
   "Processor": "Dimensity 6100+",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "108+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "realme-11-pro",
  "category": "mobile",
  "name": "Realme 11 Pro",
  "brand": "Realme",
  "price": 23999,
  "specs": {
   "Year": "2023",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Dimensity 7050",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "100+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "realme-11-pro-plus",
  "category": "mobile",
  "name": "Realme 11 Pro+",
  "brand": "Realme",
  "price": 27999,
  "specs": {
   "Year": "2023",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Dimensity 7050",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "200+8+2 MP",
   "Battery": "5000 mAh",
   "Bluetooth": "5.2",
   "CPU": "Dimensity 7050, octa-core up to 2.6 GHz",
   "Charging": "100W SUPERVOOC wired",
   "Colors": "Sunrise Beige, Oasis Green, Astral Black",
   "Dimensions": "161.6 x 73.9 x 8.7 mm (Astral Black 8.2 mm)",
   "GPU": "Mali-G68",
   "Loudspeaker": "Dual stereo speakers, Dolby Atmos",
   "Main camera": "200 MP f/1.69 OIS + 8 MP ultrawide f/2.2 + 2 MP macro f/2.4",
   "OS": "Android 13, realme UI 4.0 (original)",
   "Protection": "0.65 mm double-reinforced glass",
   "Resolution": "2412 x 1080 pixels",
   "SIM": "2 nano-SIM",
   "Selfie camera": "32 MP f/2.45",
   "Selfie video": "1080p@30fps",
   "Technology": "GSM / WCDMA / LTE / 5G",
   "Video": "4K@30fps, 1080p@30/60fps",
   "WLAN": "Wi-Fi 6, 802.11 a/b/g/n/ac/ax",
   "Weight": "189 g (Astral Black 183 g)"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "realme-gt3",
  "category": "mobile",
  "name": "Realme GT 3",
  "brand": "Realme",
  "price": 42999,
  "specs": {
   "Year": "2023",
   "Display": "6.74\" AMOLED 144Hz",
   "Processor": "Snapdragon 8+ Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "4600 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "realme-12",
  "category": "mobile",
  "name": "Realme 12",
  "brand": "Realme",
  "price": 16999,
  "specs": {
   "Year": "2024",
   "Display": "6.72\" LCD 120Hz",
   "Processor": "Dimensity 6100+",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "108+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "realme-12-pro",
  "category": "mobile",
  "name": "Realme 12 Pro",
  "brand": "Realme",
  "price": 25999,
  "specs": {
   "Year": "2024",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Snapdragon 6 Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+32+8 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "realme-12-pro-plus",
  "category": "mobile",
  "name": "Realme 12 Pro+",
  "brand": "Realme",
  "price": 29999,
  "specs": {
   "Year": "2024",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Snapdragon 7s Gen 2",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+64+8 MP",
   "Battery": "5000 mAh",
   "Bluetooth": "5.2",
   "CPU": "Snapdragon 7s Gen 2, octa-core up to 2.4 GHz",
   "Charging": "67W SUPERVOOC wired",
   "Dimensions": "161.47 x 74.02 x 8.75 mm",
   "GPU": "Adreno 710",
   "Loudspeaker": "Dual stereo speakers, Dolby Atmos",
   "Main camera": "50 MP Sony IMX890 f/1.8 OIS + 64 MP periscope f/2.8 OIS 3x + 8 MP ultrawide f/2.2",
   "OS": "Android 14, realme UI 5.0 (original)",
   "Positioning": "GPS, GLONASS, BeiDou, Galileo, QZSS",
   "Protection": "0.55 mm double-reinforced glass",
   "Resolution": "2412 x 1080 pixels",
   "SIM": "2 nano-SIM",
   "Selfie camera": "32 MP f/2.4",
   "Selfie video": "1080p@30fps",
   "Technology": "GSM / WCDMA / LTE / 5G",
   "Video": "4K@30fps, 1080p@30/60fps",
   "WLAN": "Wi-Fi 6",
   "Weight": "196 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "realme-13",
  "category": "mobile",
  "name": "Realme 13",
  "brand": "Realme",
  "price": 17999,
  "specs": {
   "Year": "2024",
   "Display": "6.72\" LCD 120Hz",
   "Processor": "Dimensity 6300",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "realme-13-pro",
  "category": "mobile",
  "name": "Realme 13 Pro",
  "brand": "Realme",
  "price": 26999,
  "specs": {
   "Year": "2024",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Snapdragon 7s Gen 2",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "5200 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "realme-13-pro-plus",
  "category": "mobile",
  "name": "Realme 13 Pro+",
  "brand": "Realme",
  "price": 32999,
  "specs": {
   "Year": "2024",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Snapdragon 7s Gen 2",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50+50+8 MP",
   "Battery": "5200 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "realme-gt6",
  "category": "mobile",
  "name": "Realme GT 6",
  "brand": "Realme",
  "price": 40999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\" AMOLED 120Hz",
   "Processor": "Snapdragon 8s Gen 3",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50+50+8 MP",
   "Battery": "5500 mAh",
   "Bluetooth": "5.4",
   "CPU": "Snapdragon 8s Gen 3, Kryo up to 3.0 GHz",
   "Charging": "120W SUPERVOOC wired",
   "Colors": "Fluid Silver, Razor Green",
   "Dimensions": "162 x 75.1 x 8.65 mm",
   "Loudspeaker": "Dual speakers",
   "Main camera": "50 MP Sony LYT-808 f/1.69 OIS + 8 MP ultrawide f/2.2 + 50 MP telephoto f/2.0",
   "NFC": "Yes",
   "OS": "Android 14, realme UI 5.0 (original)",
   "Protection": "Corning Gorilla Glass Victus 2",
   "Resolution": "2780 x 1264 pixels",
   "SIM": "2 nano-SIM",
   "Selfie camera": "32 MP f/2.45",
   "Selfie video": "Up to 4K@30fps",
   "Technology": "GSM / WCDMA / LTE / 5G",
   "Video": "4K@30/60fps, 1080p@30/60fps",
   "WLAN": "Wi-Fi 6, 802.11 a/b/g/n/ac/ax",
   "Weight": "199 g"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "realme-narzo-70",
  "category": "mobile",
  "name": "Realme Narzo 70",
  "brand": "Realme",
  "price": 15999,
  "specs": {
   "Year": "2024",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Dimensity 7050",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "50+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "realme-14-pro",
  "category": "mobile",
  "name": "Realme 14 Pro",
  "brand": "Realme",
  "price": 24999,
  "specs": {
   "Year": "2025",
   "Display": "6.77\" AMOLED 120Hz",
   "Processor": "Dimensity 7300",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+2 MP",
   "Battery": "6000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "redmi-2",
  "category": "mobile",
  "name": "Redmi 2",
  "brand": "Redmi",
  "price": 6999,
  "specs": {
   "Year": "2015",
   "Display": "4.7\" LCD",
   "Processor": "Snapdragon 410",
   "RAM": "1 GB",
   "Storage": "8 GB",
   "Camera": "8 MP",
   "Battery": "2200 mAh"
  },
  "ram": 1,
  "storage": 8
 },
 {
  "id": "redmi-3s",
  "category": "mobile",
  "name": "Redmi 3S",
  "brand": "Redmi",
  "price": 8999,
  "specs": {
   "Year": "2016",
   "Display": "5\" LCD",
   "Processor": "Snapdragon 430",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "4100 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "redmi-note-3",
  "category": "mobile",
  "name": "Redmi Note 3",
  "brand": "Redmi",
  "price": 9999,
  "specs": {
   "Year": "2016",
   "Display": "5.5\" LCD",
   "Processor": "Snapdragon 650",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "16 MP",
   "Battery": "4050 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "redmi-4",
  "category": "mobile",
  "name": "Redmi 4",
  "brand": "Redmi",
  "price": 6999,
  "specs": {
   "Year": "2017",
   "Display": "5\" LCD",
   "Processor": "Snapdragon 435",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "4100 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "redmi-4a",
  "category": "mobile",
  "name": "Redmi 4A",
  "brand": "Redmi",
  "price": 5999,
  "specs": {
   "Year": "2017",
   "Display": "5\" LCD",
   "Processor": "Snapdragon 425",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "3120 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "redmi-5a",
  "category": "mobile",
  "name": "Redmi 5A",
  "brand": "Redmi",
  "price": 5999,
  "specs": {
   "Year": "2017",
   "Display": "5\" LCD",
   "Processor": "Snapdragon 425",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "redmi-note-4",
  "category": "mobile",
  "name": "Redmi Note 4",
  "brand": "Redmi",
  "price": 9999,
  "specs": {
   "Year": "2017",
   "Display": "5.5\" LCD",
   "Processor": "Snapdragon 625",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "4100 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "redmi-5",
  "category": "mobile",
  "name": "Redmi 5",
  "brand": "Redmi",
  "price": 7999,
  "specs": {
   "Year": "2018",
   "Display": "5.7\" LCD",
   "Processor": "Snapdragon 450",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "12 MP",
   "Battery": "3300 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "redmi-6",
  "category": "mobile",
  "name": "Redmi 6",
  "brand": "Redmi",
  "price": 7999,
  "specs": {
   "Year": "2018",
   "Display": "5.45\" LCD",
   "Processor": "Helio P22",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "12+5 MP",
   "Battery": "3000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "redmi-6a",
  "category": "mobile",
  "name": "Redmi 6A",
  "brand": "Redmi",
  "price": 5999,
  "specs": {
   "Year": "2018",
   "Display": "5.45\" LCD",
   "Processor": "Helio A22",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "redmi-note-5",
  "category": "mobile",
  "name": "Redmi Note 5",
  "brand": "Redmi",
  "price": 9999,
  "specs": {
   "Year": "2018",
   "Display": "5.99\" LCD",
   "Processor": "Snapdragon 625",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "12 MP",
   "Battery": "4000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "redmi-note-5-pro",
  "category": "mobile",
  "name": "Redmi Note 5 Pro",
  "brand": "Redmi",
  "price": 13999,
  "specs": {
   "Year": "2018",
   "Display": "5.99\" LCD",
   "Processor": "Snapdragon 636",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12+5 MP",
   "Battery": "4000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "redmi-note-6-pro",
  "category": "mobile",
  "name": "Redmi Note 6 Pro",
  "brand": "Redmi",
  "price": 13999,
  "specs": {
   "Year": "2018",
   "Display": "6.26\" LCD",
   "Processor": "Snapdragon 636",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12+5 MP",
   "Battery": "4000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "redmi-7",
  "category": "mobile",
  "name": "Redmi 7",
  "brand": "Redmi",
  "price": 7999,
  "specs": {
   "Year": "2019",
   "Display": "6.26\" LCD",
   "Processor": "Snapdragon 632",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "12+2 MP",
   "Battery": "4000 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "redmi-8",
  "category": "mobile",
  "name": "Redmi 8",
  "brand": "Redmi",
  "price": 7999,
  "specs": {
   "Year": "2019",
   "Display": "6.22\" LCD",
   "Processor": "Snapdragon 439",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "12+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "redmi-note-7",
  "category": "mobile",
  "name": "Redmi Note 7",
  "brand": "Redmi",
  "price": 9999,
  "specs": {
   "Year": "2019",
   "Display": "6.3\" LCD",
   "Processor": "Snapdragon 660",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "12+2 MP",
   "Battery": "4000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "redmi-note-7-pro",
  "category": "mobile",
  "name": "Redmi Note 7 Pro",
  "brand": "Redmi",
  "price": 13999,
  "specs": {
   "Year": "2019",
   "Display": "6.3\" LCD",
   "Processor": "Snapdragon 675",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48+5 MP",
   "Battery": "4000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "redmi-note-8",
  "category": "mobile",
  "name": "Redmi Note 8",
  "brand": "Redmi",
  "price": 9999,
  "specs": {
   "Year": "2019",
   "Display": "6.3\" LCD",
   "Processor": "Snapdragon 665",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48+8+2+2 MP",
   "Battery": "4000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "redmi-note-8-pro",
  "category": "mobile",
  "name": "Redmi Note 8 Pro",
  "brand": "Redmi",
  "price": 14999,
  "specs": {
   "Year": "2019",
   "Display": "6.53\" LCD",
   "Processor": "Helio G90T",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "64+8+2+2 MP",
   "Battery": "4500 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "redmi-9",
  "category": "mobile",
  "name": "Redmi 9",
  "brand": "Redmi",
  "price": 8999,
  "specs": {
   "Year": "2020",
   "Display": "6.53\" LCD",
   "Processor": "Helio G35",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13+8+5+2 MP",
   "Battery": "5020 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "redmi-9a",
  "category": "mobile",
  "name": "Redmi 9A",
  "brand": "Redmi",
  "price": 6999,
  "specs": {
   "Year": "2020",
   "Display": "6.53\" LCD",
   "Processor": "Helio G25",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "redmi-note-9",
  "category": "mobile",
  "name": "Redmi Note 9",
  "brand": "Redmi",
  "price": 11999,
  "specs": {
   "Year": "2020",
   "Display": "6.53\" LCD",
   "Processor": "Helio G85",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48+8+2+2 MP",
   "Battery": "5020 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "redmi-note-9-pro",
  "category": "mobile",
  "name": "Redmi Note 9 Pro",
  "brand": "Redmi",
  "price": 13999,
  "specs": {
   "Year": "2020",
   "Display": "6.67\" LCD",
   "Processor": "Snapdragon 720G",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48+8+5+2 MP",
   "Battery": "5020 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "redmi-note-9-pro-max",
  "category": "mobile",
  "name": "Redmi Note 9 Pro Max",
  "brand": "Redmi",
  "price": 16999,
  "specs": {
   "Year": "2020",
   "Display": "6.67\" LCD",
   "Processor": "Snapdragon 720G",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "64+8+5+2 MP",
   "Battery": "5020 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "redmi-note-10",
  "category": "mobile",
  "name": "Redmi Note 10",
  "brand": "Redmi",
  "price": 12999,
  "specs": {
   "Year": "2021",
   "Display": "6.43\" AMOLED",
   "Processor": "Snapdragon 678",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48+8+2+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "redmi-note-10-pro",
  "category": "mobile",
  "name": "Redmi Note 10 Pro",
  "brand": "Redmi",
  "price": 15999,
  "specs": {
   "Year": "2021",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Snapdragon 732G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64+8+5+2 MP",
   "Battery": "5020 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "redmi-note-10-pro-max",
  "category": "mobile",
  "name": "Redmi Note 10 Pro Max",
  "brand": "Redmi",
  "price": 18999,
  "specs": {
   "Year": "2021",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Snapdragon 732G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "108+8+5+2 MP",
   "Battery": "5020 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "redmi-10",
  "category": "mobile",
  "name": "Redmi 10",
  "brand": "Redmi",
  "price": 10999,
  "specs": {
   "Year": "2022",
   "Display": "6.7\" LCD 90Hz",
   "Processor": "Snapdragon 680",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50+8+2+2 MP",
   "Battery": "6000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "redmi-10a",
  "category": "mobile",
  "name": "Redmi 10A",
  "brand": "Redmi",
  "price": 8499,
  "specs": {
   "Year": "2022",
   "Display": "6.53\" LCD",
   "Processor": "Helio G25",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "redmi-a1",
  "category": "mobile",
  "name": "Redmi A1",
  "brand": "Redmi",
  "price": 6499,
  "specs": {
   "Year": "2022",
   "Display": "6.52\" LCD",
   "Processor": "Helio A22",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "8 MP",
   "Battery": "5000 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "redmi-note-11",
  "category": "mobile",
  "name": "Redmi Note 11",
  "brand": "Redmi",
  "price": 13499,
  "specs": {
   "Year": "2022",
   "Display": "6.43\" AMOLED 90Hz",
   "Processor": "Snapdragon 680",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50+8+2+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "redmi-note-11-pro",
  "category": "mobile",
  "name": "Redmi Note 11 Pro",
  "brand": "Redmi",
  "price": 17999,
  "specs": {
   "Year": "2022",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Helio G96",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "108+8+2+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "redmi-note-11-pro-plus",
  "category": "mobile",
  "name": "Redmi Note 11 Pro+ 5G",
  "brand": "Redmi",
  "price": 20999,
  "specs": {
   "Year": "2022",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Snapdragon 695",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "108+8+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "redmi-12",
  "category": "mobile",
  "name": "Redmi 12",
  "brand": "Redmi",
  "price": 10999,
  "specs": {
   "Year": "2023",
   "Display": "6.79\" LCD 90Hz",
   "Processor": "Helio G88",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "redmi-13c",
  "category": "mobile",
  "name": "Redmi 13C",
  "brand": "Redmi",
  "price": 9999,
  "specs": {
   "Year": "2023",
   "Display": "6.74\" LCD 90Hz",
   "Processor": "Helio G85",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "redmi-a2",
  "category": "mobile",
  "name": "Redmi A2",
  "brand": "Redmi",
  "price": 5999,
  "specs": {
   "Year": "2023",
   "Display": "6.52\" LCD",
   "Processor": "Helio G36",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "8 MP",
   "Battery": "5000 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "redmi-note-12",
  "category": "mobile",
  "name": "Redmi Note 12",
  "brand": "Redmi",
  "price": 17999,
  "specs": {
   "Year": "2023",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Snapdragon 4 Gen 1",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "48+8+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "redmi-note-12-pro",
  "category": "mobile",
  "name": "Redmi Note 12 Pro",
  "brand": "Redmi",
  "price": 24999,
  "specs": {
   "Year": "2023",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Dimensity 1080",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "5000 mAh",
   "Announced": "27 October 2022 (India: 5 January 2023)",
   "Build": "Gorilla Glass 5 front, glass back, polycarbonate frame",
   "CPU": "Dimensity 1080, octa-core (2x2.6 GHz Cortex-A78 + 6x2.0 GHz A55)",
   "Card slot": "No",
   "Charging": "67W wired",
   "Dimensions": "162.9 x 76 x 7.9 mm",
   "GPU": "Mali-G68 MC4",
   "Main camera": "50 MP f/1.9 OIS + 8 MP ultrawide + 2 MP macro",
   "OS": "Android 12, MIUI 13 (original)",
   "Protection": "Corning Gorilla Glass 5",
   "Resolution": "1080 x 2400 pixels",
   "SIM": "Dual nano-SIM",
   "Selfie camera": "16 MP f/2.45",
   "Selfie video": "1080p@30/60fps",
   "Technology": "GSM / CDMA / HSPA / EVDO / LTE / 5G (India Pro 5G)",
   "Video": "4K@30fps, 1080p@30/60/120fps",
   "Water resistance": "IP53",
   "Weight": "187 g"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "redmi-note-12-pro-plus",
  "category": "mobile",
  "name": "Redmi Note 12 Pro+",
  "brand": "Redmi",
  "price": 29999,
  "specs": {
   "Year": "2023",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Dimensity 1080",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "200+8+2 MP",
   "Battery": "4980 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "redmi-13",
  "category": "mobile",
  "name": "Redmi 13",
  "brand": "Redmi",
  "price": 13999,
  "specs": {
   "Year": "2024",
   "Display": "6.79\" LCD 90Hz",
   "Processor": "Helio G91 Ultra",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "108+2 MP",
   "Battery": "5030 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "redmi-14c",
  "category": "mobile",
  "name": "Redmi 14C",
  "brand": "Redmi",
  "price": 9999,
  "specs": {
   "Year": "2024",
   "Display": "6.88\" LCD 120Hz",
   "Processor": "Helio G81 Ultra",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "5160 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "redmi-note-13",
  "category": "mobile",
  "name": "Redmi Note 13",
  "brand": "Redmi",
  "price": 16999,
  "specs": {
   "Year": "2024",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Dimensity 6080",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "108+8+2 MP",
   "Battery": "5000 mAh",
   "Announced": "4 January 2024 (global first release)",
   "Build": "Gorilla Glass 5 front, plastic back and frame",
   "CPU": "Dimensity 6080, octa-core (2x2.4 GHz Cortex-A76 + 6x2.0 GHz A55)",
   "Card slot": "microSDXC, shared SIM slot (global)",
   "Charging": "33W wired",
   "Colors": "Stealth Black, Arctic White, Prism Gold, Chromatic Purple (India)",
   "Dimensions": "161.1 x 75.0 x 7.6 mm",
   "GPU": "Mali-G57 MC2",
   "Main camera": "108 MP f/1.75 + 8 MP ultrawide + 2 MP depth",
   "OS": "Android 13, MIUI 14 (original)",
   "Protection": "Corning Gorilla Glass 5",
   "SIM": "Dual nano-SIM",
   "Selfie camera": "16 MP f/2.4",
   "Selfie video": "1080p@30fps",
   "Technology": "GSM / CDMA / HSPA / EVDO / LTE / 5G (India 5G model)",
   "Video": "1080p@30fps",
   "Water resistance": "IP54",
   "Weight": "174.5 g"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "redmi-note-13-pro",
  "category": "mobile",
  "name": "Redmi Note 13 Pro",
  "brand": "Redmi",
  "price": 25999,
  "specs": {
   "Year": "2024",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Snapdragon 7s Gen 2",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "200+8+2 MP",
   "Battery": "5100 mAh",
   "Announced": "21 September 2023 (first release)",
   "Build": "Gorilla Glass Victus front, glass back, plastic frame",
   "CPU": "Snapdragon 7s Gen 2, octa-core (4x2.4 GHz Cortex-A78 + 4x1.95 GHz A55)",
   "Card slot": "No",
   "Charging": "67W wired",
   "Colors": "Midnight Black, Arctic White, Coral Purple, Scarlet Red (India)",
   "Dimensions": "161.2 x 74.2 x 8.0 mm",
   "GPU": "Adreno 710",
   "Main camera": "200 MP f/1.65 OIS + 8 MP ultrawide + 2 MP macro",
   "OS": "Android 13, MIUI 14 (original)",
   "Protection": "Corning Gorilla Glass Victus",
   "SIM": "Nano-SIM + eSIM / dual nano-SIM",
   "Selfie camera": "16 MP f/2.4",
   "Selfie video": "1080p@30/60fps",
   "Technology": "GSM / CDMA / HSPA / EVDO / LTE / 5G (India Pro 5G)",
   "Video": "4K@30fps, 1080p@30/60/120fps",
   "Water resistance": "IP54",
   "Weight": "187 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "redmi-note-13-pro-plus",
  "category": "mobile",
  "name": "Redmi Note 13 Pro+",
  "brand": "Redmi",
  "price": 31999,
  "specs": {
   "Year": "2024",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Dimensity 7200 Ultra",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "200+8+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "redmi-note-14",
  "category": "mobile",
  "name": "Redmi Note 14",
  "brand": "Redmi",
  "price": 17999,
  "specs": {
   "Year": "2024",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Dimensity 7025 Ultra",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "5110 mAh",
   "Build": "Plastic back, Gorilla Glass front",
   "CPU": "Dimensity 7025-Ultra, octa-core (2x2.5 GHz Cortex-A78 + 6x2.0 GHz A55)",
   "Card slot": "microSD expandable (hybrid)",
   "Charging": "45W wired",
   "Colors": "Ivy Green, Titan Black, Mystique White, Phantom Purple (India)",
   "Dimensions": "162.4 x 75.7 x 7.99 mm",
   "GPU": "IMG BXM-8-256",
   "Main camera": "50 MP Sony LYT-600 f/1.5 OIS + 8 MP ultrawide + 2 MP macro (India)",
   "OS": "Android 14, HyperOS (original)",
   "Protection": "Corning Gorilla Glass (version unspecified, India listing)",
   "Resolution": "2400 x 1080 pixels",
   "SIM": "Dual SIM, hybrid slot",
   "Selfie camera": "20 MP f/2.2",
   "Selfie video": "1080p@30fps",
   "Technology": "2G / 3G / 4G / 5G (India 5G model)",
   "Video": "1080p@30fps",
   "Water resistance": "IP64",
   "Weight": "190 g"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "redmi-note-14-pro",
  "category": "mobile",
  "name": "Redmi Note 14 Pro",
  "brand": "Redmi",
  "price": 24999,
  "specs": {
   "Year": "2024",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Dimensity 7300 Ultra",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "5500 mAh",
   "Build": "PU leather / plastic back",
   "CPU": "Dimensity 7300-Ultra, octa-core (4x2.5 GHz Cortex-A78 + 4x2.0 GHz A55)",
   "Charging": "45W TurboCharge wired",
   "Colors": "Ivy Green, Phantom Purple, Titan Black, Champagne Gold (India)",
   "Dimensions": "162.33 x 74.42 x 8.4 mm (PU leather 8.55 mm)",
   "GPU": "Mali-G615 MC2",
   "Loudspeaker": "Dual stereo speakers, Dolby Atmos",
   "Main camera": "50 MP Sony LYT-600 f/1.5 + 8 MP ultrawide + 2 MP macro (India)",
   "OS": "Android 14, HyperOS (original)",
   "Protection": "Corning Gorilla Glass Victus 2",
   "Resolution": "2712 x 1220 pixels",
   "SIM": "Dual nano-SIM",
   "Selfie camera": "20 MP",
   "Technology": "GSM / WCDMA / LTE / 5G (India 5G model)",
   "Video": "4K@24/30fps",
   "WLAN": "Wi-Fi 6, 802.11 a/b/g/n/ac/ax",
   "Water resistance": "IP68",
   "Weight": "190 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "redmi-note-14-pro-plus",
  "category": "mobile",
  "name": "Redmi Note 14 Pro+",
  "brand": "Redmi",
  "price": 30999,
  "specs": {
   "Year": "2024",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Snapdragon 7s Gen 3",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50+50+8 MP",
   "Battery": "6200 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "galaxy-s1",
  "category": "mobile",
  "name": "Samsung Galaxy S",
  "brand": "Samsung",
  "price": 31000,
  "specs": {
   "Year": "2010",
   "Display": "4\" Super AMOLED",
   "Processor": "Hummingbird 1 GHz",
   "RAM": "0.5 GB",
   "Storage": "8 GB",
   "Camera": "5 MP",
   "Battery": "1500 mAh"
  },
  "ram": 0.5,
  "storage": 8
 },
 {
  "id": "galaxy-note1",
  "category": "mobile",
  "name": "Samsung Galaxy Note",
  "brand": "Samsung",
  "price": 34990,
  "specs": {
   "Year": "2011",
   "Display": "5.3\" Super AMOLED",
   "Processor": "Exynos 4210",
   "RAM": "1 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "2500 mAh"
  },
  "ram": 1,
  "storage": 16
 },
 {
  "id": "galaxy-s2",
  "category": "mobile",
  "name": "Samsung Galaxy S II",
  "brand": "Samsung",
  "price": 32890,
  "specs": {
   "Year": "2011",
   "Display": "4.3\" Super AMOLED Plus",
   "Processor": "Exynos 4210",
   "RAM": "1 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "1650 mAh"
  },
  "ram": 1,
  "storage": 16
 },
 {
  "id": "galaxy-note2",
  "category": "mobile",
  "name": "Samsung Galaxy Note II",
  "brand": "Samsung",
  "price": 39900,
  "specs": {
   "Year": "2012",
   "Display": "5.5\" Super AMOLED",
   "Processor": "Exynos 4412",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "3100 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "galaxy-s3",
  "category": "mobile",
  "name": "Samsung Galaxy S III",
  "brand": "Samsung",
  "price": 43180,
  "specs": {
   "Year": "2012",
   "Display": "4.8\" Super AMOLED",
   "Processor": "Exynos 4412",
   "RAM": "1 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "2100 mAh"
  },
  "ram": 1,
  "storage": 16
 },
 {
  "id": "galaxy-note3",
  "category": "mobile",
  "name": "Samsung Galaxy Note 3",
  "brand": "Samsung",
  "price": 49900,
  "specs": {
   "Year": "2013",
   "Display": "5.7\" Super AMOLED",
   "Processor": "Exynos 5420",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3200 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "galaxy-s4",
  "category": "mobile",
  "name": "Samsung Galaxy S4",
  "brand": "Samsung",
  "price": 41500,
  "specs": {
   "Year": "2013",
   "Display": "5\" Super AMOLED",
   "Processor": "Exynos 5410",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "2600 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "galaxy-note4",
  "category": "mobile",
  "name": "Samsung Galaxy Note 4",
  "brand": "Samsung",
  "price": 58500,
  "specs": {
   "Year": "2014",
   "Display": "5.7\" Super AMOLED",
   "Processor": "Exynos 5433",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "16 MP",
   "Battery": "3220 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "galaxy-note-edge",
  "category": "mobile",
  "name": "Samsung Galaxy Note Edge",
  "brand": "Samsung",
  "price": 64900,
  "specs": {
   "Year": "2014",
   "Display": "5.6\" AMOLED curved",
   "Processor": "Snapdragon 805",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "16 MP",
   "Battery": "3000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "galaxy-s5",
  "category": "mobile",
  "name": "Samsung Galaxy S5",
  "brand": "Samsung",
  "price": 51500,
  "specs": {
   "Year": "2014",
   "Display": "5.1\" Super AMOLED",
   "Processor": "Exynos 5422",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "16 MP",
   "Battery": "2800 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "galaxy-j1",
  "category": "mobile",
  "name": "Samsung Galaxy J1",
  "brand": "Samsung",
  "price": 7190,
  "specs": {
   "Year": "2015",
   "Display": "4.3\" LCD",
   "Processor": "Spreadtrum SC8830",
   "RAM": "0.5 GB",
   "Storage": "4 GB",
   "Camera": "5 MP",
   "Battery": "1850 mAh"
  },
  "ram": 0.5,
  "storage": 4
 },
 {
  "id": "galaxy-j2",
  "category": "mobile",
  "name": "Samsung Galaxy J2",
  "brand": "Samsung",
  "price": 8490,
  "specs": {
   "Year": "2015",
   "Display": "4.7\" AMOLED",
   "Processor": "Exynos 3475",
   "RAM": "1 GB",
   "Storage": "8 GB",
   "Camera": "5 MP",
   "Battery": "2000 mAh"
  },
  "ram": 1,
  "storage": 8
 },
 {
  "id": "galaxy-j5",
  "category": "mobile",
  "name": "Samsung Galaxy J5",
  "brand": "Samsung",
  "price": 11999,
  "specs": {
   "Year": "2015",
   "Display": "5\" AMOLED",
   "Processor": "Snapdragon 410",
   "RAM": "1.5 GB",
   "Storage": "8 GB",
   "Camera": "13 MP",
   "Battery": "2600 mAh"
  },
  "ram": 1.5,
  "storage": 8
 },
 {
  "id": "galaxy-j7",
  "category": "mobile",
  "name": "Samsung Galaxy J7",
  "brand": "Samsung",
  "price": 14999,
  "specs": {
   "Year": "2015",
   "Display": "5.5\" AMOLED",
   "Processor": "Exynos 7580",
   "RAM": "1.5 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 1.5,
  "storage": 16
 },
 {
  "id": "galaxy-note5",
  "category": "mobile",
  "name": "Samsung Galaxy Note 5",
  "brand": "Samsung",
  "price": 53900,
  "specs": {
   "Year": "2015",
   "Display": "5.7\" Super AMOLED",
   "Processor": "Exynos 7420",
   "RAM": "4 GB",
   "Storage": "32 GB",
   "Camera": "16 MP",
   "Battery": "3000 mAh"
  },
  "ram": 4,
  "storage": 32
 },
 {
  "id": "galaxy-s6",
  "category": "mobile",
  "name": "Samsung Galaxy S6",
  "brand": "Samsung",
  "price": 49900,
  "specs": {
   "Year": "2015",
   "Display": "5.1\" Super AMOLED",
   "Processor": "Exynos 7420",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "16 MP",
   "Battery": "2550 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "galaxy-s6-edge",
  "category": "mobile",
  "name": "Samsung Galaxy S6 Edge",
  "brand": "Samsung",
  "price": 58900,
  "specs": {
   "Year": "2015",
   "Display": "5.1\" Super AMOLED curved",
   "Processor": "Exynos 7420",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "16 MP",
   "Battery": "2600 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "galaxy-a3-2016",
  "category": "mobile",
  "name": "Samsung Galaxy A3 (2016)",
  "brand": "Samsung",
  "price": 17490,
  "specs": {
   "Year": "2016",
   "Display": "4.7\" AMOLED",
   "Processor": "Exynos 7578",
   "RAM": "1.5 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "2300 mAh"
  },
  "ram": 1.5,
  "storage": 16
 },
 {
  "id": "galaxy-a5-2016",
  "category": "mobile",
  "name": "Samsung Galaxy A5 (2016)",
  "brand": "Samsung",
  "price": 24490,
  "specs": {
   "Year": "2016",
   "Display": "5.2\" AMOLED",
   "Processor": "Exynos 7580",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "2900 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "galaxy-a7-2016",
  "category": "mobile",
  "name": "Samsung Galaxy A7 (2016)",
  "brand": "Samsung",
  "price": 33490,
  "specs": {
   "Year": "2016",
   "Display": "5.5\" AMOLED",
   "Processor": "Exynos 7580",
   "RAM": "3 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "3300 mAh"
  },
  "ram": 3,
  "storage": 16
 },
 {
  "id": "galaxy-j3",
  "category": "mobile",
  "name": "Samsung Galaxy J3",
  "brand": "Samsung",
  "price": 8990,
  "specs": {
   "Year": "2016",
   "Display": "5\" AMOLED",
   "Processor": "Spreadtrum SC9830",
   "RAM": "1.5 GB",
   "Storage": "8 GB",
   "Camera": "8 MP",
   "Battery": "2600 mAh"
  },
  "ram": 1.5,
  "storage": 8
 },
 {
  "id": "galaxy-j7-prime",
  "category": "mobile",
  "name": "Samsung Galaxy J7 Prime",
  "brand": "Samsung",
  "price": 18790,
  "specs": {
   "Year": "2016",
   "Display": "5.5\" LCD",
   "Processor": "Exynos 7870",
   "RAM": "3 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "3300 mAh"
  },
  "ram": 3,
  "storage": 16
 },
 {
  "id": "galaxy-note7",
  "category": "mobile",
  "name": "Samsung Galaxy Note 7",
  "brand": "Samsung",
  "price": 59900,
  "specs": {
   "Year": "2016",
   "Display": "5.7\" Super AMOLED",
   "Processor": "Exynos 8890",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "3500 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "galaxy-s7",
  "category": "mobile",
  "name": "Samsung Galaxy S7",
  "brand": "Samsung",
  "price": 48900,
  "specs": {
   "Year": "2016",
   "Display": "5.1\" Super AMOLED",
   "Processor": "Exynos 8890",
   "RAM": "4 GB",
   "Storage": "32 GB",
   "Camera": "12 MP",
   "Battery": "3000 mAh"
  },
  "ram": 4,
  "storage": 32
 },
 {
  "id": "galaxy-s7-edge",
  "category": "mobile",
  "name": "Samsung Galaxy S7 Edge",
  "brand": "Samsung",
  "price": 56900,
  "specs": {
   "Year": "2016",
   "Display": "5.5\" Super AMOLED curved",
   "Processor": "Exynos 8890",
   "RAM": "4 GB",
   "Storage": "32 GB",
   "Camera": "12 MP",
   "Battery": "3600 mAh"
  },
  "ram": 4,
  "storage": 32
 },
 {
  "id": "galaxy-a5-2017",
  "category": "mobile",
  "name": "Samsung Galaxy A5 (2017)",
  "brand": "Samsung",
  "price": 28990,
  "specs": {
   "Year": "2017",
   "Display": "5.2\" AMOLED",
   "Processor": "Exynos 7880",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "16 MP",
   "Battery": "3000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "galaxy-a7-2017",
  "category": "mobile",
  "name": "Samsung Galaxy A7 (2017)",
  "brand": "Samsung",
  "price": 33490,
  "specs": {
   "Year": "2017",
   "Display": "5.7\" AMOLED",
   "Processor": "Exynos 7880",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "16 MP",
   "Battery": "3600 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "galaxy-j7-pro",
  "category": "mobile",
  "name": "Samsung Galaxy J7 Pro",
  "brand": "Samsung",
  "price": 20900,
  "specs": {
   "Year": "2017",
   "Display": "5.5\" AMOLED",
   "Processor": "Exynos 7870",
   "RAM": "3 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "3600 mAh"
  },
  "ram": 3,
  "storage": 64
 },
 {
  "id": "galaxy-note8",
  "category": "mobile",
  "name": "Samsung Galaxy Note 8",
  "brand": "Samsung",
  "price": 67900,
  "specs": {
   "Year": "2017",
   "Display": "6.3\" AMOLED",
   "Processor": "Exynos 8895",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "12 MP + 12 MP",
   "Battery": "3300 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "galaxy-note-fe",
  "category": "mobile",
  "name": "Samsung Galaxy Note FE",
  "brand": "Samsung",
  "price": 49900,
  "specs": {
   "Year": "2017",
   "Display": "5.7\" AMOLED",
   "Processor": "Exynos 8890",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "3200 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "galaxy-s8",
  "category": "mobile",
  "name": "Samsung Galaxy S8",
  "brand": "Samsung",
  "price": 57900,
  "specs": {
   "Year": "2017",
   "Display": "5.8\" AMOLED",
   "Processor": "Exynos 8895",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "3000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "galaxy-s8-plus",
  "category": "mobile",
  "name": "Samsung Galaxy S8+",
  "brand": "Samsung",
  "price": 64900,
  "specs": {
   "Year": "2017",
   "Display": "6.2\" AMOLED",
   "Processor": "Exynos 8895",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "3500 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "galaxy-a8-2018",
  "category": "mobile",
  "name": "Samsung Galaxy A8 (2018)",
  "brand": "Samsung",
  "price": 32990,
  "specs": {
   "Year": "2018",
   "Display": "5.6\" AMOLED",
   "Processor": "Exynos 7885",
   "RAM": "4 GB",
   "Storage": "32 GB",
   "Camera": "16 MP",
   "Battery": "3000 mAh"
  },
  "ram": 4,
  "storage": 32
 },
 {
  "id": "galaxy-a9-2018",
  "category": "mobile",
  "name": "Samsung Galaxy A9 (2018)",
  "brand": "Samsung",
  "price": 36990,
  "specs": {
   "Year": "2018",
   "Display": "6.3\" AMOLED",
   "Processor": "Snapdragon 660",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "24+10+8+5 MP",
   "Battery": "3800 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "galaxy-j6",
  "category": "mobile",
  "name": "Samsung Galaxy J6",
  "brand": "Samsung",
  "price": 13990,
  "specs": {
   "Year": "2018",
   "Display": "5.6\" AMOLED",
   "Processor": "Exynos 7870",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "galaxy-j8",
  "category": "mobile",
  "name": "Samsung Galaxy J8",
  "brand": "Samsung",
  "price": 18990,
  "specs": {
   "Year": "2018",
   "Display": "6\" AMOLED",
   "Processor": "Snapdragon 450",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "16+5 MP",
   "Battery": "3500 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "galaxy-note9",
  "category": "mobile",
  "name": "Samsung Galaxy Note 9",
  "brand": "Samsung",
  "price": 67900,
  "specs": {
   "Year": "2018",
   "Display": "6.4\" AMOLED",
   "Processor": "Exynos 9810",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "12 MP + 12 MP",
   "Battery": "4000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "galaxy-s9",
  "category": "mobile",
  "name": "Samsung Galaxy S9",
  "brand": "Samsung",
  "price": 57900,
  "specs": {
   "Year": "2018",
   "Display": "5.8\" AMOLED",
   "Processor": "Exynos 9810",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "3000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "galaxy-s9-plus",
  "category": "mobile",
  "name": "Samsung Galaxy S9+",
  "brand": "Samsung",
  "price": 64900,
  "specs": {
   "Year": "2018",
   "Display": "6.2\" AMOLED",
   "Processor": "Exynos 9810",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "12 MP + 12 MP",
   "Battery": "3500 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "galaxy-a10",
  "category": "mobile",
  "name": "Samsung Galaxy A10",
  "brand": "Samsung",
  "price": 8490,
  "specs": {
   "Year": "2019",
   "Display": "6.2\" LCD",
   "Processor": "Exynos 7884",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3400 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "galaxy-a20",
  "category": "mobile",
  "name": "Samsung Galaxy A20",
  "brand": "Samsung",
  "price": 12490,
  "specs": {
   "Year": "2019",
   "Display": "6.4\" AMOLED",
   "Processor": "Exynos 7884",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13+5 MP",
   "Battery": "4000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "galaxy-a30",
  "category": "mobile",
  "name": "Samsung Galaxy A30",
  "brand": "Samsung",
  "price": 16990,
  "specs": {
   "Year": "2019",
   "Display": "6.4\" AMOLED",
   "Processor": "Exynos 7904",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "16+5 MP",
   "Battery": "4000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "galaxy-a40",
  "category": "mobile",
  "name": "Samsung Galaxy A40",
  "brand": "Samsung",
  "price": 19999,
  "specs": {
   "Year": "2019",
   "Display": "5.9\" AMOLED",
   "Processor": "Exynos 7904",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "16+5 MP",
   "Battery": "3100 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "galaxy-a50",
  "category": "mobile",
  "name": "Samsung Galaxy A50",
  "brand": "Samsung",
  "price": 19990,
  "specs": {
   "Year": "2019",
   "Display": "6.4\" AMOLED",
   "Processor": "Exynos 9610",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "25+5+8 MP",
   "Battery": "4000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "galaxy-a50s",
  "category": "mobile",
  "name": "Samsung Galaxy A50s",
  "brand": "Samsung",
  "price": 22999,
  "specs": {
   "Year": "2019",
   "Display": "6.4\" AMOLED",
   "Processor": "Exynos 9611",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "48+8+5 MP",
   "Battery": "4000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "galaxy-a70",
  "category": "mobile",
  "name": "Samsung Galaxy A70",
  "brand": "Samsung",
  "price": 28990,
  "specs": {
   "Year": "2019",
   "Display": "6.7\" AMOLED",
   "Processor": "Snapdragon 675",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "32+8+5 MP",
   "Battery": "4500 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "galaxy-a80",
  "category": "mobile",
  "name": "Samsung Galaxy A80",
  "brand": "Samsung",
  "price": 47990,
  "specs": {
   "Year": "2019",
   "Display": "6.7\" AMOLED",
   "Processor": "Snapdragon 730",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48+8 MP rotating",
   "Battery": "3700 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-fold1",
  "category": "mobile",
  "name": "Samsung Galaxy Fold",
  "brand": "Samsung",
  "price": 164999,
  "specs": {
   "Year": "2019",
   "Display": "7.3\" foldable AMOLED",
   "Processor": "Snapdragon 855",
   "RAM": "12 GB",
   "Storage": "512 GB",
   "Camera": "12+12+16 MP",
   "Battery": "4380 mAh"
  },
  "ram": 12,
  "storage": 512
 },
 {
  "id": "galaxy-m10",
  "category": "mobile",
  "name": "Samsung Galaxy M10",
  "brand": "Samsung",
  "price": 7990,
  "specs": {
   "Year": "2019",
   "Display": "6.2\" LCD",
   "Processor": "Exynos 7870",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13+5 MP",
   "Battery": "3400 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "galaxy-m20",
  "category": "mobile",
  "name": "Samsung Galaxy M20",
  "brand": "Samsung",
  "price": 10990,
  "specs": {
   "Year": "2019",
   "Display": "6.3\" LCD",
   "Processor": "Exynos 7904",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13+5 MP",
   "Battery": "5000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "galaxy-m30",
  "category": "mobile",
  "name": "Samsung Galaxy M30",
  "brand": "Samsung",
  "price": 14990,
  "specs": {
   "Year": "2019",
   "Display": "6.4\" AMOLED",
   "Processor": "Exynos 7904",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13+5+5 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "galaxy-m30s",
  "category": "mobile",
  "name": "Samsung Galaxy M30s",
  "brand": "Samsung",
  "price": 13999,
  "specs": {
   "Year": "2019",
   "Display": "6.4\" AMOLED",
   "Processor": "Exynos 9611",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48+8+5 MP",
   "Battery": "6000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "galaxy-m40",
  "category": "mobile",
  "name": "Samsung Galaxy M40",
  "brand": "Samsung",
  "price": 19990,
  "specs": {
   "Year": "2019",
   "Display": "6.3\" LCD",
   "Processor": "Snapdragon 675",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "32+8+5 MP",
   "Battery": "3500 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "galaxy-note10",
  "category": "mobile",
  "name": "Samsung Galaxy Note 10",
  "brand": "Samsung",
  "price": 69999,
  "specs": {
   "Year": "2019",
   "Display": "6.3\" AMOLED",
   "Processor": "Exynos 9825",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "12+12+16 MP",
   "Battery": "3500 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "galaxy-note10-plus",
  "category": "mobile",
  "name": "Samsung Galaxy Note 10+",
  "brand": "Samsung",
  "price": 79999,
  "specs": {
   "Year": "2019",
   "Display": "6.8\" AMOLED",
   "Processor": "Exynos 9825",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "12+12+16 MP",
   "Battery": "4300 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "galaxy-s10",
  "category": "mobile",
  "name": "Samsung Galaxy S10",
  "brand": "Samsung",
  "price": 66900,
  "specs": {
   "Year": "2019",
   "Display": "6.1\" AMOLED",
   "Processor": "Exynos 9820",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "12+12+16 MP",
   "Battery": "3400 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-s10-plus",
  "category": "mobile",
  "name": "Samsung Galaxy S10+",
  "brand": "Samsung",
  "price": 73900,
  "specs": {
   "Year": "2019",
   "Display": "6.4\" AMOLED",
   "Processor": "Exynos 9820",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "12+12+16 MP",
   "Battery": "4100 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-s10e",
  "category": "mobile",
  "name": "Samsung Galaxy S10e",
  "brand": "Samsung",
  "price": 55900,
  "specs": {
   "Year": "2019",
   "Display": "5.8\" AMOLED",
   "Processor": "Exynos 9820",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "12 MP + 16 MP",
   "Battery": "3100 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "galaxy-a11",
  "category": "mobile",
  "name": "Samsung Galaxy A11",
  "brand": "Samsung",
  "price": 10999,
  "specs": {
   "Year": "2020",
   "Display": "6.4\" LCD",
   "Processor": "Snapdragon 450",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "13+5+2 MP",
   "Battery": "4000 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "galaxy-a12",
  "category": "mobile",
  "name": "Samsung Galaxy A12",
  "brand": "Samsung",
  "price": 12999,
  "specs": {
   "Year": "2020",
   "Display": "6.5\" LCD",
   "Processor": "Helio P35",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48+5+2+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "galaxy-a21s",
  "category": "mobile",
  "name": "Samsung Galaxy A21s",
  "brand": "Samsung",
  "price": 16499,
  "specs": {
   "Year": "2020",
   "Display": "6.5\" LCD",
   "Processor": "Exynos 850",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48+8+2+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "galaxy-a31",
  "category": "mobile",
  "name": "Samsung Galaxy A31",
  "brand": "Samsung",
  "price": 21999,
  "specs": {
   "Year": "2020",
   "Display": "6.4\" AMOLED",
   "Processor": "Helio P65",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48+8+5+5 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "galaxy-a41",
  "category": "mobile",
  "name": "Samsung Galaxy A41",
  "brand": "Samsung",
  "price": 24999,
  "specs": {
   "Year": "2020",
   "Display": "6.1\" AMOLED",
   "Processor": "Helio P65",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48+8+5 MP",
   "Battery": "3500 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "galaxy-a42",
  "category": "mobile",
  "name": "Samsung Galaxy A42 5G",
  "brand": "Samsung",
  "price": 29999,
  "specs": {
   "Year": "2020",
   "Display": "6.6\" AMOLED",
   "Processor": "Snapdragon 750G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48+8+5+5 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "galaxy-a51",
  "category": "mobile",
  "name": "Samsung Galaxy A51",
  "brand": "Samsung",
  "price": 23999,
  "specs": {
   "Year": "2020",
   "Display": "6.5\" AMOLED",
   "Processor": "Exynos 9611",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48+12+5+5 MP",
   "Battery": "4000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "galaxy-a71",
  "category": "mobile",
  "name": "Samsung Galaxy A71",
  "brand": "Samsung",
  "price": 32999,
  "specs": {
   "Year": "2020",
   "Display": "6.7\" AMOLED",
   "Processor": "Snapdragon 730",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64+12+5+5 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-m21",
  "category": "mobile",
  "name": "Samsung Galaxy M21",
  "brand": "Samsung",
  "price": 13499,
  "specs": {
   "Year": "2020",
   "Display": "6.4\" AMOLED",
   "Processor": "Exynos 9611",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48+8+5 MP",
   "Battery": "6000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "galaxy-m31",
  "category": "mobile",
  "name": "Samsung Galaxy M31",
  "brand": "Samsung",
  "price": 14999,
  "specs": {
   "Year": "2020",
   "Display": "6.4\" AMOLED",
   "Processor": "Exynos 9611",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "64+8+5+5 MP",
   "Battery": "6000 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "galaxy-m31s",
  "category": "mobile",
  "name": "Samsung Galaxy M31s",
  "brand": "Samsung",
  "price": 19499,
  "specs": {
   "Year": "2020",
   "Display": "6.5\" AMOLED",
   "Processor": "Exynos 9611",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64+12+5+5 MP",
   "Battery": "6000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "galaxy-m51",
  "category": "mobile",
  "name": "Samsung Galaxy M51",
  "brand": "Samsung",
  "price": 24999,
  "specs": {
   "Year": "2020",
   "Display": "6.7\" AMOLED",
   "Processor": "Snapdragon 730G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64+12+5+5 MP",
   "Battery": "7000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "galaxy-note20",
  "category": "mobile",
  "name": "Samsung Galaxy Note 20",
  "brand": "Samsung",
  "price": 77999,
  "specs": {
   "Year": "2020",
   "Display": "6.7\" AMOLED",
   "Processor": "Exynos 990",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "12+64+12 MP",
   "Battery": "4300 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "galaxy-note20-ultra",
  "category": "mobile",
  "name": "Samsung Galaxy Note 20 Ultra",
  "brand": "Samsung",
  "price": 104999,
  "specs": {
   "Year": "2020",
   "Display": "6.9\" AMOLED 120Hz",
   "Processor": "Exynos 990",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "108+12+12 MP",
   "Battery": "4500 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "galaxy-s20",
  "category": "mobile",
  "name": "Samsung Galaxy S20",
  "brand": "Samsung",
  "price": 66500,
  "specs": {
   "Year": "2020",
   "Display": "6.2\" AMOLED 120Hz",
   "Processor": "Exynos 990",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "12+64+12 MP",
   "Battery": "4000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-s20-fe",
  "category": "mobile",
  "name": "Samsung Galaxy S20 FE",
  "brand": "Samsung",
  "price": 49999,
  "specs": {
   "Year": "2020",
   "Display": "6.5\" AMOLED 120Hz",
   "Processor": "Exynos 990",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "12+8+12 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-s20-ultra",
  "category": "mobile",
  "name": "Samsung Galaxy S20 Ultra",
  "brand": "Samsung",
  "price": 92900,
  "specs": {
   "Year": "2020",
   "Display": "6.9\" AMOLED 120Hz",
   "Processor": "Exynos 990",
   "RAM": "12 GB",
   "Storage": "128 GB",
   "Camera": "108+48+12 MP",
   "Battery": "5000 mAh"
  },
  "ram": 12,
  "storage": 128
 },
 {
  "id": "galaxy-s20-plus",
  "category": "mobile",
  "name": "Samsung Galaxy S20+",
  "brand": "Samsung",
  "price": 73500,
  "specs": {
   "Year": "2020",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Exynos 990",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "12+64+12 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-zflip",
  "category": "mobile",
  "name": "Samsung Galaxy Z Flip",
  "brand": "Samsung",
  "price": 109999,
  "specs": {
   "Year": "2020",
   "Display": "6.7\" foldable AMOLED",
   "Processor": "Snapdragon 855+",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "12 MP + 12 MP",
   "Battery": "3300 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "galaxy-zfold2",
  "category": "mobile",
  "name": "Samsung Galaxy Z Fold 2",
  "brand": "Samsung",
  "price": 149999,
  "specs": {
   "Year": "2020",
   "Display": "7.6\" foldable AMOLED 120Hz",
   "Processor": "Snapdragon 865+",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "12 MP x3",
   "Battery": "4500 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "galaxy-a22",
  "category": "mobile",
  "name": "Samsung Galaxy A22",
  "brand": "Samsung",
  "price": 18499,
  "specs": {
   "Year": "2021",
   "Display": "6.4\" AMOLED 90Hz",
   "Processor": "Helio G80",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48+8+2+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "galaxy-a32",
  "category": "mobile",
  "name": "Samsung Galaxy A32",
  "brand": "Samsung",
  "price": 21999,
  "specs": {
   "Year": "2021",
   "Display": "6.4\" AMOLED 90Hz",
   "Processor": "Helio G80",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64+8+5+5 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "galaxy-a52",
  "category": "mobile",
  "name": "Samsung Galaxy A52",
  "brand": "Samsung",
  "price": 26499,
  "specs": {
   "Year": "2021",
   "Display": "6.5\" AMOLED 90Hz",
   "Processor": "Snapdragon 720G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64+12+5+5 MP",
   "Battery": "4500 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "galaxy-a52s",
  "category": "mobile",
  "name": "Samsung Galaxy A52s",
  "brand": "Samsung",
  "price": 35999,
  "specs": {
   "Year": "2021",
   "Display": "6.5\" AMOLED 120Hz",
   "Processor": "Snapdragon 778G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64+12+5+5 MP",
   "Battery": "4500 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "galaxy-a72",
  "category": "mobile",
  "name": "Samsung Galaxy A72",
  "brand": "Samsung",
  "price": 34999,
  "specs": {
   "Year": "2021",
   "Display": "6.7\" AMOLED 90Hz",
   "Processor": "Snapdragon 720G",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64+12+8+5 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-m12",
  "category": "mobile",
  "name": "Samsung Galaxy M12",
  "brand": "Samsung",
  "price": 10999,
  "specs": {
   "Year": "2021",
   "Display": "6.5\" LCD 90Hz",
   "Processor": "Exynos 850",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48+5+2+2 MP",
   "Battery": "6000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "galaxy-m22",
  "category": "mobile",
  "name": "Samsung Galaxy M22",
  "brand": "Samsung",
  "price": 12499,
  "specs": {
   "Year": "2021",
   "Display": "6.4\" AMOLED 90Hz",
   "Processor": "Helio G80",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48+8+2+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "galaxy-m32",
  "category": "mobile",
  "name": "Samsung Galaxy M32",
  "brand": "Samsung",
  "price": 14999,
  "specs": {
   "Year": "2021",
   "Display": "6.4\" AMOLED 90Hz",
   "Processor": "Helio G80",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "64+8+2+2 MP",
   "Battery": "6000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "galaxy-m42",
  "category": "mobile",
  "name": "Samsung Galaxy M42 5G",
  "brand": "Samsung",
  "price": 21999,
  "specs": {
   "Year": "2021",
   "Display": "6.6\" AMOLED",
   "Processor": "Snapdragon 750G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48+8+5+5 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "galaxy-m52",
  "category": "mobile",
  "name": "Samsung Galaxy M52",
  "brand": "Samsung",
  "price": 29999,
  "specs": {
   "Year": "2021",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Snapdragon 778G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64+12+5 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "galaxy-s21",
  "category": "mobile",
  "name": "Samsung Galaxy S21",
  "brand": "Samsung",
  "price": 69999,
  "specs": {
   "Year": "2021",
   "Display": "6.2\" AMOLED 120Hz",
   "Processor": "Exynos 2100",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "12+64+12 MP",
   "Battery": "4000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-s21-ultra",
  "category": "mobile",
  "name": "Samsung Galaxy S21 Ultra",
  "brand": "Samsung",
  "price": 105999,
  "specs": {
   "Year": "2021",
   "Display": "6.8\" AMOLED 120Hz",
   "Processor": "Exynos 2100",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "108+10+10+12 MP",
   "Battery": "5000 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "galaxy-s21-plus",
  "category": "mobile",
  "name": "Samsung Galaxy S21+",
  "brand": "Samsung",
  "price": 81999,
  "specs": {
   "Year": "2021",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Exynos 2100",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "12+64+12 MP",
   "Battery": "4800 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-zflip3",
  "category": "mobile",
  "name": "Samsung Galaxy Z Flip 3",
  "brand": "Samsung",
  "price": 84999,
  "specs": {
   "Year": "2021",
   "Display": "6.7\" foldable AMOLED 120Hz",
   "Processor": "Snapdragon 888",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "12 MP + 12 MP",
   "Battery": "3300 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-zfold3",
  "category": "mobile",
  "name": "Samsung Galaxy Z Fold 3",
  "brand": "Samsung",
  "price": 149999,
  "specs": {
   "Year": "2021",
   "Display": "7.6\" foldable AMOLED 120Hz",
   "Processor": "Snapdragon 888",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "12 MP x3",
   "Battery": "4400 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "galaxy-a13",
  "category": "mobile",
  "name": "Samsung Galaxy A13",
  "brand": "Samsung",
  "price": 14999,
  "specs": {
   "Year": "2022",
   "Display": "6.6\" LCD",
   "Processor": "Exynos 850",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50+5+2+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "galaxy-a23",
  "category": "mobile",
  "name": "Samsung Galaxy A23",
  "brand": "Samsung",
  "price": 19499,
  "specs": {
   "Year": "2022",
   "Display": "6.6\" LCD 90Hz",
   "Processor": "Snapdragon 680",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "50+5+2+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "galaxy-a33",
  "category": "mobile",
  "name": "Samsung Galaxy A33",
  "brand": "Samsung",
  "price": 28499,
  "specs": {
   "Year": "2022",
   "Display": "6.4\" AMOLED 90Hz",
   "Processor": "Exynos 1280",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48+8+5+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "galaxy-a53",
  "category": "mobile",
  "name": "Samsung Galaxy A53",
  "brand": "Samsung",
  "price": 34999,
  "specs": {
   "Year": "2022",
   "Display": "6.5\" AMOLED 120Hz",
   "Processor": "Exynos 1280",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64+12+5+5 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "galaxy-a73",
  "category": "mobile",
  "name": "Samsung Galaxy A73",
  "brand": "Samsung",
  "price": 41999,
  "specs": {
   "Year": "2022",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Snapdragon 778G",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "108+12+5+5 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-m33",
  "category": "mobile",
  "name": "Samsung Galaxy M33",
  "brand": "Samsung",
  "price": 17999,
  "specs": {
   "Year": "2022",
   "Display": "6.6\" LCD 120Hz",
   "Processor": "Exynos 1280",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "50+5+2+2 MP",
   "Battery": "6000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "galaxy-m53",
  "category": "mobile",
  "name": "Samsung Galaxy M53",
  "brand": "Samsung",
  "price": 23999,
  "specs": {
   "Year": "2022",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Dimensity 900",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "108+8+2+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "galaxy-s21-fe",
  "category": "mobile",
  "name": "Samsung Galaxy S21 FE",
  "brand": "Samsung",
  "price": 54999,
  "specs": {
   "Year": "2022",
   "Display": "6.4\" AMOLED 120Hz",
   "Processor": "Exynos 2100",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "12+8+12 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-s22",
  "category": "mobile",
  "name": "Samsung Galaxy S22",
  "brand": "Samsung",
  "price": 72999,
  "specs": {
   "Year": "2022",
   "Display": "6.1\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+10+12 MP",
   "Battery": "3700 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-s22-ultra",
  "category": "mobile",
  "name": "Samsung Galaxy S22 Ultra",
  "brand": "Samsung",
  "price": 109999,
  "specs": {
   "Year": "2022",
   "Display": "6.8\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 1",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "108+10+10+12 MP",
   "Battery": "5000 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "galaxy-s22-plus",
  "category": "mobile",
  "name": "Samsung Galaxy S22+",
  "brand": "Samsung",
  "price": 84999,
  "specs": {
   "Year": "2022",
   "Display": "6.6\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+10+12 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-zflip4",
  "category": "mobile",
  "name": "Samsung Galaxy Z Flip 4",
  "brand": "Samsung",
  "price": 89999,
  "specs": {
   "Year": "2022",
   "Display": "6.7\" foldable AMOLED 120Hz",
   "Processor": "Snapdragon 8+ Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "12 MP + 12 MP",
   "Battery": "3700 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-zfold4",
  "category": "mobile",
  "name": "Samsung Galaxy Z Fold 4",
  "brand": "Samsung",
  "price": 154999,
  "specs": {
   "Year": "2022",
   "Display": "7.6\" foldable AMOLED 120Hz",
   "Processor": "Snapdragon 8+ Gen 1",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50+10+12 MP",
   "Battery": "4400 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "galaxy-a14",
  "category": "mobile",
  "name": "Samsung Galaxy A14",
  "brand": "Samsung",
  "price": 13999,
  "specs": {
   "Year": "2023",
   "Display": "6.6\" LCD 90Hz",
   "Processor": "Exynos 1330",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50+2+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "galaxy-a15",
  "category": "mobile",
  "name": "Samsung Galaxy A15",
  "brand": "Samsung",
  "price": 17999,
  "specs": {
   "Year": "2023",
   "Display": "6.5\" AMOLED 90Hz",
   "Processor": "Helio G99",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "50+5+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "galaxy-a24",
  "category": "mobile",
  "name": "Samsung Galaxy A24",
  "brand": "Samsung",
  "price": 24999,
  "specs": {
   "Year": "2023",
   "Display": "6.5\" AMOLED 90Hz",
   "Processor": "Helio G99",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+5+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-a25",
  "category": "mobile",
  "name": "Samsung Galaxy A25",
  "brand": "Samsung",
  "price": 26999,
  "specs": {
   "Year": "2023",
   "Display": "6.5\" AMOLED 120Hz",
   "Processor": "Exynos 1280",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-a34",
  "category": "mobile",
  "name": "Samsung Galaxy A34",
  "brand": "Samsung",
  "price": 30999,
  "specs": {
   "Year": "2023",
   "Display": "6.6\" AMOLED 120Hz",
   "Processor": "Dimensity 1080",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48+8+5 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-a54",
  "category": "mobile",
  "name": "Samsung Galaxy A54",
  "brand": "Samsung",
  "price": 38999,
  "specs": {
   "Year": "2023",
   "Display": "6.4\" AMOLED 120Hz",
   "Processor": "Exynos 1380",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+12+5 MP",
   "Battery": "5000 mAh",
   "Announced": "2023, March 15",
   "Bluetooth": "5.3",
   "Build": "Gorilla Glass 5 front and back, plastic frame",
   "CPU": "Exynos 1380, octa-core (4x2.4 GHz Cortex-A78 + 4x2.0 GHz Cortex-A55)",
   "Card slot": "microSDXC (shared SIM slot, up to 1TB)",
   "Charging": "25W wired",
   "Dimensions": "158.2 x 76.7 x 8.2 mm",
   "GPU": "Mali-G68 MP5",
   "Main camera": "Triple: 50 MP f/1.8 wide (OIS) + 12 MP f/2.2 ultrawide + 5 MP f/2.4 macro",
   "OS": "Android 13, One UI 5.1",
   "Protection": "Corning Gorilla Glass 5",
   "Resolution": "1080 x 2340 pixels",
   "Selfie camera": "32 MP f/2.2",
   "USB": "USB-C 2.0",
   "Video": "4K up to 30fps",
   "WLAN": "Wi-Fi 6, dual-band",
   "Water resistance": "IP67 (up to 1m for 30 min)",
   "Weight": "202 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-m14",
  "category": "mobile",
  "name": "Samsung Galaxy M14",
  "brand": "Samsung",
  "price": 13990,
  "specs": {
   "Year": "2023",
   "Display": "6.6\" LCD 90Hz",
   "Processor": "Exynos 1330",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50+2+2 MP",
   "Battery": "6000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "galaxy-m34",
  "category": "mobile",
  "name": "Samsung Galaxy M34",
  "brand": "Samsung",
  "price": 18999,
  "specs": {
   "Year": "2023",
   "Display": "6.5\" AMOLED 120Hz",
   "Processor": "Exynos 1280",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "6000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "galaxy-m54",
  "category": "mobile",
  "name": "Samsung Galaxy M54",
  "brand": "Samsung",
  "price": 30999,
  "specs": {
   "Year": "2023",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Exynos 1380",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "108+8+2 MP",
   "Battery": "6000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-s23",
  "category": "mobile",
  "name": "Samsung Galaxy S23",
  "brand": "Samsung",
  "price": 74999,
  "specs": {
   "Year": "2023",
   "Display": "6.1\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 2",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+10+12 MP",
   "Battery": "3900 mAh",
   "Announced": "2023, February 1",
   "Bluetooth": "5.3",
   "Build": "Gorilla Glass Victus 2 front and back, aluminium frame",
   "CPU": "Snapdragon 8 Gen 2 for Galaxy, octa-core (1x3.36 GHz Cortex-X3 + 2x2.8 GHz Cortex-A715 + 2x2.8 GHz Cortex-A710 + 3x2.0 GHz Cortex-A510)",
   "Card slot": "No",
   "Charging": "25W wired, 15W wireless, 4.5W reverse wireless",
   "Dimensions": "146.3 x 70.9 x 7.6 mm",
   "GPU": "Adreno 740",
   "Main camera": "Triple: 50 MP f/1.8 wide (OIS) + 10 MP f/2.4 telephoto (3x, OIS) + 12 MP f/2.2 ultrawide",
   "OS": "Android 13, One UI 5.1",
   "Protection": "Corning Gorilla Glass Victus 2",
   "Resolution": "1080 x 2340 pixels",
   "Selfie camera": "12 MP f/2.2",
   "USB": "USB-C 3.2",
   "Video": "8K up to 30fps, 4K up to 60fps",
   "WLAN": "Wi-Fi 6E, tri-band",
   "Water resistance": "IP68 (up to 1.5m for 30 min)",
   "Weight": "168 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-s23-fe",
  "category": "mobile",
  "name": "Samsung Galaxy S23 FE",
  "brand": "Samsung",
  "price": 59999,
  "specs": {
   "Year": "2023",
   "Display": "6.4\" AMOLED 120Hz",
   "Processor": "Exynos 2200",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8+12 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-s23-ultra",
  "category": "mobile",
  "name": "Samsung Galaxy S23 Ultra",
  "brand": "Samsung",
  "price": 124999,
  "specs": {
   "Year": "2023",
   "Display": "6.8\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 2",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "200+10+10+12 MP",
   "Battery": "5000 mAh",
   "Announced": "2023, February 1",
   "Bluetooth": "5.3",
   "Charging": "45W wired, 15W Qi wireless, 4.5W reverse",
   "Colors": "Phantom Black, Cream, Green, Lavender",
   "Dimensions": "163.4 x 78.1 x 8.9 mm",
   "Loudspeaker": "Stereo speakers, Dolby Atmos",
   "Main camera": "200 MP f/1.7 23mm + 10 MP f/4.9 230mm periscope + 10 MP f/2.4 70mm telephoto + 12 MP f/2.2 13mm ultrawide",
   "NFC": "Yes",
   "OS": "Android 13, One UI 5.1",
   "Positioning": "GPS, GLONASS, BeiDou, Galileo",
   "Protection": "Gorilla Glass Victus 2",
   "Resolution": "3088 x 1440 pixels",
   "SIM": "Nano-SIM + eSIM",
   "Selfie camera": "12 MP f/2.2",
   "Sensors": "Ultrasonic fingerprint, accelerometer, gyro, barometer, compass, proximity",
   "Technology": "GSM / HSPA / LTE / 5G NR",
   "USB": "USB-C 3.2",
   "Video": "8K at 30fps",
   "WLAN": "Wi-Fi 6E tri-band",
   "Water resistance": "IP68",
   "Weight": "233 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "galaxy-s23-plus",
  "category": "mobile",
  "name": "Samsung Galaxy S23+",
  "brand": "Samsung",
  "price": 94999,
  "specs": {
   "Year": "2023",
   "Display": "6.6\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 2",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50+10+12 MP",
   "Battery": "4700 mAh",
   "Announced": "2023, February 1",
   "Bluetooth": "5.3",
   "Build": "Gorilla Glass Victus 2 front and back, aluminium frame",
   "CPU": "Snapdragon 8 Gen 2 for Galaxy, octa-core (1x3.36 GHz Cortex-X3 + 2x2.8 GHz Cortex-A715 + 2x2.8 GHz Cortex-A710 + 3x2.0 GHz Cortex-A510)",
   "Card slot": "No",
   "Charging": "45W wired, 15W wireless, 4.5W reverse wireless",
   "Dimensions": "157.8 x 76.2 x 7.6 mm",
   "GPU": "Adreno 740",
   "Main camera": "Triple: 50 MP f/1.8 wide (OIS) + 10 MP f/2.4 telephoto (3x, OIS) + 12 MP f/2.2 ultrawide",
   "OS": "Android 13, One UI 5.1",
   "Protection": "Corning Gorilla Glass Victus 2",
   "Resolution": "1080 x 2340 pixels",
   "Selfie camera": "12 MP f/2.2",
   "USB": "USB-C 3.2",
   "Video": "8K up to 30fps, 4K up to 60fps",
   "WLAN": "Wi-Fi 6E, tri-band",
   "Water resistance": "IP68 (up to 1.5m for 30 min)",
   "Weight": "195 g"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "galaxy-zflip5",
  "category": "mobile",
  "name": "Samsung Galaxy Z Flip 5",
  "brand": "Samsung",
  "price": 99999,
  "specs": {
   "Year": "2023",
   "Display": "6.7\" foldable AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 2",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "12 MP + 12 MP",
   "Battery": "3700 mAh",
   "Announced": "2023, July 26",
   "Bluetooth": "5.3",
   "Build": "Gorilla Glass Victus 2 cover and back, aluminium frame, foldable main display",
   "CPU": "Snapdragon 8 Gen 2 for Galaxy, octa-core (1x3.36 GHz Cortex-X3 + 2x2.8 GHz Cortex-A715 + 2x2.8 GHz Cortex-A710 + 3x2.0 GHz Cortex-A510)",
   "Card slot": "No",
   "Charging": "25W wired, 15W wireless, 4.5W reverse wireless",
   "Dimensions": "Unfolded: 165.1 x 71.9 x 6.9 mm; Folded: 85.1 x 71.9 x 15.1 mm",
   "GPU": "Adreno 740",
   "Main camera": "Dual: 12 MP f/1.8 wide (OIS) + 12 MP f/2.2 ultrawide",
   "OS": "Android 13, One UI 5.1.1",
   "Protection": "Gorilla Glass Victus 2 (cover)",
   "Resolution": "1080 x 2640 pixels (main); 720 x 748 pixels (cover)",
   "Selfie camera": "10 MP f/2.2",
   "USB": "USB-C 2.0",
   "Video": "4K up to 60fps",
   "WLAN": "Wi-Fi 6, tri-band",
   "Water resistance": "IPX8 (up to 1.5m for 30 min)",
   "Weight": "187 g"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "galaxy-zfold5",
  "category": "mobile",
  "name": "Samsung Galaxy Z Fold 5",
  "brand": "Samsung",
  "price": 154999,
  "specs": {
   "Year": "2023",
   "Display": "7.6\" foldable AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 2",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50+10+12 MP",
   "Battery": "4400 mAh",
   "Announced": "2023, July 26",
   "Bluetooth": "5.3",
   "Build": "Gorilla Glass Victus 2 cover and back, aluminium frame, foldable main display",
   "CPU": "Snapdragon 8 Gen 2 for Galaxy, octa-core (1x3.36 GHz Cortex-X3 + 2x2.8 GHz Cortex-A715 + 2x2.8 GHz Cortex-A710 + 3x2.0 GHz Cortex-A510)",
   "Card slot": "No",
   "Charging": "25W wired, 15W wireless, 4.5W reverse wireless",
   "Dimensions": "Unfolded: 154.9 x 130.1 x 6.1 mm; Folded: 154.9 x 67.1 x 13.4 mm",
   "GPU": "Adreno 740",
   "Main camera": "Triple: 50 MP f/1.8 wide (OIS) + 10 MP f/2.4 telephoto (3x, OIS) + 12 MP f/2.2 ultrawide",
   "OS": "Android 13, One UI 5.1.1",
   "Protection": "Gorilla Glass Victus 2 (cover)",
   "Resolution": "1812 x 2176 pixels (main); 904 x 2316 pixels (cover)",
   "Selfie camera": "4 MP f/1.8 under-display (main) + 10 MP f/2.2 (cover)",
   "USB": "USB-C 3.2",
   "Video": "8K up to 24fps, 4K up to 60fps",
   "WLAN": "Wi-Fi 6E, tri-band",
   "Water resistance": "IPX8 (up to 1.5m for 30 min)",
   "Weight": "253 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "galaxy-a16",
  "category": "mobile",
  "name": "Samsung Galaxy A16",
  "brand": "Samsung",
  "price": 18999,
  "specs": {
   "Year": "2024",
   "Display": "6.7\" AMOLED 90Hz",
   "Processor": "Dimensity 6300",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+5+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-a35",
  "category": "mobile",
  "name": "Samsung Galaxy A35",
  "brand": "Samsung",
  "price": 30999,
  "specs": {
   "Year": "2024",
   "Display": "6.6\" AMOLED 120Hz",
   "Processor": "Exynos 1380",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8+5 MP",
   "Battery": "5000 mAh",
   "Announced": "2024, March 11",
   "Bluetooth": "5.3",
   "Build": "Gorilla Glass Victus+ front, glass back, plastic frame",
   "CPU": "Exynos 1380, octa-core (4x2.4 GHz Cortex-A78 + 4x2.0 GHz Cortex-A55)",
   "Card slot": "microSDXC (shared SIM slot)",
   "Charging": "25W wired",
   "Dimensions": "161.7 x 78 x 8.2 mm",
   "GPU": "Mali-G68 MP5",
   "Main camera": "Triple: 50 MP f/1.8 wide (OIS) + 8 MP f/2.2 ultrawide + 5 MP f/2.4 macro",
   "OS": "Android 14, One UI 6.1",
   "Protection": "Corning Gorilla Glass Victus+",
   "Resolution": "1080 x 2340 pixels",
   "Selfie camera": "13 MP f/2.2",
   "USB": "USB-C 2.0",
   "Video": "4K up to 30fps",
   "WLAN": "Wi-Fi 6, dual-band",
   "Water resistance": "IP67 (up to 1m for 30 min)",
   "Weight": "209 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-a55",
  "category": "mobile",
  "name": "Samsung Galaxy A55",
  "brand": "Samsung",
  "price": 39999,
  "specs": {
   "Year": "2024",
   "Display": "6.6\" AMOLED 120Hz",
   "Processor": "Exynos 1480",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+12+5 MP",
   "Battery": "5000 mAh",
   "Announced": "2024, March 11",
   "Bluetooth": "5.3",
   "Build": "Gorilla Glass Victus+ front and back, aluminium frame",
   "CPU": "Exynos 1480, octa-core (4x2.7 GHz Cortex-A78 + 4x2.0 GHz Cortex-A55)",
   "Card slot": "microSDXC (shared SIM slot)",
   "Charging": "25W wired",
   "Dimensions": "161.1 x 77.4 x 8.2 mm",
   "GPU": "Xclipse 530",
   "Main camera": "Triple: 50 MP f/1.8 wide (OIS) + 12 MP f/2.2 ultrawide + 5 MP f/2.4 macro",
   "OS": "Android 14, One UI 6.1",
   "Protection": "Corning Gorilla Glass Victus+",
   "Resolution": "1080 x 2340 pixels",
   "Selfie camera": "32 MP f/2.2",
   "USB": "USB-C 2.0",
   "Video": "4K up to 30fps",
   "WLAN": "Wi-Fi 6, dual-band",
   "Water resistance": "IP67 (up to 1m for 30 min)",
   "Weight": "213 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-m15",
  "category": "mobile",
  "name": "Samsung Galaxy M15",
  "brand": "Samsung",
  "price": 13499,
  "specs": {
   "Year": "2024",
   "Display": "6.5\" AMOLED 90Hz",
   "Processor": "Dimensity 6100+",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50+5+2 MP",
   "Battery": "6000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "galaxy-m35",
  "category": "mobile",
  "name": "Samsung Galaxy M35",
  "brand": "Samsung",
  "price": 19999,
  "specs": {
   "Year": "2024",
   "Display": "6.6\" AMOLED 120Hz",
   "Processor": "Exynos 1380",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "6000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "galaxy-m55",
  "category": "mobile",
  "name": "Samsung Galaxy M55",
  "brand": "Samsung",
  "price": 26999,
  "specs": {
   "Year": "2024",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Snapdragon 7 Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-s24",
  "category": "mobile",
  "name": "Samsung Galaxy S24",
  "brand": "Samsung",
  "price": 62999,
  "specs": {
   "Year": "2024",
   "Display": "6.2\" AMOLED 120Hz",
   "Processor": "Exynos 2400",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50+10+12 MP",
   "Battery": "4000 mAh",
   "Announced": "2024, January 17",
   "Bluetooth": "5.3",
   "Build": "Gorilla Glass Victus 2 front and back, aluminium frame",
   "CPU": "Exynos 2400 (most regions) / Snapdragon 8 Gen 3 (North America and East Asia)",
   "Card slot": "No",
   "Charging": "25W wired, 15W wireless, 4.5W reverse wireless",
   "Dimensions": "147 x 70.6 x 7.6 mm",
   "GPU": "Xclipse 940 (Exynos) / Adreno 750 (Snapdragon)",
   "Main camera": "Triple: 50 MP f/1.8 wide (OIS) + 10 MP f/2.4 telephoto (3x, OIS) + 12 MP f/2.2 ultrawide",
   "OS": "Android 14, One UI 6.1",
   "Protection": "Corning Gorilla Glass Victus 2",
   "Resolution": "1080 x 2340 pixels",
   "Selfie camera": "12 MP f/2.2",
   "USB": "USB-C 3.2",
   "Video": "8K up to 30fps, 4K up to 60fps",
   "WLAN": "Wi-Fi 6E, tri-band",
   "Water resistance": "IP68 (up to 1.5m for 30 min)",
   "Weight": "168 g"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "galaxy-s24-fe",
  "category": "mobile",
  "name": "Samsung Galaxy S24 FE",
  "brand": "Samsung",
  "price": 59999,
  "specs": {
   "Year": "2024",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Exynos 2400e",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8+12 MP",
   "Battery": "4700 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-s24-ultra",
  "category": "mobile",
  "name": "Samsung Galaxy S24 Ultra",
  "brand": "Samsung",
  "price": 129999,
  "specs": {
   "Year": "2024",
   "Display": "6.8\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 3",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "200+50+10+12 MP",
   "Battery": "5000 mAh",
   "Announced": "2024, January 17",
   "Bluetooth": "5.3",
   "Build": "Titanium frame",
   "Charging": "45W wired, 15W Qi wireless, 4.5W reverse",
   "Colors": "Titanium Black, Grey, Violet, Yellow",
   "Dimensions": "162.3 x 79 x 8.6 mm",
   "Loudspeaker": "Stereo speakers, Dolby Atmos",
   "Main camera": "200 MP f/1.7 23mm + 50 MP f/3.4 115mm 5x periscope + 10 MP f/2.4 70mm 3x telephoto + 12 MP f/2.2 13mm ultrawide",
   "NFC": "Yes",
   "OS": "Android 14, One UI 6.1",
   "Positioning": "GPS, GLONASS, BeiDou, Galileo",
   "Protection": "Gorilla Glass Armor",
   "Resolution": "3120 x 1440 pixels",
   "SIM": "Nano-SIM + eSIM (region dependent)",
   "Selfie camera": "12 MP f/2.2",
   "Selfie video": "4K at 30/60fps",
   "Sensors": "Ultrasonic fingerprint, accelerometer, gyro, barometer, compass, proximity",
   "Technology": "GSM / HSPA / LTE / 5G NR",
   "USB": "USB-C 3.2",
   "Video": "8K at 30fps",
   "WLAN": "Wi-Fi 7 tri-band",
   "Water resistance": "IP68",
   "Weight": "233 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "galaxy-s24-plus",
  "category": "mobile",
  "name": "Samsung Galaxy S24+",
  "brand": "Samsung",
  "price": 99999,
  "specs": {
   "Year": "2024",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Exynos 2400",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50+10+12 MP",
   "Battery": "4900 mAh",
   "Announced": "2024, January 17",
   "Bluetooth": "5.3",
   "Build": "Aluminum, matte glass",
   "Charging": "45W wired, 15W Qi wireless, 4.5W reverse",
   "Colors": "Onyx Black, Marble Grey, Cobalt Violet, Amber Yellow",
   "Dimensions": "158.5 x 75.9 x 7.7 mm",
   "Loudspeaker": "Stereo speakers, Dolby Atmos",
   "Main camera": "50 MP f/1.8 23mm + 10 MP f/2.4 70mm 3x telephoto + 12 MP f/2.2 13mm ultrawide",
   "NFC": "Yes",
   "OS": "Android 14, One UI 6.1",
   "Positioning": "GPS, GLONASS, BeiDou, Galileo",
   "Protection": "Gorilla Glass Victus 2",
   "Resolution": "3120 x 1440 pixels",
   "SIM": "Nano-SIM + eSIM (region dependent)",
   "Selfie camera": "12 MP f/2.2",
   "Selfie video": "4K at 30/60fps",
   "Sensors": "Ultrasonic fingerprint, accelerometer, gyro, barometer, compass, proximity",
   "Technology": "GSM / HSPA / LTE / 5G NR",
   "USB": "USB-C 3.2",
   "Video": "8K at 30fps",
   "WLAN": "Wi-Fi 6E tri-band",
   "Water resistance": "IP68",
   "Weight": "197 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "galaxy-zflip6",
  "category": "mobile",
  "name": "Samsung Galaxy Z Flip 6",
  "brand": "Samsung",
  "price": 109999,
  "specs": {
   "Year": "2024",
   "Display": "6.7\" foldable AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 3",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP + 12 MP",
   "Battery": "4000 mAh",
   "Announced": "2024, July 10",
   "Bluetooth": "5.3",
   "Build": "Aluminum frame, Gorilla Glass Victus 2 cover/back",
   "Card slot": "No",
   "Charging": "25W wired, 15W wireless, 4.5W reverse",
   "Colors": "Yellow, Silver Shadow, Mint, Blue",
   "Dimensions": "165.1 x 71.9 x 6.9 mm unfolded, 85.1 x 71.9 x 14.9 mm folded",
   "Loudspeaker": "Stereo speakers",
   "Main camera": "50 MP f/1.8 23mm + 12 MP f/2.2 ultrawide",
   "OS": "Android 14, One UI 6.1.1",
   "Positioning": "GPS, Galileo, GLONASS, BDS, QZSS",
   "Protection": "Ultra Thin Glass, Gorilla Glass Victus 2 cover",
   "Resolution": "1080 x 2640 main, 720 x 748 cover",
   "SIM": "Nano-SIM + eSIM",
   "Selfie camera": "10 MP f/2.2",
   "Selfie video": "4K at 60fps",
   "Sensors": "Side fingerprint, accelerometer, gyro, compass, barometer",
   "Technology": "GSM / HSPA / LTE / 5G",
   "USB": "USB Type-C 3.2",
   "Video": "4K at 30/60fps",
   "WLAN": "Wi-Fi 6E tri-band",
   "Water resistance": "IP48, up to 1.5m for 30 min",
   "Weight": "187 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "galaxy-zfold6",
  "category": "mobile",
  "name": "Samsung Galaxy Z Fold 6",
  "brand": "Samsung",
  "price": 164999,
  "specs": {
   "Year": "2024",
   "Display": "7.6\" foldable AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 3",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50+10+12 MP",
   "Battery": "4400 mAh",
   "Announced": "2024, July 10",
   "Bluetooth": "5.3",
   "Build": "Aluminum frame, Gorilla Glass Victus 2 cover/back",
   "Card slot": "No",
   "Charging": "25W wired, 15W wireless, 4.5W reverse",
   "Colors": "Silver Shadow, Pink, Navy, Black, White",
   "Dimensions": "153.5 x 68.1 x 12.1 mm folded, 153.5 x 132.6 x 5.6 mm unfolded",
   "Loudspeaker": "Stereo speakers",
   "Main camera": "50 MP f/1.8 23mm + 10 MP f/2.4 66mm 3x telephoto + 12 MP f/2.2 ultrawide",
   "OS": "Android 14, One UI 6.1.1",
   "Protection": "Ultra Thin Glass, Gorilla Glass Victus 2 cover",
   "Resolution": "1856 x 2160 main, 968 x 2376 cover",
   "Selfie camera": "4 MP under-display + 10 MP cover",
   "Selfie video": "4K at 30/60fps",
   "Technology": "GSM / HSPA / LTE / 5G",
   "USB": "USB Type-C 3.2",
   "Video": "8K at 30fps, 4K at 60fps",
   "WLAN": "Wi-Fi 6E tri-band",
   "Water resistance": "IP48, up to 1.5m for 30 min",
   "Weight": "239 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "galaxy-a26",
  "category": "mobile",
  "name": "Samsung Galaxy A26",
  "brand": "Samsung",
  "price": 24999,
  "specs": {
   "Year": "2025",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Exynos 1380",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-a36",
  "category": "mobile",
  "name": "Samsung Galaxy A36",
  "brand": "Samsung",
  "price": 32999,
  "specs": {
   "Year": "2025",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Snapdragon 6 Gen 3",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8+5 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-a56",
  "category": "mobile",
  "name": "Samsung Galaxy A56",
  "brand": "Samsung",
  "price": 41999,
  "specs": {
   "Year": "2025",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Exynos 1580",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+12+5 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-m06",
  "category": "mobile",
  "name": "Samsung Galaxy M06",
  "brand": "Samsung",
  "price": 9499,
  "specs": {
   "Year": "2025",
   "Display": "6.7\" LCD 90Hz",
   "Processor": "Dimensity 6300",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "galaxy-m16",
  "category": "mobile",
  "name": "Samsung Galaxy M16",
  "brand": "Samsung",
  "price": 11499,
  "specs": {
   "Year": "2025",
   "Display": "6.7\" AMOLED 90Hz",
   "Processor": "Dimensity 6300",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50+5+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "galaxy-s25",
  "category": "mobile",
  "name": "Samsung Galaxy S25",
  "brand": "Samsung",
  "price": 80999,
  "specs": {
   "Year": "2025",
   "Display": "6.2\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Elite",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50+10+12 MP",
   "Battery": "4000 mAh",
   "Announced": "2025, January 22",
   "Bluetooth": "5.4",
   "Build": "Gorilla Glass Victus 2 front and back, aluminium frame",
   "CPU": "Snapdragon 8 Elite for Galaxy, octa-core (2x4.47 GHz Oryon + 6x3.53 GHz Oryon)",
   "Card slot": "No",
   "Charging": "25W wired, 15W Qi2-ready wireless, 4.5W reverse wireless",
   "Dimensions": "146.9 x 70.5 x 7.2 mm",
   "GPU": "Adreno 830",
   "Main camera": "Triple: 50 MP f/1.8 wide (OIS) + 10 MP f/2.4 telephoto (3x, OIS) + 12 MP f/2.2 ultrawide",
   "OS": "Android 15, One UI 7",
   "Protection": "Corning Gorilla Glass Victus 2",
   "Resolution": "1080 x 2340 pixels",
   "Selfie camera": "12 MP f/2.2",
   "USB": "USB-C 3.2",
   "Video": "8K up to 30fps, 4K up to 60fps",
   "WLAN": "Wi-Fi 6E, tri-band",
   "Water resistance": "IP68 (up to 1.5m for 30 min)",
   "Weight": "162 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "galaxy-s25-edge",
  "category": "mobile",
  "name": "Samsung Galaxy S25 Edge",
  "brand": "Samsung",
  "price": 109999,
  "specs": {
   "Year": "2025",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Elite",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "200+12 MP",
   "Battery": "3900 mAh",
   "Announced": "2025, May 13",
   "Bluetooth": "5.4",
   "Charging": "25W wired, 15W Qi2 wireless, 4.5W reverse",
   "Colors": "Titanium Icyblue, Silver, Jetblack",
   "Dimensions": "158.2 x 75.6 x 5.8 mm",
   "Loudspeaker": "Stereo speakers, Dolby Atmos",
   "Main camera": "200 MP f/1.7 24mm OIS + 12 MP f/2.2 ultrawide",
   "OS": "Android 15, One UI 7",
   "Protection": "Gorilla Glass Ceramic 2",
   "Resolution": "3120 x 1440 pixels",
   "SIM": "Nano-SIM + eSIM (region dependent)",
   "Selfie camera": "12 MP f/2.2",
   "Selfie video": "4K at 30/60fps",
   "Sensors": "Ultrasonic fingerprint, accelerometer, gyro, barometer, compass, proximity",
   "Technology": "GSM / HSPA / LTE / 5G",
   "WLAN": "Wi-Fi 7 tri-band",
   "Water resistance": "IP68",
   "Weight": "163 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "galaxy-s25-fe",
  "category": "mobile",
  "name": "Samsung Galaxy S25 FE",
  "brand": "Samsung",
  "price": 59999,
  "specs": {
   "Year": "2025",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Exynos 2400",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8+12 MP",
   "Battery": "4900 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "galaxy-s25-ultra",
  "category": "mobile",
  "name": "Samsung Galaxy S25 Ultra",
  "brand": "Samsung",
  "price": 129999,
  "specs": {
   "Year": "2025",
   "Display": "6.9\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Elite",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "200+50+10+50 MP",
   "Battery": "5000 mAh",
   "Announced": "2025, January 22",
   "Bluetooth": "5.4",
   "Build": "Titanium body, glass back",
   "Charging": "45W wired, 15W Qi2 wireless, 4.5W reverse",
   "Colors": "Titanium Silverblue, Black, Whitesilver, Gray",
   "Dimensions": "162.8 x 77.6 x 8.2 mm",
   "Loudspeaker": "Stereo speakers, Dolby Atmos",
   "Main camera": "200 MP f/1.7 24mm + 50 MP f/3.4 111mm 5x periscope + 10 MP f/2.4 67mm 3x telephoto + 50 MP f/1.9 ultrawide",
   "NFC": "Yes",
   "OS": "Android 15, One UI 7",
   "Protection": "Gorilla Glass Armor 2",
   "Resolution": "3120 x 1440 pixels",
   "SIM": "Nano-SIM + eSIM (region dependent)",
   "Selfie camera": "12 MP f/2.2",
   "Selfie video": "4K at 30/60fps",
   "Sensors": "Ultrasonic fingerprint, accelerometer, gyro, barometer, compass, proximity",
   "Technology": "GSM / HSPA / LTE / 5G",
   "USB": "USB Type-C 3.2",
   "Video": "8K at 30fps",
   "WLAN": "Wi-Fi 7 tri-band",
   "Water resistance": "IP68, up to 1.5m for 30 min",
   "Weight": "218 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "galaxy-s25-plus",
  "category": "mobile",
  "name": "Samsung Galaxy S25+",
  "brand": "Samsung",
  "price": 99999,
  "specs": {
   "Year": "2025",
   "Display": "6.7\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Elite",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50+10+12 MP",
   "Battery": "4900 mAh",
   "Announced": "2025, January 22",
   "Bluetooth": "5.4",
   "Build": "Aluminum body, glass back",
   "Charging": "45W wired, 15W Qi2 wireless, 4.5W reverse",
   "Colors": "Icyblue, Mint, Navy, Silver Shadow",
   "Dimensions": "158.4 x 75.8 x 7.3 mm",
   "Loudspeaker": "Stereo speakers, Dolby Atmos",
   "Main camera": "50 MP f/1.8 24mm + 10 MP f/2.4 67mm 3x telephoto + 12 MP f/2.2 13mm ultrawide",
   "NFC": "Yes",
   "OS": "Android 15, One UI 7",
   "Protection": "Gorilla Glass Victus 2",
   "Resolution": "3120 x 1440 pixels",
   "SIM": "Nano-SIM + eSIM (region dependent)",
   "Selfie camera": "12 MP f/2.2",
   "Selfie video": "4K at 30/60fps",
   "Sensors": "Ultrasonic fingerprint, accelerometer, gyro, barometer, compass, proximity",
   "Technology": "GSM / HSPA / LTE / 5G",
   "USB": "USB Type-C 3.2",
   "Video": "8K at 30fps",
   "WLAN": "Wi-Fi 7 tri-band",
   "Water resistance": "IP68, up to 1.5m for 30 min",
   "Weight": "190 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "galaxy-zflip7",
  "category": "mobile",
  "name": "Samsung Galaxy Z Flip 7",
  "brand": "Samsung",
  "price": 109999,
  "specs": {
   "Year": "2025",
   "Display": "6.9\" foldable AMOLED 120Hz",
   "Processor": "Exynos 2500",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP + 12 MP",
   "Battery": "4300 mAh",
   "Announced": "2025, July 9",
   "Bluetooth": "5.4",
   "Build": "Glass back, aluminum frame",
   "Charging": "25W wired, 15W wireless, 4.5W reverse",
   "Colors": "Jet Black, Blue Shadow, Coral Red, Mint",
   "Dimensions": "166.7 x 75.2 x 6.5 mm unfolded, 85.5 x 75.2 x 13.7 mm folded",
   "Loudspeaker": "Stereo speakers",
   "Main camera": "50 MP f/1.8 23mm + 12 MP f/2.2 ultrawide",
   "OS": "Android 16, One UI 8",
   "Positioning": "GPS, Galileo, GLONASS, BDS, QZSS",
   "Protection": "Ultra Thin Glass, Gorilla Glass Victus 2 cover",
   "Resolution": "1080 x 2520 main, 948 x 1048 cover",
   "SIM": "Nano-SIM + eSIM",
   "Selfie camera": "10 MP f/2.2",
   "Selfie video": "4K at 30/60fps",
   "Sensors": "Side fingerprint, accelerometer, gyro, compass, barometer",
   "Technology": "GSM / HSPA / LTE / 5G",
   "USB": "USB Type-C 3.2",
   "Video": "4K at 30/60fps",
   "WLAN": "Wi-Fi 7 tri-band",
   "Water resistance": "IP48, up to 1.5m for 30 min",
   "Weight": "188 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "galaxy-zfold7",
  "category": "mobile",
  "name": "Samsung Galaxy Z Fold 7",
  "brand": "Samsung",
  "price": 174999,
  "specs": {
   "Year": "2025",
   "Display": "8\" foldable AMOLED 120Hz",
   "Processor": "Snapdragon 8 Elite",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "200+10+12 MP",
   "Battery": "4400 mAh",
   "Announced": "2025, July 9",
   "Bluetooth": "5.4",
   "Charging": "25W wired, 15W wireless, 4.5W reverse",
   "Colors": "Jet Black, Blue, Silver Shadow, Mint",
   "Dimensions": "158.4 x 72.8 x 8.9 mm folded, 158.4 x 143.2 x 4.2 mm unfolded",
   "Loudspeaker": "Stereo speakers",
   "Main camera": "200 MP f/1.7 24mm + 10 MP f/2.4 67mm 3x telephoto + 12 MP f/2.2 ultrawide",
   "OS": "Android 16, One UI 8",
   "Positioning": "GPS, Galileo, GLONASS, BDS, QZSS",
   "Protection": "Ultra Thin Glass, Gorilla Glass Ceramic 2 cover",
   "Resolution": "1968 x 2184 main, 1080 x 2520 cover",
   "SIM": "Dual nano-SIM + eSIM (region dependent)",
   "Selfie camera": "10 MP f/2.2 main + 10 MP f/2.2 cover",
   "Selfie video": "4K at 30/60fps",
   "Technology": "GSM / HSPA / LTE / 5G",
   "USB": "USB Type-C 3.2",
   "Video": "8K at 30fps, 4K at 60fps",
   "WLAN": "Wi-Fi 7 tri-band",
   "Water resistance": "IP48, up to 1.5m for 30 min",
   "Weight": "215 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "vivo-v9",
  "category": "mobile",
  "name": "Vivo V9",
  "brand": "Vivo",
  "price": 22990,
  "specs": {
   "Year": "2018",
   "Display": "6.3\" LCD",
   "Processor": "Snapdragon 626",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "16+5 MP",
   "Battery": "3260 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "vivo-v15-pro",
  "category": "mobile",
  "name": "Vivo V15 Pro",
  "brand": "Vivo",
  "price": 28990,
  "specs": {
   "Year": "2019",
   "Display": "6.39\" AMOLED",
   "Processor": "Snapdragon 675",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48+8+5 MP",
   "Battery": "3700 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "vivo-v20",
  "category": "mobile",
  "name": "Vivo V20",
  "brand": "Vivo",
  "price": 24990,
  "specs": {
   "Year": "2020",
   "Display": "6.44\" AMOLED",
   "Processor": "Snapdragon 720G",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64+8+2 MP",
   "Battery": "4000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-x60",
  "category": "mobile",
  "name": "Vivo X60",
  "brand": "Vivo",
  "price": 37990,
  "specs": {
   "Year": "2021",
   "Display": "6.56\" AMOLED 120Hz",
   "Processor": "Snapdragon 870",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48+13+13 MP",
   "Battery": "4300 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-x70-pro",
  "category": "mobile",
  "name": "Vivo X70 Pro",
  "brand": "Vivo",
  "price": 46990,
  "specs": {
   "Year": "2021",
   "Display": "6.56\" AMOLED 120Hz",
   "Processor": "Dimensity 1200",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+12+12+8 MP",
   "Battery": "4450 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-y21",
  "category": "mobile",
  "name": "Vivo Y21",
  "brand": "Vivo",
  "price": 15490,
  "specs": {
   "Year": "2021",
   "Display": "6.51\" LCD",
   "Processor": "Helio P35",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "vivo-y33s",
  "category": "mobile",
  "name": "Vivo Y33s",
  "brand": "Vivo",
  "price": 17990,
  "specs": {
   "Year": "2021",
   "Display": "6.58\" LCD",
   "Processor": "Helio G80",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+2+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-t1",
  "category": "mobile",
  "name": "Vivo T1",
  "brand": "Vivo",
  "price": 15990,
  "specs": {
   "Year": "2022",
   "Display": "6.44\" AMOLED",
   "Processor": "Snapdragon 695",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50+2+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "vivo-v23",
  "category": "mobile",
  "name": "Vivo V23",
  "brand": "Vivo",
  "price": 29990,
  "specs": {
   "Year": "2022",
   "Display": "6.44\" AMOLED",
   "Processor": "Dimensity 920",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64+8+2 MP",
   "Battery": "4200 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-x80",
  "category": "mobile",
  "name": "Vivo X80",
  "brand": "Vivo",
  "price": 54999,
  "specs": {
   "Year": "2022",
   "Display": "6.78\" AMOLED 120Hz",
   "Processor": "Dimensity 9000",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+12+12 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-y75",
  "category": "mobile",
  "name": "Vivo Y75",
  "brand": "Vivo",
  "price": 21990,
  "specs": {
   "Year": "2022",
   "Display": "6.44\" AMOLED",
   "Processor": "Helio G96",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "4050 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-t2",
  "category": "mobile",
  "name": "Vivo T2",
  "brand": "Vivo",
  "price": 18999,
  "specs": {
   "Year": "2023",
   "Display": "6.38\" AMOLED",
   "Processor": "Snapdragon 695",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64+2 MP",
   "Battery": "4500 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "vivo-v27",
  "category": "mobile",
  "name": "Vivo V27",
  "brand": "Vivo",
  "price": 32999,
  "specs": {
   "Year": "2023",
   "Display": "6.78\" AMOLED 120Hz",
   "Processor": "Dimensity 7200",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "4600 mAh",
   "Bluetooth": "5.3",
   "Build": "Glass back",
   "CPU": "MediaTek Dimensity 7200 5G",
   "Charging": "66 W",
   "Colors": "Noble Black, Magic Blue (India)",
   "Dimensions": "164.1 x 74.8 x 7.36 mm (Noble Black), 164.1 x 74.8 x 7.4 mm (Magic Blue)",
   "Main camera": "50 MP Sony IMX766V OIS f/1.88 + 8 MP wide-angle f/2.2 + 2 MP macro f/2.4",
   "NFC": "Not supported (India)",
   "OS": "Funtouch OS 13",
   "Positioning": "GPS, BeiDou, GLONASS, Galileo, NavIC",
   "Resolution": "2400 x 1080",
   "SIM": "2 nano SIMs, dual standby",
   "Selfie camera": "50 MP AF, f/2.45",
   "Sensors": "Accelerometer, ambient light, proximity, e-compass, gyroscope, in-display fingerprint",
   "Technology": "GSM, WCDMA, FDD/TDD LTE, 5G NR",
   "USB": "Type-C, OTG",
   "WLAN": "Wi-Fi 2.4/5 GHz",
   "Weight": "180 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-v29",
  "category": "mobile",
  "name": "Vivo V29",
  "brand": "Vivo",
  "price": 32999,
  "specs": {
   "Year": "2023",
   "Display": "6.78\" AMOLED 120Hz",
   "Processor": "Snapdragon 778G",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "4600 mAh",
   "Bluetooth": "5.2",
   "Build": "Glass back",
   "CPU": "Qualcomm Snapdragon 778G",
   "Charging": "80 W",
   "Colors": "Space Black, Majestic Red, Himalayan Blue (India)",
   "Dimensions": "164.18 x 74.37 x 7.46 mm",
   "Main camera": "50 MP OIS f/1.88 + 8 MP wide-angle f/2.2 + 2 MP bokeh f/2.4",
   "OS": "Funtouch OS 13 Global",
   "Positioning": "GPS",
   "Resolution": "2800 x 1260 AMOLED",
   "SIM": "2 nano SIMs, dual standby",
   "Selfie camera": "50 MP AF, f/2.0",
   "Technology": "GSM, WCDMA, FDD/TDD LTE, 5G NR",
   "USB": "Type-C, OTG",
   "WLAN": "Wi-Fi 2.4/5 GHz",
   "Weight": "186 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-x90",
  "category": "mobile",
  "name": "Vivo X90",
  "brand": "Vivo",
  "price": 59999,
  "specs": {
   "Year": "2023",
   "Display": "6.78\" AMOLED 120Hz",
   "Processor": "Dimensity 9200",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50+12+12 MP",
   "Battery": "4810 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "vivo-y200",
  "category": "mobile",
  "name": "Vivo Y200",
  "brand": "Vivo",
  "price": 21999,
  "specs": {
   "Year": "2023",
   "Display": "6.67\" AMOLED",
   "Processor": "Snapdragon 4 Gen 2",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64+2 MP",
   "Battery": "4800 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-t3",
  "category": "mobile",
  "name": "Vivo T3",
  "brand": "Vivo",
  "price": 19999,
  "specs": {
   "Year": "2024",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Dimensity 7200",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+2 MP",
   "Battery": "5000 mAh",
   "Bluetooth": "5.3",
   "CPU": "MediaTek Dimensity 7200",
   "Card slot": "microSD in second SIM slot",
   "Charging": "44 W",
   "Colors": "Cosmic Blue, Crystal Flake",
   "Dimensions": "163.17 x 75.81 x 7.83 mm (Cosmic Blue), 163.17 x 75.81 x 7.95 mm (Crystal Flake)",
   "Loudspeaker": "Dual stereo speakers",
   "Main camera": "50 MP OIS f/1.79 + 2 MP f/2.4",
   "OS": "Funtouch OS 14, based on Android 14",
   "Positioning": "GPS, BeiDou, GLONASS, Galileo, QZSS",
   "Resolution": "2400 x 1080 AMOLED",
   "SIM": "1 nano SIM + 1 nano SIM/microSD",
   "Selfie camera": "16 MP, f/2.0",
   "Sensors": "Accelerometer, ambient light, proximity, e-compass, gyroscope, in-display optical fingerprint",
   "Technology": "GSM, WCDMA, FDD/TDD LTE, 5G NR",
   "USB": "Type-C, OTG",
   "Video": "4K recording with OIS",
   "WLAN": "Wi-Fi 2.4/5 GHz",
   "Weight": "185.5 g (Cosmic Blue), 188 g (Crystal Flake)"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-t3-pro",
  "category": "mobile",
  "name": "Vivo T3 Pro",
  "brand": "Vivo",
  "price": 24999,
  "specs": {
   "Year": "2024",
   "Display": "6.77\" AMOLED 120Hz",
   "Processor": "Snapdragon 7 Gen 3",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8 MP",
   "Battery": "5500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-v30",
  "category": "mobile",
  "name": "Vivo V30",
  "brand": "Vivo",
  "price": 33999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\" AMOLED 120Hz",
   "Processor": "Snapdragon 7 Gen 3",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+50 MP",
   "Battery": "5000 mAh",
   "Bluetooth": "5.4",
   "Build": "Glass back",
   "CPU": "Qualcomm Snapdragon 7 Gen 3",
   "Charging": "80 W",
   "Colors": "Andaman Blue, Peacock Green, Classic Black (India)",
   "Dimensions": "164.36 x 75.1 x 7.45 mm",
   "Main camera": "50 MP AF+OIS main f/1.88 + 50 MP AF wide-angle f/2.0",
   "NFC": "Not supported",
   "OS": "Funtouch OS 14 Global, based on Android 14",
   "Positioning": "GPS",
   "Resolution": "2800 x 1260 AMOLED, 120 Hz",
   "SIM": "2 nano SIMs, 5G+5G dual standby",
   "Selfie camera": "50 MP AF, f/2.0",
   "Sensors": "Accelerometer, ambient light, proximity, e-compass, gyroscope",
   "Technology": "GSM, WCDMA, FDD/TDD LTE, 5G NR",
   "USB": "Type-C, OTG",
   "WLAN": "Wi-Fi 2.4/5 GHz",
   "Weight": "186 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-v40",
  "category": "mobile",
  "name": "Vivo V40",
  "brand": "Vivo",
  "price": 34999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\" AMOLED 120Hz",
   "Processor": "Snapdragon 7 Gen 3",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+50 MP",
   "Battery": "5500 mAh",
   "Bluetooth": "5.4",
   "Build": "Glass back",
   "CPU": "Qualcomm Snapdragon 7 Gen 3",
   "Charging": "80 W",
   "Colors": "Ganges Blue, Lotus Purple, Titanium Grey (India)",
   "Dimensions": "164.16 x 74.93 x 7.58 mm",
   "Main camera": "50 MP ZEISS OIS main f/1.88 + 50 MP ZEISS ultra-wide AF f/2.0",
   "NFC": "Not supported (India)",
   "OS": "Funtouch OS 14 Global, based on Android 14",
   "Positioning": "GPS",
   "Resolution": "2800 x 1260 AMOLED, 120 Hz",
   "SIM": "2 nano SIMs, 5G+5G dual standby",
   "Selfie camera": "50 MP ZEISS AF, f/2.0",
   "Sensors": "Accelerometer, ambient light, proximity, e-compass, gyroscope",
   "Technology": "GSM, WCDMA, FDD/TDD LTE, 5G NR",
   "USB": "Type-C, OTG",
   "WLAN": "Wi-Fi 2.4/5 GHz",
   "Water resistance": "IP68 and IP69",
   "Weight": "190 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-v40-pro",
  "category": "mobile",
  "name": "Vivo V40 Pro",
  "brand": "Vivo",
  "price": 49999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\" AMOLED 120Hz",
   "Processor": "Dimensity 9200+",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50+50+50 MP",
   "Battery": "5500 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "vivo-x-fold3-pro",
  "category": "mobile",
  "name": "Vivo X Fold 3 Pro",
  "brand": "Vivo",
  "price": 159999,
  "specs": {
   "Year": "2024",
   "Display": "8.03\" foldable AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 3",
   "RAM": "16 GB",
   "Storage": "512 GB",
   "Camera": "50+64+50 MP",
   "Battery": "5700 mAh",
   "Bluetooth": "5.4",
   "Build": "Glass front, glass fiber back, aluminium frame",
   "Colors": "Celestial Black, Lunar White",
   "Dimensions": "159.96 x 72.55 x 11.20 mm folded, 159.96 x 142.40 x 5.20 mm unfolded",
   "Main camera": "50 MP f/1.68 main OIS + 50 MP f/2.0 ultrawide + 64 MP f/2.57 3x telephoto OIS",
   "NFC": "Yes",
   "OS": "Android 14, Funtouch OS 14",
   "Positioning": "GPS, BeiDou, GLONASS, Galileo, QZSS, NavIC",
   "Resolution": "2480 x 2200 main, 2748 x 1172 cover",
   "SIM": "Dual nano-SIM",
   "Selfie camera": "32 MP cover + 32 MP main",
   "Sensors": "Fingerprint, accelerometer, gyro, compass, proximity, IR blaster",
   "Technology": "GSM / HSPA / LTE / 5G",
   "USB": "USB Type-C 3.2",
   "WLAN": "Wi-Fi 6",
   "Weight": "236 g"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "vivo-x100",
  "category": "mobile",
  "name": "Vivo X100",
  "brand": "Vivo",
  "price": 63999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\" AMOLED 120Hz",
   "Processor": "Dimensity 9300",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50+64+50 MP",
   "Battery": "5000 mAh",
   "Bluetooth": "5.4",
   "Build": "Glass",
   "CPU": "MediaTek Dimensity 9300",
   "Charging": "120 W FlashCharge",
   "Colors": "Stargaze Blue, Asteroid Black (India)",
   "Dimensions": "164.05 x 75.19 x 8.49 mm",
   "Main camera": "50 MP Sony IMX920 OIS + 50 MP wide-angle AF + 64 MP telephoto OIS, 3x optical zoom",
   "OS": "Funtouch OS 14, Android 14",
   "Resolution": "2800 x 1260 AMOLED, up to 120 Hz",
   "SIM": "2 nano SIMs, dual standby",
   "Selfie camera": "32 MP, f/2.0",
   "Technology": "GSM, WCDMA, FDD/TDD LTE, 5G NR",
   "USB": "Type-C, USB 2.0",
   "WLAN": "Wi-Fi 2.4/5.0/6.0 GHz",
   "Water resistance": "IP68",
   "Weight": "Approx. 206 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "vivo-x200",
  "category": "mobile",
  "name": "Vivo X200",
  "brand": "Vivo",
  "price": 65999,
  "specs": {
   "Year": "2024",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Dimensity 9400",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50+50+50 MP",
   "Battery": "5800 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "vivo-x200-pro",
  "category": "mobile",
  "name": "Vivo X200 Pro",
  "brand": "Vivo",
  "price": 94999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\" AMOLED 120Hz",
   "Processor": "Dimensity 9400",
   "RAM": "16 GB",
   "Storage": "512 GB",
   "Camera": "50+200+50 MP",
   "Battery": "6000 mAh",
   "Bluetooth": "5.4",
   "Build": "Glass fiber back",
   "Card slot": "No",
   "Charging": "90W wired, 30W wireless",
   "Colors": "Titanium Gray, Cosmos Black",
   "Dimensions": "162.36 x 75.95 x 8.49 mm",
   "Main camera": "50 MP f/1.57 main OIS + 50 MP f/2.0 ultrawide + 200 MP f/2.67 3.7x telephoto OIS",
   "NFC": "Yes",
   "OS": "Android 15, Funtouch OS 15",
   "Positioning": "GPS, BeiDou, GLONASS, Galileo, QZSS, NavIC",
   "Resolution": "2800 x 1260 pixels",
   "SIM": "Dual nano-SIM",
   "Selfie camera": "32 MP f/2.0",
   "Sensors": "Fingerprint, accelerometer, gyro, compass, proximity, IR blaster",
   "Technology": "GSM / HSPA / LTE / 5G",
   "USB": "USB Type-C 3.2",
   "Video": "8K / 4K recording",
   "WLAN": "Wi-Fi 6",
   "Water resistance": "IP68/IP69",
   "Weight": "223/228 g"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "vivo-y28",
  "category": "mobile",
  "name": "Vivo Y28",
  "brand": "Vivo",
  "price": 13999,
  "specs": {
   "Year": "2024",
   "Display": "6.68\" LCD 90Hz",
   "Processor": "Dimensity 6020",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50+2 MP",
   "Battery": "6000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "mi-4i",
  "category": "mobile",
  "name": "Xiaomi Mi 4i",
  "brand": "Xiaomi",
  "price": 12999,
  "specs": {
   "Year": "2015",
   "Display": "5\" LCD",
   "Processor": "Snapdragon 615",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "3120 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "mi-5",
  "category": "mobile",
  "name": "Xiaomi Mi 5",
  "brand": "Xiaomi",
  "price": 24999,
  "specs": {
   "Year": "2016",
   "Display": "5.15\" LCD",
   "Processor": "Snapdragon 820",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "16 MP",
   "Battery": "3000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "mi-6",
  "category": "mobile",
  "name": "Xiaomi Mi 6",
  "brand": "Xiaomi",
  "price": 29999,
  "specs": {
   "Year": "2017",
   "Display": "5.15\" LCD",
   "Processor": "Snapdragon 835",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "12+12 MP",
   "Battery": "3350 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "mi-a1",
  "category": "mobile",
  "name": "Xiaomi Mi A1",
  "brand": "Xiaomi",
  "price": 14999,
  "specs": {
   "Year": "2017",
   "Display": "5.5\" LCD",
   "Processor": "Snapdragon 625",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12+12 MP",
   "Battery": "3080 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "mi-8",
  "category": "mobile",
  "name": "Xiaomi Mi 8",
  "brand": "Xiaomi",
  "price": 29999,
  "specs": {
   "Year": "2018",
   "Display": "6.21\" AMOLED",
   "Processor": "Snapdragon 845",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "12+12 MP",
   "Battery": "3400 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "mi-a2",
  "category": "mobile",
  "name": "Xiaomi Mi A2",
  "brand": "Xiaomi",
  "price": 16999,
  "specs": {
   "Year": "2018",
   "Display": "5.99\" LCD",
   "Processor": "Snapdragon 660",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12+20 MP",
   "Battery": "3010 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "mi-9",
  "category": "mobile",
  "name": "Xiaomi Mi 9",
  "brand": "Xiaomi",
  "price": 32999,
  "specs": {
   "Year": "2019",
   "Display": "6.39\" AMOLED",
   "Processor": "Snapdragon 855",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "48+12+16 MP",
   "Battery": "3300 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "mi-9t",
  "category": "mobile",
  "name": "Xiaomi Mi 9T",
  "brand": "Xiaomi",
  "price": 27999,
  "specs": {
   "Year": "2019",
   "Display": "6.39\" AMOLED",
   "Processor": "Snapdragon 730",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "48+13+8 MP",
   "Battery": "4000 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "mi-a3",
  "category": "mobile",
  "name": "Xiaomi Mi A3",
  "brand": "Xiaomi",
  "price": 12999,
  "specs": {
   "Year": "2019",
   "Display": "6.09\" AMOLED",
   "Processor": "Snapdragon 665",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48+8+2 MP",
   "Battery": "4030 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "mi-10",
  "category": "mobile",
  "name": "Xiaomi Mi 10",
  "brand": "Xiaomi",
  "price": 49999,
  "specs": {
   "Year": "2020",
   "Display": "6.67\" AMOLED 90Hz",
   "Processor": "Snapdragon 865",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "108+13+2+2 MP",
   "Battery": "4780 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "mi-10t",
  "category": "mobile",
  "name": "Xiaomi Mi 10T",
  "brand": "Xiaomi",
  "price": 35999,
  "specs": {
   "Year": "2020",
   "Display": "6.67\" LCD 144Hz",
   "Processor": "Snapdragon 865",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64+13+5 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "mi-10i",
  "category": "mobile",
  "name": "Xiaomi Mi 10i",
  "brand": "Xiaomi",
  "price": 21999,
  "specs": {
   "Year": "2021",
   "Display": "6.67\" LCD 120Hz",
   "Processor": "Snapdragon 750G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "108+8+2+2 MP",
   "Battery": "4820 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "mi-11",
  "category": "mobile",
  "name": "Xiaomi Mi 11",
  "brand": "Xiaomi",
  "price": 49999,
  "specs": {
   "Year": "2021",
   "Display": "6.81\" AMOLED 120Hz",
   "Processor": "Snapdragon 888",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "108+13+5 MP",
   "Battery": "4600 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "mi-11-ultra",
  "category": "mobile",
  "name": "Xiaomi Mi 11 Ultra",
  "brand": "Xiaomi",
  "price": 69999,
  "specs": {
   "Year": "2021",
   "Display": "6.81\" AMOLED 120Hz",
   "Processor": "Snapdragon 888",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50+48+48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "mi-11x",
  "category": "mobile",
  "name": "Xiaomi Mi 11X",
  "brand": "Xiaomi",
  "price": 29999,
  "specs": {
   "Year": "2021",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Snapdragon 870",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48+8+5 MP",
   "Battery": "4520 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "xiaomi-11i",
  "category": "mobile",
  "name": "Xiaomi 11i",
  "brand": "Xiaomi",
  "price": 25999,
  "specs": {
   "Year": "2022",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Dimensity 920",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "108+8+2 MP",
   "Battery": "5160 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "xiaomi-12",
  "category": "mobile",
  "name": "Xiaomi 12",
  "brand": "Xiaomi",
  "price": 49999,
  "specs": {
   "Year": "2022",
   "Display": "6.28\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 1",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50+13+5 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "xiaomi-12-pro",
  "category": "mobile",
  "name": "Xiaomi 12 Pro",
  "brand": "Xiaomi",
  "price": 62999,
  "specs": {
   "Year": "2022",
   "Display": "6.73\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 1",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50+50+50 MP",
   "Battery": "4600 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "xiaomi-13",
  "category": "mobile",
  "name": "Xiaomi 13",
  "brand": "Xiaomi",
  "price": 69999,
  "specs": {
   "Year": "2023",
   "Display": "6.36\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 2",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50+10+12 MP",
   "Battery": "4500 mAh",
   "Announced": "11 December 2022 (first release)",
   "Build": "Glass / silicone-polymer back, aluminium frame",
   "CPU": "Snapdragon 8 Gen 2, octa-core (1x3.2 GHz Cortex-X3 + 2x2.8 GHz A715 + 2x2.8 GHz A710 + 3x2.0 GHz A510)",
   "Card slot": "No",
   "Charging": "67W wired, 50W wireless, 10W reverse wireless",
   "Colors": "Black, White, Flora Green, Mountain Blue",
   "Dimensions": "152.8 x 71.5 x 7.98 mm",
   "GPU": "Adreno 740",
   "Main camera": "50 MP f/1.9 OIS + 10 MP telephoto + 12 MP ultrawide f/2.4",
   "OS": "Android 13, MIUI 14 (original)",
   "Protection": "Corning Gorilla Glass Victus",
   "Resolution": "2400 x 1080 pixels",
   "SIM": "Dual nano-SIM",
   "Selfie camera": "32 MP f/2.5",
   "Selfie video": "1080p@30/60fps",
   "Technology": "2G / 3G / 4G LTE / 5G NR",
   "Video": "8K@24fps, 4K@30/60fps, 1080p@30/120/240/960fps",
   "Weight": "185 g"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "xiaomi-13-pro",
  "category": "mobile",
  "name": "Xiaomi 13 Pro",
  "brand": "Xiaomi",
  "price": 79999,
  "specs": {
   "Year": "2023",
   "Display": "6.73\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 2",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50+50+50 MP",
   "Battery": "4820 mAh",
   "Announced": "11 December 2022 (first release)",
   "CPU": "Snapdragon 8 Gen 2, octa-core (1x3.2 GHz Cortex-X3 + 2x2.8 GHz A715 + 2x2.8 GHz A710 + 3x2.0 GHz A510)",
   "Card slot": "No",
   "Charging": "120W wired, 50W wireless, 10W reverse wireless",
   "Colors": "Ceramic Black, Ceramic White, Ceramic Flora Green, Mountain Blue",
   "Dimensions": "163 x 74.6 x 8.38 mm",
   "GPU": "Adreno 740",
   "Loudspeaker": "Stereo speakers",
   "Main camera": "50.3 MP f/1.9 1-inch-type OIS + 50 MP 3.2x telephoto + 50 MP ultrawide f/2.2",
   "OS": "Android 13, MIUI 14 (original)",
   "Resolution": "3200 x 1440 pixels",
   "SIM": "Dual nano-SIM",
   "Selfie camera": "32 MP f/2.5",
   "Sensors": "Under-display fingerprint, accelerometer, gyroscope, compass, colour spectrum, proximity",
   "Technology": "2G / 3G / 4G LTE / 5G NR",
   "USB": "USB Type-C 2.0",
   "Weight": "210 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "xiaomi-14-pro",
  "category": "mobile",
  "name": "Xiaomi 14 Pro",
  "brand": "Xiaomi",
  "price": 69999,
  "specs": {
   "Year": "2023",
   "Display": "6.73\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 3",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50+50+50 MP",
   "Battery": "4880 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "xiaomi-14",
  "category": "mobile",
  "name": "Xiaomi 14",
  "brand": "Xiaomi",
  "price": 69999,
  "specs": {
   "Year": "2024",
   "Display": "6.36\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 3",
   "RAM": "12 GB",
   "Storage": "512 GB",
   "Camera": "50+50+50 MP",
   "Battery": "4610 mAh",
   "Announced": "2023, October 26",
   "Bluetooth": "5.4",
   "Build": "Glass front, glass/silicone polymer back, aluminium frame",
   "Card slot": "No",
   "Charging": "90W wired, 50W wireless",
   "Colors": "Jade Green, Black, White, Pink, Ocean Blue",
   "Dimensions": "152.8 x 71.5 x 8.2 mm",
   "Loudspeaker": "Stereo speakers, Dolby Atmos",
   "Main camera": "50 MP f/1.6 23mm OIS + 50 MP f/2.0 75mm 3.2x telephoto OIS + 50 MP f/2.2 ultrawide",
   "NFC": "Yes",
   "OS": "Android 14, HyperOS",
   "Protection": "Gorilla Glass Victus 2",
   "Resolution": "1200 x 2670 pixels",
   "SIM": "Dual nano-SIM / nano-SIM + eSIM",
   "Selfie camera": "32 MP f/2.5",
   "Selfie video": "4K at 30/60fps",
   "Sensors": "Under-display fingerprint, accelerometer, gyro, compass, proximity",
   "Technology": "GSM / HSPA / LTE / 5G NR",
   "USB": "USB Type-C 3.2",
   "Video": "8K at 24fps, 4K at 24/30/60fps",
   "WLAN": "Wi-Fi 7",
   "Water resistance": "IP68",
   "Weight": "188/193 g"
  },
  "ram": 12,
  "storage": 512
 },
 {
  "id": "xiaomi-15",
  "category": "mobile",
  "name": "Xiaomi 15",
  "brand": "Xiaomi",
  "price": 64999,
  "specs": {
   "Year": "2025",
   "Display": "6.36\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Elite",
   "RAM": "12 GB",
   "Storage": "512 GB",
   "Camera": "50 MP x3",
   "Battery": "5240 mAh",
   "Announced": "29 October 2024",
   "Build": "Aluminium frame",
   "CPU": "Snapdragon 8 Elite, octa-core",
   "Card slot": "No",
   "Charging": "90W wired, 50W wireless",
   "Colors": "Black, White, Green, Liquid Silver",
   "Dimensions": "152.3 x 71.2 x 8.08 mm (Liquid Silver 8.48 mm)",
   "GPU": "Adreno 830",
   "Loudspeaker": "Stereo speakers, Dolby Atmos",
   "Main camera": "50 MP f/1.62 OIS + 50 MP telephoto f/2.0 OIS + 50 MP ultrawide f/2.2",
   "OS": "Android 15, HyperOS 2 (original)",
   "Protection": "Xiaomi Shield Glass",
   "Resolution": "2670 x 1200 pixels",
   "Selfie camera": "32 MP",
   "Video": "8K@30fps",
   "WLAN": "Wi-Fi 7",
   "Water resistance": "IP68",
   "Weight": "191 g (Liquid Silver 192 g)"
  },
  "ram": 12,
  "storage": 512
 },
 {
  "id": "xiaomi-15-ultra",
  "category": "mobile",
  "name": "Xiaomi 15 Ultra",
  "brand": "Xiaomi",
  "price": 109999,
  "specs": {
   "Year": "2025",
   "Display": "6.73\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Elite",
   "RAM": "16 GB",
   "Storage": "512 GB",
   "Camera": "50+200+50+50 MP",
   "Battery": "5410 mAh",
   "Bluetooth": "6.0",
   "Charging": "90W wired, 80W wireless",
   "Colors": "Black, White, Silver Chrome",
   "Dimensions": "161.3 x 75.3 x 9.35 mm",
   "Loudspeaker": "Stereo speakers",
   "Main camera": "50 MP 1-inch f/1.63 23mm OIS + 200 MP f/2.6 100mm telephoto OIS + 50 MP f/1.8 70mm telephoto OIS + 50 MP f/2.2 ultrawide",
   "NFC": "Yes",
   "OS": "HyperOS 2",
   "Positioning": "GPS, Galileo, GLONASS, BeiDou, QZSS, NavIC",
   "Protection": "Xiaomi Shield Glass 2.0",
   "Resolution": "3200 x 1440 pixels",
   "SIM": "Dual nano-SIM / nano-SIM + eSIM (region dependent)",
   "Selfie camera": "32 MP f/2.0",
   "Selfie video": "4K at 30/60fps",
   "Sensors": "Ultrasonic fingerprint, accelerometer, gyro, compass, proximity, IR blaster",
   "Technology": "GSM / UMTS / LTE / 5G",
   "USB": "USB Type-C",
   "Video": "8K at 30fps, 4K at 30/60/120fps",
   "WLAN": "Wi-Fi 7",
   "Water resistance": "IP68",
   "Weight": "226/229 g"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "iqoo-7",
  "category": "mobile",
  "name": "iQOO 7",
  "brand": "iQOO",
  "price": 31990,
  "specs": {
   "Year": "2021",
   "Display": "6.62\" AMOLED 120Hz",
   "Processor": "Snapdragon 870",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48+13+2 MP",
   "Battery": "4400 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "iqoo-z3",
  "category": "mobile",
  "name": "iQOO Z3",
  "brand": "iQOO",
  "price": 19990,
  "specs": {
   "Year": "2021",
   "Display": "6.58\" LCD 120Hz",
   "Processor": "Snapdragon 768G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64+8+2 MP",
   "Battery": "4400 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "iqoo-z5",
  "category": "mobile",
  "name": "iQOO Z5",
  "brand": "iQOO",
  "price": 23990,
  "specs": {
   "Year": "2021",
   "Display": "6.67\" LCD 120Hz",
   "Processor": "Snapdragon 778G",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64+8+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "iqoo-9",
  "category": "mobile",
  "name": "iQOO 9",
  "brand": "iQOO",
  "price": 42990,
  "specs": {
   "Year": "2022",
   "Display": "6.56\" AMOLED 120Hz",
   "Processor": "Snapdragon 888+",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48+13+13 MP",
   "Battery": "4350 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "iqoo-9-se",
  "category": "mobile",
  "name": "iQOO 9 SE",
  "brand": "iQOO",
  "price": 33990,
  "specs": {
   "Year": "2022",
   "Display": "6.62\" AMOLED 120Hz",
   "Processor": "Snapdragon 888",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48+13+2 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "iqoo-9t",
  "category": "mobile",
  "name": "iQOO 9T",
  "brand": "iQOO",
  "price": 49990,
  "specs": {
   "Year": "2022",
   "Display": "6.78\" AMOLED 120Hz",
   "Processor": "Snapdragon 8+ Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+13+12 MP",
   "Battery": "4700 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "iqoo-neo6",
  "category": "mobile",
  "name": "iQOO Neo 6",
  "brand": "iQOO",
  "price": 29999,
  "specs": {
   "Year": "2022",
   "Display": "6.62\" AMOLED 120Hz",
   "Processor": "Snapdragon 870",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64+8+2 MP",
   "Battery": "4700 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "iqoo-z6",
  "category": "mobile",
  "name": "iQOO Z6",
  "brand": "iQOO",
  "price": 15499,
  "specs": {
   "Year": "2022",
   "Display": "6.58\" LCD 120Hz",
   "Processor": "Snapdragon 695",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50+2+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "iqoo-11",
  "category": "mobile",
  "name": "iQOO 11",
  "brand": "iQOO",
  "price": 59999,
  "specs": {
   "Year": "2023",
   "Display": "6.78\" AMOLED 144Hz",
   "Processor": "Snapdragon 8 Gen 2",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50+13+8 MP",
   "Battery": "5000 mAh",
   "Bluetooth": "5.3",
   "CPU": "Snapdragon 8 Gen 2",
   "Charging": "120W wired",
   "Colors": "Alpha, Legend",
   "Dimensions": "164.86 x 77.07 x 8.40 mm (Legend 8.72 mm)",
   "Main camera": "50 MP f/1.88 + 8 MP ultrawide f/2.2 + 13 MP telephoto f/2.46",
   "OS": "Android 13, Funtouch OS 13 (original)",
   "Positioning": "GPS, GLONASS, Galileo, BeiDou, NavIC, QZSS",
   "Resolution": "1440 x 3200 pixels",
   "SIM": "Dual nano-SIM",
   "Selfie camera": "16 MP f/2.45",
   "Sensors": "Accelerometer, ambient light, proximity, compass, optical fingerprint, gyroscope",
   "Technology": "GSM / WCDMA / LTE / 5G",
   "USB": "USB Type-C",
   "WLAN": "Wi-Fi 6",
   "Weight": "208 g Alpha / 205 g Legend"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "iqoo-12",
  "category": "mobile",
  "name": "iQOO 12",
  "brand": "iQOO",
  "price": 52999,
  "specs": {
   "Year": "2023",
   "Display": "6.78\" AMOLED 144Hz",
   "Processor": "Snapdragon 8 Gen 3",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50+64+50 MP",
   "Battery": "5000 mAh",
   "Bluetooth": "5.4",
   "Build": "AG / enamel glass or vegan leather back",
   "Charging": "120W FlashCharge",
   "Colors": "Alpha, Legend, Desert Red",
   "Dimensions": "163.22 x 75.88 x 8.10 mm",
   "Main camera": "50 MP f/1.68 main + 50 MP f/2.0 ultrawide + 64 MP f/2.57 3x periscope",
   "NFC": "Yes",
   "OS": "Android 14, Funtouch OS 14",
   "Positioning": "GPS, GLONASS, Galileo, BeiDou, NavIC, QZSS",
   "Resolution": "2800 x 1260 pixels",
   "SIM": "Dual nano-SIM",
   "Selfie camera": "16 MP f/2.45",
   "Sensors": "In-display fingerprint, accelerometer, gyro, compass, proximity, IR blaster",
   "Technology": "GSM / HSPA / LTE / 5G NR",
   "USB": "USB Type-C",
   "WLAN": "Wi-Fi 7",
   "Weight": "198.5-203.7 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "iqoo-neo7",
  "category": "mobile",
  "name": "iQOO Neo 7",
  "brand": "iQOO",
  "price": 29999,
  "specs": {
   "Year": "2023",
   "Display": "6.78\" AMOLED 120Hz",
   "Processor": "Dimensity 8200",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64+2+2 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "iqoo-neo7-pro",
  "category": "mobile",
  "name": "iQOO Neo 7 Pro",
  "brand": "iQOO",
  "price": 34999,
  "specs": {
   "Year": "2023",
   "Display": "6.78\" AMOLED 120Hz",
   "Processor": "Snapdragon 8+ Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+8+2 MP",
   "Battery": "5000 mAh",
   "Bluetooth": "5.2",
   "Build": "AG glass back (Dark Storm) / leather back (Fearless Flame)",
   "CPU": "Snapdragon 8+ Gen 1",
   "Charging": "120W wired",
   "Colors": "Dark Storm, Fearless Flame",
   "Main camera": "50 MP f/1.88 OIS + 8 MP wide-angle f/2.2 + 2 MP macro f/2.4",
   "OS": "Android 13, Funtouch OS 13 (original)",
   "Positioning": "GPS, GLONASS, Galileo, BeiDou, NavIC, QZSS",
   "Resolution": "2400 x 1080 pixels",
   "SIM": "Dual nano-SIM",
   "Selfie camera": "16 MP f/2.45",
   "Sensors": "Accelerometer, ambient light, proximity, compass, gyroscope, in-display optical fingerprint, IR blaster",
   "Technology": "GSM / WCDMA / LTE / 5G",
   "USB": "USB Type-C",
   "WLAN": "Wi-Fi 6",
   "Weight": "199.5 g Dark Storm / 194.5 g Fearless Flame"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "iqoo-z7",
  "category": "mobile",
  "name": "iQOO Z7",
  "brand": "iQOO",
  "price": 18999,
  "specs": {
   "Year": "2023",
   "Display": "6.38\" AMOLED",
   "Processor": "Dimensity 920",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64+2 MP",
   "Battery": "4500 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "iqoo-z7-pro",
  "category": "mobile",
  "name": "iQOO Z7 Pro",
  "brand": "iQOO",
  "price": 23999,
  "specs": {
   "Year": "2023",
   "Display": "6.78\" AMOLED 120Hz",
   "Processor": "Dimensity 7200",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64+2 MP",
   "Battery": "4600 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "iqoo-13",
  "category": "mobile",
  "name": "iQOO 13",
  "brand": "iQOO",
  "price": 54999,
  "specs": {
   "Year": "2024",
   "Display": "6.82\" AMOLED 144Hz",
   "Processor": "Snapdragon 8 Elite",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP x3",
   "Battery": "6000 mAh",
   "Bluetooth": "5.4",
   "Build": "Enamel / AG glass back",
   "Charging": "120W fast charging",
   "Colors": "Legend, Nardo Grey, Ace Green",
   "Dimensions": "163.37 x 76.71 x 8.13 mm",
   "Main camera": "50 MP f/1.88 main + 50 MP f/2.0 ultrawide + 50 MP f/1.85 2x telephoto",
   "NFC": "Yes",
   "OS": "Android 15, Funtouch OS 15",
   "Positioning": "GPS, GLONASS, Galileo, BeiDou, NavIC, QZSS",
   "Resolution": "3168 x 1440 pixels",
   "SIM": "Dual nano-SIM",
   "Selfie camera": "32 MP f/2.45",
   "Sensors": "Ultrasonic fingerprint, accelerometer, gyro, compass, proximity, IR blaster",
   "Technology": "GSM / HSPA / LTE / 5G NR",
   "USB": "USB Type-C",
   "WLAN": "Wi-Fi 7",
   "Weight": "213 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "iqoo-neo9-pro",
  "category": "mobile",
  "name": "iQOO Neo 9 Pro",
  "brand": "iQOO",
  "price": 36999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\" AMOLED 144Hz",
   "Processor": "Snapdragon 8 Gen 2",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50+8 MP",
   "Battery": "5160 mAh",
   "Bluetooth": "5.3",
   "CPU": "Snapdragon 8 Gen 2",
   "Charging": "120W wired",
   "Colors": "Fiery Red, Conqueror Black",
   "Dimensions": "163.53 x 75.68 x 7.99 mm (Fiery Red 8.34 mm)",
   "Main camera": "50 MP f/1.88 + 8 MP f/2.2",
   "OS": "Android 14, Funtouch OS 14 (original)",
   "Positioning": "GPS, GLONASS, Galileo, BeiDou, NavIC, QZSS",
   "Resolution": "2800 x 1260 pixels",
   "SIM": "Dual nano-SIM",
   "Selfie camera": "16 MP f/2.45",
   "Sensors": "Accelerometer, ambient light, proximity, compass, gyroscope, IR blaster, in-display fingerprint",
   "Technology": "GSM / WCDMA / LTE / 5G",
   "USB": "USB Type-C",
   "WLAN": "Wi-Fi 7",
   "Weight": "196 g Conqueror Black / 190 g Fiery Red"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "iqoo-z9",
  "category": "mobile",
  "name": "iQOO Z9",
  "brand": "iQOO",
  "price": 19999,
  "specs": {
   "Year": "2024",
   "Display": "6.67\" AMOLED 120Hz",
   "Processor": "Dimensity 7200",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+2 MP",
   "Battery": "5000 mAh",
   "Bluetooth": "5.3",
   "CPU": "Dimensity 7200",
   "Charging": "44W wired",
   "Colors": "Brushed Green, Graphene Blue",
   "Dimensions": "163.17 x 75.81 x 7.83 mm",
   "Loudspeaker": "Dual stereo speakers",
   "Main camera": "50 MP Sony IMX882 f/1.79 OIS + 2 MP bokeh f/2.4",
   "OS": "Android 14, Funtouch OS 14 (original)",
   "Positioning": "GPS, GLONASS, Galileo, BeiDou, QZSS",
   "Resolution": "2400 x 1080 pixels",
   "SIM": "Dual nano-SIM, hybrid slot",
   "Selfie camera": "16 MP f/2.0",
   "Sensors": "Accelerometer, ambient light, proximity, compass, in-display fingerprint, gyroscope",
   "Technology": "GSM / WCDMA / LTE / 5G (India model)",
   "USB": "USB Type-C",
   "WLAN": "Wi-Fi 6",
   "Weight": "188 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "iqoo-z9s",
  "category": "mobile",
  "name": "iQOO Z9s",
  "brand": "iQOO",
  "price": 19999,
  "specs": {
   "Year": "2024",
   "Display": "6.77\" AMOLED 120Hz",
   "Processor": "Dimensity 7300",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+2 MP",
   "Battery": "5500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "iqoo-z10",
  "category": "mobile",
  "name": "iQOO Z10",
  "brand": "iQOO",
  "price": 21999,
  "specs": {
   "Year": "2025",
   "Display": "6.77\" AMOLED 120Hz",
   "Processor": "Snapdragon 7s Gen 3",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50+2 MP",
   "Battery": "7300 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "asus-rog-flow-x13",
  "category": "laptop",
  "name": "ASUS ROG Flow X13",
  "brand": "ASUS",
  "price": 119990,
  "specs": {
   "Year": "2022",
   "Display": "13.4\" FHD+ 120Hz touch",
   "CPU": "AMD Ryzen 9 6900HS",
   "GPU": "NVIDIA RTX 3050 Ti 4GB",
   "RAM": "16 GB",
   "Storage": "1024 GB SSD",
   "Battery": "Up to 9 hrs"
  },
  "ram": 16,
  "storage": 1024
 },
 {
  "id": "asus-rog-strix-g15",
  "category": "laptop",
  "name": "ASUS ROG Strix G15",
  "brand": "ASUS",
  "price": 109990,
  "specs": {
   "Year": "2022",
   "Display": "15.6\" FHD 300Hz",
   "CPU": "AMD Ryzen 7 6800H",
   "GPU": "NVIDIA RTX 3060 6GB",
   "RAM": "16 GB",
   "Storage": "1024 GB SSD",
   "Battery": "Up to 6 hrs"
  },
  "ram": 16,
  "storage": 1024
 },
 {
  "id": "asus-rog-zephyrus-g14",
  "category": "laptop",
  "name": "ASUS ROG Zephyrus G14",
  "brand": "ASUS",
  "price": 144990,
  "specs": {
   "Year": "2022",
   "Display": "14\" QHD+ 120Hz",
   "CPU": "AMD Ryzen 9 6900HS",
   "GPU": "NVIDIA RTX 3060 6GB",
   "RAM": "16 GB",
   "Storage": "1024 GB SSD",
   "Battery": "Up to 9 hrs"
  },
  "ram": 16,
  "storage": 1024
 },
 {
  "id": "asus-tuf-a15",
  "category": "laptop",
  "name": "ASUS TUF Gaming A15",
  "brand": "ASUS",
  "price": 76990,
  "specs": {
   "Year": "2023",
   "Display": "15.6\" FHD 144Hz",
   "CPU": "AMD Ryzen 7 7735HS",
   "GPU": "NVIDIA RTX 4050 6GB",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 7 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "asus-tuf-f15",
  "category": "laptop",
  "name": "ASUS TUF Gaming F15",
  "brand": "ASUS",
  "price": 72990,
  "specs": {
   "Year": "2023",
   "Display": "15.6\" FHD 144Hz",
   "CPU": "Intel Core i5-12500H",
   "GPU": "NVIDIA RTX 3050 4GB",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 6 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "asus-vivobook-14",
  "category": "laptop",
  "name": "ASUS Vivobook 14",
  "brand": "ASUS",
  "price": 49990,
  "specs": {
   "Year": "2023",
   "Display": "14\" FHD IPS",
   "CPU": "Intel Core i5-1235U",
   "GPU": "Intel Iris Xe",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 8 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "asus-vivobook-15",
  "category": "laptop",
  "name": "ASUS Vivobook 15",
  "brand": "ASUS",
  "price": 52990,
  "specs": {
   "Year": "2023",
   "Display": "15.6\" FHD IPS",
   "CPU": "Intel Core i5-12500H",
   "GPU": "Intel Iris Xe",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 7 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "asus-zenbook-14",
  "category": "laptop",
  "name": "ASUS ZenBook 14 OLED",
  "brand": "ASUS",
  "price": 84990,
  "specs": {
   "Year": "2023",
   "Display": "14\" OLED",
   "CPU": "Intel Core i5-1340P",
   "GPU": "Intel Iris Xe",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 11 hrs",
   "3.5mm jack": "Yes",
   "Build": "All-aluminium chassis",
   "Colors": "Ponder Blue, Foggy Silver",
   "Dimensions": "313.6 x 220.6 x 16.9 mm",
   "Keyboard": "Backlit keyboard",
   "Main camera": "1080p FHD IR camera",
   "OS": "Windows 11 Home",
   "Ports": "2x Thunderbolt 4, USB-A, HDMI, audio jack",
   "USB": "2x Thunderbolt 4 USB-C, 1x USB-A",
   "Weight": "1.39 kg"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "acer-aspire-5",
  "category": "laptop",
  "name": "Acer Aspire 5",
  "brand": "Acer",
  "price": 52990,
  "specs": {
   "Year": "2022",
   "Display": "15.6\" FHD IPS",
   "CPU": "Intel Core i5-1235U",
   "GPU": "Intel Iris Xe",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 8 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "acer-aspire-7",
  "category": "laptop",
  "name": "Acer Aspire 7",
  "brand": "Acer",
  "price": 54990,
  "specs": {
   "Year": "2022",
   "Display": "15.6\" FHD",
   "CPU": "AMD Ryzen 5 5500U",
   "GPU": "NVIDIA GTX 1650 4GB",
   "RAM": "8 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 7 hrs"
  },
  "ram": 8,
  "storage": 512
 },
 {
  "id": "acer-nitro-5",
  "category": "laptop",
  "name": "Acer Nitro 5",
  "brand": "Acer",
  "price": 74990,
  "specs": {
   "Year": "2022",
   "Display": "15.6\" FHD 144Hz",
   "CPU": "Intel Core i5-12500H",
   "GPU": "NVIDIA RTX 3050 4GB",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 6 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "acer-predator-helios",
  "category": "laptop",
  "name": "Acer Predator Helios 300",
  "brand": "Acer",
  "price": 129990,
  "specs": {
   "Year": "2022",
   "Display": "15.6\" QHD 165Hz",
   "CPU": "Intel Core i7-12700H",
   "GPU": "NVIDIA RTX 3060 6GB",
   "RAM": "16 GB",
   "Storage": "1024 GB SSD",
   "Battery": "Up to 6 hrs"
  },
  "ram": 16,
  "storage": 1024
 },
 {
  "id": "acer-swift-3",
  "category": "laptop",
  "name": "Acer Swift 3",
  "brand": "Acer",
  "price": 62990,
  "specs": {
   "Year": "2022",
   "Display": "14\" FHD IPS",
   "CPU": "AMD Ryzen 5 5500U",
   "GPU": "AMD Radeon Vega 7",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 11 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "acer-nitro-v15",
  "category": "laptop",
  "name": "Acer Nitro V 15",
  "brand": "Acer",
  "price": 72990,
  "specs": {
   "Year": "2023",
   "Display": "15.6\" FHD 144Hz",
   "CPU": "Intel Core i5-13420H",
   "GPU": "NVIDIA RTX 4050 6GB",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 6 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "acer-swift-go-14",
  "category": "laptop",
  "name": "Acer Swift Go 14",
  "brand": "Acer",
  "price": 74990,
  "specs": {
   "Year": "2023",
   "Display": "14\" OLED",
   "CPU": "Intel Core i5-13500H",
   "GPU": "Intel Iris Xe",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 10 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "macbook-air-2010",
  "category": "laptop",
  "name": "Apple MacBook Air 13 (2010)",
  "brand": "Apple",
  "price": 72900,
  "specs": {
   "Year": "2010",
   "Display": "13.3\" LCD",
   "CPU": "Intel Core 2 Duo 1.86 GHz",
   "GPU": "NVIDIA GeForce 320M",
   "RAM": "2 GB",
   "Storage": "128 GB SSD",
   "Battery": "Up to 7 hrs"
  },
  "ram": 2,
  "storage": 128
 },
 {
  "id": "macbook-pro-2010",
  "category": "laptop",
  "name": "Apple MacBook Pro 13 (2010)",
  "brand": "Apple",
  "price": 94900,
  "specs": {
   "Year": "2010",
   "Display": "13.3\" LCD",
   "CPU": "Intel Core 2 Duo 2.4 GHz",
   "GPU": "NVIDIA GeForce 320M",
   "RAM": "4 GB",
   "Storage": "250 GB SSD",
   "Battery": "Up to 10 hrs"
  },
  "ram": 4,
  "storage": 250
 },
 {
  "id": "macbook-pro-17-2011",
  "category": "laptop",
  "name": "Apple MacBook Pro 17 (2011)",
  "brand": "Apple",
  "price": 164900,
  "specs": {
   "Year": "2011",
   "Display": "17\" LCD",
   "CPU": "Intel Core i7-2720QM",
   "GPU": "AMD Radeon HD 6750M",
   "RAM": "4 GB",
   "Storage": "750 GB SSD",
   "Battery": "Up to 7 hrs"
  },
  "ram": 4,
  "storage": 750
 },
 {
  "id": "macbook-air-2012",
  "category": "laptop",
  "name": "Apple MacBook Air 13 (2012)",
  "brand": "Apple",
  "price": 74900,
  "specs": {
   "Year": "2012",
   "Display": "13.3\" LCD",
   "CPU": "Intel Core i5-3427U",
   "GPU": "Intel HD 4000",
   "RAM": "4 GB",
   "Storage": "128 GB SSD",
   "Battery": "Up to 7 hrs"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "macbook-pro-13-2012",
  "category": "laptop",
  "name": "Apple MacBook Pro 13 (2012)",
  "brand": "Apple",
  "price": 101900,
  "specs": {
   "Year": "2012",
   "Display": "13.3\" LCD",
   "CPU": "Intel Core i5-3210M",
   "GPU": "Intel HD 4000",
   "RAM": "4 GB",
   "Storage": "500 GB SSD",
   "Battery": "Up to 7 hrs"
  },
  "ram": 4,
  "storage": 500
 },
 {
  "id": "macbook-pro-2012-retina",
  "category": "laptop",
  "name": "Apple MacBook Pro 15 Retina (2012)",
  "brand": "Apple",
  "price": 152900,
  "specs": {
   "Year": "2012",
   "Display": "15.4\" Retina",
   "CPU": "Intel Core i7-3615QM",
   "GPU": "NVIDIA GT 650M",
   "RAM": "8 GB",
   "Storage": "256 GB SSD",
   "Battery": "Up to 7 hrs"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "macbook-air-11-2013",
  "category": "laptop",
  "name": "Apple MacBook Air 11 (2013)",
  "brand": "Apple",
  "price": 64900,
  "specs": {
   "Year": "2013",
   "Display": "11.6\" LCD",
   "CPU": "Intel Core i5-4250U",
   "GPU": "Intel HD 5000",
   "RAM": "4 GB",
   "Storage": "128 GB SSD",
   "Battery": "Up to 9 hrs"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "macbook-pro-15-2014",
  "category": "laptop",
  "name": "Apple MacBook Pro 15 Retina (2014)",
  "brand": "Apple",
  "price": 159900,
  "specs": {
   "Year": "2014",
   "Display": "15.4\" Retina",
   "CPU": "Intel Core i7-4770HQ",
   "GPU": "Intel Iris Pro",
   "RAM": "16 GB",
   "Storage": "256 GB SSD",
   "Battery": "Up to 8 hrs"
  },
  "ram": 16,
  "storage": 256
 },
 {
  "id": "macbook-12-2015",
  "category": "laptop",
  "name": "Apple MacBook 12 (2015)",
  "brand": "Apple",
  "price": 129900,
  "specs": {
   "Year": "2015",
   "Display": "12\" Retina",
   "CPU": "Intel Core M-5Y31",
   "GPU": "Intel HD 5300",
   "RAM": "8 GB",
   "Storage": "256 GB SSD",
   "Battery": "Up to 9 hrs"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "macbook-air-2015",
  "category": "laptop",
  "name": "Apple MacBook Air 13 (2015)",
  "brand": "Apple",
  "price": 79900,
  "specs": {
   "Year": "2015",
   "Display": "13.3\" LCD",
   "CPU": "Intel Core i5-5250U",
   "GPU": "Intel HD 6000",
   "RAM": "4 GB",
   "Storage": "128 GB SSD",
   "Battery": "Up to 12 hrs"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "macbook-pro-2015",
  "category": "laptop",
  "name": "Apple MacBook Pro 13 (2015)",
  "brand": "Apple",
  "price": 109900,
  "specs": {
   "Year": "2015",
   "Display": "13.3\" Retina",
   "CPU": "Intel Core i5-5257U",
   "GPU": "Intel Iris 6100",
   "RAM": "8 GB",
   "Storage": "128 GB SSD",
   "Battery": "Up to 10 hrs"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "macbook-pro-2016",
  "category": "laptop",
  "name": "Apple MacBook Pro 13 Touch Bar (2016)",
  "brand": "Apple",
  "price": 155900,
  "specs": {
   "Year": "2016",
   "Display": "13.3\" Retina",
   "CPU": "Intel Core i5-6267U",
   "GPU": "Intel Iris 550",
   "RAM": "8 GB",
   "Storage": "256 GB SSD",
   "Battery": "Up to 10 hrs"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "macbook-air-2017",
  "category": "laptop",
  "name": "Apple MacBook Air 13 (2017)",
  "brand": "Apple",
  "price": 77900,
  "specs": {
   "Year": "2017",
   "Display": "13.3\" LCD",
   "CPU": "Intel Core i5-5350U",
   "GPU": "Intel HD 6000",
   "RAM": "8 GB",
   "Storage": "128 GB SSD",
   "Battery": "Up to 12 hrs"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "macbook-air-2018",
  "category": "laptop",
  "name": "Apple MacBook Air Retina (2018)",
  "brand": "Apple",
  "price": 114900,
  "specs": {
   "Year": "2018",
   "Display": "13.3\" Retina",
   "CPU": "Intel Core i5-8210Y",
   "GPU": "Intel UHD 617",
   "RAM": "8 GB",
   "Storage": "128 GB SSD",
   "Battery": "Up to 12 hrs"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "macbook-pro-2018",
  "category": "laptop",
  "name": "Apple MacBook Pro 15 (2018)",
  "brand": "Apple",
  "price": 199900,
  "specs": {
   "Year": "2018",
   "Display": "15.4\" Retina",
   "CPU": "Intel Core i7-8750H",
   "GPU": "AMD Radeon Pro 555X",
   "RAM": "16 GB",
   "Storage": "256 GB SSD",
   "Battery": "Up to 10 hrs"
  },
  "ram": 16,
  "storage": 256
 },
 {
  "id": "macbook-pro-16-2019",
  "category": "laptop",
  "name": "Apple MacBook Pro 16 (2019)",
  "brand": "Apple",
  "price": 199900,
  "specs": {
   "Year": "2019",
   "Display": "16\" Retina",
   "CPU": "Intel Core i7-9750H",
   "GPU": "AMD Radeon Pro 5300M",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 11 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "macbook-air-2020-intel",
  "category": "laptop",
  "name": "Apple MacBook Air (2020 Intel)",
  "brand": "Apple",
  "price": 92900,
  "specs": {
   "Year": "2020",
   "Display": "13.3\" Retina",
   "CPU": "Intel Core i3-1000NG4",
   "GPU": "Intel Iris Plus",
   "RAM": "8 GB",
   "Storage": "256 GB SSD",
   "Battery": "Up to 11 hrs"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "macbook-air-m1",
  "category": "laptop",
  "name": "Apple MacBook Air M1",
  "brand": "Apple",
  "price": 92900,
  "specs": {
   "Year": "2020",
   "Display": "13.3\" Retina",
   "CPU": "Apple M1 (8-core)",
   "GPU": "Apple 7-core GPU",
   "RAM": "8 GB",
   "Storage": "256 GB SSD",
   "Battery": "Up to 18 hrs"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "macbook-pro-13-2020-intel",
  "category": "laptop",
  "name": "Apple MacBook Pro 13 (2020 Intel)",
  "brand": "Apple",
  "price": 122900,
  "specs": {
   "Year": "2020",
   "Display": "13.3\" Retina",
   "CPU": "Intel Core i5-8257U",
   "GPU": "Intel Iris Plus 645",
   "RAM": "8 GB",
   "Storage": "256 GB SSD",
   "Battery": "Up to 10 hrs"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "macbook-pro-m1",
  "category": "laptop",
  "name": "Apple MacBook Pro 13 M1",
  "brand": "Apple",
  "price": 122900,
  "specs": {
   "Year": "2020",
   "Display": "13.3\" Retina",
   "CPU": "Apple M1 (8-core)",
   "GPU": "Apple 8-core GPU",
   "RAM": "8 GB",
   "Storage": "256 GB SSD",
   "Battery": "Up to 20 hrs"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "macbook-pro-14-m1pro",
  "category": "laptop",
  "name": "Apple MacBook Pro 14 M1 Pro",
  "brand": "Apple",
  "price": 194900,
  "specs": {
   "Year": "2021",
   "Display": "14.2\" Liquid Retina XDR 120Hz",
   "CPU": "Apple M1 Pro (8-core)",
   "GPU": "Apple 14-core GPU",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 17 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "macbook-pro-16-m1max",
  "category": "laptop",
  "name": "Apple MacBook Pro 16 M1 Max",
  "brand": "Apple",
  "price": 329900,
  "specs": {
   "Year": "2021",
   "Display": "16.2\" Liquid Retina XDR 120Hz",
   "CPU": "Apple M1 Max (10-core)",
   "GPU": "Apple 32-core GPU",
   "RAM": "32 GB",
   "Storage": "1024 GB SSD",
   "Battery": "Up to 21 hrs"
  },
  "ram": 32,
  "storage": 1024
 },
 {
  "id": "macbook-air-m2",
  "category": "laptop",
  "name": "Apple MacBook Air M2",
  "brand": "Apple",
  "price": 89900,
  "specs": {
   "Year": "2022",
   "Display": "13.6\" Liquid Retina",
   "CPU": "Apple M2 (8-core)",
   "GPU": "Apple 8-core GPU",
   "RAM": "16 GB",
   "Storage": "256 GB SSD",
   "Battery": "Up to 18 hrs"
  },
  "ram": 16,
  "storage": 256
 },
 {
  "id": "macbook-air-15-m2",
  "category": "laptop",
  "name": "Apple MacBook Air 15 M2",
  "brand": "Apple",
  "price": 134900,
  "specs": {
   "Year": "2023",
   "Display": "15.3\" Liquid Retina",
   "CPU": "Apple M2 (8-core)",
   "GPU": "Apple 10-core GPU",
   "RAM": "8 GB",
   "Storage": "256 GB SSD",
   "Battery": "Up to 18 hrs"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "macbook-pro-14-m2pro",
  "category": "laptop",
  "name": "Apple MacBook Pro 14 M2 Pro",
  "brand": "Apple",
  "price": 199900,
  "specs": {
   "Year": "2023",
   "Display": "14.2\" Liquid Retina XDR 120Hz",
   "CPU": "Apple M2 Pro (10-core)",
   "GPU": "Apple 16-core GPU",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 18 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "macbook-pro-14-m3pro",
  "category": "laptop",
  "name": "Apple MacBook Pro 14 M3 Pro",
  "brand": "Apple",
  "price": 199900,
  "specs": {
   "Year": "2023",
   "Display": "14.2\" Liquid Retina XDR 120Hz",
   "CPU": "Apple M3 Pro (11-core)",
   "GPU": "Apple 14-core GPU",
   "RAM": "18 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 18 hrs"
  },
  "ram": 18,
  "storage": 512
 },
 {
  "id": "macbook-pro-16-m2pro",
  "category": "laptop",
  "name": "Apple MacBook Pro 16 M2 Pro",
  "brand": "Apple",
  "price": 249900,
  "specs": {
   "Year": "2023",
   "Display": "16.2\" Liquid Retina XDR 120Hz",
   "CPU": "Apple M2 Pro (12-core)",
   "GPU": "Apple 19-core GPU",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 22 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "macbook-pro-16-m3max",
  "category": "laptop",
  "name": "Apple MacBook Pro 16 M3 Max",
  "brand": "Apple",
  "price": 349900,
  "specs": {
   "Year": "2023",
   "Display": "16.2\" Liquid Retina XDR 120Hz",
   "CPU": "Apple M3 Max (14-core)",
   "GPU": "Apple 30-core GPU",
   "RAM": "36 GB",
   "Storage": "1024 GB SSD",
   "Battery": "Up to 22 hrs",
   "3.5mm jack": "Yes",
   "Announced": "2023, October 30",
   "Bluetooth": "5.3",
   "Build": "Aluminium enclosure",
   "Card slot": "SDXC",
   "Charging": "MagSafe 3 fast charging",
   "Colors": "Space Black, Silver",
   "Dimensions": "355.7 x 248.1 x 16.8 mm",
   "Keyboard": "Backlit Magic Keyboard",
   "Loudspeaker": "Six-speaker sound system",
   "Main camera": "1080p FaceTime HD camera",
   "OS": "macOS Sonoma",
   "Ports": "3x Thunderbolt 4, HDMI 2.1, SDXC, MagSafe 3, 3.5mm jack",
   "Resolution": "3456 x 2234 pixels",
   "Sensors": "Touch ID, ambient light sensor",
   "USB": "3x Thunderbolt 4",
   "WLAN": "Wi-Fi 6E",
   "Weight": "2.16 kg"
  },
  "ram": 36,
  "storage": 1024
 },
 {
  "id": "macbook-air-15-m3",
  "category": "laptop",
  "name": "Apple MacBook Air 15 M3",
  "brand": "Apple",
  "price": 134900,
  "specs": {
   "Year": "2024",
   "Display": "15.3\" Liquid Retina",
   "CPU": "Apple M3 (8-core)",
   "GPU": "Apple 10-core GPU",
   "RAM": "16 GB",
   "Storage": "256 GB SSD",
   "Battery": "Up to 18 hrs",
   "3.5mm jack": "Yes",
   "Announced": "2024, March 4",
   "Bluetooth": "5.3",
   "Build": "Aluminium enclosure",
   "Card slot": "No",
   "Charging": "MagSafe 3, USB-C fast-charge",
   "Colors": "Silver, Starlight, Space Gray, Midnight",
   "Dimensions": "340.4 x 237.6 x 11.5 mm",
   "Keyboard": "Backlit Magic Keyboard",
   "Loudspeaker": "Six-speaker sound system",
   "Main camera": "1080p FaceTime HD camera",
   "OS": "macOS Sonoma",
   "Ports": "2x Thunderbolt/USB 4, MagSafe 3, 3.5mm jack",
   "Resolution": "2880 x 1864 pixels",
   "Sensors": "Touch ID, ambient light sensor",
   "USB": "2x Thunderbolt / USB 4",
   "WLAN": "Wi-Fi 6E",
   "Weight": "1.51 kg"
  },
  "ram": 16,
  "storage": 256
 },
 {
  "id": "macbook-air-m3",
  "category": "laptop",
  "name": "Apple MacBook Air M3",
  "brand": "Apple",
  "price": 114900,
  "specs": {
   "Year": "2024",
   "Display": "13.6\" Liquid Retina",
   "CPU": "Apple M3 (8-core)",
   "GPU": "Apple 10-core GPU",
   "RAM": "16 GB",
   "Storage": "256 GB SSD",
   "Battery": "Up to 18 hrs",
   "3.5mm jack": "Yes",
   "Announced": "2024, March 4",
   "Bluetooth": "5.3",
   "Build": "Aluminium enclosure",
   "Card slot": "No",
   "Charging": "MagSafe 3, USB-C fast-charge",
   "Colors": "Silver, Starlight, Space Gray, Midnight",
   "Dimensions": "304.1 x 215 x 11.3 mm",
   "Keyboard": "Backlit Magic Keyboard",
   "Loudspeaker": "Four-speaker sound system",
   "Main camera": "1080p FaceTime HD camera",
   "OS": "macOS Sonoma",
   "Ports": "2x Thunderbolt/USB 4, MagSafe 3, 3.5mm jack",
   "Resolution": "2560 x 1664 pixels",
   "Sensors": "Touch ID, ambient light sensor",
   "USB": "2x Thunderbolt / USB 4",
   "WLAN": "Wi-Fi 6E",
   "Weight": "1.24 kg"
  },
  "ram": 16,
  "storage": 256
 },
 {
  "id": "macbook-pro-14-m4",
  "category": "laptop",
  "name": "Apple MacBook Pro 14 M4",
  "brand": "Apple",
  "price": 169900,
  "specs": {
   "Year": "2024",
   "Display": "14.2\" Liquid Retina XDR 120Hz",
   "CPU": "Apple M4 (10-core)",
   "GPU": "Apple 10-core GPU",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 24 hrs",
   "3.5mm jack": "Yes",
   "Announced": "2024, October 30",
   "Bluetooth": "5.3",
   "Build": "Aluminium enclosure",
   "Card slot": "SDXC",
   "Charging": "MagSafe 3 fast charging",
   "Colors": "Space Black, Silver",
   "Dimensions": "312.6 x 221.2 x 15.5 mm",
   "Keyboard": "Backlit Magic Keyboard",
   "Loudspeaker": "Six-speaker sound system",
   "Main camera": "12 MP Center Stage camera",
   "OS": "macOS Sequoia",
   "Ports": "3x Thunderbolt 4, HDMI, SDXC, MagSafe 3, 3.5mm jack",
   "Resolution": "3024 x 1964 pixels",
   "Sensors": "Touch ID, ambient light sensor",
   "USB": "3x Thunderbolt 4",
   "Video": "1080p HD",
   "WLAN": "Wi-Fi 6E",
   "Weight": "1.55 kg"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "macbook-pro-14-m4pro",
  "category": "laptop",
  "name": "Apple MacBook Pro 14 M4 Pro",
  "brand": "Apple",
  "price": 199900,
  "specs": {
   "Year": "2024",
   "Display": "14.2\" Liquid Retina XDR 120Hz",
   "CPU": "Apple M4 Pro (12-core)",
   "GPU": "Apple 16-core GPU",
   "RAM": "24 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 22 hrs",
   "3.5mm jack": "Yes",
   "Announced": "2024, October 30",
   "Bluetooth": "5.3",
   "Build": "Aluminium enclosure",
   "Card slot": "SDXC",
   "Charging": "MagSafe 3 fast charging",
   "Colors": "Space Black, Silver",
   "Dimensions": "312.6 x 221.2 x 15.5 mm",
   "Keyboard": "Backlit Magic Keyboard",
   "Loudspeaker": "Six-speaker sound system",
   "Main camera": "12 MP Center Stage camera",
   "OS": "macOS Sequoia",
   "Ports": "3x Thunderbolt 5, HDMI, SDXC, MagSafe 3, 3.5mm jack",
   "Resolution": "3024 x 1964 pixels",
   "Sensors": "Touch ID, ambient light sensor",
   "USB": "3x Thunderbolt 5",
   "Video": "1080p HD",
   "WLAN": "Wi-Fi 6E",
   "Weight": "1.60 kg"
  },
  "ram": 24,
  "storage": 512
 },
 {
  "id": "macbook-air-m4",
  "category": "laptop",
  "name": "Apple MacBook Air M4",
  "brand": "Apple",
  "price": 99900,
  "specs": {
   "Year": "2025",
   "Display": "13.6\" Liquid Retina",
   "CPU": "Apple M4 (10-core)",
   "GPU": "Apple 8-core GPU",
   "RAM": "16 GB",
   "Storage": "256 GB SSD",
   "Battery": "Up to 18 hrs",
   "3.5mm jack": "Yes",
   "Announced": "2025, March 5",
   "Bluetooth": "5.3",
   "Build": "Aluminium enclosure",
   "Card slot": "No",
   "Charging": "MagSafe 3, USB-C fast-charge",
   "Colors": "Sky Blue, Silver, Starlight, Midnight",
   "Dimensions": "304.1 x 215 x 11.3 mm",
   "Keyboard": "Backlit Magic Keyboard",
   "Loudspeaker": "Four-speaker sound system",
   "Main camera": "12 MP Center Stage camera",
   "OS": "macOS Sequoia",
   "Ports": "2x Thunderbolt 4, MagSafe 3, 3.5mm jack",
   "Resolution": "2560 x 1664 pixels",
   "Sensors": "Touch ID, ambient light sensor",
   "USB": "2x Thunderbolt 4",
   "Video": "1080p HD",
   "WLAN": "Wi-Fi 6E",
   "Weight": "1.24 kg"
  },
  "ram": 16,
  "storage": 256
 },
 {
  "id": "dell-alienware-m15",
  "category": "laptop",
  "name": "Dell Alienware m15 R6",
  "brand": "Dell",
  "price": 149990,
  "specs": {
   "Year": "2021",
   "Display": "15.6\" FHD 165Hz",
   "CPU": "Intel Core i7-11800H",
   "GPU": "NVIDIA RTX 3060 6GB",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 5 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "dell-latitude-5420",
  "category": "laptop",
  "name": "Dell Latitude 5420",
  "brand": "Dell",
  "price": 89990,
  "specs": {
   "Year": "2021",
   "Display": "14\" FHD IPS",
   "CPU": "Intel Core i5-1135G7",
   "GPU": "Intel Iris Xe",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 12 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "dell-g15",
  "category": "laptop",
  "name": "Dell G15 Gaming",
  "brand": "Dell",
  "price": 74990,
  "specs": {
   "Year": "2022",
   "Display": "15.6\" FHD 120Hz",
   "CPU": "Intel Core i5-12500H",
   "GPU": "NVIDIA RTX 3050 4GB",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 6 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "dell-xps-13",
  "category": "laptop",
  "name": "Dell XPS 13",
  "brand": "Dell",
  "price": 109990,
  "specs": {
   "Year": "2022",
   "Display": "13.4\" FHD+ IPS",
   "CPU": "Intel Core i5-1230U",
   "GPU": "Intel Iris Xe",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 12 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "dell-xps-13-plus",
  "category": "laptop",
  "name": "Dell XPS 13 Plus",
  "brand": "Dell",
  "price": 159990,
  "specs": {
   "Year": "2022",
   "Display": "13.4\" FHD+ IPS",
   "CPU": "Intel Core i7-1260P",
   "GPU": "Intel Iris Xe",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 10 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "dell-xps-15",
  "category": "laptop",
  "name": "Dell XPS 15",
  "brand": "Dell",
  "price": 184990,
  "specs": {
   "Year": "2022",
   "Display": "15.6\" FHD+ IPS",
   "CPU": "Intel Core i7-12700H",
   "GPU": "NVIDIA RTX 3050 Ti 4GB",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 9 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "dell-inspiron-14",
  "category": "laptop",
  "name": "Dell Inspiron 14",
  "brand": "Dell",
  "price": 54990,
  "specs": {
   "Year": "2023",
   "Display": "14\" FHD+ IPS",
   "CPU": "Intel Core i5-1335U",
   "GPU": "Intel Iris Xe",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 9 hrs",
   "3.5mm jack": "Yes",
   "Card slot": "SD-card slot",
   "Dimensions": "314 x 226.6 x 15.74-17.67 mm",
   "Keyboard": "Backlit keyboard",
   "Main camera": "1080p FHD camera",
   "OS": "Windows 11",
   "Ports": "Thunderbolt 4, 2x USB-A, HDMI 1.4, SD slot, audio, DC-in",
   "Resolution": "1920 x 1200 pixels",
   "USB": "1x Thunderbolt 4 USB-C, 2x USB 3.2 Gen 1",
   "Weight": "From 1.53 kg"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "dell-inspiron-3530",
  "category": "laptop",
  "name": "Dell Inspiron 3530",
  "brand": "Dell",
  "price": 49990,
  "specs": {
   "Year": "2023",
   "Display": "15.6\" FHD 120Hz",
   "CPU": "Intel Core i5-1334U",
   "GPU": "Intel Iris Xe",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 8 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "dell-vostro-15",
  "category": "laptop",
  "name": "Dell Vostro 15",
  "brand": "Dell",
  "price": 47990,
  "specs": {
   "Year": "2023",
   "Display": "15.6\" FHD",
   "CPU": "Intel Core i5-1235U",
   "GPU": "Intel Iris Xe",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 8 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "hp-elitebook-840",
  "category": "laptop",
  "name": "HP EliteBook 840 G8",
  "brand": "HP",
  "price": 109990,
  "specs": {
   "Year": "2021",
   "Display": "14\" FHD IPS",
   "CPU": "Intel Core i5-1135G7",
   "GPU": "Intel Iris Xe",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 12 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "hp-envy-13",
  "category": "laptop",
  "name": "HP Envy 13",
  "brand": "HP",
  "price": 84990,
  "specs": {
   "Year": "2021",
   "Display": "13.3\" FHD IPS",
   "CPU": "Intel Core i5-1135G7",
   "GPU": "Intel Iris Xe",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 10 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "hp-omen-15",
  "category": "laptop",
  "name": "HP Omen 15",
  "brand": "HP",
  "price": 79990,
  "specs": {
   "Year": "2021",
   "Display": "15.6\" FHD 144Hz",
   "CPU": "AMD Ryzen 5 5600H",
   "GPU": "NVIDIA RTX 3050 4GB",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 6 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "hp-pavilion-gaming",
  "category": "laptop",
  "name": "HP Pavilion Gaming 15",
  "brand": "HP",
  "price": 64990,
  "specs": {
   "Year": "2021",
   "Display": "15.6\" FHD 144Hz",
   "CPU": "AMD Ryzen 5 5600H",
   "GPU": "NVIDIA GTX 1650 4GB",
   "RAM": "8 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 6 hrs"
  },
  "ram": 8,
  "storage": 512
 },
 {
  "id": "hp-envy-x360",
  "category": "laptop",
  "name": "HP Envy x360 13",
  "brand": "HP",
  "price": 84990,
  "specs": {
   "Year": "2022",
   "Display": "13.3\" OLED touch",
   "CPU": "AMD Ryzen 5 5600U",
   "GPU": "AMD Radeon Vega 7",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 11 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "hp-pavilion-14",
  "category": "laptop",
  "name": "HP Pavilion 14",
  "brand": "HP",
  "price": 58990,
  "specs": {
   "Year": "2022",
   "Display": "14\" FHD IPS",
   "CPU": "Intel Core i5-1235U",
   "GPU": "Intel Iris Xe",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 9 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "hp-15s",
  "category": "laptop",
  "name": "HP 15s",
  "brand": "HP",
  "price": 42990,
  "specs": {
   "Year": "2023",
   "Display": "15.6\" FHD",
   "CPU": "Intel Core i3-1215U",
   "GPU": "Intel UHD",
   "RAM": "8 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 8 hrs"
  },
  "ram": 8,
  "storage": 512
 },
 {
  "id": "hp-pavilion-15",
  "category": "laptop",
  "name": "HP Pavilion 15",
  "brand": "HP",
  "price": 62990,
  "specs": {
   "Year": "2023",
   "Display": "15.6\" FHD IPS",
   "CPU": "Intel Core i5-1235U",
   "GPU": "Intel Iris Xe",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 8 hrs",
   "3.5mm jack": "Yes",
   "Card slot": "SD media card reader",
   "Colors": "Natural Silver",
   "Dimensions": "360.2 x 234 x 17.9 mm",
   "Keyboard": "Full-size keyboard with numeric keypad",
   "Loudspeaker": "Dual speakers, audio by B&O",
   "Main camera": "720p HD camera",
   "OS": "Windows 11 Home",
   "Ports": "USB-C, 2x USB-A, HDMI, SD reader, headphone/mic",
   "Resolution": "1920 x 1080 pixels",
   "USB": "1x USB-C 10Gbps, 2x USB-A",
   "Weight": "1.74 kg"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "hp-spectre-x360",
  "category": "laptop",
  "name": "HP Spectre x360 14",
  "brand": "HP",
  "price": 129990,
  "specs": {
   "Year": "2023",
   "Display": "13.5\" OLED touch",
   "CPU": "Intel Core i7-1355U",
   "GPU": "Intel Iris Xe",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 13 hrs",
   "3.5mm jack": "Yes",
   "Dimensions": "298 x 220.4 x 16.9 mm",
   "Keyboard": "Backlit keyboard",
   "Loudspeaker": "Quad speakers, audio by B&O",
   "Main camera": "5 MP IR camera",
   "OS": "Windows 11 Home",
   "Ports": "2x Thunderbolt 4, USB-A, headphone/mic",
   "Resolution": "3000 x 2000 pixels (OLED models)",
   "USB": "2x Thunderbolt 4 USB-C, 1x USB-A",
   "Weight": "From 1.36 kg"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "hp-victus-15",
  "category": "laptop",
  "name": "HP Victus 15",
  "brand": "HP",
  "price": 62990,
  "specs": {
   "Year": "2023",
   "Display": "15.6\" FHD 144Hz",
   "CPU": "Intel Core i5-12450H",
   "GPU": "NVIDIA RTX 3050 4GB",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 6 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "lg-gram-14",
  "category": "laptop",
  "name": "LG Gram 14",
  "brand": "LG",
  "price": 94990,
  "specs": {
   "Year": "2022",
   "Display": "14\" FHD IPS",
   "CPU": "Intel Core i5-1240P",
   "GPU": "Intel Iris Xe",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 15 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "lenovo-ideapad-5",
  "category": "laptop",
  "name": "Lenovo IdeaPad 5",
  "brand": "Lenovo",
  "price": 64990,
  "specs": {
   "Year": "2022",
   "Display": "15.6\" FHD IPS",
   "CPU": "AMD Ryzen 7 5700U",
   "GPU": "AMD Radeon Vega 8",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 10 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "lenovo-legion-5",
  "category": "laptop",
  "name": "Lenovo Legion 5",
  "brand": "Lenovo",
  "price": 94990,
  "specs": {
   "Year": "2022",
   "Display": "15.6\" FHD 165Hz",
   "CPU": "AMD Ryzen 7 5800H",
   "GPU": "NVIDIA RTX 3060 6GB",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 6 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "lenovo-legion-5-pro",
  "category": "laptop",
  "name": "Lenovo Legion 5 Pro",
  "brand": "Lenovo",
  "price": 139990,
  "specs": {
   "Year": "2022",
   "Display": "16\" QHD+ 165Hz",
   "CPU": "AMD Ryzen 7 6800H",
   "GPU": "NVIDIA RTX 3060 6GB",
   "RAM": "16 GB",
   "Storage": "1024 GB SSD",
   "Battery": "Up to 6 hrs"
  },
  "ram": 16,
  "storage": 1024
 },
 {
  "id": "lenovo-thinkbook-14",
  "category": "laptop",
  "name": "Lenovo ThinkBook 14",
  "brand": "Lenovo",
  "price": 69990,
  "specs": {
   "Year": "2022",
   "Display": "14\" FHD IPS",
   "CPU": "Intel Core i5-1235U",
   "GPU": "Intel Iris Xe",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 10 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "lenovo-thinkpad-t14",
  "category": "laptop",
  "name": "Lenovo ThinkPad T14",
  "brand": "Lenovo",
  "price": 89990,
  "specs": {
   "Year": "2022",
   "Display": "14\" FHD IPS",
   "CPU": "AMD Ryzen 5 PRO 6650U",
   "GPU": "AMD Radeon 660M",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 11 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "lenovo-thinkpad-x1",
  "category": "laptop",
  "name": "Lenovo ThinkPad X1 Carbon",
  "brand": "Lenovo",
  "price": 139990,
  "specs": {
   "Year": "2022",
   "Display": "14\" FHD+ IPS",
   "CPU": "Intel Core i5-1240P",
   "GPU": "Intel Iris Xe",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 13 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "lenovo-yoga-slim7",
  "category": "laptop",
  "name": "Lenovo Yoga Slim 7",
  "brand": "Lenovo",
  "price": 79990,
  "specs": {
   "Year": "2022",
   "Display": "14\" FHD IPS",
   "CPU": "AMD Ryzen 7 5800U",
   "GPU": "AMD Radeon Vega 8",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 12 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "lenovo-ideapad-slim3",
  "category": "laptop",
  "name": "Lenovo IdeaPad Slim 3",
  "brand": "Lenovo",
  "price": 45990,
  "specs": {
   "Year": "2023",
   "Display": "15.6\" FHD",
   "CPU": "AMD Ryzen 5 7520U",
   "GPU": "AMD Radeon 610M",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 10 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "lenovo-loq",
  "category": "laptop",
  "name": "Lenovo LOQ 15",
  "brand": "Lenovo",
  "price": 69990,
  "specs": {
   "Year": "2023",
   "Display": "15.6\" FHD 144Hz",
   "CPU": "Intel Core i5-12450H",
   "GPU": "NVIDIA RTX 3050 6GB",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 6 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "lenovo-yoga-7",
  "category": "laptop",
  "name": "Lenovo Yoga 7",
  "brand": "Lenovo",
  "price": 84990,
  "specs": {
   "Year": "2023",
   "Display": "14\" OLED touch",
   "CPU": "AMD Ryzen 7 7735U",
   "GPU": "AMD Radeon 680M",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 11 hrs",
   "3.5mm jack": "Yes",
   "Build": "Aluminium top and bottom",
   "Card slot": "microSD card reader",
   "Colors": "Storm Grey, Tidal Teal",
   "Dimensions": "317.87 x 222.5 x 16.49 mm",
   "Keyboard": "Backlit keyboard",
   "Loudspeaker": "2x 2W speakers, Dolby Atmos",
   "Main camera": "1080p FHD IR camera, privacy shutter",
   "OS": "Windows 11 Home/Pro",
   "Ports": "USB4, HDMI 1.4b, microSD reader, audio jack",
   "Resolution": "2880 x 1800 pixels (OLED models)",
   "USB": "USB4, USB-C, USB-A",
   "WLAN": "Wi-Fi 6E",
   "Weight": "From 1.49 kg"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "msi-stealth-15m",
  "category": "laptop",
  "name": "MSI Stealth 15M",
  "brand": "MSI",
  "price": 124990,
  "specs": {
   "Year": "2021",
   "Display": "15.6\" FHD 144Hz",
   "CPU": "Intel Core i7-11375H",
   "GPU": "NVIDIA RTX 3060 6GB",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 7 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "msi-bravo-15",
  "category": "laptop",
  "name": "MSI Bravo 15",
  "brand": "MSI",
  "price": 62990,
  "specs": {
   "Year": "2022",
   "Display": "15.6\" FHD 144Hz",
   "CPU": "AMD Ryzen 5 5600H",
   "GPU": "NVIDIA RTX 3050 4GB",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 6 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "msi-gf63",
  "category": "laptop",
  "name": "MSI GF63 Thin",
  "brand": "MSI",
  "price": 54990,
  "specs": {
   "Year": "2022",
   "Display": "15.6\" FHD 144Hz",
   "CPU": "Intel Core i5-11400H",
   "GPU": "NVIDIA GTX 1650 4GB",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 6 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "msi-katana",
  "category": "laptop",
  "name": "MSI Katana GF66",
  "brand": "MSI",
  "price": 84990,
  "specs": {
   "Year": "2022",
   "Display": "15.6\" FHD 144Hz",
   "CPU": "Intel Core i7-12700H",
   "GPU": "NVIDIA RTX 3060 6GB",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 6 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "msi-modern-14",
  "category": "laptop",
  "name": "MSI Modern 14",
  "brand": "MSI",
  "price": 49990,
  "specs": {
   "Year": "2022",
   "Display": "14\" FHD IPS",
   "CPU": "Intel Core i5-1155G7",
   "GPU": "Intel Iris Xe",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 9 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "msi-prestige-14",
  "category": "laptop",
  "name": "MSI Prestige 14",
  "brand": "MSI",
  "price": 94990,
  "specs": {
   "Year": "2022",
   "Display": "14\" FHD IPS",
   "CPU": "Intel Core i7-1280P",
   "GPU": "Intel Iris Xe",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 10 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "msi-katana-15",
  "category": "laptop",
  "name": "MSI Katana 15",
  "brand": "MSI",
  "price": 94990,
  "specs": {
   "Year": "2023",
   "Display": "15.6\" FHD 144Hz",
   "CPU": "Intel Core i7-12650H",
   "GPU": "NVIDIA RTX 4050 6GB",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 6 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "microsoft-surface-laptop-5",
  "category": "laptop",
  "name": "Microsoft Surface Laptop 5",
  "brand": "Microsoft",
  "price": 107999,
  "specs": {
   "Year": "2022",
   "Display": "13.5\" PixelSense touch",
   "CPU": "Intel Core i5-1235U",
   "GPU": "Intel Iris Xe",
   "RAM": "8 GB",
   "Storage": "256 GB SSD",
   "Battery": "Up to 18 hrs"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "microsoft-surface-pro-9",
  "category": "laptop",
  "name": "Microsoft Surface Pro 9",
  "brand": "Microsoft",
  "price": 105999,
  "specs": {
   "Year": "2022",
   "Display": "13\" PixelSense 120Hz touch",
   "CPU": "Intel Core i5-1235U",
   "GPU": "Intel Iris Xe",
   "RAM": "8 GB",
   "Storage": "256 GB SSD",
   "Battery": "Up to 15 hrs"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "samsung-galaxy-book2",
  "category": "laptop",
  "name": "Samsung Galaxy Book2",
  "brand": "Samsung",
  "price": 65990,
  "specs": {
   "Year": "2022",
   "Display": "15.6\" FHD",
   "CPU": "Intel Core i5-1235U",
   "GPU": "Intel Iris Xe",
   "RAM": "8 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 10 hrs"
  },
  "ram": 8,
  "storage": 512
 },
 {
  "id": "samsung-galaxy-book3-pro",
  "category": "laptop",
  "name": "Samsung Galaxy Book3 Pro",
  "brand": "Samsung",
  "price": 139990,
  "specs": {
   "Year": "2023",
   "Display": "14\" AMOLED 120Hz",
   "CPU": "Intel Core i7-1360P",
   "GPU": "Intel Iris Xe",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Battery": "Up to 13 hrs"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "asus-rog-strix-desktop",
  "category": "pc",
  "name": "ASUS ROG Strix G15 Desktop",
  "brand": "ASUS",
  "price": 109990,
  "specs": {
   "Year": "2022",
   "CPU": "Intel Core i7-12700F",
   "GPU": "NVIDIA RTX 3060 12GB",
   "RAM": "16 GB",
   "Storage": "1024 GB SSD",
   "Use": "Gaming"
  },
  "ram": 16,
  "storage": 1024
 },
 {
  "id": "acer-predator-orion",
  "category": "pc",
  "name": "Acer Predator Orion 3000",
  "brand": "Acer",
  "price": 129990,
  "specs": {
   "Year": "2023",
   "CPU": "Intel Core i7-13700F",
   "GPU": "NVIDIA RTX 4060 8GB",
   "RAM": "16 GB",
   "Storage": "1024 GB SSD",
   "Use": "Gaming"
  },
  "ram": 16,
  "storage": 1024
 },
 {
  "id": "imac-2011",
  "category": "pc",
  "name": "Apple iMac 21.5 (2011)",
  "brand": "Apple",
  "price": 69900,
  "specs": {
   "Year": "2011",
   "CPU": "Intel Core i5-2400S",
   "GPU": "AMD Radeon HD 6750M",
   "RAM": "4 GB",
   "Storage": "500 GB SSD",
   "Use": "All-in-one desktop"
  },
  "ram": 4,
  "storage": 500
 },
 {
  "id": "mac-pro-2013",
  "category": "pc",
  "name": "Apple Mac Pro (2013)",
  "brand": "Apple",
  "price": 249900,
  "specs": {
   "Year": "2013",
   "CPU": "Intel Xeon E5-1620 v2",
   "GPU": "AMD FirePro D300",
   "RAM": "12 GB",
   "Storage": "256 GB SSD",
   "Use": "Pro desktop"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "mac-mini-2014",
  "category": "pc",
  "name": "Apple Mac mini (2014)",
  "brand": "Apple",
  "price": 44900,
  "specs": {
   "Year": "2014",
   "CPU": "Intel Core i5-4260U",
   "GPU": "Intel HD 5000",
   "RAM": "4 GB",
   "Storage": "500 GB SSD",
   "Use": "Compact desktop"
  },
  "ram": 4,
  "storage": 500
 },
 {
  "id": "imac-2015-5k",
  "category": "pc",
  "name": "Apple iMac 27 Retina 5K (2015)",
  "brand": "Apple",
  "price": 169900,
  "specs": {
   "Year": "2015",
   "CPU": "Intel Core i5-6500",
   "GPU": "AMD Radeon R9 M380",
   "RAM": "8 GB",
   "Storage": "1024 GB SSD",
   "Use": "All-in-one desktop"
  },
  "ram": 8,
  "storage": 1024
 },
 {
  "id": "imac-2017",
  "category": "pc",
  "name": "Apple iMac 21.5 4K (2017)",
  "brand": "Apple",
  "price": 109900,
  "specs": {
   "Year": "2017",
   "CPU": "Intel Core i5-7400",
   "GPU": "AMD Radeon Pro 555",
   "RAM": "8 GB",
   "Storage": "1024 GB SSD",
   "Use": "All-in-one desktop"
  },
  "ram": 8,
  "storage": 1024
 },
 {
  "id": "imac-pro-2017",
  "category": "pc",
  "name": "Apple iMac Pro (2017)",
  "brand": "Apple",
  "price": 419900,
  "specs": {
   "Year": "2017",
   "CPU": "Intel Xeon W-2140B",
   "GPU": "AMD Radeon Pro Vega 56",
   "RAM": "32 GB",
   "Storage": "1024 GB SSD",
   "Use": "All-in-one pro desktop"
  },
  "ram": 32,
  "storage": 1024
 },
 {
  "id": "mac-mini-2018",
  "category": "pc",
  "name": "Apple Mac mini (2018)",
  "brand": "Apple",
  "price": 75900,
  "specs": {
   "Year": "2018",
   "CPU": "Intel Core i3-8100B",
   "GPU": "Intel UHD 630",
   "RAM": "8 GB",
   "Storage": "128 GB SSD",
   "Use": "Compact desktop"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "mac-pro-2019",
  "category": "pc",
  "name": "Apple Mac Pro (2019)",
  "brand": "Apple",
  "price": 499900,
  "specs": {
   "Year": "2019",
   "CPU": "Intel Xeon W-3223",
   "GPU": "AMD Radeon Pro 580X",
   "RAM": "32 GB",
   "Storage": "256 GB SSD",
   "Use": "Pro desktop"
  },
  "ram": 32,
  "storage": 256
 },
 {
  "id": "mac-mini-m1",
  "category": "pc",
  "name": "Apple Mac mini M1",
  "brand": "Apple",
  "price": 64900,
  "specs": {
   "Year": "2020",
   "CPU": "Apple M1 (8-core)",
   "GPU": "Apple 8-core GPU",
   "RAM": "8 GB",
   "Storage": "256 GB SSD",
   "Use": "Compact desktop"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "imac-2020",
  "category": "pc",
  "name": "Apple iMac 27 5K (2020)",
  "brand": "Apple",
  "price": 169900,
  "specs": {
   "Year": "2020",
   "CPU": "Intel Core i5-10500",
   "GPU": "AMD Radeon Pro 5300",
   "RAM": "8 GB",
   "Storage": "256 GB SSD",
   "Use": "All-in-one desktop"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "imac-m1",
  "category": "pc",
  "name": "Apple iMac 24 M1",
  "brand": "Apple",
  "price": 119900,
  "specs": {
   "Year": "2021",
   "CPU": "Apple M1 (8-core)",
   "GPU": "Apple 7-core GPU",
   "RAM": "8 GB",
   "Storage": "256 GB SSD",
   "Use": "All-in-one desktop"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "mac-studio-m1max",
  "category": "pc",
  "name": "Apple Mac Studio M1 Max",
  "brand": "Apple",
  "price": 189900,
  "specs": {
   "Year": "2022",
   "CPU": "Apple M1 Max (10-core)",
   "GPU": "Apple 24-core GPU",
   "RAM": "32 GB",
   "Storage": "512 GB SSD",
   "Use": "Pro desktop"
  },
  "ram": 32,
  "storage": 512
 },
 {
  "id": "mac-pro-m2ultra",
  "category": "pc",
  "name": "Apple Mac Pro M2 Ultra",
  "brand": "Apple",
  "price": 729900,
  "specs": {
   "Year": "2023",
   "CPU": "Apple M2 Ultra (24-core)",
   "GPU": "Apple 60-core GPU",
   "RAM": "64 GB",
   "Storage": "1024 GB SSD",
   "Use": "Pro desktop"
  },
  "ram": 64,
  "storage": 1024
 },
 {
  "id": "mac-studio-m2ultra",
  "category": "pc",
  "name": "Apple Mac Studio M2 Ultra",
  "brand": "Apple",
  "price": 419900,
  "specs": {
   "Year": "2023",
   "CPU": "Apple M2 Ultra (24-core)",
   "GPU": "Apple 60-core GPU",
   "RAM": "64 GB",
   "Storage": "1024 GB SSD",
   "Use": "Pro desktop",
   "3.5mm jack": "Yes",
   "Announced": "2023, June 5",
   "Bluetooth": "5.3",
   "Build": "Aluminium enclosure",
   "Card slot": "SDXC (UHS-II)",
   "Colors": "Silver",
   "Dimensions": "197 x 197 x 95 mm",
   "Loudspeaker": "Built-in speaker",
   "OS": "macOS Ventura",
   "Ports": "6x Thunderbolt 4, 2x USB-A, HDMI, 10Gb Ethernet, SDXC, 3.5mm jack",
   "USB": "6x Thunderbolt 4, 2x USB-A",
   "WLAN": "Wi-Fi 6E",
   "Weight": "3.6 kg"
  },
  "ram": 64,
  "storage": 1024
 },
 {
  "id": "mac-mini-m2",
  "category": "pc",
  "name": "Apple Mac mini M2",
  "brand": "Apple",
  "price": 59900,
  "specs": {
   "Year": "2023",
   "CPU": "Apple M2 (8-core)",
   "GPU": "Apple 10-core GPU",
   "RAM": "8 GB",
   "Storage": "256 GB SSD",
   "Use": "Compact desktop"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "imac-m3",
  "category": "pc",
  "name": "Apple iMac 24 M3",
  "brand": "Apple",
  "price": 134900,
  "specs": {
   "Year": "2023",
   "CPU": "Apple M3 (8-core)",
   "GPU": "Apple 8-core GPU",
   "RAM": "8 GB",
   "Storage": "256 GB SSD",
   "Use": "All-in-one desktop"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "mac-mini-m4",
  "category": "pc",
  "name": "Apple Mac mini M4",
  "brand": "Apple",
  "price": 59900,
  "specs": {
   "Year": "2024",
   "CPU": "Apple M4 (10-core)",
   "GPU": "Apple 10-core GPU",
   "RAM": "16 GB",
   "Storage": "256 GB SSD",
   "Use": "Compact desktop",
   "3.5mm jack": "Yes",
   "Announced": "2024, October 29",
   "Bluetooth": "5.3",
   "Build": "Aluminium enclosure",
   "Card slot": "No",
   "Colors": "Silver",
   "Dimensions": "127 x 127 x 50 mm",
   "Loudspeaker": "Built-in speaker",
   "OS": "macOS Sequoia",
   "Ports": "3x Thunderbolt 4, 2x front USB-C, HDMI, Gigabit Ethernet, 3.5mm jack",
   "USB": "3x Thunderbolt 4, 2x USB-C",
   "WLAN": "Wi-Fi 6E",
   "Weight": "0.67 kg"
  },
  "ram": 16,
  "storage": 256
 },
 {
  "id": "imac-m4",
  "category": "pc",
  "name": "Apple iMac 24 M4",
  "brand": "Apple",
  "price": 134900,
  "specs": {
   "Year": "2024",
   "CPU": "Apple M4 (8-core)",
   "GPU": "Apple 8-core GPU",
   "RAM": "16 GB",
   "Storage": "256 GB SSD",
   "Use": "All-in-one desktop",
   "3.5mm jack": "Yes",
   "Announced": "2024, October 28",
   "Bluetooth": "5.3",
   "Card slot": "No",
   "Colors": "Green, Yellow, Orange, Pink, Purple, Blue, Silver",
   "Dimensions": "547 x 147 x 461 mm",
   "Keyboard": "Magic Keyboard",
   "Loudspeaker": "Six-speaker sound system",
   "Main camera": "12 MP Center Stage camera",
   "OS": "macOS Sequoia",
   "Ports": "Thunderbolt 4 USB-C, 3.5mm jack, Ethernet (higher configs)",
   "Resolution": "4480 x 2520 pixels",
   "USB": "2-4x Thunderbolt 4 USB-C (configuration dependent)",
   "Video": "1080p HD",
   "WLAN": "Wi-Fi 6E",
   "Weight": "4.42-4.44 kg"
  },
  "ram": 16,
  "storage": 256
 },
 {
  "id": "pc-2010-home",
  "category": "pc",
  "name": "2010 Home PC (build)",
  "brand": "Custom Build",
  "price": 28000,
  "specs": {
   "Year": "2010",
   "CPU": "Intel Core i3-530",
   "GPU": "Intel HD Graphics",
   "RAM": "4 GB",
   "Storage": "500 GB SSD",
   "Use": "Home / office (2010 era)"
  },
  "ram": 4,
  "storage": 500
 },
 {
  "id": "pc-2015-gaming",
  "category": "pc",
  "name": "2015 Gaming PC (build)",
  "brand": "Custom Build",
  "price": 55000,
  "specs": {
   "Year": "2015",
   "CPU": "Intel Core i5-4460",
   "GPU": "NVIDIA GTX 960 2GB",
   "RAM": "8 GB",
   "Storage": "1000 GB SSD",
   "Use": "1080p gaming (2015 era)"
  },
  "ram": 8,
  "storage": 1000
 },
 {
  "id": "pc-2020-gaming",
  "category": "pc",
  "name": "2020 Gaming PC (build)",
  "brand": "Custom Build",
  "price": 75000,
  "specs": {
   "Year": "2020",
   "CPU": "AMD Ryzen 5 3600",
   "GPU": "NVIDIA RTX 2060 6GB",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Use": "1080p gaming (2020 era)"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "pc-budget",
  "category": "pc",
  "name": "Budget Home PC",
  "brand": "Custom Build",
  "price": 32000,
  "specs": {
   "Year": "2024",
   "CPU": "AMD Ryzen 5 5600G",
   "GPU": "Radeon Vega (integrated)",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Use": "Home / office / study"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "pc-gaming",
  "category": "pc",
  "name": "Gaming PC",
  "brand": "Custom Build",
  "price": 110000,
  "specs": {
   "Year": "2024",
   "CPU": "AMD Ryzen 7 7700",
   "GPU": "NVIDIA RTX 4070 12GB",
   "RAM": "32 GB",
   "Storage": "1024 GB SSD",
   "Use": "1440p gaming"
  },
  "ram": 32,
  "storage": 1024
 },
 {
  "id": "pc-mid",
  "category": "pc",
  "name": "Mid-Range Creator PC",
  "brand": "Custom Build",
  "price": 65000,
  "specs": {
   "Year": "2024",
   "CPU": "Intel Core i5-13400F",
   "GPU": "NVIDIA RTX 4060 8GB",
   "RAM": "32 GB",
   "Storage": "1024 GB SSD",
   "Use": "Gaming + editing"
  },
  "ram": 32,
  "storage": 1024
 },
 {
  "id": "pc-pro",
  "category": "pc",
  "name": "Pro Workstation PC",
  "brand": "Custom Build",
  "price": 185000,
  "specs": {
   "Year": "2024",
   "CPU": "Intel Core i7-14700K",
   "GPU": "NVIDIA RTX 4070 Ti Super 16GB",
   "RAM": "64 GB",
   "Storage": "2048 GB SSD",
   "Use": "4K editing / 3D"
  },
  "ram": 64,
  "storage": 2048
 },
 {
  "id": "pc-student",
  "category": "pc",
  "name": "Student PC",
  "brand": "Custom Build",
  "price": 25000,
  "specs": {
   "Year": "2024",
   "CPU": "AMD Ryzen 3 3200G",
   "GPU": "Radeon Vega (integrated)",
   "RAM": "8 GB",
   "Storage": "256 GB SSD",
   "Use": "Study / online classes"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "pc-gaming-4k",
  "category": "pc",
  "name": "4K Gaming PC",
  "brand": "Custom Build",
  "price": 220000,
  "specs": {
   "Year": "2025",
   "CPU": "AMD Ryzen 7 9800X3D",
   "GPU": "NVIDIA RTX 5080 16GB",
   "RAM": "32 GB",
   "Storage": "2048 GB SSD",
   "Use": "4K gaming"
  },
  "ram": 32,
  "storage": 2048
 },
 {
  "id": "pc-ai",
  "category": "pc",
  "name": "AI / ML Workstation PC",
  "brand": "Custom Build",
  "price": 320000,
  "specs": {
   "Year": "2025",
   "CPU": "AMD Ryzen 9 9950X",
   "GPU": "NVIDIA RTX 5090 32GB",
   "RAM": "128 GB",
   "Storage": "4096 GB SSD",
   "Use": "AI training / 3D render"
  },
  "ram": 128,
  "storage": 4096
 },
 {
  "id": "dell-alienware-aurora",
  "category": "pc",
  "name": "Dell Alienware Aurora R15",
  "brand": "Dell",
  "price": 219990,
  "specs": {
   "Year": "2023",
   "CPU": "Intel Core i7-13700F",
   "GPU": "NVIDIA RTX 4070 12GB",
   "RAM": "32 GB",
   "Storage": "1024 GB SSD",
   "Use": "Gaming",
   "3.5mm jack": "Yes",
   "Dimensions": "225 x 529 x 510 mm",
   "OS": "Windows 11",
   "Ports": "Front USB-C/USB-A, headphone; rear USB-C/USB-A, Ethernet, audio",
   "USB": "USB 3.2 Type-A and Type-C, USB 2.0 Type-A",
   "Weight": "13.03-16.87 kg (configuration dependent)"
  },
  "ram": 32,
  "storage": 1024
 },
 {
  "id": "dell-inspiron-desktop",
  "category": "pc",
  "name": "Dell Inspiron Desktop",
  "brand": "Dell",
  "price": 52990,
  "specs": {
   "Year": "2023",
   "CPU": "Intel Core i5-13400",
   "GPU": "Intel UHD 730",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Use": "Home / office"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "dell-xps-desktop",
  "category": "pc",
  "name": "Dell XPS Desktop",
  "brand": "Dell",
  "price": 139990,
  "specs": {
   "Year": "2023",
   "CPU": "Intel Core i7-13700",
   "GPU": "NVIDIA RTX 3060 12GB",
   "RAM": "32 GB",
   "Storage": "1024 GB SSD",
   "Use": "Creator / gaming"
  },
  "ram": 32,
  "storage": 1024
 },
 {
  "id": "hp-omen-25l",
  "category": "pc",
  "name": "HP Omen 25L",
  "brand": "HP",
  "price": 129990,
  "specs": {
   "Year": "2022",
   "CPU": "Intel Core i7-12700F",
   "GPU": "NVIDIA RTX 3060 Ti 8GB",
   "RAM": "16 GB",
   "Storage": "1024 GB SSD",
   "Use": "Gaming"
  },
  "ram": 16,
  "storage": 1024
 },
 {
  "id": "hp-pavilion-desktop",
  "category": "pc",
  "name": "HP Pavilion Desktop",
  "brand": "HP",
  "price": 55990,
  "specs": {
   "Year": "2023",
   "CPU": "Intel Core i5-12400",
   "GPU": "Intel UHD 730",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Use": "Home / office"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "lenovo-ideacentre",
  "category": "pc",
  "name": "Lenovo IdeaCentre 5",
  "brand": "Lenovo",
  "price": 54990,
  "specs": {
   "Year": "2023",
   "CPU": "AMD Ryzen 5 5600G",
   "GPU": "AMD Radeon Vega 7",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Use": "Home / office"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "lenovo-legion-tower",
  "category": "pc",
  "name": "Lenovo Legion Tower 5",
  "brand": "Lenovo",
  "price": 119990,
  "specs": {
   "Year": "2023",
   "CPU": "AMD Ryzen 7 7700",
   "GPU": "NVIDIA RTX 4060 Ti 8GB",
   "RAM": "16 GB",
   "Storage": "1024 GB SSD",
   "Use": "Gaming",
   "3.5mm jack": "Yes",
   "Colors": "Storm Grey",
   "Dimensions": "205 x 396.9 x 425.9 mm",
   "OS": "Windows 11 Home",
   "Ports": "USB Type-A/Type-C, Ethernet, 3x audio",
   "Weight": "Around 14 kg"
  },
  "ram": 16,
  "storage": 1024
 },
 {
  "id": "msi-trident",
  "category": "pc",
  "name": "MSI Trident 3",
  "brand": "MSI",
  "price": 99990,
  "specs": {
   "Year": "2022",
   "CPU": "Intel Core i5-12400F",
   "GPU": "NVIDIA RTX 3050 8GB",
   "RAM": "16 GB",
   "Storage": "512 GB SSD",
   "Use": "Compact gaming"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "nokia-lumia-520",
  "category": "mobile",
  "name": "Nokia Lumia 520",
  "brand": "Nokia",
  "price": 10499,
  "specs": {
   "Year": "2013",
   "Display": "4\"",
   "Processor": "Snapdragon S4",
   "RAM": "0.5 GB",
   "Storage": "8 GB",
   "Camera": "5 MP",
   "Battery": "1430 mAh"
  },
  "ram": 0.5,
  "storage": 8
 },
 {
  "id": "nokia-lumia-625",
  "category": "mobile",
  "name": "Nokia Lumia 625",
  "brand": "Nokia",
  "price": 19999,
  "specs": {
   "Year": "2013",
   "Display": "4.7\"",
   "Processor": "Snapdragon S4",
   "RAM": "0.5 GB",
   "Storage": "8 GB",
   "Camera": "5 MP",
   "Battery": "2000 mAh"
  },
  "ram": 0.5,
  "storage": 8
 },
 {
  "id": "nokia-lumia-720",
  "category": "mobile",
  "name": "Nokia Lumia 720",
  "brand": "Nokia",
  "price": 18999,
  "specs": {
   "Year": "2013",
   "Display": "4.3\"",
   "Processor": "Snapdragon S4",
   "RAM": "0.5 GB",
   "Storage": "8 GB",
   "Camera": "6.7 MP",
   "Battery": "2000 mAh"
  },
  "ram": 0.5,
  "storage": 8
 },
 {
  "id": "nokia-lumia-920",
  "category": "mobile",
  "name": "Nokia Lumia 920",
  "brand": "Nokia",
  "price": 38199,
  "specs": {
   "Year": "2012",
   "Display": "4.5\"",
   "Processor": "Snapdragon S4",
   "RAM": "1 GB",
   "Storage": "32 GB",
   "Camera": "8.7 MP",
   "Battery": "2000 mAh"
  },
  "ram": 1,
  "storage": 32
 },
 {
  "id": "nokia-lumia-925",
  "category": "mobile",
  "name": "Nokia Lumia 925",
  "brand": "Nokia",
  "price": 33499,
  "specs": {
   "Year": "2013",
   "Display": "4.5\"",
   "Processor": "Snapdragon S4",
   "RAM": "1 GB",
   "Storage": "16 GB",
   "Camera": "8.7 MP",
   "Battery": "2000 mAh"
  },
  "ram": 1,
  "storage": 16
 },
 {
  "id": "nokia-lumia-1020",
  "category": "mobile",
  "name": "Nokia Lumia 1020",
  "brand": "Nokia",
  "price": 49999,
  "specs": {
   "Year": "2013",
   "Display": "4.5\"",
   "Processor": "Snapdragon S4",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "41 MP",
   "Battery": "2000 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "nokia-lumia-1520",
  "category": "mobile",
  "name": "Nokia Lumia 1520",
  "brand": "Nokia",
  "price": 46999,
  "specs": {
   "Year": "2013",
   "Display": "6\"",
   "Processor": "Snapdragon 800",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "20 MP",
   "Battery": "3400 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "nokia-lumia-930",
  "category": "mobile",
  "name": "Nokia Lumia 930",
  "brand": "Nokia",
  "price": 38500,
  "specs": {
   "Year": "2014",
   "Display": "5\"",
   "Processor": "Snapdragon 800",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "20 MP",
   "Battery": "2420 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "nokia-lumia-830",
  "category": "mobile",
  "name": "Nokia Lumia 830",
  "brand": "Nokia",
  "price": 28999,
  "specs": {
   "Year": "2014",
   "Display": "5\"",
   "Processor": "Snapdragon 400",
   "RAM": "1 GB",
   "Storage": "16 GB",
   "Camera": "10 MP",
   "Battery": "2200 mAh"
  },
  "ram": 1,
  "storage": 16
 },
 {
  "id": "nokia-lumia-730",
  "category": "mobile",
  "name": "Nokia Lumia 730",
  "brand": "Nokia",
  "price": 15299,
  "specs": {
   "Year": "2014",
   "Display": "4.7\"",
   "Processor": "Snapdragon 400",
   "RAM": "1 GB",
   "Storage": "8 GB",
   "Camera": "6.7 MP",
   "Battery": "2220 mAh"
  },
  "ram": 1,
  "storage": 8
 },
 {
  "id": "nokia-lumia-640",
  "category": "mobile",
  "name": "Nokia Lumia 640",
  "brand": "Nokia",
  "price": 11999,
  "specs": {
   "Year": "2015",
   "Display": "5\"",
   "Processor": "Snapdragon 400",
   "RAM": "1 GB",
   "Storage": "8 GB",
   "Camera": "8 MP",
   "Battery": "2500 mAh"
  },
  "ram": 1,
  "storage": 8
 },
 {
  "id": "nokia-lumia-640-xl",
  "category": "mobile",
  "name": "Nokia Lumia 640 XL",
  "brand": "Nokia",
  "price": 15799,
  "specs": {
   "Year": "2015",
   "Display": "5.7\"",
   "Processor": "Snapdragon 400",
   "RAM": "1 GB",
   "Storage": "8 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 1,
  "storage": 8
 },
 {
  "id": "nokia-lumia-950",
  "category": "mobile",
  "name": "Nokia Lumia 950",
  "brand": "Nokia",
  "price": 43699,
  "specs": {
   "Year": "2015",
   "Display": "5.2\"",
   "Processor": "Snapdragon 808",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "20 MP",
   "Battery": "3000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "nokia-lumia-950-xl",
  "category": "mobile",
  "name": "Nokia Lumia 950 XL",
  "brand": "Nokia",
  "price": 49399,
  "specs": {
   "Year": "2015",
   "Display": "5.7\"",
   "Processor": "Snapdragon 810",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "20 MP",
   "Battery": "3340 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "nokia-3",
  "category": "mobile",
  "name": "Nokia 3",
  "brand": "Nokia",
  "price": 9499,
  "specs": {
   "Year": "2017",
   "Display": "5\"",
   "Processor": "MediaTek MT6737",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "2630 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "nokia-5",
  "category": "mobile",
  "name": "Nokia 5",
  "brand": "Nokia",
  "price": 12499,
  "specs": {
   "Year": "2017",
   "Display": "5.2\"",
   "Processor": "Snapdragon 430",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "nokia-6",
  "category": "mobile",
  "name": "Nokia 6",
  "brand": "Nokia",
  "price": 14999,
  "specs": {
   "Year": "2017",
   "Display": "5.5\"",
   "Processor": "Snapdragon 430",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "16 MP",
   "Battery": "3000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "nokia-8",
  "category": "mobile",
  "name": "Nokia 8",
  "brand": "Nokia",
  "price": 36999,
  "specs": {
   "Year": "2017",
   "Display": "5.3\"",
   "Processor": "Snapdragon 835",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "3090 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "nokia-7-plus",
  "category": "mobile",
  "name": "Nokia 7 Plus",
  "brand": "Nokia",
  "price": 25999,
  "specs": {
   "Year": "2018",
   "Display": "6\"",
   "Processor": "Snapdragon 660",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "3800 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "nokia-6-1-plus",
  "category": "mobile",
  "name": "Nokia 6.1 Plus",
  "brand": "Nokia",
  "price": 15999,
  "specs": {
   "Year": "2018",
   "Display": "5.8\"",
   "Processor": "Snapdragon 636",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "16 MP",
   "Battery": "3060 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "nokia-5-1-plus",
  "category": "mobile",
  "name": "Nokia 5.1 Plus",
  "brand": "Nokia",
  "price": 10999,
  "specs": {
   "Year": "2018",
   "Display": "5.86\"",
   "Processor": "Helio P60",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3060 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "nokia-8-1",
  "category": "mobile",
  "name": "Nokia 8.1",
  "brand": "Nokia",
  "price": 26999,
  "specs": {
   "Year": "2018",
   "Display": "6.18\"",
   "Processor": "Snapdragon 710",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "3500 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "nokia-4-2",
  "category": "mobile",
  "name": "Nokia 4.2",
  "brand": "Nokia",
  "price": 10999,
  "specs": {
   "Year": "2019",
   "Display": "5.71\"",
   "Processor": "Snapdragon 439",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "nokia-2-2",
  "category": "mobile",
  "name": "Nokia 2.2",
  "brand": "Nokia",
  "price": 6999,
  "specs": {
   "Year": "2019",
   "Display": "5.71\"",
   "Processor": "Helio A22",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "nokia-7-2",
  "category": "mobile",
  "name": "Nokia 7.2",
  "brand": "Nokia",
  "price": 18599,
  "specs": {
   "Year": "2019",
   "Display": "6.3\"",
   "Processor": "Snapdragon 660",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48 MP",
   "Battery": "3500 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "nokia-8-3-5g",
  "category": "mobile",
  "name": "Nokia 8.3 5G",
  "brand": "Nokia",
  "price": 44999,
  "specs": {
   "Year": "2020",
   "Display": "6.81\"",
   "Processor": "Snapdragon 765G",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "64 MP",
   "Battery": "4500 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "nokia-c20-plus",
  "category": "mobile",
  "name": "Nokia C20 Plus",
  "brand": "Nokia",
  "price": 8999,
  "specs": {
   "Year": "2021",
   "Display": "6.5\"",
   "Processor": "Unisoc SC9863A",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "8 MP",
   "Battery": "4950 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "nokia-g20",
  "category": "mobile",
  "name": "Nokia G20",
  "brand": "Nokia",
  "price": 12999,
  "specs": {
   "Year": "2021",
   "Display": "6.52\"",
   "Processor": "Helio G35",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48 MP",
   "Battery": "5050 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "nokia-x20",
  "category": "mobile",
  "name": "Nokia X20",
  "brand": "Nokia",
  "price": 24999,
  "specs": {
   "Year": "2021",
   "Display": "6.67\"",
   "Processor": "Snapdragon 480",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "4470 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "nokia-g21",
  "category": "mobile",
  "name": "Nokia G21",
  "brand": "Nokia",
  "price": 12499,
  "specs": {
   "Year": "2022",
   "Display": "6.5\"",
   "Processor": "Unisoc T606",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "5050 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "nokia-c32",
  "category": "mobile",
  "name": "Nokia C32",
  "brand": "Nokia",
  "price": 8999,
  "specs": {
   "Year": "2023",
   "Display": "6.5\"",
   "Processor": "Unisoc SC9863A",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "nokia-g42-5g",
  "category": "mobile",
  "name": "Nokia G42 5G",
  "brand": "Nokia",
  "price": 12499,
  "specs": {
   "Year": "2023",
   "Display": "6.56\"",
   "Processor": "Snapdragon 480+",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "sony-xperia-z",
  "category": "mobile",
  "name": "Sony Xperia Z",
  "brand": "Sony",
  "price": 38990,
  "specs": {
   "Year": "2013",
   "Display": "5\"",
   "Processor": "Snapdragon S4 Pro",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "2330 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "sony-xperia-z1",
  "category": "mobile",
  "name": "Sony Xperia Z1",
  "brand": "Sony",
  "price": 44990,
  "specs": {
   "Year": "2013",
   "Display": "5\"",
   "Processor": "Snapdragon 800",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "20.7 MP",
   "Battery": "3000 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "sony-xperia-z2",
  "category": "mobile",
  "name": "Sony Xperia Z2",
  "brand": "Sony",
  "price": 49990,
  "specs": {
   "Year": "2014",
   "Display": "5.2\"",
   "Processor": "Snapdragon 801",
   "RAM": "3 GB",
   "Storage": "16 GB",
   "Camera": "20.7 MP",
   "Battery": "3200 mAh"
  },
  "ram": 3,
  "storage": 16
 },
 {
  "id": "sony-xperia-z3",
  "category": "mobile",
  "name": "Sony Xperia Z3",
  "brand": "Sony",
  "price": 44990,
  "specs": {
   "Year": "2014",
   "Display": "5.2\"",
   "Processor": "Snapdragon 801",
   "RAM": "3 GB",
   "Storage": "16 GB",
   "Camera": "20.7 MP",
   "Battery": "3100 mAh"
  },
  "ram": 3,
  "storage": 16
 },
 {
  "id": "sony-xperia-z5",
  "category": "mobile",
  "name": "Sony Xperia Z5",
  "brand": "Sony",
  "price": 52990,
  "specs": {
   "Year": "2015",
   "Display": "5.2\"",
   "Processor": "Snapdragon 810",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "23 MP",
   "Battery": "2900 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "sony-xperia-xz",
  "category": "mobile",
  "name": "Sony Xperia XZ",
  "brand": "Sony",
  "price": 49990,
  "specs": {
   "Year": "2016",
   "Display": "5.2\"",
   "Processor": "Snapdragon 820",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "23 MP",
   "Battery": "2900 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "sony-xperia-xz-premium",
  "category": "mobile",
  "name": "Sony Xperia XZ Premium",
  "brand": "Sony",
  "price": 59990,
  "specs": {
   "Year": "2017",
   "Display": "5.5\"",
   "Processor": "Snapdragon 835",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "19 MP",
   "Battery": "3230 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "sony-xperia-xz1",
  "category": "mobile",
  "name": "Sony Xperia XZ1",
  "brand": "Sony",
  "price": 44990,
  "specs": {
   "Year": "2017",
   "Display": "5.2\"",
   "Processor": "Snapdragon 835",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "19 MP",
   "Battery": "2700 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "sony-xperia-xz2",
  "category": "mobile",
  "name": "Sony Xperia XZ2",
  "brand": "Sony",
  "price": 72990,
  "specs": {
   "Year": "2018",
   "Display": "5.7\"",
   "Processor": "Snapdragon 845",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "19 MP",
   "Battery": "3180 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "sony-xperia-xz3",
  "category": "mobile",
  "name": "Sony Xperia XZ3",
  "brand": "Sony",
  "price": 71990,
  "specs": {
   "Year": "2018",
   "Display": "6\"",
   "Processor": "Snapdragon 845",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "19 MP",
   "Battery": "3300 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "sony-xperia-1",
  "category": "mobile",
  "name": "Sony Xperia 1",
  "brand": "Sony",
  "price": 85990,
  "specs": {
   "Year": "2019",
   "Display": "6.5\"",
   "Processor": "Snapdragon 855",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "3330 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "sony-xperia-5",
  "category": "mobile",
  "name": "Sony Xperia 5",
  "brand": "Sony",
  "price": 64990,
  "specs": {
   "Year": "2019",
   "Display": "6.1\"",
   "Processor": "Snapdragon 855",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "3140 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "sony-xperia-10",
  "category": "mobile",
  "name": "Sony Xperia 10",
  "brand": "Sony",
  "price": 29990,
  "specs": {
   "Year": "2019",
   "Display": "6\"",
   "Processor": "Snapdragon 630",
   "RAM": "3 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "2870 mAh"
  },
  "ram": 3,
  "storage": 64
 },
 {
  "id": "sony-xperia-1-ii",
  "category": "mobile",
  "name": "Sony Xperia 1 II",
  "brand": "Sony",
  "price": 99990,
  "specs": {
   "Year": "2020",
   "Display": "6.5\"",
   "Processor": "Snapdragon 865",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "12 MP",
   "Battery": "4000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "sony-xperia-5-ii",
  "category": "mobile",
  "name": "Sony Xperia 5 II",
  "brand": "Sony",
  "price": 79990,
  "specs": {
   "Year": "2020",
   "Display": "6.1\"",
   "Processor": "Snapdragon 865",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "4000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "sony-xperia-10-ii",
  "category": "mobile",
  "name": "Sony Xperia 10 II",
  "brand": "Sony",
  "price": 34990,
  "specs": {
   "Year": "2020",
   "Display": "6\"",
   "Processor": "Snapdragon 665",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "3600 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "sony-xperia-1-iii",
  "category": "mobile",
  "name": "Sony Xperia 1 III",
  "brand": "Sony",
  "price": 109990,
  "specs": {
   "Year": "2021",
   "Display": "6.5\"",
   "Processor": "Snapdragon 888",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "12 MP",
   "Battery": "4500 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "sony-xperia-5-iii",
  "category": "mobile",
  "name": "Sony Xperia 5 III",
  "brand": "Sony",
  "price": 84990,
  "specs": {
   "Year": "2021",
   "Display": "6.1\"",
   "Processor": "Snapdragon 888",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "sony-xperia-10-iii",
  "category": "mobile",
  "name": "Sony Xperia 10 III",
  "brand": "Sony",
  "price": 39990,
  "specs": {
   "Year": "2021",
   "Display": "6\"",
   "Processor": "Snapdragon 690",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "4500 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "sony-xperia-1-iv",
  "category": "mobile",
  "name": "Sony Xperia 1 IV",
  "brand": "Sony",
  "price": 119990,
  "specs": {
   "Year": "2022",
   "Display": "6.5\"",
   "Processor": "Snapdragon 8 Gen 1",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "12 MP",
   "Battery": "5000 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "sony-xperia-5-iv",
  "category": "mobile",
  "name": "Sony Xperia 5 IV",
  "brand": "Sony",
  "price": 89990,
  "specs": {
   "Year": "2022",
   "Display": "6.1\"",
   "Processor": "Snapdragon 8 Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "sony-xperia-10-iv",
  "category": "mobile",
  "name": "Sony Xperia 10 IV",
  "brand": "Sony",
  "price": 42990,
  "specs": {
   "Year": "2022",
   "Display": "6\"",
   "Processor": "Snapdragon 695",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "sony-xperia-1-v",
  "category": "mobile",
  "name": "Sony Xperia 1 V",
  "brand": "Sony",
  "price": 129990,
  "specs": {
   "Year": "2023",
   "Display": "6.5\"",
   "Processor": "Snapdragon 8 Gen 2",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "sony-xperia-5-v",
  "category": "mobile",
  "name": "Sony Xperia 5 V",
  "brand": "Sony",
  "price": 94990,
  "specs": {
   "Year": "2023",
   "Display": "6.1\"",
   "Processor": "Snapdragon 8 Gen 2",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "sony-xperia-10-v",
  "category": "mobile",
  "name": "Sony Xperia 10 V",
  "brand": "Sony",
  "price": 44990,
  "specs": {
   "Year": "2023",
   "Display": "6.1\"",
   "Processor": "Snapdragon 695",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "sony-xperia-1-vi",
  "category": "mobile",
  "name": "Sony Xperia 1 VI",
  "brand": "Sony",
  "price": 124990,
  "specs": {
   "Year": "2024",
   "Display": "6.5\"",
   "Processor": "Snapdragon 8 Gen 3",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh",
   "3.5mm jack": "Yes",
   "Announced": "2024, May 15",
   "Bluetooth": "5.4",
   "Card slot": "microSDXC up to 1.5 TB",
   "Charging": "30W wired, 15W Qi wireless",
   "Colors": "Black, Platinum Silver, Khaki Green, Scarlet",
   "Dimensions": "162 x 74 x 8.2 mm",
   "Loudspeaker": "Front stereo speakers",
   "Main camera": "48 MP f/1.9 24mm OIS + 12 MP f/2.3-3.5 85-170mm telephoto OIS + 12 MP f/2.2 ultrawide",
   "NFC": "Yes",
   "OS": "Android 14",
   "Positioning": "GPS, Galileo, GLONASS, BeiDou",
   "Protection": "Gorilla Glass Victus 2",
   "Resolution": "2340 x 1080 pixels",
   "SIM": "Nano-SIM + eSIM / dual nano-SIM",
   "Selfie camera": "12 MP f/2.0",
   "Selfie video": "4K at 30/60fps",
   "Sensors": "Side fingerprint, accelerometer, gyro, barometer, proximity",
   "Technology": "GSM / HSPA / LTE / 5G NR",
   "USB": "USB-C 3.2, DisplayPort",
   "Video": "4K at 24/25/30/60/120fps",
   "WLAN": "Wi-Fi 7",
   "Water resistance": "IP65/IP68",
   "Weight": "192 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "sony-xperia-10-vi",
  "category": "mobile",
  "name": "Sony Xperia 10 VI",
  "brand": "Sony",
  "price": 44990,
  "specs": {
   "Year": "2024",
   "Display": "6.1\"",
   "Processor": "Snapdragon 6 Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "lg-g2",
  "category": "mobile",
  "name": "LG G2",
  "brand": "LG",
  "price": 41990,
  "specs": {
   "Year": "2013",
   "Display": "5.2\"",
   "Processor": "Snapdragon 800",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "lg-g3",
  "category": "mobile",
  "name": "LG G3",
  "brand": "LG",
  "price": 47990,
  "specs": {
   "Year": "2014",
   "Display": "5.5\"",
   "Processor": "Snapdragon 801",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "lg-g4",
  "category": "mobile",
  "name": "LG G4",
  "brand": "LG",
  "price": 51000,
  "specs": {
   "Year": "2015",
   "Display": "5.5\"",
   "Processor": "Snapdragon 808",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "16 MP",
   "Battery": "3000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "lg-g5",
  "category": "mobile",
  "name": "LG G5",
  "brand": "LG",
  "price": 52990,
  "specs": {
   "Year": "2016",
   "Display": "5.3\"",
   "Processor": "Snapdragon 820",
   "RAM": "4 GB",
   "Storage": "32 GB",
   "Camera": "16 MP",
   "Battery": "2800 mAh"
  },
  "ram": 4,
  "storage": 32
 },
 {
  "id": "lg-g6",
  "category": "mobile",
  "name": "LG G6",
  "brand": "LG",
  "price": 51990,
  "specs": {
   "Year": "2017",
   "Display": "5.7\"",
   "Processor": "Snapdragon 821",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "3300 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "lg-g7-thinq",
  "category": "mobile",
  "name": "LG G7 ThinQ",
  "brand": "LG",
  "price": 39990,
  "specs": {
   "Year": "2018",
   "Display": "6.1\"",
   "Processor": "Snapdragon 845",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "16 MP",
   "Battery": "3000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "lg-g8-thinq",
  "category": "mobile",
  "name": "LG G8 ThinQ",
  "brand": "LG",
  "price": 49990,
  "specs": {
   "Year": "2019",
   "Display": "6.1\"",
   "Processor": "Snapdragon 855",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "3500 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "lg-v10",
  "category": "mobile",
  "name": "LG V10",
  "brand": "LG",
  "price": 54990,
  "specs": {
   "Year": "2015",
   "Display": "5.7\"",
   "Processor": "Snapdragon 808",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "16 MP",
   "Battery": "3000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "lg-v20",
  "category": "mobile",
  "name": "LG V20",
  "brand": "LG",
  "price": 54990,
  "specs": {
   "Year": "2016",
   "Display": "5.7\"",
   "Processor": "Snapdragon 820",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "16 MP",
   "Battery": "3200 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "lg-v30",
  "category": "mobile",
  "name": "LG V30",
  "brand": "LG",
  "price": 44990,
  "specs": {
   "Year": "2017",
   "Display": "6\"",
   "Processor": "Snapdragon 835",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "16 MP",
   "Battery": "3300 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "lg-v30-plus",
  "category": "mobile",
  "name": "LG V30+",
  "brand": "LG",
  "price": 47990,
  "specs": {
   "Year": "2017",
   "Display": "6\"",
   "Processor": "Snapdragon 835",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "16 MP",
   "Battery": "3300 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "lg-v40-thinq",
  "category": "mobile",
  "name": "LG V40 ThinQ",
  "brand": "LG",
  "price": 49990,
  "specs": {
   "Year": "2018",
   "Display": "6.4\"",
   "Processor": "Snapdragon 845",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "3300 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "lg-v50-thinq",
  "category": "mobile",
  "name": "LG V50 ThinQ",
  "brand": "LG",
  "price": 59990,
  "specs": {
   "Year": "2019",
   "Display": "6.4\"",
   "Processor": "Snapdragon 855",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "4000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "lg-v60-thinq",
  "category": "mobile",
  "name": "LG V60 ThinQ",
  "brand": "LG",
  "price": 64990,
  "specs": {
   "Year": "2020",
   "Display": "6.8\"",
   "Processor": "Snapdragon 865",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "lg-velvet",
  "category": "mobile",
  "name": "LG Velvet",
  "brand": "LG",
  "price": 36990,
  "specs": {
   "Year": "2020",
   "Display": "6.8\"",
   "Processor": "Snapdragon 765G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "4300 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "lg-wing",
  "category": "mobile",
  "name": "LG Wing",
  "brand": "LG",
  "price": 69990,
  "specs": {
   "Year": "2020",
   "Display": "6.8\"",
   "Processor": "Snapdragon 765G",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "4000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "lg-q6",
  "category": "mobile",
  "name": "LG Q6",
  "brand": "LG",
  "price": 14990,
  "specs": {
   "Year": "2017",
   "Display": "5.5\"",
   "Processor": "Snapdragon 435",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "lg-k10",
  "category": "mobile",
  "name": "LG K10",
  "brand": "LG",
  "price": 13500,
  "specs": {
   "Year": "2016",
   "Display": "5.3\"",
   "Processor": "MediaTek MT6753",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "2300 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "lg-k20-plus",
  "category": "mobile",
  "name": "LG K20 Plus",
  "brand": "LG",
  "price": 11990,
  "specs": {
   "Year": "2017",
   "Display": "5.3\"",
   "Processor": "Snapdragon 425",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "2700 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "lg-k42",
  "category": "mobile",
  "name": "LG K42",
  "brand": "LG",
  "price": 10990,
  "specs": {
   "Year": "2021",
   "Display": "6.6\"",
   "Processor": "Helio P22",
   "RAM": "3 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "4000 mAh"
  },
  "ram": 3,
  "storage": 64
 },
 {
  "id": "lg-w41-pro",
  "category": "mobile",
  "name": "LG W41 Pro",
  "brand": "LG",
  "price": 17990,
  "specs": {
   "Year": "2021",
   "Display": "6.55\"",
   "Processor": "Helio G35",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "htc-one-m7",
  "category": "mobile",
  "name": "HTC One M7",
  "brand": "HTC",
  "price": 42900,
  "specs": {
   "Year": "2013",
   "Display": "4.7\"",
   "Processor": "Snapdragon 600",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "4 MP",
   "Battery": "2300 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "htc-one-m8",
  "category": "mobile",
  "name": "HTC One M8",
  "brand": "HTC",
  "price": 49900,
  "specs": {
   "Year": "2014",
   "Display": "5\"",
   "Processor": "Snapdragon 801",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "4 MP",
   "Battery": "2600 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "htc-one-m9",
  "category": "mobile",
  "name": "HTC One M9",
  "brand": "HTC",
  "price": 49900,
  "specs": {
   "Year": "2015",
   "Display": "5\"",
   "Processor": "Snapdragon 810",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "20 MP",
   "Battery": "2840 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "htc-10",
  "category": "mobile",
  "name": "HTC 10",
  "brand": "HTC",
  "price": 52990,
  "specs": {
   "Year": "2016",
   "Display": "5.2\"",
   "Processor": "Snapdragon 820",
   "RAM": "4 GB",
   "Storage": "32 GB",
   "Camera": "12 MP",
   "Battery": "3000 mAh"
  },
  "ram": 4,
  "storage": 32
 },
 {
  "id": "htc-u11",
  "category": "mobile",
  "name": "HTC U11",
  "brand": "HTC",
  "price": 51990,
  "specs": {
   "Year": "2017",
   "Display": "5.5\"",
   "Processor": "Snapdragon 835",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "3000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "htc-u12-plus",
  "category": "mobile",
  "name": "HTC U12+",
  "brand": "HTC",
  "price": 59990,
  "specs": {
   "Year": "2018",
   "Display": "6\"",
   "Processor": "Snapdragon 845",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "3500 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "htc-u-ultra",
  "category": "mobile",
  "name": "HTC U Ultra",
  "brand": "HTC",
  "price": 59990,
  "specs": {
   "Year": "2017",
   "Display": "5.7\"",
   "Processor": "Snapdragon 821",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "3000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "htc-desire-816",
  "category": "mobile",
  "name": "HTC Desire 816",
  "brand": "HTC",
  "price": 23999,
  "specs": {
   "Year": "2014",
   "Display": "5.5\"",
   "Processor": "Snapdragon 400",
   "RAM": "1.5 GB",
   "Storage": "8 GB",
   "Camera": "13 MP",
   "Battery": "2600 mAh"
  },
  "ram": 1.5,
  "storage": 8
 },
 {
  "id": "htc-desire-820",
  "category": "mobile",
  "name": "HTC Desire 820",
  "brand": "HTC",
  "price": 24999,
  "specs": {
   "Year": "2014",
   "Display": "5.5\"",
   "Processor": "Snapdragon 615",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "2600 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "htc-desire-826",
  "category": "mobile",
  "name": "HTC Desire 826",
  "brand": "HTC",
  "price": 25999,
  "specs": {
   "Year": "2015",
   "Display": "5.5\"",
   "Processor": "Snapdragon 615",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "2600 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "htc-desire-728",
  "category": "mobile",
  "name": "HTC Desire 728",
  "brand": "HTC",
  "price": 17999,
  "specs": {
   "Year": "2015",
   "Display": "5.5\"",
   "Processor": "MediaTek MT6753",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "2800 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "htc-desire-10-pro",
  "category": "mobile",
  "name": "HTC Desire 10 Pro",
  "brand": "HTC",
  "price": 26490,
  "specs": {
   "Year": "2016",
   "Display": "5.5\"",
   "Processor": "Helio P10",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "20 MP",
   "Battery": "3000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "htc-desire-12-plus",
  "category": "mobile",
  "name": "HTC Desire 12+",
  "brand": "HTC",
  "price": 19999,
  "specs": {
   "Year": "2018",
   "Display": "6\"",
   "Processor": "Snapdragon 450",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "2965 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "htc-wildfire-x",
  "category": "mobile",
  "name": "HTC Wildfire X",
  "brand": "HTC",
  "price": 10999,
  "specs": {
   "Year": "2019",
   "Display": "6.22\"",
   "Processor": "Helio P22",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "12 MP",
   "Battery": "3300 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "htc-u20-5g",
  "category": "mobile",
  "name": "HTC U20 5G",
  "brand": "HTC",
  "price": 34990,
  "specs": {
   "Year": "2020",
   "Display": "6.8\"",
   "Processor": "Snapdragon 765G",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "htc-desire-20-pro",
  "category": "mobile",
  "name": "HTC Desire 20 Pro",
  "brand": "HTC",
  "price": 24990,
  "specs": {
   "Year": "2020",
   "Display": "6.5\"",
   "Processor": "Snapdragon 665",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "htc-u23-pro",
  "category": "mobile",
  "name": "HTC U23 Pro",
  "brand": "HTC",
  "price": 49990,
  "specs": {
   "Year": "2023",
   "Display": "6.7\"",
   "Processor": "Snapdragon 7 Gen 1",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "108 MP",
   "Battery": "4600 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "huawei-p8",
  "category": "mobile",
  "name": "Huawei P8",
  "brand": "Huawei",
  "price": 29999,
  "specs": {
   "Year": "2015",
   "Display": "5.2\"",
   "Processor": "Kirin 930",
   "RAM": "3 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "2680 mAh"
  },
  "ram": 3,
  "storage": 16
 },
 {
  "id": "huawei-p9",
  "category": "mobile",
  "name": "Huawei P9",
  "brand": "Huawei",
  "price": 39999,
  "specs": {
   "Year": "2016",
   "Display": "5.2\"",
   "Processor": "Kirin 955",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "12 MP",
   "Battery": "3000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "huawei-p10",
  "category": "mobile",
  "name": "Huawei P10",
  "brand": "Huawei",
  "price": 49999,
  "specs": {
   "Year": "2017",
   "Display": "5.1\"",
   "Processor": "Kirin 960",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "20 MP",
   "Battery": "3200 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "huawei-p20",
  "category": "mobile",
  "name": "Huawei P20",
  "brand": "Huawei",
  "price": 49999,
  "specs": {
   "Year": "2018",
   "Display": "5.8\"",
   "Processor": "Kirin 970",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "3400 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "huawei-p20-pro",
  "category": "mobile",
  "name": "Huawei P20 Pro",
  "brand": "Huawei",
  "price": 64999,
  "specs": {
   "Year": "2018",
   "Display": "6.1\"",
   "Processor": "Kirin 970",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "40 MP",
   "Battery": "4000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "huawei-p20-lite",
  "category": "mobile",
  "name": "Huawei P20 Lite",
  "brand": "Huawei",
  "price": 19999,
  "specs": {
   "Year": "2018",
   "Display": "5.84\"",
   "Processor": "Kirin 659",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "16 MP",
   "Battery": "3000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "huawei-p30",
  "category": "mobile",
  "name": "Huawei P30",
  "brand": "Huawei",
  "price": 54990,
  "specs": {
   "Year": "2019",
   "Display": "6.1\"",
   "Processor": "Kirin 980",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "40 MP",
   "Battery": "3650 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "huawei-p30-pro",
  "category": "mobile",
  "name": "Huawei P30 Pro",
  "brand": "Huawei",
  "price": 71990,
  "specs": {
   "Year": "2019",
   "Display": "6.47\"",
   "Processor": "Kirin 980",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "40 MP",
   "Battery": "4200 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "huawei-p30-lite",
  "category": "mobile",
  "name": "Huawei P30 Lite",
  "brand": "Huawei",
  "price": 19990,
  "specs": {
   "Year": "2019",
   "Display": "6.15\"",
   "Processor": "Kirin 710",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "24 MP",
   "Battery": "3340 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "huawei-p40",
  "category": "mobile",
  "name": "Huawei P40",
  "brand": "Huawei",
  "price": 64990,
  "specs": {
   "Year": "2020",
   "Display": "6.1\"",
   "Processor": "Kirin 990 5G",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "3800 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "huawei-p40-pro",
  "category": "mobile",
  "name": "Huawei P40 Pro",
  "brand": "Huawei",
  "price": 84990,
  "specs": {
   "Year": "2020",
   "Display": "6.58\"",
   "Processor": "Kirin 990 5G",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "4200 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "huawei-p50-pro",
  "category": "mobile",
  "name": "Huawei P50 Pro",
  "brand": "Huawei",
  "price": 89990,
  "specs": {
   "Year": "2021",
   "Display": "6.6\"",
   "Processor": "Snapdragon 888",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "4360 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "huawei-mate-8",
  "category": "mobile",
  "name": "Huawei Mate 8",
  "brand": "Huawei",
  "price": 39999,
  "specs": {
   "Year": "2015",
   "Display": "6\"",
   "Processor": "Kirin 950",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "16 MP",
   "Battery": "4000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "huawei-mate-9",
  "category": "mobile",
  "name": "Huawei Mate 9",
  "brand": "Huawei",
  "price": 49999,
  "specs": {
   "Year": "2016",
   "Display": "5.9\"",
   "Processor": "Kirin 960",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "20 MP",
   "Battery": "4000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "huawei-mate-10-pro",
  "category": "mobile",
  "name": "Huawei Mate 10 Pro",
  "brand": "Huawei",
  "price": 61999,
  "specs": {
   "Year": "2017",
   "Display": "6\"",
   "Processor": "Kirin 970",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "20 MP",
   "Battery": "4000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "huawei-mate-20",
  "category": "mobile",
  "name": "Huawei Mate 20",
  "brand": "Huawei",
  "price": 54990,
  "specs": {
   "Year": "2018",
   "Display": "6.53\"",
   "Processor": "Kirin 980",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "4000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "huawei-mate-20-pro",
  "category": "mobile",
  "name": "Huawei Mate 20 Pro",
  "brand": "Huawei",
  "price": 69990,
  "specs": {
   "Year": "2018",
   "Display": "6.39\"",
   "Processor": "Kirin 980",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "40 MP",
   "Battery": "4200 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "huawei-mate-30-pro",
  "category": "mobile",
  "name": "Huawei Mate 30 Pro",
  "brand": "Huawei",
  "price": 79990,
  "specs": {
   "Year": "2019",
   "Display": "6.53\"",
   "Processor": "Kirin 990",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "40 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "huawei-mate-40-pro",
  "category": "mobile",
  "name": "Huawei Mate 40 Pro",
  "brand": "Huawei",
  "price": 94990,
  "specs": {
   "Year": "2020",
   "Display": "6.76\"",
   "Processor": "Kirin 9000",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "4400 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "huawei-mate-50-pro",
  "category": "mobile",
  "name": "Huawei Mate 50 Pro",
  "brand": "Huawei",
  "price": 104990,
  "specs": {
   "Year": "2022",
   "Display": "6.74\"",
   "Processor": "Snapdragon 8+ Gen 1",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "4700 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "huawei-nova-3i",
  "category": "mobile",
  "name": "Huawei Nova 3i",
  "brand": "Huawei",
  "price": 20990,
  "specs": {
   "Year": "2018",
   "Display": "6.3\"",
   "Processor": "Kirin 710",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "16 MP",
   "Battery": "3340 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "huawei-nova-5t",
  "category": "mobile",
  "name": "Huawei Nova 5T",
  "brand": "Huawei",
  "price": 29990,
  "specs": {
   "Year": "2019",
   "Display": "6.26\"",
   "Processor": "Kirin 980",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "3750 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "huawei-nova-7i",
  "category": "mobile",
  "name": "Huawei Nova 7i",
  "brand": "Huawei",
  "price": 19990,
  "specs": {
   "Year": "2020",
   "Display": "6.4\"",
   "Processor": "Kirin 810",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "4200 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "huawei-y9-prime-2019",
  "category": "mobile",
  "name": "Huawei Y9 Prime 2019",
  "brand": "Huawei",
  "price": 15990,
  "specs": {
   "Year": "2019",
   "Display": "6.59\"",
   "Processor": "Kirin 710F",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "16 MP",
   "Battery": "4000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "huawei-y9s",
  "category": "mobile",
  "name": "Huawei Y9s",
  "brand": "Huawei",
  "price": 19990,
  "specs": {
   "Year": "2019",
   "Display": "6.59\"",
   "Processor": "Kirin 710F",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "4000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "honor-7x",
  "category": "mobile",
  "name": "Honor 7X",
  "brand": "Honor",
  "price": 13999,
  "specs": {
   "Year": "2017",
   "Display": "5.93\"",
   "Processor": "Kirin 659",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "16 MP",
   "Battery": "3340 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "honor-8x",
  "category": "mobile",
  "name": "Honor 8X",
  "brand": "Honor",
  "price": 14999,
  "specs": {
   "Year": "2018",
   "Display": "6.5\"",
   "Processor": "Kirin 710",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "20 MP",
   "Battery": "3750 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "honor-9n",
  "category": "mobile",
  "name": "Honor 9N",
  "brand": "Honor",
  "price": 11999,
  "specs": {
   "Year": "2018",
   "Display": "5.84\"",
   "Processor": "Kirin 659",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "honor-9-lite",
  "category": "mobile",
  "name": "Honor 9 Lite",
  "brand": "Honor",
  "price": 10999,
  "specs": {
   "Year": "2018",
   "Display": "5.65\"",
   "Processor": "Kirin 659",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "honor-10",
  "category": "mobile",
  "name": "Honor 10",
  "brand": "Honor",
  "price": 32999,
  "specs": {
   "Year": "2018",
   "Display": "5.84\"",
   "Processor": "Kirin 970",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "24 MP",
   "Battery": "3400 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "honor-play",
  "category": "mobile",
  "name": "Honor Play",
  "brand": "Honor",
  "price": 19999,
  "specs": {
   "Year": "2018",
   "Display": "6.3\"",
   "Processor": "Kirin 970",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "16 MP",
   "Battery": "3750 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "honor-view-20",
  "category": "mobile",
  "name": "Honor View 20",
  "brand": "Honor",
  "price": 37999,
  "specs": {
   "Year": "2019",
   "Display": "6.4\"",
   "Processor": "Kirin 980",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "4000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "honor-20",
  "category": "mobile",
  "name": "Honor 20",
  "brand": "Honor",
  "price": 32999,
  "specs": {
   "Year": "2019",
   "Display": "6.26\"",
   "Processor": "Kirin 980",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "3750 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "honor-20-pro",
  "category": "mobile",
  "name": "Honor 20 Pro",
  "brand": "Honor",
  "price": 39999,
  "specs": {
   "Year": "2019",
   "Display": "6.26\"",
   "Processor": "Kirin 980",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "48 MP",
   "Battery": "4000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "honor-20i",
  "category": "mobile",
  "name": "Honor 20i",
  "brand": "Honor",
  "price": 14999,
  "specs": {
   "Year": "2019",
   "Display": "6.21\"",
   "Processor": "Kirin 710F",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "24 MP",
   "Battery": "3400 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "honor-9x",
  "category": "mobile",
  "name": "Honor 9X",
  "brand": "Honor",
  "price": 13999,
  "specs": {
   "Year": "2019",
   "Display": "6.59\"",
   "Processor": "Kirin 710F",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "4000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "honor-9x-pro",
  "category": "mobile",
  "name": "Honor 9X Pro",
  "brand": "Honor",
  "price": 17999,
  "specs": {
   "Year": "2020",
   "Display": "6.59\"",
   "Processor": "Kirin 810",
   "RAM": "6 GB",
   "Storage": "256 GB",
   "Camera": "48 MP",
   "Battery": "4000 mAh"
  },
  "ram": 6,
  "storage": 256
 },
 {
  "id": "honor-50",
  "category": "mobile",
  "name": "Honor 50",
  "brand": "Honor",
  "price": 32999,
  "specs": {
   "Year": "2021",
   "Display": "6.57\"",
   "Processor": "Snapdragon 778G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "108 MP",
   "Battery": "4300 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "honor-70",
  "category": "mobile",
  "name": "Honor 70",
  "brand": "Honor",
  "price": 29999,
  "specs": {
   "Year": "2022",
   "Display": "6.67\"",
   "Processor": "Snapdragon 778G+",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "54 MP",
   "Battery": "4800 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "honor-90",
  "category": "mobile",
  "name": "Honor 90",
  "brand": "Honor",
  "price": 37999,
  "specs": {
   "Year": "2023",
   "Display": "6.7\"",
   "Processor": "Snapdragon 7 Gen 1",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "200 MP",
   "Battery": "5000 mAh",
   "CPU": "Snapdragon 7 Gen 1 Accelerated Edition, 4 nm",
   "Charging": "66 W HONOR SuperCharge",
   "Colors": "Diamond Silver, Peacock Blue, Emerald Green, Midnight Black",
   "Main camera": "200 MP f/1.9 main + 12 MP ultra-wide/macro 112-degree + 2 MP depth",
   "NFC": "Supported",
   "OS": "MagicOS 7.1",
   "Resolution": "1.5K AMOLED, 435 ppi, 120 Hz, 6.7-inch quad-curved",
   "Selfie camera": "50 MP",
   "WLAN": "Wi-Fi 6",
   "Weight": "183 g"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "honor-90-lite",
  "category": "mobile",
  "name": "Honor 90 Lite",
  "brand": "Honor",
  "price": 24999,
  "specs": {
   "Year": "2023",
   "Display": "6.7\"",
   "Processor": "Dimensity 6020",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "100 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "honor-x9a",
  "category": "mobile",
  "name": "Honor X9a",
  "brand": "Honor",
  "price": 25999,
  "specs": {
   "Year": "2023",
   "Display": "6.67\"",
   "Processor": "Snapdragon 695",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "5100 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "honor-x9b",
  "category": "mobile",
  "name": "Honor X9b",
  "brand": "Honor",
  "price": 25999,
  "specs": {
   "Year": "2023",
   "Display": "6.78\"",
   "Processor": "Snapdragon 6 Gen 1",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "108 MP",
   "Battery": "5800 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "honor-200",
  "category": "mobile",
  "name": "Honor 200",
  "brand": "Honor",
  "price": 34999,
  "specs": {
   "Year": "2024",
   "Display": "6.7\"",
   "Processor": "Snapdragon 7 Gen 3",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "5200 mAh",
   "CPU": "Snapdragon 7 Gen 3, 4 nm",
   "Charging": "100 W wired HONOR SuperCharge",
   "Colors": "Moonlight White, Emerald Green, Coral Pink, Black (global)",
   "Dimensions": "7.7 mm thick",
   "Main camera": "50 MP wide f/1.95 OIS + 50 MP telephoto f/2.4 OIS + 12 MP ultra-wide f/2.2",
   "OS": "MagicOS 8.0, based on Android 14",
   "Resolution": "2664 x 1200, 6.7-inch quad-curved, 120 Hz, 435 ppi",
   "Selfie camera": "50 MP, f/2.1",
   "Weight": "187 g"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "honor-200-pro",
  "category": "mobile",
  "name": "Honor 200 Pro",
  "brand": "Honor",
  "price": 57999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\"",
   "Processor": "Snapdragon 8s Gen 3",
   "RAM": "12 GB",
   "Storage": "512 GB",
   "Camera": "50 MP",
   "Battery": "5200 mAh"
  },
  "ram": 12,
  "storage": 512
 },
 {
  "id": "honor-magic5-pro",
  "category": "mobile",
  "name": "Honor Magic5 Pro",
  "brand": "Honor",
  "price": 89999,
  "specs": {
   "Year": "2023",
   "Display": "6.81\"",
   "Processor": "Snapdragon 8 Gen 2",
   "RAM": "12 GB",
   "Storage": "512 GB",
   "Camera": "50 MP",
   "Battery": "5100 mAh"
  },
  "ram": 12,
  "storage": 512
 },
 {
  "id": "honor-magic6-pro",
  "category": "mobile",
  "name": "Honor Magic6 Pro",
  "brand": "Honor",
  "price": 99999,
  "specs": {
   "Year": "2024",
   "Display": "6.8\"",
   "Processor": "Snapdragon 8 Gen 3",
   "RAM": "12 GB",
   "Storage": "512 GB",
   "Camera": "50 MP",
   "Battery": "5600 mAh",
   "Announced": "2024, January 11",
   "Bluetooth": "5.3",
   "Build": "Glass or eco-leather back, metal frame",
   "Card slot": "No",
   "Charging": "80W wired, 66W wireless",
   "Colors": "Black, Green, Blue, Purple, White",
   "Dimensions": "162.5 x 75.8 x 8.9 mm",
   "Loudspeaker": "Stereo speakers",
   "Main camera": "50 MP f/1.4-2.0 23mm OIS + 180 MP f/2.6 2.5x periscope OIS + 50 MP f/2.0 ultrawide",
   "NFC": "Yes",
   "OS": "Android 14, MagicOS 8",
   "Positioning": "GPS, GLONASS, BDS, Galileo",
   "Protection": "NanoCrystal Shield",
   "Resolution": "1280 x 2800 pixels",
   "SIM": "Nano-SIM + eSIM / dual nano-SIM",
   "Selfie camera": "50 MP f/2.0 + TOF 3D",
   "Selfie video": "4K at 30fps",
   "Technology": "GSM / HSPA / LTE / 5G",
   "USB": "USB Type-C 3.2, DisplayPort 1.2",
   "Video": "4K at 24/30/60fps",
   "WLAN": "Wi-Fi 7",
   "Water resistance": "IP68",
   "Weight": "225/229 g"
  },
  "ram": 12,
  "storage": 512
 },
 {
  "id": "infinix-hot-8",
  "category": "mobile",
  "name": "Infinix Hot 8",
  "brand": "Infinix",
  "price": 6999,
  "specs": {
   "Year": "2019",
   "Display": "6.52\"",
   "Processor": "Helio P22",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "infinix-hot-9",
  "category": "mobile",
  "name": "Infinix Hot 9",
  "brand": "Infinix",
  "price": 8499,
  "specs": {
   "Year": "2020",
   "Display": "6.6\"",
   "Processor": "Helio A25",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "infinix-hot-10",
  "category": "mobile",
  "name": "Infinix Hot 10",
  "brand": "Infinix",
  "price": 9999,
  "specs": {
   "Year": "2020",
   "Display": "6.78\"",
   "Processor": "Helio G70",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "16 MP",
   "Battery": "5200 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "infinix-hot-11",
  "category": "mobile",
  "name": "Infinix Hot 11",
  "brand": "Infinix",
  "price": 10999,
  "specs": {
   "Year": "2021",
   "Display": "6.6\"",
   "Processor": "Helio G70",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "5200 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "infinix-hot-11s",
  "category": "mobile",
  "name": "Infinix Hot 11S",
  "brand": "Infinix",
  "price": 10999,
  "specs": {
   "Year": "2021",
   "Display": "6.78\"",
   "Processor": "Helio G88",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "infinix-hot-12",
  "category": "mobile",
  "name": "Infinix Hot 12",
  "brand": "Infinix",
  "price": 11999,
  "specs": {
   "Year": "2022",
   "Display": "6.82\"",
   "Processor": "Helio G85",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "6000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "infinix-hot-12-play",
  "category": "mobile",
  "name": "Infinix Hot 12 Play",
  "brand": "Infinix",
  "price": 8999,
  "specs": {
   "Year": "2022",
   "Display": "6.82\"",
   "Processor": "Unisoc T610",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "6000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "infinix-hot-20",
  "category": "mobile",
  "name": "Infinix Hot 20",
  "brand": "Infinix",
  "price": 11499,
  "specs": {
   "Year": "2022",
   "Display": "6.82\"",
   "Processor": "Helio G85",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "infinix-hot-30",
  "category": "mobile",
  "name": "Infinix Hot 30",
  "brand": "Infinix",
  "price": 12499,
  "specs": {
   "Year": "2023",
   "Display": "6.78\"",
   "Processor": "Helio G88",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "infinix-hot-30i",
  "category": "mobile",
  "name": "Infinix Hot 30i",
  "brand": "Infinix",
  "price": 8999,
  "specs": {
   "Year": "2023",
   "Display": "6.56\"",
   "Processor": "Unisoc T606",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "infinix-hot-40i",
  "category": "mobile",
  "name": "Infinix Hot 40i",
  "brand": "Infinix",
  "price": 9999,
  "specs": {
   "Year": "2023",
   "Display": "6.56\"",
   "Processor": "Unisoc T606",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "infinix-hot-50-5g",
  "category": "mobile",
  "name": "Infinix Hot 50 5G",
  "brand": "Infinix",
  "price": 9999,
  "specs": {
   "Year": "2024",
   "Display": "6.7\"",
   "Processor": "Dimensity 6300",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "infinix-smart-7",
  "category": "mobile",
  "name": "Infinix Smart 7",
  "brand": "Infinix",
  "price": 7299,
  "specs": {
   "Year": "2023",
   "Display": "6.6\"",
   "Processor": "Unisoc SC9863A",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "6000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "infinix-smart-8",
  "category": "mobile",
  "name": "Infinix Smart 8",
  "brand": "Infinix",
  "price": 7499,
  "specs": {
   "Year": "2024",
   "Display": "6.6\"",
   "Processor": "Unisoc T606",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "infinix-note-7",
  "category": "mobile",
  "name": "Infinix Note 7",
  "brand": "Infinix",
  "price": 11999,
  "specs": {
   "Year": "2020",
   "Display": "6.95\"",
   "Processor": "Helio G70",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "infinix-note-10",
  "category": "mobile",
  "name": "Infinix Note 10",
  "brand": "Infinix",
  "price": 10999,
  "specs": {
   "Year": "2021",
   "Display": "6.95\"",
   "Processor": "Helio G85",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "infinix-note-10-pro",
  "category": "mobile",
  "name": "Infinix Note 10 Pro",
  "brand": "Infinix",
  "price": 16999,
  "specs": {
   "Year": "2021",
   "Display": "6.95\"",
   "Processor": "Helio G95",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "infinix-note-11",
  "category": "mobile",
  "name": "Infinix Note 11",
  "brand": "Infinix",
  "price": 12999,
  "specs": {
   "Year": "2021",
   "Display": "6.7\"",
   "Processor": "Helio G88",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "infinix-note-11s",
  "category": "mobile",
  "name": "Infinix Note 11S",
  "brand": "Infinix",
  "price": 12999,
  "specs": {
   "Year": "2021",
   "Display": "6.95\"",
   "Processor": "Helio G96",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "infinix-note-12",
  "category": "mobile",
  "name": "Infinix Note 12",
  "brand": "Infinix",
  "price": 12999,
  "specs": {
   "Year": "2022",
   "Display": "6.7\"",
   "Processor": "Helio G88",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "infinix-note-12-pro",
  "category": "mobile",
  "name": "Infinix Note 12 Pro",
  "brand": "Infinix",
  "price": 14999,
  "specs": {
   "Year": "2022",
   "Display": "6.7\"",
   "Processor": "Helio G99",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "108 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "infinix-note-30",
  "category": "mobile",
  "name": "Infinix Note 30",
  "brand": "Infinix",
  "price": 14499,
  "specs": {
   "Year": "2023",
   "Display": "6.78\"",
   "Processor": "Helio G99",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "infinix-note-30-pro",
  "category": "mobile",
  "name": "Infinix Note 30 Pro",
  "brand": "Infinix",
  "price": 19999,
  "specs": {
   "Year": "2023",
   "Display": "6.67\"",
   "Processor": "Helio G99",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "108 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "infinix-note-40",
  "category": "mobile",
  "name": "Infinix Note 40",
  "brand": "Infinix",
  "price": 19999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\"",
   "Processor": "Helio G99 Ultimate",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "108 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "infinix-note-40-pro",
  "category": "mobile",
  "name": "Infinix Note 40 Pro",
  "brand": "Infinix",
  "price": 21999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\"",
   "Processor": "Dimensity 7020",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "108 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "infinix-zero-20",
  "category": "mobile",
  "name": "Infinix Zero 20",
  "brand": "Infinix",
  "price": 17999,
  "specs": {
   "Year": "2022",
   "Display": "6.7\"",
   "Processor": "Helio G99",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "108 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "infinix-zero-30",
  "category": "mobile",
  "name": "Infinix Zero 30",
  "brand": "Infinix",
  "price": 22999,
  "specs": {
   "Year": "2023",
   "Display": "6.78\"",
   "Processor": "Dimensity 8020",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "108 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "infinix-zero-40",
  "category": "mobile",
  "name": "Infinix Zero 40",
  "brand": "Infinix",
  "price": 27999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\"",
   "Processor": "Dimensity 8200",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "108 MP",
   "Battery": "5000 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "infinix-gt-10-pro",
  "category": "mobile",
  "name": "Infinix GT 10 Pro",
  "brand": "Infinix",
  "price": 19999,
  "specs": {
   "Year": "2023",
   "Display": "6.67\"",
   "Processor": "Dimensity 8050",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "108 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "infinix-gt-20-pro",
  "category": "mobile",
  "name": "Infinix GT 20 Pro",
  "brand": "Infinix",
  "price": 24999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\"",
   "Processor": "Dimensity 8200 Ultimate",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "108 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "tecno-spark-7",
  "category": "mobile",
  "name": "Tecno Spark 7",
  "brand": "Tecno",
  "price": 6999,
  "specs": {
   "Year": "2021",
   "Display": "6.52\"",
   "Processor": "Helio A25",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "16 MP",
   "Battery": "6000 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "tecno-spark-7-pro",
  "category": "mobile",
  "name": "Tecno Spark 7 Pro",
  "brand": "Tecno",
  "price": 9999,
  "specs": {
   "Year": "2021",
   "Display": "6.6\"",
   "Processor": "Helio G80",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "tecno-spark-8",
  "category": "mobile",
  "name": "Tecno Spark 8",
  "brand": "Tecno",
  "price": 7999,
  "specs": {
   "Year": "2021",
   "Display": "6.52\"",
   "Processor": "Helio P22",
   "RAM": "2 GB",
   "Storage": "64 GB",
   "Camera": "16 MP",
   "Battery": "5000 mAh"
  },
  "ram": 2,
  "storage": 64
 },
 {
  "id": "tecno-spark-8-pro",
  "category": "mobile",
  "name": "Tecno Spark 8 Pro",
  "brand": "Tecno",
  "price": 10999,
  "specs": {
   "Year": "2022",
   "Display": "6.8\"",
   "Processor": "Helio G85",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "tecno-spark-9",
  "category": "mobile",
  "name": "Tecno Spark 9",
  "brand": "Tecno",
  "price": 9499,
  "specs": {
   "Year": "2022",
   "Display": "6.6\"",
   "Processor": "Helio G37",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "tecno-spark-10",
  "category": "mobile",
  "name": "Tecno Spark 10",
  "brand": "Tecno",
  "price": 12499,
  "specs": {
   "Year": "2023",
   "Display": "6.8\"",
   "Processor": "Helio G88",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "tecno-spark-10-pro",
  "category": "mobile",
  "name": "Tecno Spark 10 Pro",
  "brand": "Tecno",
  "price": 12499,
  "specs": {
   "Year": "2023",
   "Display": "6.8\"",
   "Processor": "Helio G88",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "tecno-spark-20",
  "category": "mobile",
  "name": "Tecno Spark 20",
  "brand": "Tecno",
  "price": 10499,
  "specs": {
   "Year": "2023",
   "Display": "6.56\"",
   "Processor": "Helio G85",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "tecno-spark-20-pro-plus",
  "category": "mobile",
  "name": "Tecno Spark 20 Pro+",
  "brand": "Tecno",
  "price": 15999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\"",
   "Processor": "Helio G99 Ultimate",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "108 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "tecno-spark-go-2024",
  "category": "mobile",
  "name": "Tecno Spark Go 2024",
  "brand": "Tecno",
  "price": 7699,
  "specs": {
   "Year": "2024",
   "Display": "6.56\"",
   "Processor": "Unisoc T606",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "tecno-camon-17",
  "category": "mobile",
  "name": "Tecno Camon 17",
  "brand": "Tecno",
  "price": 12999,
  "specs": {
   "Year": "2021",
   "Display": "6.6\"",
   "Processor": "Helio G85",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "tecno-camon-18",
  "category": "mobile",
  "name": "Tecno Camon 18",
  "brand": "Tecno",
  "price": 14999,
  "specs": {
   "Year": "2021",
   "Display": "6.8\"",
   "Processor": "Helio G88",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "tecno-camon-19",
  "category": "mobile",
  "name": "Tecno Camon 19",
  "brand": "Tecno",
  "price": 14999,
  "specs": {
   "Year": "2022",
   "Display": "6.8\"",
   "Processor": "Helio G85",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "tecno-camon-19-pro",
  "category": "mobile",
  "name": "Tecno Camon 19 Pro",
  "brand": "Tecno",
  "price": 17999,
  "specs": {
   "Year": "2022",
   "Display": "6.8\"",
   "Processor": "Helio G96",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "tecno-camon-20",
  "category": "mobile",
  "name": "Tecno Camon 20",
  "brand": "Tecno",
  "price": 15999,
  "specs": {
   "Year": "2023",
   "Display": "6.67\"",
   "Processor": "Helio G85",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "64 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "tecno-camon-20-pro",
  "category": "mobile",
  "name": "Tecno Camon 20 Pro",
  "brand": "Tecno",
  "price": 19999,
  "specs": {
   "Year": "2023",
   "Display": "6.67\"",
   "Processor": "Helio G99",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "64 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "tecno-camon-30",
  "category": "mobile",
  "name": "Tecno Camon 30",
  "brand": "Tecno",
  "price": 22999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\"",
   "Processor": "Dimensity 7020",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "tecno-pova-3",
  "category": "mobile",
  "name": "Tecno Pova 3",
  "brand": "Tecno",
  "price": 11499,
  "specs": {
   "Year": "2022",
   "Display": "6.9\"",
   "Processor": "Helio G88",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "7000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "tecno-pova-4",
  "category": "mobile",
  "name": "Tecno Pova 4",
  "brand": "Tecno",
  "price": 11999,
  "specs": {
   "Year": "2022",
   "Display": "6.82\"",
   "Processor": "Helio G99",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "6000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "tecno-pova-5",
  "category": "mobile",
  "name": "Tecno Pova 5",
  "brand": "Tecno",
  "price": 11999,
  "specs": {
   "Year": "2023",
   "Display": "6.78\"",
   "Processor": "Helio G99",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "6000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "tecno-pova-5-pro",
  "category": "mobile",
  "name": "Tecno Pova 5 Pro",
  "brand": "Tecno",
  "price": 14999,
  "specs": {
   "Year": "2023",
   "Display": "6.78\"",
   "Processor": "Dimensity 6080",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "tecno-pova-6",
  "category": "mobile",
  "name": "Tecno Pova 6",
  "brand": "Tecno",
  "price": 14999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\"",
   "Processor": "Helio G99 Ultimate",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "108 MP",
   "Battery": "6000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "tecno-pova-6-pro",
  "category": "mobile",
  "name": "Tecno Pova 6 Pro",
  "brand": "Tecno",
  "price": 19999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\"",
   "Processor": "Dimensity 6080",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "108 MP",
   "Battery": "6000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "tecno-phantom-x2",
  "category": "mobile",
  "name": "Tecno Phantom X2",
  "brand": "Tecno",
  "price": 39999,
  "specs": {
   "Year": "2022",
   "Display": "6.8\"",
   "Processor": "Dimensity 9000",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "64 MP",
   "Battery": "5160 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "tecno-phantom-v-fold",
  "category": "mobile",
  "name": "Tecno Phantom V Fold",
  "brand": "Tecno",
  "price": 88999,
  "specs": {
   "Year": "2023",
   "Display": "7.85\"",
   "Processor": "Dimensity 9000+",
   "RAM": "12 GB",
   "Storage": "512 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 12,
  "storage": 512
 },
 {
  "id": "lava-iris-x1",
  "category": "mobile",
  "name": "Lava Iris X1",
  "brand": "Lava",
  "price": 7999,
  "specs": {
   "Year": "2014",
   "Display": "4.5\"",
   "Processor": "Broadcom BCM23550",
   "RAM": "1 GB",
   "Storage": "4 GB",
   "Camera": "8 MP",
   "Battery": "1800 mAh"
  },
  "ram": 1,
  "storage": 4
 },
 {
  "id": "lava-z60",
  "category": "mobile",
  "name": "Lava Z60",
  "brand": "Lava",
  "price": 5499,
  "specs": {
   "Year": "2017",
   "Display": "5\"",
   "Processor": "MediaTek MT6737",
   "RAM": "1 GB",
   "Storage": "16 GB",
   "Camera": "5 MP",
   "Battery": "2500 mAh"
  },
  "ram": 1,
  "storage": 16
 },
 {
  "id": "lava-z61",
  "category": "mobile",
  "name": "Lava Z61",
  "brand": "Lava",
  "price": 5999,
  "specs": {
   "Year": "2018",
   "Display": "5.45\"",
   "Processor": "MediaTek MT6739",
   "RAM": "1 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "3000 mAh"
  },
  "ram": 1,
  "storage": 16
 },
 {
  "id": "lava-z91",
  "category": "mobile",
  "name": "Lava Z91",
  "brand": "Lava",
  "price": 6499,
  "specs": {
   "Year": "2018",
   "Display": "5.45\"",
   "Processor": "MediaTek MT6739",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "lava-z92",
  "category": "mobile",
  "name": "Lava Z92",
  "brand": "Lava",
  "price": 7499,
  "specs": {
   "Year": "2019",
   "Display": "6.22\"",
   "Processor": "Helio P22",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3260 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "lava-z93",
  "category": "mobile",
  "name": "Lava Z93",
  "brand": "Lava",
  "price": 7999,
  "specs": {
   "Year": "2019",
   "Display": "6.22\"",
   "Processor": "Helio P22",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3500 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "lava-agni-5g",
  "category": "mobile",
  "name": "Lava Agni 5G",
  "brand": "Lava",
  "price": 19999,
  "specs": {
   "Year": "2021",
   "Display": "6.78\"",
   "Processor": "Dimensity 810",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "lava-agni-2",
  "category": "mobile",
  "name": "Lava Agni 2",
  "brand": "Lava",
  "price": 21999,
  "specs": {
   "Year": "2023",
   "Display": "6.78\"",
   "Processor": "Dimensity 7050",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "4700 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "lava-agni-3",
  "category": "mobile",
  "name": "Lava Agni 3",
  "brand": "Lava",
  "price": 20999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\"",
   "Processor": "Dimensity 7300X",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "lava-blaze",
  "category": "mobile",
  "name": "Lava Blaze",
  "brand": "Lava",
  "price": 8699,
  "specs": {
   "Year": "2022",
   "Display": "6.52\"",
   "Processor": "Helio A22",
   "RAM": "3 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 3,
  "storage": 64
 },
 {
  "id": "lava-blaze-pro",
  "category": "mobile",
  "name": "Lava Blaze Pro",
  "brand": "Lava",
  "price": 10999,
  "specs": {
   "Year": "2022",
   "Display": "6.52\"",
   "Processor": "Helio G37",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "lava-blaze-2",
  "category": "mobile",
  "name": "Lava Blaze 2",
  "brand": "Lava",
  "price": 8999,
  "specs": {
   "Year": "2023",
   "Display": "6.5\"",
   "Processor": "Unisoc T616",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "lava-blaze-2-pro",
  "category": "mobile",
  "name": "Lava Blaze 2 Pro",
  "brand": "Lava",
  "price": 10999,
  "specs": {
   "Year": "2023",
   "Display": "6.5\"",
   "Processor": "Unisoc T616",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "lava-blaze-curve",
  "category": "mobile",
  "name": "Lava Blaze Curve",
  "brand": "Lava",
  "price": 17999,
  "specs": {
   "Year": "2024",
   "Display": "6.67\"",
   "Processor": "Dimensity 7050",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "lava-blaze-duo",
  "category": "mobile",
  "name": "Lava Blaze Duo",
  "brand": "Lava",
  "price": 16999,
  "specs": {
   "Year": "2024",
   "Display": "6.67\"",
   "Processor": "Dimensity 7025",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "lava-yuva",
  "category": "mobile",
  "name": "Lava Yuva",
  "brand": "Lava",
  "price": 5499,
  "specs": {
   "Year": "2022",
   "Display": "6.51\"",
   "Processor": "Helio A22",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "lava-yuva-2",
  "category": "mobile",
  "name": "Lava Yuva 2",
  "brand": "Lava",
  "price": 6999,
  "specs": {
   "Year": "2023",
   "Display": "6.5\"",
   "Processor": "Unisoc T606",
   "RAM": "3 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 3,
  "storage": 64
 },
 {
  "id": "lava-yuva-3",
  "category": "mobile",
  "name": "Lava Yuva 3",
  "brand": "Lava",
  "price": 6799,
  "specs": {
   "Year": "2024",
   "Display": "6.5\"",
   "Processor": "Unisoc T606",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "lava-storm-5g",
  "category": "mobile",
  "name": "Lava Storm 5G",
  "brand": "Lava",
  "price": 13499,
  "specs": {
   "Year": "2023",
   "Display": "6.78\"",
   "Processor": "Dimensity 6080",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "lava-storm-play",
  "category": "mobile",
  "name": "Lava Storm Play",
  "brand": "Lava",
  "price": 9499,
  "specs": {
   "Year": "2024",
   "Display": "6.75\"",
   "Processor": "Dimensity 7050",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "micromax-canvas-2",
  "category": "mobile",
  "name": "Micromax Canvas 2",
  "brand": "Micromax",
  "price": 13990,
  "specs": {
   "Year": "2013",
   "Display": "5\"",
   "Processor": "MediaTek MT6589",
   "RAM": "1 GB",
   "Storage": "4 GB",
   "Camera": "8 MP",
   "Battery": "2000 mAh"
  },
  "ram": 1,
  "storage": 4
 },
 {
  "id": "micromax-canvas-4",
  "category": "mobile",
  "name": "Micromax Canvas 4",
  "brand": "Micromax",
  "price": 17999,
  "specs": {
   "Year": "2013",
   "Display": "5\"",
   "Processor": "MediaTek MT6589",
   "RAM": "1 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "2000 mAh"
  },
  "ram": 1,
  "storage": 16
 },
 {
  "id": "micromax-canvas-knight",
  "category": "mobile",
  "name": "Micromax Canvas Knight",
  "brand": "Micromax",
  "price": 19999,
  "specs": {
   "Year": "2014",
   "Display": "5\"",
   "Processor": "MediaTek MT6592",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "16 MP",
   "Battery": "2350 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "micromax-canvas-a1",
  "category": "mobile",
  "name": "Micromax Canvas A1",
  "brand": "Micromax",
  "price": 6499,
  "specs": {
   "Year": "2014",
   "Display": "4.5\"",
   "Processor": "MediaTek MT6582",
   "RAM": "1 GB",
   "Storage": "4 GB",
   "Camera": "5 MP",
   "Battery": "1700 mAh"
  },
  "ram": 1,
  "storage": 4
 },
 {
  "id": "micromax-canvas-spark",
  "category": "mobile",
  "name": "Micromax Canvas Spark",
  "brand": "Micromax",
  "price": 4999,
  "specs": {
   "Year": "2015",
   "Display": "4.7\"",
   "Processor": "MediaTek MT6582",
   "RAM": "1 GB",
   "Storage": "8 GB",
   "Camera": "8 MP",
   "Battery": "2000 mAh"
  },
  "ram": 1,
  "storage": 8
 },
 {
  "id": "micromax-canvas-unite-3",
  "category": "mobile",
  "name": "Micromax Canvas Unite 3",
  "brand": "Micromax",
  "price": 6569,
  "specs": {
   "Year": "2015",
   "Display": "4.7\"",
   "Processor": "MediaTek MT6582",
   "RAM": "1 GB",
   "Storage": "8 GB",
   "Camera": "8 MP",
   "Battery": "2120 mAh"
  },
  "ram": 1,
  "storage": 8
 },
 {
  "id": "micromax-canvas-6",
  "category": "mobile",
  "name": "Micromax Canvas 6",
  "brand": "Micromax",
  "price": 13999,
  "specs": {
   "Year": "2016",
   "Display": "5.5\"",
   "Processor": "Helio X10",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "micromax-canvas-5",
  "category": "mobile",
  "name": "Micromax Canvas 5",
  "brand": "Micromax",
  "price": 11999,
  "specs": {
   "Year": "2015",
   "Display": "5.2\"",
   "Processor": "MediaTek MT6735",
   "RAM": "3 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "2900 mAh"
  },
  "ram": 3,
  "storage": 16
 },
 {
  "id": "micromax-canvas-infinity",
  "category": "mobile",
  "name": "Micromax Canvas Infinity",
  "brand": "Micromax",
  "price": 9999,
  "specs": {
   "Year": "2017",
   "Display": "5.7\"",
   "Processor": "Snapdragon 425",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "2900 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "micromax-canvas-2-plus",
  "category": "mobile",
  "name": "Micromax Canvas 2 Plus",
  "brand": "Micromax",
  "price": 8999,
  "specs": {
   "Year": "2018",
   "Display": "5.7\"",
   "Processor": "MediaTek MT6737",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "4000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "micromax-ione",
  "category": "mobile",
  "name": "Micromax iOne",
  "brand": "Micromax",
  "price": 4999,
  "specs": {
   "Year": "2019",
   "Display": "5.45\"",
   "Processor": "Unisoc SC9832E",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "5 MP",
   "Battery": "2200 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "micromax-in-note-1",
  "category": "mobile",
  "name": "Micromax IN Note 1",
  "brand": "Micromax",
  "price": 10999,
  "specs": {
   "Year": "2020",
   "Display": "6.67\"",
   "Processor": "Helio G85",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "micromax-in-1",
  "category": "mobile",
  "name": "Micromax IN 1",
  "brand": "Micromax",
  "price": 9999,
  "specs": {
   "Year": "2021",
   "Display": "6.67\"",
   "Processor": "Helio G80",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "micromax-in-1b",
  "category": "mobile",
  "name": "Micromax IN 1b",
  "brand": "Micromax",
  "price": 6999,
  "specs": {
   "Year": "2020",
   "Display": "6.52\"",
   "Processor": "Helio G35",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "micromax-in-2b",
  "category": "mobile",
  "name": "Micromax IN 2b",
  "brand": "Micromax",
  "price": 7999,
  "specs": {
   "Year": "2021",
   "Display": "6.52\"",
   "Processor": "Unisoc T610",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "micromax-in-2c",
  "category": "mobile",
  "name": "Micromax IN 2c",
  "brand": "Micromax",
  "price": 8499,
  "specs": {
   "Year": "2022",
   "Display": "6.52\"",
   "Processor": "Unisoc T610",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "8 MP",
   "Battery": "5000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "asus-zenfone-2",
  "category": "mobile",
  "name": "ASUS Zenfone 2",
  "brand": "ASUS",
  "price": 19999,
  "specs": {
   "Year": "2015",
   "Display": "5.5\"",
   "Processor": "Intel Atom Z3580",
   "RAM": "4 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 4,
  "storage": 32
 },
 {
  "id": "asus-zenfone-3",
  "category": "mobile",
  "name": "ASUS Zenfone 3",
  "brand": "ASUS",
  "price": 21999,
  "specs": {
   "Year": "2016",
   "Display": "5.2\"",
   "Processor": "Snapdragon 625",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "16 MP",
   "Battery": "2600 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "asus-zenfone-4",
  "category": "mobile",
  "name": "ASUS Zenfone 4",
  "brand": "ASUS",
  "price": 24999,
  "specs": {
   "Year": "2017",
   "Display": "5.5\"",
   "Processor": "Snapdragon 630",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "3300 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "asus-zenfone-5z",
  "category": "mobile",
  "name": "ASUS Zenfone 5Z",
  "brand": "ASUS",
  "price": 29999,
  "specs": {
   "Year": "2018",
   "Display": "6.2\"",
   "Processor": "Snapdragon 845",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "3300 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "asus-zenfone-max-pro-m1",
  "category": "mobile",
  "name": "ASUS Zenfone Max Pro M1",
  "brand": "ASUS",
  "price": 10999,
  "specs": {
   "Year": "2018",
   "Display": "5.99\"",
   "Processor": "Snapdragon 636",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "asus-zenfone-max-pro-m2",
  "category": "mobile",
  "name": "ASUS Zenfone Max Pro M2",
  "brand": "ASUS",
  "price": 12999,
  "specs": {
   "Year": "2018",
   "Display": "6.26\"",
   "Processor": "Snapdragon 660",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "12 MP",
   "Battery": "5000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "asus-zenfone-6",
  "category": "mobile",
  "name": "ASUS Zenfone 6",
  "brand": "ASUS",
  "price": 31999,
  "specs": {
   "Year": "2019",
   "Display": "6.4\"",
   "Processor": "Snapdragon 855",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "asus-zenfone-7",
  "category": "mobile",
  "name": "ASUS Zenfone 7",
  "brand": "ASUS",
  "price": 49999,
  "specs": {
   "Year": "2020",
   "Display": "6.67\"",
   "Processor": "Snapdragon 865",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "asus-zenfone-8",
  "category": "mobile",
  "name": "ASUS Zenfone 8",
  "brand": "ASUS",
  "price": 42999,
  "specs": {
   "Year": "2021",
   "Display": "5.9\"",
   "Processor": "Snapdragon 888",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "4000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "asus-zenfone-9",
  "category": "mobile",
  "name": "ASUS Zenfone 9",
  "brand": "ASUS",
  "price": 62999,
  "specs": {
   "Year": "2022",
   "Display": "5.9\"",
   "Processor": "Snapdragon 8+ Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "4300 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "asus-zenfone-10",
  "category": "mobile",
  "name": "ASUS Zenfone 10",
  "brand": "ASUS",
  "price": 69999,
  "specs": {
   "Year": "2023",
   "Display": "5.92\"",
   "Processor": "Snapdragon 8 Gen 2",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "4300 mAh",
   "3.5mm jack": "Hi-Res Audio output for 3.5 mm",
   "Bluetooth": "5.3",
   "CPU": "Qualcomm Snapdragon 8 Gen 2, octa-core 3.2 GHz",
   "Charging": "Up to 30 W wired PD3.0 PPS/Direct Charge/QC4.0, wireless charging supported",
   "Colors": "Aurora Green, Starry Blue, Eclipse Red, Comet White, Midnight Black",
   "Dimensions": "146.5 x 68.1 x 9.4 mm",
   "GPU": "Adreno 740",
   "Loudspeaker": "Dual stereo speakers, Dirac HD Sound",
   "Main camera": "50 MP Sony IMX766 f/1.9 gimbal stabilizer + 13 MP ultrawide 120-degree",
   "NFC": "Yes",
   "OS": "Android 13",
   "Positioning": "GPS L1/L5, GLONASS L1, Galileo E1/E5a, BeiDou B1/B2a, QZSS L1/L5, NavIC L5",
   "Protection": "Corning Gorilla Glass Victus",
   "Resolution": "2400 x 1080 AMOLED, 144 Hz in game mode",
   "SIM": "nano SIM + nano SIM, DSDS 5G+5G",
   "Selfie camera": "32 MP RGBW",
   "Selfie video": "FHD/30fps or HD/60fps",
   "Sensors": "Accelerator, e-compass, proximity, ambient light, fingerprint, gyro, hall",
   "Technology": "GSM/EDGE/GPRS, WCDMA, LTE, 5G NR SA/NSA",
   "Video": "Rear 8K UHD 24fps, 4K UHD 30/60fps, 1080p 30/60fps",
   "WLAN": "Wi-Fi 802.11 be/ax/ac/a/b/g/n, tri-band 2.4/5/6 GHz, Wi-Fi Direct",
   "Weight": "172 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "asus-zenfone-11-ultra",
  "category": "mobile",
  "name": "ASUS Zenfone 11 Ultra",
  "brand": "ASUS",
  "price": 89999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\"",
   "Processor": "Snapdragon 8 Gen 3",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "5500 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "asus-rog-phone",
  "category": "mobile",
  "name": "ASUS ROG Phone",
  "brand": "ASUS",
  "price": 69999,
  "specs": {
   "Year": "2018",
   "Display": "6\"",
   "Processor": "Snapdragon 845",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "4000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "asus-rog-phone-2",
  "category": "mobile",
  "name": "ASUS ROG Phone 2",
  "brand": "ASUS",
  "price": 37999,
  "specs": {
   "Year": "2019",
   "Display": "6.59\"",
   "Processor": "Snapdragon 855+",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "6000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "asus-rog-phone-3",
  "category": "mobile",
  "name": "ASUS ROG Phone 3",
  "brand": "ASUS",
  "price": 49999,
  "specs": {
   "Year": "2020",
   "Display": "6.59\"",
   "Processor": "Snapdragon 865+",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "6000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "asus-rog-phone-5",
  "category": "mobile",
  "name": "ASUS ROG Phone 5",
  "brand": "ASUS",
  "price": 49999,
  "specs": {
   "Year": "2021",
   "Display": "6.78\"",
   "Processor": "Snapdragon 888",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "6000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "asus-rog-phone-6",
  "category": "mobile",
  "name": "ASUS ROG Phone 6",
  "brand": "ASUS",
  "price": 71999,
  "specs": {
   "Year": "2022",
   "Display": "6.78\"",
   "Processor": "Snapdragon 8+ Gen 1",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "6000 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "asus-rog-phone-7",
  "category": "mobile",
  "name": "ASUS ROG Phone 7",
  "brand": "ASUS",
  "price": 74999,
  "specs": {
   "Year": "2023",
   "Display": "6.78\"",
   "Processor": "Snapdragon 8 Gen 2",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "6000 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "asus-rog-phone-8",
  "category": "mobile",
  "name": "ASUS ROG Phone 8",
  "brand": "ASUS",
  "price": 94999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\"",
   "Processor": "Snapdragon 8 Gen 3",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "5500 mAh",
   "3.5mm jack": "Hi-Res Audio up to 384 kHz/32-bit for 3.5 mm output",
   "Bluetooth": "5.4",
   "CPU": "Qualcomm Snapdragon 8 Gen 3, octa-core 3.3 GHz",
   "Colors": "Rebel Grey, Phantom Black",
   "Dimensions": "163.8 x 76.8 x 8.9 mm",
   "GPU": "Adreno 750",
   "Loudspeaker": "Multi-magnet dual stereo speakers",
   "Main camera": "50 MP Sony IMX890 f/1.9 gimbal OIS + 13 MP 120-degree ultrawide + 32 MP f/2.4 telephoto OIS, 3x optical zoom",
   "NFC": "Yes",
   "OS": "Android 14 with ROG UI",
   "Positioning": "GPS L1/L5, GLONASS L1, Galileo E1/E5a, BeiDou B1i/B1c/B2a, QZSS L1/L5, NavIC",
   "Protection": "Corning Gorilla Glass Victus 2",
   "Resolution": "2400 x 1080 FHD+ flexible AMOLED, LTPO 1-120 Hz, max 165 Hz",
   "SIM": "Dual SIM/dual standby, nano + nano",
   "Selfie camera": "32 MP RGBW",
   "Selfie video": "1080p 30fps, 720p 30/60fps",
   "Technology": "GSM, WCDMA, LTE FDD/TDD, 5G SA/NSA",
   "Video": "Rear main 8K UHD 24fps, 4K UHD 30/60fps, 1080p 30/60fps",
   "WLAN": "802.11 be/ax/ac/a/b/g/n, 2.4/5/6 GHz, Wi-Fi Direct",
   "Water resistance": "IP68",
   "Weight": "225 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "asus-rog-phone-8-pro",
  "category": "mobile",
  "name": "ASUS ROG Phone 8 Pro",
  "brand": "ASUS",
  "price": 119999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\"",
   "Processor": "Snapdragon 8 Gen 3",
   "RAM": "16 GB",
   "Storage": "512 GB",
   "Camera": "50 MP",
   "Battery": "5500 mAh",
   "3.5mm jack": "Yes",
   "Announced": "2024, January 18",
   "Bluetooth": "5.3",
   "Card slot": "No",
   "Charging": "65W wired, 15W wireless",
   "Colors": "Phantom Black, Rebel Grey",
   "Dimensions": "163.8 x 76.8 x 8.9 mm",
   "Loudspeaker": "Stereo speakers",
   "Main camera": "50 MP f/1.9 gimbal OIS + 32 MP f/2.4 3x telephoto OIS + 13 MP f/2.2 ultrawide",
   "OS": "Android 14",
   "Protection": "Gorilla Glass Victus 2",
   "Resolution": "1080 x 2400 pixels",
   "SIM": "Dual nano-SIM",
   "Selfie camera": "32 MP f/2.5",
   "Selfie video": "1080p at 30fps",
   "Sensors": "Under-display fingerprint, accelerometer, gyro, compass, proximity",
   "Technology": "GSM / HSPA / LTE / 5G",
   "USB": "USB Type-C 3.2",
   "Video": "8K at 24fps, 4K at 30/60fps",
   "WLAN": "Wi-Fi 7 tri-band",
   "Water resistance": "IP68",
   "Weight": "225 g"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "asus-rog-phone-9",
  "category": "mobile",
  "name": "ASUS ROG Phone 9",
  "brand": "ASUS",
  "price": 109999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\"",
   "Processor": "Snapdragon 8 Elite",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "5800 mAh",
   "3.5mm jack": "Yes",
   "Announced": "2024, November 19",
   "Bluetooth": "5.4",
   "Build": "Glass back",
   "Charging": "65W wired, 15W Qi wireless",
   "Colors": "Storm White, Phantom Black",
   "Dimensions": "163.8 x 77 x 8.9 mm",
   "Main camera": "50 MP f/1.9 gimbal OIS + 13 MP ultrawide + 5 MP macro",
   "OS": "Android 15",
   "Protection": "Gorilla Glass Victus 2",
   "Resolution": "2400 x 1080 pixels",
   "Selfie camera": "32 MP",
   "Video": "8K at 30fps, 4K at 30/60fps",
   "WLAN": "Wi-Fi 7 tri-band",
   "Water resistance": "IP68",
   "Weight": "227 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "blackberry-priv",
  "category": "mobile",
  "name": "BlackBerry Priv",
  "brand": "BlackBerry",
  "price": 62990,
  "specs": {
   "Year": "2015",
   "Display": "5.4\"",
   "Processor": "Snapdragon 808",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "18 MP",
   "Battery": "3410 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "blackberry-dtek50",
  "category": "mobile",
  "name": "BlackBerry DTEK50",
  "brand": "BlackBerry",
  "price": 21990,
  "specs": {
   "Year": "2016",
   "Display": "5.2\"",
   "Processor": "Snapdragon 617",
   "RAM": "3 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "2610 mAh"
  },
  "ram": 3,
  "storage": 16
 },
 {
  "id": "blackberry-dtek60",
  "category": "mobile",
  "name": "BlackBerry DTEK60",
  "brand": "BlackBerry",
  "price": 46990,
  "specs": {
   "Year": "2016",
   "Display": "5.5\"",
   "Processor": "Snapdragon 820",
   "RAM": "4 GB",
   "Storage": "32 GB",
   "Camera": "21 MP",
   "Battery": "3000 mAh"
  },
  "ram": 4,
  "storage": 32
 },
 {
  "id": "blackberry-keyone",
  "category": "mobile",
  "name": "BlackBerry KEYone",
  "brand": "BlackBerry",
  "price": 39990,
  "specs": {
   "Year": "2017",
   "Display": "4.5\"",
   "Processor": "Snapdragon 625",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "12 MP",
   "Battery": "3505 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "blackberry-motion",
  "category": "mobile",
  "name": "BlackBerry Motion",
  "brand": "BlackBerry",
  "price": 29990,
  "specs": {
   "Year": "2017",
   "Display": "5.5\"",
   "Processor": "Snapdragon 625",
   "RAM": "4 GB",
   "Storage": "32 GB",
   "Camera": "12 MP",
   "Battery": "4000 mAh"
  },
  "ram": 4,
  "storage": 32
 },
 {
  "id": "blackberry-key2",
  "category": "mobile",
  "name": "BlackBerry KEY2",
  "brand": "BlackBerry",
  "price": 42990,
  "specs": {
   "Year": "2018",
   "Display": "4.5\"",
   "Processor": "Snapdragon 660",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "3500 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "blackberry-key2-le",
  "category": "mobile",
  "name": "BlackBerry KEY2 LE",
  "brand": "BlackBerry",
  "price": 29990,
  "specs": {
   "Year": "2018",
   "Display": "4.5\"",
   "Processor": "Snapdragon 636",
   "RAM": "4 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 4,
  "storage": 32
 },
 {
  "id": "blackberry-evolve",
  "category": "mobile",
  "name": "BlackBerry Evolve",
  "brand": "BlackBerry",
  "price": 24990,
  "specs": {
   "Year": "2018",
   "Display": "5.99\"",
   "Processor": "Snapdragon 450",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "4000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "blackberry-evolve-x",
  "category": "mobile",
  "name": "BlackBerry Evolve X",
  "brand": "BlackBerry",
  "price": 34990,
  "specs": {
   "Year": "2018",
   "Display": "5.99\"",
   "Processor": "Snapdragon 660",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "4000 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "zte-axon-7",
  "category": "mobile",
  "name": "ZTE Axon 7",
  "brand": "ZTE",
  "price": 29999,
  "specs": {
   "Year": "2016",
   "Display": "5.5\"",
   "Processor": "Snapdragon 820",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "20 MP",
   "Battery": "3250 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "zte-axon-10-pro",
  "category": "mobile",
  "name": "ZTE Axon 10 Pro",
  "brand": "ZTE",
  "price": 49999,
  "specs": {
   "Year": "2019",
   "Display": "6.47\"",
   "Processor": "Snapdragon 855",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "4000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "zte-axon-20-5g",
  "category": "mobile",
  "name": "ZTE Axon 20 5G",
  "brand": "ZTE",
  "price": 34999,
  "specs": {
   "Year": "2020",
   "Display": "6.92\"",
   "Processor": "Snapdragon 765G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "4220 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "zte-axon-30-ultra",
  "category": "mobile",
  "name": "ZTE Axon 30 Ultra",
  "brand": "ZTE",
  "price": 64999,
  "specs": {
   "Year": "2021",
   "Display": "6.67\"",
   "Processor": "Snapdragon 888",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "4600 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "zte-axon-40-ultra",
  "category": "mobile",
  "name": "ZTE Axon 40 Ultra",
  "brand": "ZTE",
  "price": 79999,
  "specs": {
   "Year": "2022",
   "Display": "6.8\"",
   "Processor": "Snapdragon 8 Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "zte-nubia-red-magic",
  "category": "mobile",
  "name": "ZTE Nubia Red Magic",
  "brand": "ZTE",
  "price": 29999,
  "specs": {
   "Year": "2018",
   "Display": "6\"",
   "Processor": "Snapdragon 835",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "24 MP",
   "Battery": "3800 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "zte-nubia-red-magic-3",
  "category": "mobile",
  "name": "ZTE Nubia Red Magic 3",
  "brand": "ZTE",
  "price": 35999,
  "specs": {
   "Year": "2019",
   "Display": "6.65\"",
   "Processor": "Snapdragon 855",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "zte-nubia-red-magic-5g",
  "category": "mobile",
  "name": "ZTE Nubia Red Magic 5G",
  "brand": "ZTE",
  "price": 37999,
  "specs": {
   "Year": "2020",
   "Display": "6.65\"",
   "Processor": "Snapdragon 865",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "zte-nubia-red-magic-6",
  "category": "mobile",
  "name": "ZTE Nubia Red Magic 6",
  "brand": "ZTE",
  "price": 37999,
  "specs": {
   "Year": "2021",
   "Display": "6.8\"",
   "Processor": "Snapdragon 888",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "5050 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "zte-nubia-red-magic-7",
  "category": "mobile",
  "name": "ZTE Nubia Red Magic 7",
  "brand": "ZTE",
  "price": 62999,
  "specs": {
   "Year": "2022",
   "Display": "6.8\"",
   "Processor": "Snapdragon 8 Gen 1",
   "RAM": "12 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "4500 mAh"
  },
  "ram": 12,
  "storage": 128
 },
 {
  "id": "zte-nubia-red-magic-8-pro",
  "category": "mobile",
  "name": "ZTE Nubia Red Magic 8 Pro",
  "brand": "ZTE",
  "price": 74999,
  "specs": {
   "Year": "2022",
   "Display": "6.8\"",
   "Processor": "Snapdragon 8 Gen 2",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "6000 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "zte-nubia-red-magic-9-pro",
  "category": "mobile",
  "name": "ZTE Nubia Red Magic 9 Pro",
  "brand": "ZTE",
  "price": 74999,
  "specs": {
   "Year": "2023",
   "Display": "6.8\"",
   "Processor": "Snapdragon 8 Gen 3",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "6500 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "zte-blade-a72",
  "category": "mobile",
  "name": "ZTE Blade A72",
  "brand": "ZTE",
  "price": 9999,
  "specs": {
   "Year": "2022",
   "Display": "6.74\"",
   "Processor": "Unisoc T606",
   "RAM": "3 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "6000 mAh"
  },
  "ram": 3,
  "storage": 64
 },
 {
  "id": "zte-blade-v40",
  "category": "mobile",
  "name": "ZTE Blade V40",
  "brand": "ZTE",
  "price": 12999,
  "specs": {
   "Year": "2022",
   "Display": "6.67\"",
   "Processor": "Unisoc T618",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "meizu-m2",
  "category": "mobile",
  "name": "Meizu M2",
  "brand": "Meizu",
  "price": 6999,
  "specs": {
   "Year": "2015",
   "Display": "5\"",
   "Processor": "MediaTek MT6735",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "2500 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "meizu-m3-note",
  "category": "mobile",
  "name": "Meizu M3 Note",
  "brand": "Meizu",
  "price": 9999,
  "specs": {
   "Year": "2016",
   "Display": "5.5\"",
   "Processor": "Helio P10",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "4100 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "meizu-m5",
  "category": "mobile",
  "name": "Meizu M5",
  "brand": "Meizu",
  "price": 10999,
  "specs": {
   "Year": "2016",
   "Display": "5.2\"",
   "Processor": "MediaTek MT6750",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "3070 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "meizu-m6-note",
  "category": "mobile",
  "name": "Meizu M6 Note",
  "brand": "Meizu",
  "price": 11999,
  "specs": {
   "Year": "2017",
   "Display": "5.5\"",
   "Processor": "Snapdragon 625",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "12 MP",
   "Battery": "4000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "meizu-pro-7",
  "category": "mobile",
  "name": "Meizu Pro 7",
  "brand": "Meizu",
  "price": 29999,
  "specs": {
   "Year": "2017",
   "Display": "5.2\"",
   "Processor": "Helio P25",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "3000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "meizu-16",
  "category": "mobile",
  "name": "Meizu 16",
  "brand": "Meizu",
  "price": 24999,
  "specs": {
   "Year": "2018",
   "Display": "6\"",
   "Processor": "Snapdragon 845",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "3010 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "meizu-16s",
  "category": "mobile",
  "name": "Meizu 16s",
  "brand": "Meizu",
  "price": 32999,
  "specs": {
   "Year": "2019",
   "Display": "6.2\"",
   "Processor": "Snapdragon 855",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "3600 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "meizu-17-pro",
  "category": "mobile",
  "name": "Meizu 17 Pro",
  "brand": "Meizu",
  "price": 54999,
  "specs": {
   "Year": "2020",
   "Display": "6.6\"",
   "Processor": "Snapdragon 865",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "meizu-18-pro",
  "category": "mobile",
  "name": "Meizu 18 Pro",
  "brand": "Meizu",
  "price": 64999,
  "specs": {
   "Year": "2021",
   "Display": "6.7\"",
   "Processor": "Snapdragon 888",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "meizu-20-pro",
  "category": "mobile",
  "name": "Meizu 20 Pro",
  "brand": "Meizu",
  "price": 59999,
  "specs": {
   "Year": "2023",
   "Display": "6.81\"",
   "Processor": "Snapdragon 8 Gen 2",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "meizu-21-pro",
  "category": "mobile",
  "name": "Meizu 21 Pro",
  "brand": "Meizu",
  "price": 64999,
  "specs": {
   "Year": "2024",
   "Display": "6.79\"",
   "Processor": "Snapdragon 8 Gen 3",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "5050 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "meizu-note-21",
  "category": "mobile",
  "name": "Meizu Note 21",
  "brand": "Meizu",
  "price": 11999,
  "specs": {
   "Year": "2024",
   "Display": "6.74\"",
   "Processor": "Unisoc T606",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "6000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "lenovo-k3-note",
  "category": "mobile",
  "name": "Lenovo K3 Note",
  "brand": "Lenovo",
  "price": 9999,
  "specs": {
   "Year": "2015",
   "Display": "5.5\"",
   "Processor": "MediaTek MT6752",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "lenovo-k4-note",
  "category": "mobile",
  "name": "Lenovo K4 Note",
  "brand": "Lenovo",
  "price": 11999,
  "specs": {
   "Year": "2016",
   "Display": "5.5\"",
   "Processor": "MediaTek MT6753",
   "RAM": "3 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "3300 mAh"
  },
  "ram": 3,
  "storage": 16
 },
 {
  "id": "lenovo-k5-note",
  "category": "mobile",
  "name": "Lenovo K5 Note",
  "brand": "Lenovo",
  "price": 11999,
  "specs": {
   "Year": "2016",
   "Display": "5.5\"",
   "Processor": "Helio P10",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3500 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "lenovo-k6-power",
  "category": "mobile",
  "name": "Lenovo K6 Power",
  "brand": "Lenovo",
  "price": 9999,
  "specs": {
   "Year": "2016",
   "Display": "5\"",
   "Processor": "Snapdragon 430",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "4000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "lenovo-k8-note",
  "category": "mobile",
  "name": "Lenovo K8 Note",
  "brand": "Lenovo",
  "price": 13999,
  "specs": {
   "Year": "2017",
   "Display": "5.5\"",
   "Processor": "Helio X23",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "4000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "lenovo-z2-plus",
  "category": "mobile",
  "name": "Lenovo Z2 Plus",
  "brand": "Lenovo",
  "price": 17999,
  "specs": {
   "Year": "2016",
   "Display": "5\"",
   "Processor": "Snapdragon 820",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3500 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "lenovo-p2",
  "category": "mobile",
  "name": "Lenovo P2",
  "brand": "Lenovo",
  "price": 16999,
  "specs": {
   "Year": "2017",
   "Display": "5.5\"",
   "Processor": "Snapdragon 625",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "5100 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "lenovo-phab2-pro",
  "category": "mobile",
  "name": "Lenovo Phab2 Pro",
  "brand": "Lenovo",
  "price": 29990,
  "specs": {
   "Year": "2016",
   "Display": "6.4\"",
   "Processor": "Snapdragon 652",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "16 MP",
   "Battery": "4050 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "lenovo-k9",
  "category": "mobile",
  "name": "Lenovo K9",
  "brand": "Lenovo",
  "price": 8999,
  "specs": {
   "Year": "2018",
   "Display": "5.7\"",
   "Processor": "MediaTek MT6762",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "lenovo-z6-pro",
  "category": "mobile",
  "name": "Lenovo Z6 Pro",
  "brand": "Lenovo",
  "price": 29999,
  "specs": {
   "Year": "2019",
   "Display": "6.39\"",
   "Processor": "Snapdragon 855",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "4000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "lenovo-legion-phone-duel",
  "category": "mobile",
  "name": "Lenovo Legion Phone Duel",
  "brand": "Lenovo",
  "price": 49999,
  "specs": {
   "Year": "2020",
   "Display": "6.65\"",
   "Processor": "Snapdragon 865+",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "64 MP",
   "Battery": "5000 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "lenovo-legion-phone-duel-2",
  "category": "mobile",
  "name": "Lenovo Legion Phone Duel 2",
  "brand": "Lenovo",
  "price": 49999,
  "specs": {
   "Year": "2021",
   "Display": "6.92\"",
   "Processor": "Snapdragon 888",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "64 MP",
   "Battery": "5500 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "lenovo-legion-y70",
  "category": "mobile",
  "name": "Lenovo Legion Y70",
  "brand": "Lenovo",
  "price": 39999,
  "specs": {
   "Year": "2022",
   "Display": "6.67\"",
   "Processor": "Snapdragon 8+ Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5100 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "gionee-elife-s5-5",
  "category": "mobile",
  "name": "Gionee Elife S5.5",
  "brand": "Gionee",
  "price": 22999,
  "specs": {
   "Year": "2014",
   "Display": "5\"",
   "Processor": "MediaTek MT6592",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "2300 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "gionee-s6",
  "category": "mobile",
  "name": "Gionee S6",
  "brand": "Gionee",
  "price": 19999,
  "specs": {
   "Year": "2015",
   "Display": "5.5\"",
   "Processor": "MediaTek MT6753",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3150 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "gionee-s7",
  "category": "mobile",
  "name": "Gionee S7",
  "brand": "Gionee",
  "price": 24999,
  "specs": {
   "Year": "2015",
   "Display": "5.2\"",
   "Processor": "MediaTek MT6752",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "2750 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "gionee-m5-plus",
  "category": "mobile",
  "name": "Gionee M5 Plus",
  "brand": "Gionee",
  "price": 26999,
  "specs": {
   "Year": "2015",
   "Display": "6\"",
   "Processor": "MediaTek MT6753",
   "RAM": "3 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "5020 mAh"
  },
  "ram": 3,
  "storage": 64
 },
 {
  "id": "gionee-a1",
  "category": "mobile",
  "name": "Gionee A1",
  "brand": "Gionee",
  "price": 19999,
  "specs": {
   "Year": "2017",
   "Display": "5.5\"",
   "Processor": "Helio P10",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "4010 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "gionee-a1-plus",
  "category": "mobile",
  "name": "Gionee A1 Plus",
  "brand": "Gionee",
  "price": 26999,
  "specs": {
   "Year": "2017",
   "Display": "6\"",
   "Processor": "Helio P25",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "4550 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "gionee-x1",
  "category": "mobile",
  "name": "Gionee X1",
  "brand": "Gionee",
  "price": 7499,
  "specs": {
   "Year": "2017",
   "Display": "5\"",
   "Processor": "MediaTek MT6737",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "3000 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "gionee-m7-power",
  "category": "mobile",
  "name": "Gionee M7 Power",
  "brand": "Gionee",
  "price": 16999,
  "specs": {
   "Year": "2017",
   "Display": "6\"",
   "Processor": "Snapdragon 435",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "gionee-f205",
  "category": "mobile",
  "name": "Gionee F205",
  "brand": "Gionee",
  "price": 8999,
  "specs": {
   "Year": "2018",
   "Display": "5.45\"",
   "Processor": "MediaTek MT6739",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "2670 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "gionee-max",
  "category": "mobile",
  "name": "Gionee Max",
  "brand": "Gionee",
  "price": 5999,
  "specs": {
   "Year": "2020",
   "Display": "6.1\"",
   "Processor": "Unisoc SC9863A",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "gionee-max-pro",
  "category": "mobile",
  "name": "Gionee Max Pro",
  "brand": "Gionee",
  "price": 6999,
  "specs": {
   "Year": "2021",
   "Display": "6.52\"",
   "Processor": "Unisoc SC9863A",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "6000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "gionee-f3-pro",
  "category": "mobile",
  "name": "Gionee F3 Pro",
  "brand": "Gionee",
  "price": 8999,
  "specs": {
   "Year": "2022",
   "Display": "6.5\"",
   "Processor": "Unisoc SC9863A",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "4050 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "karbonn-titanium-s5",
  "category": "mobile",
  "name": "Karbonn Titanium S5",
  "brand": "Karbonn",
  "price": 11990,
  "specs": {
   "Year": "2013",
   "Display": "5\"",
   "Processor": "Snapdragon 200",
   "RAM": "1 GB",
   "Storage": "4 GB",
   "Camera": "8 MP",
   "Battery": "2000 mAh"
  },
  "ram": 1,
  "storage": 4
 },
 {
  "id": "karbonn-titanium-octane",
  "category": "mobile",
  "name": "Karbonn Titanium Octane",
  "brand": "Karbonn",
  "price": 11990,
  "specs": {
   "Year": "2014",
   "Display": "5\"",
   "Processor": "MediaTek MT6592",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "2000 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "karbonn-titanium-s19",
  "category": "mobile",
  "name": "Karbonn Titanium S19",
  "brand": "Karbonn",
  "price": 8999,
  "specs": {
   "Year": "2014",
   "Display": "5\"",
   "Processor": "MediaTek MT6582",
   "RAM": "1 GB",
   "Storage": "8 GB",
   "Camera": "13 MP",
   "Battery": "2000 mAh"
  },
  "ram": 1,
  "storage": 8
 },
 {
  "id": "karbonn-aura",
  "category": "mobile",
  "name": "Karbonn Aura",
  "brand": "Karbonn",
  "price": 4990,
  "specs": {
   "Year": "2016",
   "Display": "5\"",
   "Processor": "MediaTek MT6580",
   "RAM": "1 GB",
   "Storage": "8 GB",
   "Camera": "5 MP",
   "Battery": "2000 mAh"
  },
  "ram": 1,
  "storage": 8
 },
 {
  "id": "karbonn-k9-viraat",
  "category": "mobile",
  "name": "Karbonn K9 Viraat",
  "brand": "Karbonn",
  "price": 5490,
  "specs": {
   "Year": "2017",
   "Display": "5.5\"",
   "Processor": "MediaTek MT6737",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "2800 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "karbonn-titanium-frames-s7",
  "category": "mobile",
  "name": "Karbonn Titanium Frames S7",
  "brand": "Karbonn",
  "price": 6999,
  "specs": {
   "Year": "2018",
   "Display": "5.5\"",
   "Processor": "MediaTek MT6737",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "karbonn-k9-smart",
  "category": "mobile",
  "name": "Karbonn K9 Smart",
  "brand": "Karbonn",
  "price": 3999,
  "specs": {
   "Year": "2019",
   "Display": "5.45\"",
   "Processor": "Unisoc SC9832E",
   "RAM": "1 GB",
   "Storage": "16 GB",
   "Camera": "5 MP",
   "Battery": "2300 mAh"
  },
  "ram": 1,
  "storage": 16
 },
 {
  "id": "samsung-galaxy-a8-2016",
  "category": "mobile",
  "name": "Samsung Galaxy A8 (2016)",
  "brand": "Samsung",
  "price": 29990,
  "specs": {
   "Year": "2016",
   "Display": "5.7\"",
   "Processor": "Exynos 7420",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "16 MP",
   "Battery": "3500 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "samsung-galaxy-a9-pro",
  "category": "mobile",
  "name": "Samsung Galaxy A9 Pro",
  "brand": "Samsung",
  "price": 32490,
  "specs": {
   "Year": "2016",
   "Display": "6\"",
   "Processor": "Snapdragon 652",
   "RAM": "4 GB",
   "Storage": "32 GB",
   "Camera": "16 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 32
 },
 {
  "id": "samsung-galaxy-a3-2017",
  "category": "mobile",
  "name": "Samsung Galaxy A3 (2017)",
  "brand": "Samsung",
  "price": 17490,
  "specs": {
   "Year": "2017",
   "Display": "4.7\"",
   "Processor": "Exynos 7870",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "2350 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "samsung-galaxy-a8-plus-2018",
  "category": "mobile",
  "name": "Samsung Galaxy A8+ (2018)",
  "brand": "Samsung",
  "price": 32990,
  "specs": {
   "Year": "2018",
   "Display": "6\"",
   "Processor": "Exynos 7885",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "16 MP",
   "Battery": "3500 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "samsung-galaxy-a6",
  "category": "mobile",
  "name": "Samsung Galaxy A6",
  "brand": "Samsung",
  "price": 21990,
  "specs": {
   "Year": "2018",
   "Display": "5.6\"",
   "Processor": "Exynos 7870",
   "RAM": "4 GB",
   "Storage": "32 GB",
   "Camera": "16 MP",
   "Battery": "3000 mAh"
  },
  "ram": 4,
  "storage": 32
 },
 {
  "id": "samsung-galaxy-a6-plus",
  "category": "mobile",
  "name": "Samsung Galaxy A6+",
  "brand": "Samsung",
  "price": 25990,
  "specs": {
   "Year": "2018",
   "Display": "6\"",
   "Processor": "Exynos 7870",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "16 MP",
   "Battery": "3500 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "samsung-galaxy-a7-2018",
  "category": "mobile",
  "name": "Samsung Galaxy A7 (2018)",
  "brand": "Samsung",
  "price": 23990,
  "specs": {
   "Year": "2018",
   "Display": "6\"",
   "Processor": "Exynos 7885",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "24 MP",
   "Battery": "3300 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "samsung-galaxy-a10s",
  "category": "mobile",
  "name": "Samsung Galaxy A10s",
  "brand": "Samsung",
  "price": 9499,
  "specs": {
   "Year": "2019",
   "Display": "6.2\"",
   "Processor": "Helio P22",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "4000 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "samsung-galaxy-a20s",
  "category": "mobile",
  "name": "Samsung Galaxy A20s",
  "brand": "Samsung",
  "price": 11999,
  "specs": {
   "Year": "2019",
   "Display": "6.5\"",
   "Processor": "Snapdragon 450",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "4000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "samsung-galaxy-a30s",
  "category": "mobile",
  "name": "Samsung Galaxy A30s",
  "brand": "Samsung",
  "price": 16999,
  "specs": {
   "Year": "2019",
   "Display": "6.4\"",
   "Processor": "Exynos 7904",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "25 MP",
   "Battery": "4000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "samsung-galaxy-a02",
  "category": "mobile",
  "name": "Samsung Galaxy A02",
  "brand": "Samsung",
  "price": 8499,
  "specs": {
   "Year": "2021",
   "Display": "6.5\"",
   "Processor": "MediaTek MT6739",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "samsung-galaxy-a02s",
  "category": "mobile",
  "name": "Samsung Galaxy A02s",
  "brand": "Samsung",
  "price": 11499,
  "specs": {
   "Year": "2021",
   "Display": "6.5\"",
   "Processor": "Snapdragon 450",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "samsung-galaxy-a03",
  "category": "mobile",
  "name": "Samsung Galaxy A03",
  "brand": "Samsung",
  "price": 10499,
  "specs": {
   "Year": "2021",
   "Display": "6.5\"",
   "Processor": "Unisoc T606",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "samsung-galaxy-a03s",
  "category": "mobile",
  "name": "Samsung Galaxy A03s",
  "brand": "Samsung",
  "price": 11499,
  "specs": {
   "Year": "2021",
   "Display": "6.5\"",
   "Processor": "Helio P35",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "samsung-galaxy-a04",
  "category": "mobile",
  "name": "Samsung Galaxy A04",
  "brand": "Samsung",
  "price": 11999,
  "specs": {
   "Year": "2022",
   "Display": "6.5\"",
   "Processor": "Helio P35",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "samsung-galaxy-a04s",
  "category": "mobile",
  "name": "Samsung Galaxy A04s",
  "brand": "Samsung",
  "price": 13499,
  "specs": {
   "Year": "2022",
   "Display": "6.5\"",
   "Processor": "Exynos 850",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "samsung-galaxy-a05",
  "category": "mobile",
  "name": "Samsung Galaxy A05",
  "brand": "Samsung",
  "price": 12499,
  "specs": {
   "Year": "2023",
   "Display": "6.7\"",
   "Processor": "Helio G85",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "samsung-galaxy-a05s",
  "category": "mobile",
  "name": "Samsung Galaxy A05s",
  "brand": "Samsung",
  "price": 14999,
  "specs": {
   "Year": "2023",
   "Display": "6.7\"",
   "Processor": "Snapdragon 680",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "samsung-galaxy-a06",
  "category": "mobile",
  "name": "Samsung Galaxy A06",
  "brand": "Samsung",
  "price": 9999,
  "specs": {
   "Year": "2024",
   "Display": "6.7\"",
   "Processor": "Helio G85",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "samsung-galaxy-a07",
  "category": "mobile",
  "name": "Samsung Galaxy A07",
  "brand": "Samsung",
  "price": 8999,
  "specs": {
   "Year": "2025",
   "Display": "6.7\"",
   "Processor": "Helio G99",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "samsung-galaxy-a17",
  "category": "mobile",
  "name": "Samsung Galaxy A17",
  "brand": "Samsung",
  "price": 18999,
  "specs": {
   "Year": "2025",
   "Display": "6.7\"",
   "Processor": "Exynos 1330",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "samsung-galaxy-m02",
  "category": "mobile",
  "name": "Samsung Galaxy M02",
  "brand": "Samsung",
  "price": 6999,
  "specs": {
   "Year": "2021",
   "Display": "6.5\"",
   "Processor": "MediaTek MT6739",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "samsung-galaxy-m04",
  "category": "mobile",
  "name": "Samsung Galaxy M04",
  "brand": "Samsung",
  "price": 9499,
  "specs": {
   "Year": "2022",
   "Display": "6.5\"",
   "Processor": "Helio P35",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "samsung-galaxy-m11",
  "category": "mobile",
  "name": "Samsung Galaxy M11",
  "brand": "Samsung",
  "price": 10999,
  "specs": {
   "Year": "2020",
   "Display": "6.4\"",
   "Processor": "Snapdragon 450",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "samsung-galaxy-m13",
  "category": "mobile",
  "name": "Samsung Galaxy M13",
  "brand": "Samsung",
  "price": 11999,
  "specs": {
   "Year": "2022",
   "Display": "6.6\"",
   "Processor": "Exynos 850",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "6000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "samsung-galaxy-m23",
  "category": "mobile",
  "name": "Samsung Galaxy M23",
  "brand": "Samsung",
  "price": 17499,
  "specs": {
   "Year": "2022",
   "Display": "6.6\"",
   "Processor": "Snapdragon 750G",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "samsung-galaxy-m05",
  "category": "mobile",
  "name": "Samsung Galaxy M05",
  "brand": "Samsung",
  "price": 7999,
  "specs": {
   "Year": "2024",
   "Display": "6.7\"",
   "Processor": "Helio G85",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "samsung-galaxy-m36",
  "category": "mobile",
  "name": "Samsung Galaxy M36",
  "brand": "Samsung",
  "price": 17499,
  "specs": {
   "Year": "2025",
   "Display": "6.7\"",
   "Processor": "Exynos 1380",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "samsung-galaxy-f12",
  "category": "mobile",
  "name": "Samsung Galaxy F12",
  "brand": "Samsung",
  "price": 10999,
  "specs": {
   "Year": "2021",
   "Display": "6.5\"",
   "Processor": "Exynos 850",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48 MP",
   "Battery": "6000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "samsung-galaxy-f22",
  "category": "mobile",
  "name": "Samsung Galaxy F22",
  "brand": "Samsung",
  "price": 12499,
  "specs": {
   "Year": "2021",
   "Display": "6.4\"",
   "Processor": "Helio G80",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48 MP",
   "Battery": "6000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "samsung-galaxy-f23",
  "category": "mobile",
  "name": "Samsung Galaxy F23",
  "brand": "Samsung",
  "price": 17499,
  "specs": {
   "Year": "2022",
   "Display": "6.6\"",
   "Processor": "Snapdragon 750G",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "samsung-galaxy-f34",
  "category": "mobile",
  "name": "Samsung Galaxy F34",
  "brand": "Samsung",
  "price": 18999,
  "specs": {
   "Year": "2023",
   "Display": "6.5\"",
   "Processor": "Exynos 1280",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "6000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "samsung-galaxy-f41",
  "category": "mobile",
  "name": "Samsung Galaxy F41",
  "brand": "Samsung",
  "price": 16999,
  "specs": {
   "Year": "2020",
   "Display": "6.4\"",
   "Processor": "Exynos 9611",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "64 MP",
   "Battery": "6000 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "samsung-galaxy-f42-5g",
  "category": "mobile",
  "name": "Samsung Galaxy F42 5G",
  "brand": "Samsung",
  "price": 17999,
  "specs": {
   "Year": "2021",
   "Display": "6.6\"",
   "Processor": "Dimensity 700",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "samsung-galaxy-f54",
  "category": "mobile",
  "name": "Samsung Galaxy F54",
  "brand": "Samsung",
  "price": 29999,
  "specs": {
   "Year": "2023",
   "Display": "6.7\"",
   "Processor": "Exynos 1380",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "108 MP",
   "Battery": "6000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "samsung-galaxy-f55",
  "category": "mobile",
  "name": "Samsung Galaxy F55",
  "brand": "Samsung",
  "price": 26999,
  "specs": {
   "Year": "2024",
   "Display": "6.7\"",
   "Processor": "Snapdragon 7 Gen 1",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "samsung-galaxy-f06",
  "category": "mobile",
  "name": "Samsung Galaxy F06",
  "brand": "Samsung",
  "price": 9499,
  "specs": {
   "Year": "2025",
   "Display": "6.7\"",
   "Processor": "Dimensity 6300",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "samsung-galaxy-f16",
  "category": "mobile",
  "name": "Samsung Galaxy F16",
  "brand": "Samsung",
  "price": 11499,
  "specs": {
   "Year": "2025",
   "Display": "6.7\"",
   "Processor": "Dimensity 6300",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "samsung-galaxy-j2-pro",
  "category": "mobile",
  "name": "Samsung Galaxy J2 Pro",
  "brand": "Samsung",
  "price": 7490,
  "specs": {
   "Year": "2018",
   "Display": "5\"",
   "Processor": "Snapdragon 425",
   "RAM": "1.5 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "2600 mAh"
  },
  "ram": 1.5,
  "storage": 16
 },
 {
  "id": "samsung-galaxy-j7-max",
  "category": "mobile",
  "name": "Samsung Galaxy J7 Max",
  "brand": "Samsung",
  "price": 17900,
  "specs": {
   "Year": "2017",
   "Display": "5.7\"",
   "Processor": "Helio P20",
   "RAM": "4 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3300 mAh"
  },
  "ram": 4,
  "storage": 32
 },
 {
  "id": "samsung-galaxy-j7-nxt",
  "category": "mobile",
  "name": "Samsung Galaxy J7 Nxt",
  "brand": "Samsung",
  "price": 11490,
  "specs": {
   "Year": "2017",
   "Display": "5.5\"",
   "Processor": "Exynos 7870",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "samsung-galaxy-j4",
  "category": "mobile",
  "name": "Samsung Galaxy J4",
  "brand": "Samsung",
  "price": 9990,
  "specs": {
   "Year": "2018",
   "Display": "5.5\"",
   "Processor": "Exynos 7570",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "samsung-galaxy-j4-plus",
  "category": "mobile",
  "name": "Samsung Galaxy J4+",
  "brand": "Samsung",
  "price": 10990,
  "specs": {
   "Year": "2018",
   "Display": "6\"",
   "Processor": "Snapdragon 425",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3300 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "samsung-galaxy-j6-plus",
  "category": "mobile",
  "name": "Samsung Galaxy J6+",
  "brand": "Samsung",
  "price": 15990,
  "specs": {
   "Year": "2018",
   "Display": "6\"",
   "Processor": "Snapdragon 425",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "3300 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "samsung-galaxy-j7-duo",
  "category": "mobile",
  "name": "Samsung Galaxy J7 Duo",
  "brand": "Samsung",
  "price": 16990,
  "specs": {
   "Year": "2018",
   "Display": "5.5\"",
   "Processor": "Exynos 7885",
   "RAM": "4 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 4,
  "storage": 32
 },
 {
  "id": "samsung-galaxy-j2-core",
  "category": "mobile",
  "name": "Samsung Galaxy J2 Core",
  "brand": "Samsung",
  "price": 6190,
  "specs": {
   "Year": "2018",
   "Display": "5\"",
   "Processor": "Exynos 7570",
   "RAM": "1 GB",
   "Storage": "8 GB",
   "Camera": "8 MP",
   "Battery": "2600 mAh"
  },
  "ram": 1,
  "storage": 8
 },
 {
  "id": "redmi-1s",
  "category": "mobile",
  "name": "Redmi 1S",
  "brand": "Redmi",
  "price": 5999,
  "specs": {
   "Year": "2014",
   "Display": "4.7\"",
   "Processor": "Snapdragon 400",
   "RAM": "1 GB",
   "Storage": "8 GB",
   "Camera": "8 MP",
   "Battery": "2000 mAh"
  },
  "ram": 1,
  "storage": 8
 },
 {
  "id": "redmi-2-prime",
  "category": "mobile",
  "name": "Redmi 2 Prime",
  "brand": "Redmi",
  "price": 6999,
  "specs": {
   "Year": "2015",
   "Display": "4.7\"",
   "Processor": "Snapdragon 410",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "2200 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "redmi-3",
  "category": "mobile",
  "name": "Redmi 3",
  "brand": "Redmi",
  "price": 8999,
  "specs": {
   "Year": "2016",
   "Display": "5\"",
   "Processor": "Snapdragon 616",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "4100 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "redmi-3s-prime",
  "category": "mobile",
  "name": "Redmi 3S Prime",
  "brand": "Redmi",
  "price": 8999,
  "specs": {
   "Year": "2016",
   "Display": "5\"",
   "Processor": "Snapdragon 430",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "4100 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "redmi-note-4g",
  "category": "mobile",
  "name": "Redmi Note 4G",
  "brand": "Redmi",
  "price": 9999,
  "specs": {
   "Year": "2014",
   "Display": "5.5\"",
   "Processor": "Snapdragon 400",
   "RAM": "2 GB",
   "Storage": "8 GB",
   "Camera": "13 MP",
   "Battery": "3100 mAh"
  },
  "ram": 2,
  "storage": 8
 },
 {
  "id": "redmi-note-prime",
  "category": "mobile",
  "name": "Redmi Note Prime",
  "brand": "Redmi",
  "price": 8499,
  "specs": {
   "Year": "2015",
   "Display": "5.5\"",
   "Processor": "MediaTek MT6592",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "3100 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "redmi-4-prime",
  "category": "mobile",
  "name": "Redmi 4 Prime",
  "brand": "Redmi",
  "price": 10999,
  "specs": {
   "Year": "2016",
   "Display": "5\"",
   "Processor": "Snapdragon 625",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "4100 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "redmi-5-plus",
  "category": "mobile",
  "name": "Redmi 5 Plus",
  "brand": "Redmi",
  "price": 9999,
  "specs": {
   "Year": "2017",
   "Display": "5.99\"",
   "Processor": "Snapdragon 625",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "12 MP",
   "Battery": "4000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "redmi-6-pro",
  "category": "mobile",
  "name": "Redmi 6 Pro",
  "brand": "Redmi",
  "price": 10999,
  "specs": {
   "Year": "2018",
   "Display": "5.84\"",
   "Processor": "Snapdragon 625",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "12 MP",
   "Battery": "4000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "redmi-y1",
  "category": "mobile",
  "name": "Redmi Y1",
  "brand": "Redmi",
  "price": 8999,
  "specs": {
   "Year": "2017",
   "Display": "5.5\"",
   "Processor": "Snapdragon 435",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3080 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "redmi-y2",
  "category": "mobile",
  "name": "Redmi Y2",
  "brand": "Redmi",
  "price": 9999,
  "specs": {
   "Year": "2018",
   "Display": "5.99\"",
   "Processor": "Snapdragon 625",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "12 MP",
   "Battery": "3080 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "redmi-7a",
  "category": "mobile",
  "name": "Redmi 7A",
  "brand": "Redmi",
  "price": 5999,
  "specs": {
   "Year": "2019",
   "Display": "5.45\"",
   "Processor": "Snapdragon 439",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "12 MP",
   "Battery": "4000 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "redmi-8a",
  "category": "mobile",
  "name": "Redmi 8A",
  "brand": "Redmi",
  "price": 6499,
  "specs": {
   "Year": "2019",
   "Display": "6.22\"",
   "Processor": "Snapdragon 439",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "12 MP",
   "Battery": "5000 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "redmi-8a-dual",
  "category": "mobile",
  "name": "Redmi 8A Dual",
  "brand": "Redmi",
  "price": 6499,
  "specs": {
   "Year": "2020",
   "Display": "6.22\"",
   "Processor": "Snapdragon 439",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "redmi-9-prime",
  "category": "mobile",
  "name": "Redmi 9 Prime",
  "brand": "Redmi",
  "price": 9999,
  "specs": {
   "Year": "2020",
   "Display": "6.53\"",
   "Processor": "Helio G80",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "5020 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "redmi-9-power",
  "category": "mobile",
  "name": "Redmi 9 Power",
  "brand": "Redmi",
  "price": 10999,
  "specs": {
   "Year": "2020",
   "Display": "6.53\"",
   "Processor": "Snapdragon 662",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48 MP",
   "Battery": "6000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "redmi-9i",
  "category": "mobile",
  "name": "Redmi 9i",
  "brand": "Redmi",
  "price": 8299,
  "specs": {
   "Year": "2020",
   "Display": "6.53\"",
   "Processor": "Helio G25",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "redmi-9-activ",
  "category": "mobile",
  "name": "Redmi 9 Activ",
  "brand": "Redmi",
  "price": 9499,
  "specs": {
   "Year": "2021",
   "Display": "6.53\"",
   "Processor": "Helio G35",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "redmi-10-prime",
  "category": "mobile",
  "name": "Redmi 10 Prime",
  "brand": "Redmi",
  "price": 12499,
  "specs": {
   "Year": "2021",
   "Display": "6.5\"",
   "Processor": "Helio G88",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "6000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "redmi-10-power",
  "category": "mobile",
  "name": "Redmi 10 Power",
  "brand": "Redmi",
  "price": 14999,
  "specs": {
   "Year": "2022",
   "Display": "6.7\"",
   "Processor": "Snapdragon 680",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "6000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "redmi-11-prime",
  "category": "mobile",
  "name": "Redmi 11 Prime",
  "brand": "Redmi",
  "price": 12999,
  "specs": {
   "Year": "2022",
   "Display": "6.58\"",
   "Processor": "Helio G99",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "redmi-11-prime-5g",
  "category": "mobile",
  "name": "Redmi 11 Prime 5G",
  "brand": "Redmi",
  "price": 13999,
  "specs": {
   "Year": "2022",
   "Display": "6.58\"",
   "Processor": "Dimensity 700",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "redmi-12c",
  "category": "mobile",
  "name": "Redmi 12C",
  "brand": "Redmi",
  "price": 9499,
  "specs": {
   "Year": "2022",
   "Display": "6.71\"",
   "Processor": "Helio G85",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "redmi-12-5g",
  "category": "mobile",
  "name": "Redmi 12 5G",
  "brand": "Redmi",
  "price": 11999,
  "specs": {
   "Year": "2023",
   "Display": "6.79\"",
   "Processor": "Snapdragon 4 Gen 2",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "redmi-13-5g",
  "category": "mobile",
  "name": "Redmi 13 5G",
  "brand": "Redmi",
  "price": 13999,
  "specs": {
   "Year": "2024",
   "Display": "6.79\"",
   "Processor": "Snapdragon 4 Gen 2 AE",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "108 MP",
   "Battery": "5030 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "redmi-a1-plus",
  "category": "mobile",
  "name": "Redmi A1+",
  "brand": "Redmi",
  "price": 6999,
  "specs": {
   "Year": "2022",
   "Display": "6.52\"",
   "Processor": "Helio A22",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "8 MP",
   "Battery": "5000 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "redmi-a3",
  "category": "mobile",
  "name": "Redmi A3",
  "brand": "Redmi",
  "price": 7299,
  "specs": {
   "Year": "2024",
   "Display": "6.71\"",
   "Processor": "Helio G36",
   "RAM": "3 GB",
   "Storage": "64 GB",
   "Camera": "8 MP",
   "Battery": "5000 mAh"
  },
  "ram": 3,
  "storage": 64
 },
 {
  "id": "redmi-a3x",
  "category": "mobile",
  "name": "Redmi A3x",
  "brand": "Redmi",
  "price": 6999,
  "specs": {
   "Year": "2024",
   "Display": "6.71\"",
   "Processor": "Unisoc T603",
   "RAM": "3 GB",
   "Storage": "64 GB",
   "Camera": "8 MP",
   "Battery": "5000 mAh"
  },
  "ram": 3,
  "storage": 64
 },
 {
  "id": "redmi-note-13r",
  "category": "mobile",
  "name": "Redmi Note 13R",
  "brand": "Redmi",
  "price": 13999,
  "specs": {
   "Year": "2024",
   "Display": "6.79\"",
   "Processor": "Snapdragon 4 Gen 2",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "108 MP",
   "Battery": "5030 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "xiaomi-mi-3",
  "category": "mobile",
  "name": "Xiaomi Mi 3",
  "brand": "Xiaomi",
  "price": 14999,
  "specs": {
   "Year": "2014",
   "Display": "5\"",
   "Processor": "Snapdragon 800",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "3050 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "xiaomi-mi-4",
  "category": "mobile",
  "name": "Xiaomi Mi 4",
  "brand": "Xiaomi",
  "price": 19999,
  "specs": {
   "Year": "2014",
   "Display": "5\"",
   "Processor": "Snapdragon 801",
   "RAM": "3 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "3080 mAh"
  },
  "ram": 3,
  "storage": 16
 },
 {
  "id": "xiaomi-mi-5s",
  "category": "mobile",
  "name": "Xiaomi Mi 5s",
  "brand": "Xiaomi",
  "price": 22999,
  "specs": {
   "Year": "2016",
   "Display": "5.15\"",
   "Processor": "Snapdragon 821",
   "RAM": "3 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "3200 mAh"
  },
  "ram": 3,
  "storage": 64
 },
 {
  "id": "xiaomi-mi-max",
  "category": "mobile",
  "name": "Xiaomi Mi Max",
  "brand": "Xiaomi",
  "price": 14999,
  "specs": {
   "Year": "2016",
   "Display": "6.44\"",
   "Processor": "Snapdragon 650",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "16 MP",
   "Battery": "4850 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "xiaomi-mi-max-2",
  "category": "mobile",
  "name": "Xiaomi Mi Max 2",
  "brand": "Xiaomi",
  "price": 16999,
  "specs": {
   "Year": "2017",
   "Display": "6.44\"",
   "Processor": "Snapdragon 625",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "5300 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "xiaomi-mi-mix-2",
  "category": "mobile",
  "name": "Xiaomi Mi Mix 2",
  "brand": "Xiaomi",
  "price": 35999,
  "specs": {
   "Year": "2017",
   "Display": "5.99\"",
   "Processor": "Snapdragon 835",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "3400 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "xiaomi-mi-8-pro",
  "category": "mobile",
  "name": "Xiaomi Mi 8 Pro",
  "brand": "Xiaomi",
  "price": 34999,
  "specs": {
   "Year": "2018",
   "Display": "6.21\"",
   "Processor": "Snapdragon 845",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "3000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "xiaomi-mi-9-se",
  "category": "mobile",
  "name": "Xiaomi Mi 9 SE",
  "brand": "Xiaomi",
  "price": 24999,
  "specs": {
   "Year": "2019",
   "Display": "5.97\"",
   "Processor": "Snapdragon 712",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "48 MP",
   "Battery": "3070 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "xiaomi-k20",
  "category": "mobile",
  "name": "Xiaomi K20",
  "brand": "Xiaomi",
  "price": 21999,
  "specs": {
   "Year": "2019",
   "Display": "6.39\"",
   "Processor": "Snapdragon 730",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "48 MP",
   "Battery": "4000 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "xiaomi-k20-pro",
  "category": "mobile",
  "name": "Xiaomi K20 Pro",
  "brand": "Xiaomi",
  "price": 27999,
  "specs": {
   "Year": "2019",
   "Display": "6.39\"",
   "Processor": "Snapdragon 855",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "4000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "xiaomi-mi-10-pro",
  "category": "mobile",
  "name": "Xiaomi Mi 10 Pro",
  "brand": "Xiaomi",
  "price": 49999,
  "specs": {
   "Year": "2020",
   "Display": "6.67\"",
   "Processor": "Snapdragon 865",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "108 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "xiaomi-mi-10-ultra",
  "category": "mobile",
  "name": "Xiaomi Mi 10 Ultra",
  "brand": "Xiaomi",
  "price": 59999,
  "specs": {
   "Year": "2020",
   "Display": "6.67\"",
   "Processor": "Snapdragon 865",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "xiaomi-mi-11-pro",
  "category": "mobile",
  "name": "Xiaomi Mi 11 Pro",
  "brand": "Xiaomi",
  "price": 54999,
  "specs": {
   "Year": "2021",
   "Display": "6.81\"",
   "Processor": "Snapdragon 888",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "xiaomi-mi-11-lite",
  "category": "mobile",
  "name": "Xiaomi Mi 11 Lite",
  "brand": "Xiaomi",
  "price": 21999,
  "specs": {
   "Year": "2021",
   "Display": "6.55\"",
   "Processor": "Snapdragon 732G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "4250 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "xiaomi-11-lite-ne",
  "category": "mobile",
  "name": "Xiaomi 11 Lite NE",
  "brand": "Xiaomi",
  "price": 26999,
  "specs": {
   "Year": "2021",
   "Display": "6.55\"",
   "Processor": "Snapdragon 778G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "4250 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "xiaomi-11t-pro",
  "category": "mobile",
  "name": "Xiaomi 11T Pro",
  "brand": "Xiaomi",
  "price": 39999,
  "specs": {
   "Year": "2021",
   "Display": "6.67\"",
   "Processor": "Snapdragon 888",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "108 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "xiaomi-12x",
  "category": "mobile",
  "name": "Xiaomi 12X",
  "brand": "Xiaomi",
  "price": 39999,
  "specs": {
   "Year": "2021",
   "Display": "6.28\"",
   "Processor": "Snapdragon 870",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "xiaomi-12-lite",
  "category": "mobile",
  "name": "Xiaomi 12 Lite",
  "brand": "Xiaomi",
  "price": 29999,
  "specs": {
   "Year": "2022",
   "Display": "6.55\"",
   "Processor": "Snapdragon 778G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "108 MP",
   "Battery": "4300 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "xiaomi-12t-pro",
  "category": "mobile",
  "name": "Xiaomi 12T Pro",
  "brand": "Xiaomi",
  "price": 49999,
  "specs": {
   "Year": "2022",
   "Display": "6.67\"",
   "Processor": "Snapdragon 8+ Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "200 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "xiaomi-13-lite",
  "category": "mobile",
  "name": "Xiaomi 13 Lite",
  "brand": "Xiaomi",
  "price": 29999,
  "specs": {
   "Year": "2023",
   "Display": "6.55\"",
   "Processor": "Snapdragon 7 Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "xiaomi-13-ultra",
  "category": "mobile",
  "name": "Xiaomi 13 Ultra",
  "brand": "Xiaomi",
  "price": 99999,
  "specs": {
   "Year": "2023",
   "Display": "6.73\"",
   "Processor": "Snapdragon 8 Gen 2",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh",
   "Bluetooth": "5.3",
   "Charging": "90W wired, 50W wireless",
   "Colors": "Black, Olive Green",
   "Dimensions": "163.18 x 74.64 x 9.06 mm",
   "Loudspeaker": "Stereo speakers, Dolby Atmos",
   "Main camera": "50 MP 1-inch f/1.9-4.0 23mm OIS + 50 MP f/1.8 ultrawide + 50 MP f/1.8 75mm telephoto OIS + 50 MP f/3.0 120mm telephoto OIS",
   "NFC": "Yes",
   "OS": "Android 13, MIUI 14",
   "Positioning": "GPS, Galileo, GLONASS, BeiDou, NavIC",
   "Protection": "Gorilla Glass Victus",
   "Resolution": "3200 x 1440 pixels",
   "SIM": "Dual nano-SIM",
   "Selfie camera": "32 MP f/2.0",
   "Selfie video": "1080p at 30/60fps",
   "Sensors": "In-screen fingerprint, accelerometer, gyro, compass, proximity, IR blaster",
   "Technology": "GSM / HSPA / LTE / 5G NR",
   "USB": "USB Type-C",
   "Video": "8K at 24fps, 4K at 24/30/60fps",
   "WLAN": "Wi-Fi 7 (region dependent)",
   "Water resistance": "IP68",
   "Weight": "227 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "xiaomi-14-ultra",
  "category": "mobile",
  "name": "Xiaomi 14 Ultra",
  "brand": "Xiaomi",
  "price": 99999,
  "specs": {
   "Year": "2024",
   "Display": "6.73\"",
   "Processor": "Snapdragon 8 Gen 3",
   "RAM": "16 GB",
   "Storage": "512 GB",
   "Camera": "50 MP",
   "Battery": "5300 mAh",
   "Announced": "2024, February 22",
   "Bluetooth": "5.4",
   "Build": "Shield Glass front, eco-leather/glass back",
   "Card slot": "No",
   "Charging": "90W wired, 80W wireless",
   "Colors": "Black, White, Dragon Crystal Blue, Titanium",
   "Dimensions": "161.4 x 75.3 x 9.2 mm",
   "Loudspeaker": "Stereo speakers, Dolby Atmos",
   "Main camera": "50 MP 1-inch f/1.6-4.0 wide OIS + 50 MP f/1.8 3.2x telephoto OIS + 50 MP f/2.5 5x periscope OIS + 50 MP f/1.8 ultrawide",
   "NFC": "Yes",
   "OS": "Android 14, HyperOS",
   "Protection": "Dragon Crystal Glass",
   "Resolution": "3200 x 1440 pixels",
   "SIM": "Dual nano-SIM",
   "Selfie camera": "32 MP f/2.5",
   "Selfie video": "4K at 60fps",
   "Sensors": "Under-display fingerprint, accelerometer, gyro, compass, proximity",
   "Technology": "GSM / HSPA / LTE / 5G NR",
   "USB": "USB Type-C 3.2",
   "Video": "8K at 30fps",
   "WLAN": "Wi-Fi 7",
   "Water resistance": "IP68",
   "Weight": "224.4-229.6 g"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "xiaomi-14-civi",
  "category": "mobile",
  "name": "Xiaomi 14 Civi",
  "brand": "Xiaomi",
  "price": 42999,
  "specs": {
   "Year": "2024",
   "Display": "6.55\"",
   "Processor": "Snapdragon 8s Gen 3",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "4700 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "xiaomi-15-pro",
  "category": "mobile",
  "name": "Xiaomi 15 Pro",
  "brand": "Xiaomi",
  "price": 69999,
  "specs": {
   "Year": "2024",
   "Display": "6.73\"",
   "Processor": "Snapdragon 8 Elite",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "6100 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "vivo-y51l",
  "category": "mobile",
  "name": "Vivo Y51L",
  "brand": "Vivo",
  "price": 11980,
  "specs": {
   "Year": "2015",
   "Display": "5\"",
   "Processor": "Snapdragon 410",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "2350 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "vivo-v5",
  "category": "mobile",
  "name": "Vivo V5",
  "brand": "Vivo",
  "price": 17980,
  "specs": {
   "Year": "2016",
   "Display": "5.5\"",
   "Processor": "MediaTek MT6750",
   "RAM": "4 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 4,
  "storage": 32
 },
 {
  "id": "vivo-v7-plus",
  "category": "mobile",
  "name": "Vivo V7+",
  "brand": "Vivo",
  "price": 21990,
  "specs": {
   "Year": "2017",
   "Display": "5.99\"",
   "Processor": "Snapdragon 450",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "16 MP",
   "Battery": "3225 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "vivo-v9-pro",
  "category": "mobile",
  "name": "Vivo V9 Pro",
  "brand": "Vivo",
  "price": 17990,
  "specs": {
   "Year": "2018",
   "Display": "6.3\"",
   "Processor": "Snapdragon 626",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "3260 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "vivo-v11-pro",
  "category": "mobile",
  "name": "Vivo V11 Pro",
  "brand": "Vivo",
  "price": 25990,
  "specs": {
   "Year": "2018",
   "Display": "6.41\"",
   "Processor": "Snapdragon 660",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "3400 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "vivo-v15",
  "category": "mobile",
  "name": "Vivo V15",
  "brand": "Vivo",
  "price": 23990,
  "specs": {
   "Year": "2019",
   "Display": "6.53\"",
   "Processor": "Helio P70",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "4000 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "vivo-v17",
  "category": "mobile",
  "name": "Vivo V17",
  "brand": "Vivo",
  "price": 22990,
  "specs": {
   "Year": "2019",
   "Display": "6.38\"",
   "Processor": "Snapdragon 675",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-v19",
  "category": "mobile",
  "name": "Vivo V19",
  "brand": "Vivo",
  "price": 27990,
  "specs": {
   "Year": "2020",
   "Display": "6.44\"",
   "Processor": "Snapdragon 712",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-v20-pro",
  "category": "mobile",
  "name": "Vivo V20 Pro",
  "brand": "Vivo",
  "price": 29990,
  "specs": {
   "Year": "2020",
   "Display": "6.44\"",
   "Processor": "Snapdragon 765G",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "4000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-v21",
  "category": "mobile",
  "name": "Vivo V21",
  "brand": "Vivo",
  "price": 29990,
  "specs": {
   "Year": "2021",
   "Display": "6.44\"",
   "Processor": "Dimensity 800U",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "4000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-v21e",
  "category": "mobile",
  "name": "Vivo V21e",
  "brand": "Vivo",
  "price": 24990,
  "specs": {
   "Year": "2021",
   "Display": "6.44\"",
   "Processor": "Snapdragon 720G",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "4000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-v23-pro",
  "category": "mobile",
  "name": "Vivo V23 Pro",
  "brand": "Vivo",
  "price": 38990,
  "specs": {
   "Year": "2022",
   "Display": "6.56\"",
   "Processor": "Dimensity 1200",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "108 MP",
   "Battery": "4300 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-v23e",
  "category": "mobile",
  "name": "Vivo V23e",
  "brand": "Vivo",
  "price": 25990,
  "specs": {
   "Year": "2021",
   "Display": "6.44\"",
   "Processor": "Helio G96",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "4050 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-v25",
  "category": "mobile",
  "name": "Vivo V25",
  "brand": "Vivo",
  "price": 27999,
  "specs": {
   "Year": "2022",
   "Display": "6.44\"",
   "Processor": "Dimensity 900",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-v25-pro",
  "category": "mobile",
  "name": "Vivo V25 Pro",
  "brand": "Vivo",
  "price": 35999,
  "specs": {
   "Year": "2022",
   "Display": "6.56\"",
   "Processor": "Dimensity 1300",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "4830 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-v27-pro",
  "category": "mobile",
  "name": "Vivo V27 Pro",
  "brand": "Vivo",
  "price": 37999,
  "specs": {
   "Year": "2023",
   "Display": "6.78\"",
   "Processor": "Dimensity 8200",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "4600 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-v27e",
  "category": "mobile",
  "name": "Vivo V27e",
  "brand": "Vivo",
  "price": 25999,
  "specs": {
   "Year": "2023",
   "Display": "6.62\"",
   "Processor": "Helio G99",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "4600 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-v29-pro",
  "category": "mobile",
  "name": "Vivo V29 Pro",
  "brand": "Vivo",
  "price": 39999,
  "specs": {
   "Year": "2023",
   "Display": "6.78\"",
   "Processor": "Dimensity 8200",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "4600 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "vivo-v29e",
  "category": "mobile",
  "name": "Vivo V29e",
  "brand": "Vivo",
  "price": 26999,
  "specs": {
   "Year": "2023",
   "Display": "6.67\"",
   "Processor": "Snapdragon 695",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "4800 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-v30e",
  "category": "mobile",
  "name": "Vivo V30e",
  "brand": "Vivo",
  "price": 27999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\"",
   "Processor": "Snapdragon 6 Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-v40e",
  "category": "mobile",
  "name": "Vivo V40e",
  "brand": "Vivo",
  "price": 28999,
  "specs": {
   "Year": "2024",
   "Display": "6.77\"",
   "Processor": "Dimensity 7300",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-y11",
  "category": "mobile",
  "name": "Vivo Y11",
  "brand": "Vivo",
  "price": 8990,
  "specs": {
   "Year": "2019",
   "Display": "6.35\"",
   "Processor": "Snapdragon 439",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "vivo-y12",
  "category": "mobile",
  "name": "Vivo Y12",
  "brand": "Vivo",
  "price": 12490,
  "specs": {
   "Year": "2019",
   "Display": "6.35\"",
   "Processor": "Helio P22",
   "RAM": "3 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 3,
  "storage": 64
 },
 {
  "id": "vivo-y15",
  "category": "mobile",
  "name": "Vivo Y15",
  "brand": "Vivo",
  "price": 13990,
  "specs": {
   "Year": "2019",
   "Display": "6.35\"",
   "Processor": "Helio P22",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "vivo-y17",
  "category": "mobile",
  "name": "Vivo Y17",
  "brand": "Vivo",
  "price": 15990,
  "specs": {
   "Year": "2019",
   "Display": "6.35\"",
   "Processor": "Helio P35",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "vivo-y19",
  "category": "mobile",
  "name": "Vivo Y19",
  "brand": "Vivo",
  "price": 13990,
  "specs": {
   "Year": "2019",
   "Display": "6.53\"",
   "Processor": "Helio P65",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "16 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "vivo-y20",
  "category": "mobile",
  "name": "Vivo Y20",
  "brand": "Vivo",
  "price": 12990,
  "specs": {
   "Year": "2020",
   "Display": "6.51\"",
   "Processor": "Snapdragon 460",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "vivo-y20i",
  "category": "mobile",
  "name": "Vivo Y20i",
  "brand": "Vivo",
  "price": 11490,
  "specs": {
   "Year": "2020",
   "Display": "6.51\"",
   "Processor": "Snapdragon 460",
   "RAM": "3 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 3,
  "storage": 64
 },
 {
  "id": "vivo-y30",
  "category": "mobile",
  "name": "Vivo Y30",
  "brand": "Vivo",
  "price": 14990,
  "specs": {
   "Year": "2020",
   "Display": "6.47\"",
   "Processor": "Helio P35",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "vivo-y31",
  "category": "mobile",
  "name": "Vivo Y31",
  "brand": "Vivo",
  "price": 16490,
  "specs": {
   "Year": "2021",
   "Display": "6.58\"",
   "Processor": "Snapdragon 662",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "vivo-y51",
  "category": "mobile",
  "name": "Vivo Y51",
  "brand": "Vivo",
  "price": 17990,
  "specs": {
   "Year": "2020",
   "Display": "6.58\"",
   "Processor": "Snapdragon 665",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-y51a",
  "category": "mobile",
  "name": "Vivo Y51A",
  "brand": "Vivo",
  "price": 17990,
  "specs": {
   "Year": "2021",
   "Display": "6.58\"",
   "Processor": "Snapdragon 662",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-y53s",
  "category": "mobile",
  "name": "Vivo Y53s",
  "brand": "Vivo",
  "price": 19490,
  "specs": {
   "Year": "2021",
   "Display": "6.58\"",
   "Processor": "Helio G80",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-y73",
  "category": "mobile",
  "name": "Vivo Y73",
  "brand": "Vivo",
  "price": 20990,
  "specs": {
   "Year": "2021",
   "Display": "6.44\"",
   "Processor": "Helio G95",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "4000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-y75-4g",
  "category": "mobile",
  "name": "Vivo Y75 4G",
  "brand": "Vivo",
  "price": 20990,
  "specs": {
   "Year": "2022",
   "Display": "6.44\"",
   "Processor": "Helio G96",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "4050 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-y35",
  "category": "mobile",
  "name": "Vivo Y35",
  "brand": "Vivo",
  "price": 18499,
  "specs": {
   "Year": "2022",
   "Display": "6.58\"",
   "Processor": "Snapdragon 680",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-y56",
  "category": "mobile",
  "name": "Vivo Y56",
  "brand": "Vivo",
  "price": 19999,
  "specs": {
   "Year": "2023",
   "Display": "6.58\"",
   "Processor": "Dimensity 700",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-y100",
  "category": "mobile",
  "name": "Vivo Y100",
  "brand": "Vivo",
  "price": 24999,
  "specs": {
   "Year": "2023",
   "Display": "6.38\"",
   "Processor": "Dimensity 900",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-y200e",
  "category": "mobile",
  "name": "Vivo Y200e",
  "brand": "Vivo",
  "price": 19999,
  "specs": {
   "Year": "2024",
   "Display": "6.67\"",
   "Processor": "Snapdragon 4 Gen 2",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-y300",
  "category": "mobile",
  "name": "Vivo Y300",
  "brand": "Vivo",
  "price": 21999,
  "specs": {
   "Year": "2024",
   "Display": "6.67\"",
   "Processor": "Snapdragon 4 Gen 2",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-y28-5g",
  "category": "mobile",
  "name": "Vivo Y28 5G",
  "brand": "Vivo",
  "price": 13999,
  "specs": {
   "Year": "2024",
   "Display": "6.56\"",
   "Processor": "Dimensity 6300",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "vivo-t1-44w",
  "category": "mobile",
  "name": "Vivo T1 44W",
  "brand": "Vivo",
  "price": 15990,
  "specs": {
   "Year": "2022",
   "Display": "6.44\"",
   "Processor": "Snapdragon 680",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "vivo-t1x",
  "category": "mobile",
  "name": "Vivo T1x",
  "brand": "Vivo",
  "price": 11999,
  "specs": {
   "Year": "2022",
   "Display": "6.58\"",
   "Processor": "Snapdragon 680",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "vivo-t1-pro",
  "category": "mobile",
  "name": "Vivo T1 Pro",
  "brand": "Vivo",
  "price": 23999,
  "specs": {
   "Year": "2022",
   "Display": "6.44\"",
   "Processor": "Snapdragon 778G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "4700 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "vivo-t2x",
  "category": "mobile",
  "name": "Vivo T2x",
  "brand": "Vivo",
  "price": 12999,
  "specs": {
   "Year": "2023",
   "Display": "6.58\"",
   "Processor": "Dimensity 6020",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "vivo-t3-lite",
  "category": "mobile",
  "name": "Vivo T3 Lite",
  "brand": "Vivo",
  "price": 10499,
  "specs": {
   "Year": "2024",
   "Display": "6.56\"",
   "Processor": "Dimensity 6300",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "vivo-t3-ultra",
  "category": "mobile",
  "name": "Vivo T3 Ultra",
  "brand": "Vivo",
  "price": 31999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\"",
   "Processor": "Dimensity 9200+",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-x50",
  "category": "mobile",
  "name": "Vivo X50",
  "brand": "Vivo",
  "price": 34990,
  "specs": {
   "Year": "2020",
   "Display": "6.56\"",
   "Processor": "Snapdragon 765G",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "4200 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-x50-pro",
  "category": "mobile",
  "name": "Vivo X50 Pro",
  "brand": "Vivo",
  "price": 49990,
  "specs": {
   "Year": "2020",
   "Display": "6.56\"",
   "Processor": "Snapdragon 765G",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "48 MP",
   "Battery": "4315 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "vivo-x60-pro",
  "category": "mobile",
  "name": "Vivo X60 Pro",
  "brand": "Vivo",
  "price": 49990,
  "specs": {
   "Year": "2021",
   "Display": "6.56\"",
   "Processor": "Snapdragon 870",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "48 MP",
   "Battery": "4200 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "vivo-x70",
  "category": "mobile",
  "name": "Vivo X70",
  "brand": "Vivo",
  "price": 37990,
  "specs": {
   "Year": "2021",
   "Display": "6.56\"",
   "Processor": "Dimensity 1200",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "40 MP",
   "Battery": "4400 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-x80-pro",
  "category": "mobile",
  "name": "Vivo X80 Pro",
  "brand": "Vivo",
  "price": 79999,
  "specs": {
   "Year": "2022",
   "Display": "6.78\"",
   "Processor": "Snapdragon 8 Gen 1",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "4700 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "vivo-x90-pro",
  "category": "mobile",
  "name": "Vivo X90 Pro",
  "brand": "Vivo",
  "price": 84999,
  "specs": {
   "Year": "2023",
   "Display": "6.78\"",
   "Processor": "Dimensity 9200",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "4870 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "vivo-x100-pro",
  "category": "mobile",
  "name": "Vivo X100 Pro",
  "brand": "Vivo",
  "price": 89999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\"",
   "Processor": "Dimensity 9300",
   "RAM": "16 GB",
   "Storage": "512 GB",
   "Camera": "50 MP",
   "Battery": "5400 mAh",
   "Bluetooth": "5.4",
   "Build": "Glass or vegan leather back",
   "Card slot": "No",
   "Charging": "100W wired, 50W wireless",
   "Colors": "Asteroid Black, Startrail Blue, Sunset Orange",
   "Dimensions": "164.05 x 75.28 x 8.91 mm",
   "Main camera": "50 MP f/1.75 main + 50 MP f/2.0 ultrawide + 50 MP f/2.5 telephoto",
   "NFC": "Yes",
   "OS": "Android 14, Funtouch OS 14",
   "Positioning": "GPS, BeiDou, GLONASS, Galileo, QZSS, NavIC",
   "Resolution": "2800 x 1260 pixels",
   "SIM": "Dual nano-SIM / nano-SIM + eSIM",
   "Selfie camera": "32 MP f/2.0",
   "Sensors": "Fingerprint, accelerometer, gyro, compass, proximity, IR blaster",
   "Technology": "GSM / HSPA / LTE / 5G",
   "USB": "USB Type-C 3.2",
   "WLAN": "Wi-Fi 7",
   "Water resistance": "IP68",
   "Weight": "221/225 g"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "vivo-x200-pro-mini",
  "category": "mobile",
  "name": "Vivo X200 Pro Mini",
  "brand": "Vivo",
  "price": 69999,
  "specs": {
   "Year": "2024",
   "Display": "6.31\"",
   "Processor": "Dimensity 9400",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "5700 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "oppo-f1",
  "category": "mobile",
  "name": "Oppo F1",
  "brand": "Oppo",
  "price": 15990,
  "specs": {
   "Year": "2016",
   "Display": "5\"",
   "Processor": "Snapdragon 616",
   "RAM": "3 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "2500 mAh"
  },
  "ram": 3,
  "storage": 16
 },
 {
  "id": "oppo-f3",
  "category": "mobile",
  "name": "Oppo F3",
  "brand": "Oppo",
  "price": 19990,
  "specs": {
   "Year": "2017",
   "Display": "5.5\"",
   "Processor": "MediaTek MT6750T",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "3200 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "oppo-f3-plus",
  "category": "mobile",
  "name": "Oppo F3 Plus",
  "brand": "Oppo",
  "price": 30990,
  "specs": {
   "Year": "2017",
   "Display": "6\"",
   "Processor": "Snapdragon 653",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "16 MP",
   "Battery": "4000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "oppo-f5",
  "category": "mobile",
  "name": "Oppo F5",
  "brand": "Oppo",
  "price": 19990,
  "specs": {
   "Year": "2017",
   "Display": "6\"",
   "Processor": "Helio P23",
   "RAM": "4 GB",
   "Storage": "32 GB",
   "Camera": "16 MP",
   "Battery": "3200 mAh"
  },
  "ram": 4,
  "storage": 32
 },
 {
  "id": "oppo-a37f",
  "category": "mobile",
  "name": "Oppo A37f",
  "brand": "Oppo",
  "price": 11990,
  "specs": {
   "Year": "2016",
   "Display": "5\"",
   "Processor": "Snapdragon 410",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "2630 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "oppo-a71",
  "category": "mobile",
  "name": "Oppo A71",
  "brand": "Oppo",
  "price": 12990,
  "specs": {
   "Year": "2017",
   "Display": "5.2\"",
   "Processor": "Helio P23",
   "RAM": "3 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 3,
  "storage": 16
 },
 {
  "id": "oppo-f7-youth",
  "category": "mobile",
  "name": "Oppo F7 Youth",
  "brand": "Oppo",
  "price": 18990,
  "specs": {
   "Year": "2018",
   "Display": "6\"",
   "Processor": "Helio P60",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "3410 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "oppo-a3s",
  "category": "mobile",
  "name": "Oppo A3s",
  "brand": "Oppo",
  "price": 10990,
  "specs": {
   "Year": "2018",
   "Display": "6.2\"",
   "Processor": "Snapdragon 450",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "4230 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "oppo-a7",
  "category": "mobile",
  "name": "Oppo A7",
  "brand": "Oppo",
  "price": 16490,
  "specs": {
   "Year": "2018",
   "Display": "6.2\"",
   "Processor": "Snapdragon 450",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "4230 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "oppo-f9",
  "category": "mobile",
  "name": "Oppo F9",
  "brand": "Oppo",
  "price": 21990,
  "specs": {
   "Year": "2018",
   "Display": "6.3\"",
   "Processor": "Helio P60",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "16 MP",
   "Battery": "3500 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "oppo-k1",
  "category": "mobile",
  "name": "Oppo K1",
  "brand": "Oppo",
  "price": 16990,
  "specs": {
   "Year": "2019",
   "Display": "6.4\"",
   "Processor": "Snapdragon 660",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "16 MP",
   "Battery": "3600 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "oppo-a5s",
  "category": "mobile",
  "name": "Oppo A5s",
  "brand": "Oppo",
  "price": 9990,
  "specs": {
   "Year": "2019",
   "Display": "6.2\"",
   "Processor": "Helio P35",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "4230 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "oppo-a9",
  "category": "mobile",
  "name": "Oppo A9",
  "brand": "Oppo",
  "price": 15490,
  "specs": {
   "Year": "2019",
   "Display": "6.53\"",
   "Processor": "Helio P70",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "16 MP",
   "Battery": "4020 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "oppo-f11",
  "category": "mobile",
  "name": "Oppo F11",
  "brand": "Oppo",
  "price": 19990,
  "specs": {
   "Year": "2019",
   "Display": "6.53\"",
   "Processor": "Helio P70",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "4020 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "oppo-a31",
  "category": "mobile",
  "name": "Oppo A31",
  "brand": "Oppo",
  "price": 11990,
  "specs": {
   "Year": "2020",
   "Display": "6.5\"",
   "Processor": "Helio P35",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "4230 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "oppo-a52",
  "category": "mobile",
  "name": "Oppo A52",
  "brand": "Oppo",
  "price": 16990,
  "specs": {
   "Year": "2020",
   "Display": "6.5\"",
   "Processor": "Snapdragon 665",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "oppo-a53",
  "category": "mobile",
  "name": "Oppo A53",
  "brand": "Oppo",
  "price": 12990,
  "specs": {
   "Year": "2020",
   "Display": "6.5\"",
   "Processor": "Snapdragon 460",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "oppo-a54",
  "category": "mobile",
  "name": "Oppo A54",
  "brand": "Oppo",
  "price": 13490,
  "specs": {
   "Year": "2021",
   "Display": "6.51\"",
   "Processor": "Helio P35",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "oppo-a55",
  "category": "mobile",
  "name": "Oppo A55",
  "brand": "Oppo",
  "price": 15490,
  "specs": {
   "Year": "2021",
   "Display": "6.51\"",
   "Processor": "Helio G35",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "oppo-a74",
  "category": "mobile",
  "name": "Oppo A74",
  "brand": "Oppo",
  "price": 17490,
  "specs": {
   "Year": "2021",
   "Display": "6.43\"",
   "Processor": "Snapdragon 662",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "oppo-a74-5g",
  "category": "mobile",
  "name": "Oppo A74 5G",
  "brand": "Oppo",
  "price": 17990,
  "specs": {
   "Year": "2021",
   "Display": "6.5\"",
   "Processor": "Snapdragon 480",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "oppo-a76",
  "category": "mobile",
  "name": "Oppo A76",
  "brand": "Oppo",
  "price": 17499,
  "specs": {
   "Year": "2022",
   "Display": "6.56\"",
   "Processor": "Snapdragon 680",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "oppo-a77",
  "category": "mobile",
  "name": "Oppo A77",
  "brand": "Oppo",
  "price": 15499,
  "specs": {
   "Year": "2022",
   "Display": "6.56\"",
   "Processor": "Helio G35",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "oppo-a77s",
  "category": "mobile",
  "name": "Oppo A77s",
  "brand": "Oppo",
  "price": 17999,
  "specs": {
   "Year": "2022",
   "Display": "6.56\"",
   "Processor": "Snapdragon 680",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oppo-a96",
  "category": "mobile",
  "name": "Oppo A96",
  "brand": "Oppo",
  "price": 19999,
  "specs": {
   "Year": "2022",
   "Display": "6.59\"",
   "Processor": "Snapdragon 680",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oppo-a98",
  "category": "mobile",
  "name": "Oppo A98",
  "brand": "Oppo",
  "price": 23999,
  "specs": {
   "Year": "2023",
   "Display": "6.72\"",
   "Processor": "Snapdragon 695",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "64 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "oppo-a38",
  "category": "mobile",
  "name": "Oppo A38",
  "brand": "Oppo",
  "price": 12999,
  "specs": {
   "Year": "2023",
   "Display": "6.56\"",
   "Processor": "Helio G85",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "oppo-a59",
  "category": "mobile",
  "name": "Oppo A59",
  "brand": "Oppo",
  "price": 14999,
  "specs": {
   "Year": "2023",
   "Display": "6.56\"",
   "Processor": "Dimensity 6020",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "oppo-a18",
  "category": "mobile",
  "name": "Oppo A18",
  "brand": "Oppo",
  "price": 9999,
  "specs": {
   "Year": "2023",
   "Display": "6.56\"",
   "Processor": "Helio G85",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "8 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "oppo-f15",
  "category": "mobile",
  "name": "Oppo F15",
  "brand": "Oppo",
  "price": 19990,
  "specs": {
   "Year": "2020",
   "Display": "6.4\"",
   "Processor": "Helio P70",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "4025 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oppo-f17",
  "category": "mobile",
  "name": "Oppo F17",
  "brand": "Oppo",
  "price": 17990,
  "specs": {
   "Year": "2020",
   "Display": "6.44\"",
   "Processor": "Snapdragon 662",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "16 MP",
   "Battery": "4015 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "oppo-f17-pro",
  "category": "mobile",
  "name": "Oppo F17 Pro",
  "brand": "Oppo",
  "price": 22990,
  "specs": {
   "Year": "2020",
   "Display": "6.43\"",
   "Processor": "Helio P95",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "4015 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oppo-f19",
  "category": "mobile",
  "name": "Oppo F19",
  "brand": "Oppo",
  "price": 18990,
  "specs": {
   "Year": "2021",
   "Display": "6.43\"",
   "Processor": "Snapdragon 662",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "oppo-f19-pro",
  "category": "mobile",
  "name": "Oppo F19 Pro",
  "brand": "Oppo",
  "price": 21490,
  "specs": {
   "Year": "2021",
   "Display": "6.43\"",
   "Processor": "Helio P95",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "4310 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oppo-f21-pro",
  "category": "mobile",
  "name": "Oppo F21 Pro",
  "brand": "Oppo",
  "price": 22999,
  "specs": {
   "Year": "2022",
   "Display": "6.43\"",
   "Processor": "Snapdragon 680",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oppo-f23",
  "category": "mobile",
  "name": "Oppo F23",
  "brand": "Oppo",
  "price": 24999,
  "specs": {
   "Year": "2023",
   "Display": "6.72\"",
   "Processor": "Snapdragon 695",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "64 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "oppo-f25-pro",
  "category": "mobile",
  "name": "Oppo F25 Pro",
  "brand": "Oppo",
  "price": 23999,
  "specs": {
   "Year": "2024",
   "Display": "6.7\"",
   "Processor": "Dimensity 7050",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oppo-f27-pro-plus",
  "category": "mobile",
  "name": "Oppo F27 Pro+",
  "brand": "Oppo",
  "price": 27999,
  "specs": {
   "Year": "2024",
   "Display": "6.7\"",
   "Processor": "Dimensity 7050",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oppo-reno2-z",
  "category": "mobile",
  "name": "Oppo Reno2 Z",
  "brand": "Oppo",
  "price": 29990,
  "specs": {
   "Year": "2019",
   "Display": "6.53\"",
   "Processor": "Helio P90",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "48 MP",
   "Battery": "4000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "oppo-reno2-f",
  "category": "mobile",
  "name": "Oppo Reno2 F",
  "brand": "Oppo",
  "price": 25990,
  "specs": {
   "Year": "2019",
   "Display": "6.53\"",
   "Processor": "Helio P70",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "4000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oppo-reno4",
  "category": "mobile",
  "name": "Oppo Reno4",
  "brand": "Oppo",
  "price": 32990,
  "specs": {
   "Year": "2020",
   "Display": "6.4\"",
   "Processor": "Snapdragon 720G",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "4015 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oppo-reno5",
  "category": "mobile",
  "name": "Oppo Reno5",
  "brand": "Oppo",
  "price": 32990,
  "specs": {
   "Year": "2021",
   "Display": "6.43\"",
   "Processor": "Snapdragon 720G",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "4310 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oppo-reno7-pro",
  "category": "mobile",
  "name": "Oppo Reno7 Pro",
  "brand": "Oppo",
  "price": 39999,
  "specs": {
   "Year": "2022",
   "Display": "6.55\"",
   "Processor": "Dimensity 1200 Max",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "4500 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "oppo-reno8-t",
  "category": "mobile",
  "name": "Oppo Reno8 T",
  "brand": "Oppo",
  "price": 29999,
  "specs": {
   "Year": "2023",
   "Display": "6.7\"",
   "Processor": "Snapdragon 695",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "108 MP",
   "Battery": "4800 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oppo-reno10-pro-plus",
  "category": "mobile",
  "name": "Oppo Reno10 Pro+",
  "brand": "Oppo",
  "price": 54999,
  "specs": {
   "Year": "2023",
   "Display": "6.74\"",
   "Processor": "Snapdragon 8+ Gen 1",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "4700 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "oppo-reno11-pro",
  "category": "mobile",
  "name": "Oppo Reno11 Pro",
  "brand": "Oppo",
  "price": 39999,
  "specs": {
   "Year": "2024",
   "Display": "6.7\"",
   "Processor": "Dimensity 8200",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "4600 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "oppo-reno13-pro",
  "category": "mobile",
  "name": "Oppo Reno13 Pro",
  "brand": "Oppo",
  "price": 49999,
  "specs": {
   "Year": "2025",
   "Display": "6.83\"",
   "Processor": "Dimensity 8350",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "5800 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "oppo-find-x",
  "category": "mobile",
  "name": "Oppo Find X",
  "brand": "Oppo",
  "price": 59990,
  "specs": {
   "Year": "2018",
   "Display": "6.42\"",
   "Processor": "Snapdragon 845",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "16 MP",
   "Battery": "3730 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oppo-find-x2-pro",
  "category": "mobile",
  "name": "Oppo Find X2 Pro",
  "brand": "Oppo",
  "price": 64990,
  "specs": {
   "Year": "2020",
   "Display": "6.7\"",
   "Processor": "Snapdragon 865",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "48 MP",
   "Battery": "4260 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "oppo-find-x3-pro",
  "category": "mobile",
  "name": "Oppo Find X3 Pro",
  "brand": "Oppo",
  "price": 74990,
  "specs": {
   "Year": "2021",
   "Display": "6.7\"",
   "Processor": "Snapdragon 888",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "4500 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "oppo-find-x5-pro",
  "category": "mobile",
  "name": "Oppo Find X5 Pro",
  "brand": "Oppo",
  "price": 84990,
  "specs": {
   "Year": "2022",
   "Display": "6.7\"",
   "Processor": "Snapdragon 8 Gen 1",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "oppo-find-x6-pro",
  "category": "mobile",
  "name": "Oppo Find X6 Pro",
  "brand": "Oppo",
  "price": 89990,
  "specs": {
   "Year": "2023",
   "Display": "6.82\"",
   "Processor": "Snapdragon 8 Gen 2",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "oppo-find-x7-ultra",
  "category": "mobile",
  "name": "Oppo Find X7 Ultra",
  "brand": "Oppo",
  "price": 99990,
  "specs": {
   "Year": "2024",
   "Display": "6.82\"",
   "Processor": "Snapdragon 8 Gen 3",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh",
   "Announced": "2024, January 8",
   "Bluetooth": "5.4",
   "Build": "Aluminium frame, glass/leather back",
   "Card slot": "No",
   "Charging": "SuperVOOC fast charging",
   "Colors": "Ocean Blue, Sepia Brown, Tailored Black",
   "Dimensions": "164.3 x 76.2 x 9.5 mm",
   "Loudspeaker": "Stereo speakers, Dolby Atmos",
   "Main camera": "50 MP 1-inch f/1.8 23mm + 50 MP f/2.0 ultrawide + 50 MP f/2.6 65mm periscope + 50 MP f/4.3 135mm periscope",
   "OS": "Android 14, ColorOS 14",
   "Resolution": "3168 x 1440 pixels",
   "SIM": "Nano-SIM",
   "Selfie camera": "32 MP f/2.4",
   "Selfie video": "4K at 60fps",
   "Sensors": "Optical fingerprint, accelerometer, gyro, compass, proximity",
   "Technology": "GSM / HSPA / LTE / 5G",
   "Video": "4K at 30/60fps",
   "WLAN": "Wi-Fi 7",
   "Water resistance": "IP68",
   "Weight": "218/221 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "oppo-find-x8-pro",
  "category": "mobile",
  "name": "Oppo Find X8 Pro",
  "brand": "Oppo",
  "price": 99999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\"",
   "Processor": "Dimensity 9400",
   "RAM": "16 GB",
   "Storage": "512 GB",
   "Camera": "50 MP",
   "Battery": "5910 mAh",
   "Announced": "2024, October 30",
   "Bluetooth": "5.4",
   "Build": "Glass and aluminium",
   "Card slot": "No",
   "Charging": "80W wired, 50W wireless",
   "Colors": "Pearl White, Space Black",
   "Dimensions": "162.3 x 76.7 x 8.2 mm",
   "Loudspeaker": "Stereo speakers, Dolby Atmos",
   "Main camera": "50 MP f/1.6 23mm OIS + 50 MP f/2.0 ultrawide + 50 MP f/2.6 73mm 3x periscope OIS + 50 MP f/4.3 135mm 6x periscope OIS",
   "NFC": "Yes",
   "OS": "Android 15, ColorOS 15",
   "Positioning": "GPS, BDS, GLONASS, Galileo, QZSS",
   "Protection": "Gorilla Glass 7i",
   "Resolution": "2780 x 1264 pixels",
   "SIM": "Nano-SIM + eSIM / dual nano-SIM",
   "Selfie camera": "32 MP f/2.4",
   "Selfie video": "4K at 30/60fps",
   "Sensors": "Optical fingerprint, accelerometer, gyro, compass, proximity",
   "Technology": "GSM / HSPA / LTE / 5G",
   "Video": "4K at 30/60fps",
   "WLAN": "Wi-Fi 7",
   "Water resistance": "IP68/IP69",
   "Weight": "215 g"
  },
  "ram": 16,
  "storage": 512
 },
 {
  "id": "realme-c1",
  "category": "mobile",
  "name": "Realme C1",
  "brand": "Realme",
  "price": 6999,
  "specs": {
   "Year": "2018",
   "Display": "6.2\"",
   "Processor": "Snapdragon 450",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "4230 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "realme-u1",
  "category": "mobile",
  "name": "Realme U1",
  "brand": "Realme",
  "price": 11999,
  "specs": {
   "Year": "2018",
   "Display": "6.3\"",
   "Processor": "Helio P70",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "3500 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "realme-3i",
  "category": "mobile",
  "name": "Realme 3i",
  "brand": "Realme",
  "price": 7999,
  "specs": {
   "Year": "2019",
   "Display": "6.22\"",
   "Processor": "Helio P60",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "4230 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "realme-5i",
  "category": "mobile",
  "name": "Realme 5i",
  "brand": "Realme",
  "price": 8999,
  "specs": {
   "Year": "2020",
   "Display": "6.52\"",
   "Processor": "Snapdragon 665",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "realme-5s",
  "category": "mobile",
  "name": "Realme 5s",
  "brand": "Realme",
  "price": 9999,
  "specs": {
   "Year": "2019",
   "Display": "6.5\"",
   "Processor": "Snapdragon 665",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "realme-6i",
  "category": "mobile",
  "name": "Realme 6i",
  "brand": "Realme",
  "price": 12999,
  "specs": {
   "Year": "2020",
   "Display": "6.5\"",
   "Processor": "Helio G80",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "realme-7i",
  "category": "mobile",
  "name": "Realme 7i",
  "brand": "Realme",
  "price": 11999,
  "specs": {
   "Year": "2020",
   "Display": "6.5\"",
   "Processor": "Snapdragon 662",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "64 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "realme-8i",
  "category": "mobile",
  "name": "Realme 8i",
  "brand": "Realme",
  "price": 13999,
  "specs": {
   "Year": "2021",
   "Display": "6.6\"",
   "Processor": "Helio G96",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "realme-9i",
  "category": "mobile",
  "name": "Realme 9i",
  "brand": "Realme",
  "price": 13999,
  "specs": {
   "Year": "2022",
   "Display": "6.6\"",
   "Processor": "Snapdragon 680",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "realme-9-pro",
  "category": "mobile",
  "name": "Realme 9 Pro",
  "brand": "Realme",
  "price": 17999,
  "specs": {
   "Year": "2022",
   "Display": "6.6\"",
   "Processor": "Snapdragon 695",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "realme-9-5g",
  "category": "mobile",
  "name": "Realme 9 5G",
  "brand": "Realme",
  "price": 15999,
  "specs": {
   "Year": "2022",
   "Display": "6.5\"",
   "Processor": "Dimensity 810",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "realme-10-pro",
  "category": "mobile",
  "name": "Realme 10 Pro",
  "brand": "Realme",
  "price": 18999,
  "specs": {
   "Year": "2022",
   "Display": "6.72\"",
   "Processor": "Snapdragon 695",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "108 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "realme-11x",
  "category": "mobile",
  "name": "Realme 11x",
  "brand": "Realme",
  "price": 14999,
  "specs": {
   "Year": "2023",
   "Display": "6.72\"",
   "Processor": "Dimensity 6100+",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "realme-12x",
  "category": "mobile",
  "name": "Realme 12x",
  "brand": "Realme",
  "price": 14999,
  "specs": {
   "Year": "2024",
   "Display": "6.72\"",
   "Processor": "Dimensity 6100+",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "realme-13-plus",
  "category": "mobile",
  "name": "Realme 13+",
  "brand": "Realme",
  "price": 22999,
  "specs": {
   "Year": "2024",
   "Display": "6.67\"",
   "Processor": "Dimensity 7300",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "realme-14",
  "category": "mobile",
  "name": "Realme 14",
  "brand": "Realme",
  "price": 17999,
  "specs": {
   "Year": "2025",
   "Display": "6.67\"",
   "Processor": "Snapdragon 6 Gen 4",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "6000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "realme-14x",
  "category": "mobile",
  "name": "Realme 14x",
  "brand": "Realme",
  "price": 14999,
  "specs": {
   "Year": "2024",
   "Display": "6.67\"",
   "Processor": "Dimensity 6300",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "6000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "realme-c11",
  "category": "mobile",
  "name": "Realme C11",
  "brand": "Realme",
  "price": 7499,
  "specs": {
   "Year": "2020",
   "Display": "6.5\"",
   "Processor": "Helio G35",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "realme-c12",
  "category": "mobile",
  "name": "Realme C12",
  "brand": "Realme",
  "price": 8999,
  "specs": {
   "Year": "2020",
   "Display": "6.5\"",
   "Processor": "Helio G35",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "6000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "realme-c15",
  "category": "mobile",
  "name": "Realme C15",
  "brand": "Realme",
  "price": 9999,
  "specs": {
   "Year": "2020",
   "Display": "6.5\"",
   "Processor": "Helio G35",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "6000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "realme-c20",
  "category": "mobile",
  "name": "Realme C20",
  "brand": "Realme",
  "price": 6999,
  "specs": {
   "Year": "2021",
   "Display": "6.5\"",
   "Processor": "Helio G35",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "8 MP",
   "Battery": "5000 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "realme-c21",
  "category": "mobile",
  "name": "Realme C21",
  "brand": "Realme",
  "price": 8499,
  "specs": {
   "Year": "2021",
   "Display": "6.5\"",
   "Processor": "Helio G35",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "realme-c25",
  "category": "mobile",
  "name": "Realme C25",
  "brand": "Realme",
  "price": 9999,
  "specs": {
   "Year": "2021",
   "Display": "6.5\"",
   "Processor": "Helio G70",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "6000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "realme-c25s",
  "category": "mobile",
  "name": "Realme C25s",
  "brand": "Realme",
  "price": 9999,
  "specs": {
   "Year": "2021",
   "Display": "6.5\"",
   "Processor": "Helio G85",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "6000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "realme-c30",
  "category": "mobile",
  "name": "Realme C30",
  "brand": "Realme",
  "price": 7499,
  "specs": {
   "Year": "2022",
   "Display": "6.5\"",
   "Processor": "Unisoc T612",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "8 MP",
   "Battery": "5000 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "realme-c31",
  "category": "mobile",
  "name": "Realme C31",
  "brand": "Realme",
  "price": 8999,
  "specs": {
   "Year": "2022",
   "Display": "6.5\"",
   "Processor": "Unisoc T612",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "realme-c33",
  "category": "mobile",
  "name": "Realme C33",
  "brand": "Realme",
  "price": 8999,
  "specs": {
   "Year": "2022",
   "Display": "6.5\"",
   "Processor": "Unisoc T612",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "realme-c35",
  "category": "mobile",
  "name": "Realme C35",
  "brand": "Realme",
  "price": 11999,
  "specs": {
   "Year": "2022",
   "Display": "6.6\"",
   "Processor": "Unisoc T616",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "realme-c51",
  "category": "mobile",
  "name": "Realme C51",
  "brand": "Realme",
  "price": 8999,
  "specs": {
   "Year": "2023",
   "Display": "6.74\"",
   "Processor": "Unisoc T612",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "realme-c53",
  "category": "mobile",
  "name": "Realme C53",
  "brand": "Realme",
  "price": 10999,
  "specs": {
   "Year": "2023",
   "Display": "6.74\"",
   "Processor": "Unisoc T612",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "108 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "realme-c55",
  "category": "mobile",
  "name": "Realme C55",
  "brand": "Realme",
  "price": 11999,
  "specs": {
   "Year": "2023",
   "Display": "6.72\"",
   "Processor": "Helio G88",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "realme-c63",
  "category": "mobile",
  "name": "Realme C63",
  "brand": "Realme",
  "price": 8999,
  "specs": {
   "Year": "2024",
   "Display": "6.74\"",
   "Processor": "Unisoc T612",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "realme-c65",
  "category": "mobile",
  "name": "Realme C65",
  "brand": "Realme",
  "price": 12499,
  "specs": {
   "Year": "2024",
   "Display": "6.67\"",
   "Processor": "Dimensity 6300",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "realme-c67",
  "category": "mobile",
  "name": "Realme C67",
  "brand": "Realme",
  "price": 11999,
  "specs": {
   "Year": "2024",
   "Display": "6.72\"",
   "Processor": "Snapdragon 685",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "108 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "realme-narzo-10",
  "category": "mobile",
  "name": "Realme Narzo 10",
  "brand": "Realme",
  "price": 11999,
  "specs": {
   "Year": "2020",
   "Display": "6.5\"",
   "Processor": "Helio G80",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "realme-narzo-10a",
  "category": "mobile",
  "name": "Realme Narzo 10A",
  "brand": "Realme",
  "price": 8999,
  "specs": {
   "Year": "2020",
   "Display": "6.5\"",
   "Processor": "Helio G70",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "12 MP",
   "Battery": "5000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "realme-narzo-20-pro",
  "category": "mobile",
  "name": "Realme Narzo 20 Pro",
  "brand": "Realme",
  "price": 14999,
  "specs": {
   "Year": "2020",
   "Display": "6.5\"",
   "Processor": "Helio G95",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "48 MP",
   "Battery": "4500 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "realme-narzo-20a",
  "category": "mobile",
  "name": "Realme Narzo 20A",
  "brand": "Realme",
  "price": 8499,
  "specs": {
   "Year": "2020",
   "Display": "6.5\"",
   "Processor": "Snapdragon 665",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "12 MP",
   "Battery": "5000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "realme-narzo-30a",
  "category": "mobile",
  "name": "Realme Narzo 30A",
  "brand": "Realme",
  "price": 8999,
  "specs": {
   "Year": "2021",
   "Display": "6.5\"",
   "Processor": "Helio G85",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "6000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "realme-narzo-30-pro",
  "category": "mobile",
  "name": "Realme Narzo 30 Pro",
  "brand": "Realme",
  "price": 16999,
  "specs": {
   "Year": "2021",
   "Display": "6.5\"",
   "Processor": "Dimensity 800U",
   "RAM": "6 GB",
   "Storage": "64 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 64
 },
 {
  "id": "realme-narzo-50a",
  "category": "mobile",
  "name": "Realme Narzo 50A",
  "brand": "Realme",
  "price": 11499,
  "specs": {
   "Year": "2021",
   "Display": "6.5\"",
   "Processor": "Helio G85",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "6000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "realme-narzo-50-pro",
  "category": "mobile",
  "name": "Realme Narzo 50 Pro",
  "brand": "Realme",
  "price": 21999,
  "specs": {
   "Year": "2022",
   "Display": "6.4\"",
   "Processor": "Dimensity 920",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "realme-narzo-60",
  "category": "mobile",
  "name": "Realme Narzo 60",
  "brand": "Realme",
  "price": 17999,
  "specs": {
   "Year": "2023",
   "Display": "6.43\"",
   "Processor": "Dimensity 6020",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "realme-narzo-60-pro",
  "category": "mobile",
  "name": "Realme Narzo 60 Pro",
  "brand": "Realme",
  "price": 23999,
  "specs": {
   "Year": "2023",
   "Display": "6.7\"",
   "Processor": "Dimensity 7050",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "100 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "realme-narzo-70-pro",
  "category": "mobile",
  "name": "Realme Narzo 70 Pro",
  "brand": "Realme",
  "price": 19999,
  "specs": {
   "Year": "2024",
   "Display": "6.67\"",
   "Processor": "Dimensity 7050",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "realme-narzo-70x",
  "category": "mobile",
  "name": "Realme Narzo 70x",
  "brand": "Realme",
  "price": 12999,
  "specs": {
   "Year": "2024",
   "Display": "6.72\"",
   "Processor": "Dimensity 6100+",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "realme-x2",
  "category": "mobile",
  "name": "Realme X2",
  "brand": "Realme",
  "price": 16999,
  "specs": {
   "Year": "2019",
   "Display": "6.4\"",
   "Processor": "Snapdragon 730G",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "64 MP",
   "Battery": "4000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "realme-x3",
  "category": "mobile",
  "name": "Realme X3",
  "brand": "Realme",
  "price": 24999,
  "specs": {
   "Year": "2020",
   "Display": "6.6\"",
   "Processor": "Snapdragon 855+",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "4200 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "realme-x3-superzoom",
  "category": "mobile",
  "name": "Realme X3 SuperZoom",
  "brand": "Realme",
  "price": 27999,
  "specs": {
   "Year": "2020",
   "Display": "6.6\"",
   "Processor": "Snapdragon 855+",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "4200 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "realme-x50-pro",
  "category": "mobile",
  "name": "Realme X50 Pro",
  "brand": "Realme",
  "price": 37999,
  "specs": {
   "Year": "2020",
   "Display": "6.44\"",
   "Processor": "Snapdragon 865",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "4200 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "realme-gt-master-edition",
  "category": "mobile",
  "name": "Realme GT Master Edition",
  "brand": "Realme",
  "price": 25999,
  "specs": {
   "Year": "2021",
   "Display": "6.43\"",
   "Processor": "Snapdragon 778G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "64 MP",
   "Battery": "4300 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "realme-gt-neo-3",
  "category": "mobile",
  "name": "Realme GT Neo 3",
  "brand": "Realme",
  "price": 36999,
  "specs": {
   "Year": "2022",
   "Display": "6.7\"",
   "Processor": "Dimensity 8100",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "realme-gt-2",
  "category": "mobile",
  "name": "Realme GT 2",
  "brand": "Realme",
  "price": 34999,
  "specs": {
   "Year": "2022",
   "Display": "6.62\"",
   "Processor": "Snapdragon 888",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "realme-gt-5",
  "category": "mobile",
  "name": "Realme GT 5",
  "brand": "Realme",
  "price": 49999,
  "specs": {
   "Year": "2023",
   "Display": "6.74\"",
   "Processor": "Snapdragon 8 Gen 2",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "5240 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "realme-gt-6t",
  "category": "mobile",
  "name": "Realme GT 6T",
  "brand": "Realme",
  "price": 30999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\"",
   "Processor": "Snapdragon 7+ Gen 3",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "realme-gt-7",
  "category": "mobile",
  "name": "Realme GT 7",
  "brand": "Realme",
  "price": 39999,
  "specs": {
   "Year": "2025",
   "Display": "6.78\"",
   "Processor": "Dimensity 9400e",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "7000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "motorola-moto-g-1st-gen",
  "category": "mobile",
  "name": "Motorola Moto G (1st gen)",
  "brand": "Motorola",
  "price": 12499,
  "specs": {
   "Year": "2013",
   "Display": "4.5\"",
   "Processor": "Snapdragon 400",
   "RAM": "1 GB",
   "Storage": "8 GB",
   "Camera": "5 MP",
   "Battery": "2070 mAh"
  },
  "ram": 1,
  "storage": 8
 },
 {
  "id": "motorola-moto-g-2nd-gen",
  "category": "mobile",
  "name": "Motorola Moto G (2nd gen)",
  "brand": "Motorola",
  "price": 12999,
  "specs": {
   "Year": "2014",
   "Display": "5\"",
   "Processor": "Snapdragon 400",
   "RAM": "1 GB",
   "Storage": "8 GB",
   "Camera": "8 MP",
   "Battery": "2070 mAh"
  },
  "ram": 1,
  "storage": 8
 },
 {
  "id": "motorola-moto-x",
  "category": "mobile",
  "name": "Motorola Moto X",
  "brand": "Motorola",
  "price": 23999,
  "specs": {
   "Year": "2013",
   "Display": "4.7\"",
   "Processor": "Snapdragon S4 Pro",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "10 MP",
   "Battery": "2200 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "motorola-moto-x-play",
  "category": "mobile",
  "name": "Motorola Moto X Play",
  "brand": "Motorola",
  "price": 18499,
  "specs": {
   "Year": "2015",
   "Display": "5.5\"",
   "Processor": "Snapdragon 615",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "21 MP",
   "Battery": "3630 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "motorola-moto-x-style",
  "category": "mobile",
  "name": "Motorola Moto X Style",
  "brand": "Motorola",
  "price": 29999,
  "specs": {
   "Year": "2015",
   "Display": "5.7\"",
   "Processor": "Snapdragon 808",
   "RAM": "3 GB",
   "Storage": "16 GB",
   "Camera": "21 MP",
   "Battery": "3000 mAh"
  },
  "ram": 3,
  "storage": 16
 },
 {
  "id": "motorola-moto-e-1st-gen",
  "category": "mobile",
  "name": "Motorola Moto E (1st gen)",
  "brand": "Motorola",
  "price": 6999,
  "specs": {
   "Year": "2014",
   "Display": "4.3\"",
   "Processor": "Snapdragon 200",
   "RAM": "1 GB",
   "Storage": "4 GB",
   "Camera": "5 MP",
   "Battery": "1980 mAh"
  },
  "ram": 1,
  "storage": 4
 },
 {
  "id": "motorola-moto-e-2nd-gen",
  "category": "mobile",
  "name": "Motorola Moto E (2nd gen)",
  "brand": "Motorola",
  "price": 6999,
  "specs": {
   "Year": "2015",
   "Display": "4.5\"",
   "Processor": "Snapdragon 410",
   "RAM": "1 GB",
   "Storage": "8 GB",
   "Camera": "5 MP",
   "Battery": "2390 mAh"
  },
  "ram": 1,
  "storage": 8
 },
 {
  "id": "motorola-moto-e3-power",
  "category": "mobile",
  "name": "Motorola Moto E3 Power",
  "brand": "Motorola",
  "price": 7999,
  "specs": {
   "Year": "2016",
   "Display": "5\"",
   "Processor": "MediaTek MT6735P",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "3500 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "motorola-moto-e4",
  "category": "mobile",
  "name": "Motorola Moto E4",
  "brand": "Motorola",
  "price": 8999,
  "specs": {
   "Year": "2017",
   "Display": "5\"",
   "Processor": "MediaTek MT6737",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "2800 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "motorola-moto-e4-plus",
  "category": "mobile",
  "name": "Motorola Moto E4 Plus",
  "brand": "Motorola",
  "price": 9999,
  "specs": {
   "Year": "2017",
   "Display": "5.5\"",
   "Processor": "MediaTek MT6737",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "motorola-moto-e5",
  "category": "mobile",
  "name": "Motorola Moto E5",
  "brand": "Motorola",
  "price": 9999,
  "specs": {
   "Year": "2018",
   "Display": "5.7\"",
   "Processor": "Snapdragon 425",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "4000 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "motorola-moto-e5-plus",
  "category": "mobile",
  "name": "Motorola Moto E5 Plus",
  "brand": "Motorola",
  "price": 11999,
  "specs": {
   "Year": "2018",
   "Display": "6\"",
   "Processor": "Snapdragon 435",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "12 MP",
   "Battery": "5000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "motorola-moto-e6s",
  "category": "mobile",
  "name": "Motorola Moto E6s",
  "brand": "Motorola",
  "price": 7999,
  "specs": {
   "Year": "2019",
   "Display": "6.1\"",
   "Processor": "Helio P22",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "motorola-moto-e7-power",
  "category": "mobile",
  "name": "Motorola Moto E7 Power",
  "brand": "Motorola",
  "price": 7499,
  "specs": {
   "Year": "2021",
   "Display": "6.51\"",
   "Processor": "Helio G25",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "motorola-moto-e13",
  "category": "mobile",
  "name": "Motorola Moto E13",
  "brand": "Motorola",
  "price": 6999,
  "specs": {
   "Year": "2023",
   "Display": "6.5\"",
   "Processor": "Unisoc T606",
   "RAM": "2 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "5000 mAh"
  },
  "ram": 2,
  "storage": 64
 },
 {
  "id": "motorola-moto-e22s",
  "category": "mobile",
  "name": "Motorola Moto E22s",
  "brand": "Motorola",
  "price": 8999,
  "specs": {
   "Year": "2022",
   "Display": "6.5\"",
   "Processor": "Helio G37",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "16 MP",
   "Battery": "4020 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "motorola-moto-e32",
  "category": "mobile",
  "name": "Motorola Moto E32",
  "brand": "Motorola",
  "price": 10499,
  "specs": {
   "Year": "2022",
   "Display": "6.5\"",
   "Processor": "Unisoc T606",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "16 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "motorola-moto-e40",
  "category": "mobile",
  "name": "Motorola Moto E40",
  "brand": "Motorola",
  "price": 9499,
  "specs": {
   "Year": "2021",
   "Display": "6.5\"",
   "Processor": "Unisoc T700",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "motorola-moto-g4",
  "category": "mobile",
  "name": "Motorola Moto G4",
  "brand": "Motorola",
  "price": 12499,
  "specs": {
   "Year": "2016",
   "Display": "5.5\"",
   "Processor": "Snapdragon 617",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "3000 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "motorola-moto-g5",
  "category": "mobile",
  "name": "Motorola Moto G5",
  "brand": "Motorola",
  "price": 11999,
  "specs": {
   "Year": "2017",
   "Display": "5\"",
   "Processor": "Snapdragon 430",
   "RAM": "3 GB",
   "Storage": "16 GB",
   "Camera": "13 MP",
   "Battery": "2800 mAh"
  },
  "ram": 3,
  "storage": 16
 },
 {
  "id": "motorola-moto-g5s",
  "category": "mobile",
  "name": "Motorola Moto G5S",
  "brand": "Motorola",
  "price": 13999,
  "specs": {
   "Year": "2017",
   "Display": "5.2\"",
   "Processor": "Snapdragon 430",
   "RAM": "4 GB",
   "Storage": "32 GB",
   "Camera": "16 MP",
   "Battery": "3000 mAh"
  },
  "ram": 4,
  "storage": 32
 },
 {
  "id": "motorola-moto-g6-play",
  "category": "mobile",
  "name": "Motorola Moto G6 Play",
  "brand": "Motorola",
  "price": 11999,
  "specs": {
   "Year": "2018",
   "Display": "5.7\"",
   "Processor": "Snapdragon 427",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "4000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "motorola-moto-g7-power",
  "category": "mobile",
  "name": "Motorola Moto G7 Power",
  "brand": "Motorola",
  "price": 13999,
  "specs": {
   "Year": "2019",
   "Display": "6.2\"",
   "Processor": "Snapdragon 632",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "motorola-moto-g8",
  "category": "mobile",
  "name": "Motorola Moto G8",
  "brand": "Motorola",
  "price": 14999,
  "specs": {
   "Year": "2020",
   "Display": "6.4\"",
   "Processor": "Snapdragon 665",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "16 MP",
   "Battery": "4000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "motorola-moto-g9",
  "category": "mobile",
  "name": "Motorola Moto G9",
  "brand": "Motorola",
  "price": 11499,
  "specs": {
   "Year": "2020",
   "Display": "6.5\"",
   "Processor": "Snapdragon 662",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "motorola-moto-g10-power",
  "category": "mobile",
  "name": "Motorola Moto G10 Power",
  "brand": "Motorola",
  "price": 9499,
  "specs": {
   "Year": "2021",
   "Display": "6.5\"",
   "Processor": "Snapdragon 460",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48 MP",
   "Battery": "6000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "motorola-moto-g20",
  "category": "mobile",
  "name": "Motorola Moto G20",
  "brand": "Motorola",
  "price": 12999,
  "specs": {
   "Year": "2021",
   "Display": "6.5\"",
   "Processor": "Unisoc T700",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "motorola-moto-g22",
  "category": "mobile",
  "name": "Motorola Moto G22",
  "brand": "Motorola",
  "price": 10699,
  "specs": {
   "Year": "2022",
   "Display": "6.5\"",
   "Processor": "Helio G37",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "16 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "motorola-moto-g32",
  "category": "mobile",
  "name": "Motorola Moto G32",
  "brand": "Motorola",
  "price": 12999,
  "specs": {
   "Year": "2022",
   "Display": "6.5\"",
   "Processor": "Snapdragon 680",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "motorola-moto-g42",
  "category": "mobile",
  "name": "Motorola Moto G42",
  "brand": "Motorola",
  "price": 13999,
  "specs": {
   "Year": "2022",
   "Display": "6.4\"",
   "Processor": "Snapdragon 680",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "motorola-moto-g71",
  "category": "mobile",
  "name": "Motorola Moto G71",
  "brand": "Motorola",
  "price": 18999,
  "specs": {
   "Year": "2022",
   "Display": "6.4\"",
   "Processor": "Snapdragon 695",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "motorola-moto-g82",
  "category": "mobile",
  "name": "Motorola Moto G82",
  "brand": "Motorola",
  "price": 21499,
  "specs": {
   "Year": "2022",
   "Display": "6.6\"",
   "Processor": "Snapdragon 695",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "motorola-moto-g14",
  "category": "mobile",
  "name": "Motorola Moto G14",
  "brand": "Motorola",
  "price": 9999,
  "specs": {
   "Year": "2023",
   "Display": "6.5\"",
   "Processor": "Unisoc T616",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "motorola-moto-g34",
  "category": "mobile",
  "name": "Motorola Moto G34",
  "brand": "Motorola",
  "price": 10999,
  "specs": {
   "Year": "2024",
   "Display": "6.5\"",
   "Processor": "Snapdragon 695",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "motorola-moto-g45",
  "category": "mobile",
  "name": "Motorola Moto G45",
  "brand": "Motorola",
  "price": 10999,
  "specs": {
   "Year": "2024",
   "Display": "6.5\"",
   "Processor": "Snapdragon 6s Gen 3",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "motorola-moto-g64",
  "category": "mobile",
  "name": "Motorola Moto G64",
  "brand": "Motorola",
  "price": 14999,
  "specs": {
   "Year": "2024",
   "Display": "6.5\"",
   "Processor": "Dimensity 7025",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "6000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "motorola-moto-g35",
  "category": "mobile",
  "name": "Motorola Moto G35",
  "brand": "Motorola",
  "price": 9999,
  "specs": {
   "Year": "2024",
   "Display": "6.72\"",
   "Processor": "Unisoc T760",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "motorola-moto-g55",
  "category": "mobile",
  "name": "Motorola Moto G55",
  "brand": "Motorola",
  "price": 12999,
  "specs": {
   "Year": "2024",
   "Display": "6.49\"",
   "Processor": "Dimensity 7025",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "motorola-moto-g75",
  "category": "mobile",
  "name": "Motorola Moto G75",
  "brand": "Motorola",
  "price": 17999,
  "specs": {
   "Year": "2024",
   "Display": "6.78\"",
   "Processor": "Snapdragon 6 Gen 3",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "motorola-edge-20",
  "category": "mobile",
  "name": "Motorola Edge 20",
  "brand": "Motorola",
  "price": 29999,
  "specs": {
   "Year": "2021",
   "Display": "6.7\"",
   "Processor": "Snapdragon 778G",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "108 MP",
   "Battery": "4000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "motorola-edge-20-pro",
  "category": "mobile",
  "name": "Motorola Edge 20 Pro",
  "brand": "Motorola",
  "price": 36999,
  "specs": {
   "Year": "2021",
   "Display": "6.7\"",
   "Processor": "Snapdragon 870",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "108 MP",
   "Battery": "4500 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "motorola-edge-20-fusion",
  "category": "mobile",
  "name": "Motorola Edge 20 Fusion",
  "brand": "Motorola",
  "price": 21999,
  "specs": {
   "Year": "2021",
   "Display": "6.7\"",
   "Processor": "Dimensity 800U",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "108 MP",
   "Battery": "5000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "motorola-edge-30-fusion",
  "category": "mobile",
  "name": "Motorola Edge 30 Fusion",
  "brand": "Motorola",
  "price": 39999,
  "specs": {
   "Year": "2022",
   "Display": "6.55\"",
   "Processor": "Snapdragon 888+",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "4400 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "motorola-edge-30-ultra",
  "category": "mobile",
  "name": "Motorola Edge 30 Ultra",
  "brand": "Motorola",
  "price": 59999,
  "specs": {
   "Year": "2022",
   "Display": "6.67\"",
   "Processor": "Snapdragon 8+ Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "200 MP",
   "Battery": "4610 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "motorola-edge-40-neo",
  "category": "mobile",
  "name": "Motorola Edge 40 Neo",
  "brand": "Motorola",
  "price": 23999,
  "specs": {
   "Year": "2023",
   "Display": "6.55\"",
   "Processor": "Dimensity 7030",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "motorola-edge-50-fusion",
  "category": "mobile",
  "name": "Motorola Edge 50 Fusion",
  "brand": "Motorola",
  "price": 22999,
  "specs": {
   "Year": "2024",
   "Display": "6.7\"",
   "Processor": "Snapdragon 7s Gen 2",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "5000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "motorola-edge-50-ultra",
  "category": "mobile",
  "name": "Motorola Edge 50 Ultra",
  "brand": "Motorola",
  "price": 54999,
  "specs": {
   "Year": "2024",
   "Display": "6.7\"",
   "Processor": "Snapdragon 8s Gen 3",
   "RAM": "12 GB",
   "Storage": "512 GB",
   "Camera": "50 MP",
   "Battery": "4500 mAh"
  },
  "ram": 12,
  "storage": 512
 },
 {
  "id": "motorola-edge-50-neo",
  "category": "mobile",
  "name": "Motorola Edge 50 Neo",
  "brand": "Motorola",
  "price": 23999,
  "specs": {
   "Year": "2024",
   "Display": "6.4\"",
   "Processor": "Dimensity 7300",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "4310 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "motorola-razr-40-ultra",
  "category": "mobile",
  "name": "Motorola Razr 40 Ultra",
  "brand": "Motorola",
  "price": 89999,
  "specs": {
   "Year": "2023",
   "Display": "6.9\"",
   "Processor": "Snapdragon 8+ Gen 1",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "12 MP",
   "Battery": "3800 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "motorola-razr-50-ultra",
  "category": "mobile",
  "name": "Motorola Razr 50 Ultra",
  "brand": "Motorola",
  "price": 99999,
  "specs": {
   "Year": "2024",
   "Display": "6.9\"",
   "Processor": "Snapdragon 8s Gen 3",
   "RAM": "12 GB",
   "Storage": "512 GB",
   "Camera": "50 MP",
   "Battery": "4000 mAh",
   "Charging": "45W wired, 15W wireless",
   "Colors": "Midnight Blue, Spring Green",
   "Main camera": "50 MP main + 50 MP telephoto",
   "OS": "Android 14",
   "Sensors": "Fingerprint, accelerometer, gyro, compass, proximity",
   "Water resistance": "IPX8"
  },
  "ram": 12,
  "storage": 512
 },
 {
  "id": "motorola-one-fusion",
  "category": "mobile",
  "name": "Motorola One Fusion",
  "brand": "Motorola",
  "price": 16999,
  "specs": {
   "Year": "2020",
   "Display": "6.5\"",
   "Processor": "Snapdragon 710",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "48 MP",
   "Battery": "5000 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "motorola-one-action",
  "category": "mobile",
  "name": "Motorola One Action",
  "brand": "Motorola",
  "price": 13999,
  "specs": {
   "Year": "2019",
   "Display": "6.3\"",
   "Processor": "Exynos 9609",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "3500 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "motorola-one-vision",
  "category": "mobile",
  "name": "Motorola One Vision",
  "brand": "Motorola",
  "price": 19999,
  "specs": {
   "Year": "2019",
   "Display": "6.3\"",
   "Processor": "Exynos 9609",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "48 MP",
   "Battery": "3500 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "apple-ipad-1st-gen",
  "category": "tablet",
  "name": "Apple iPad (1st gen)",
  "brand": "Apple",
  "price": 27900,
  "specs": {
   "Year": "2010",
   "Display": "9.7\" LCD",
   "Processor": "Apple A4",
   "RAM": "0.25 GB",
   "Storage": "16 GB",
   "Camera": "No camera",
   "Battery": "6600 mAh"
  },
  "ram": 0.25,
  "storage": 16
 },
 {
  "id": "apple-ipad-2",
  "category": "tablet",
  "name": "Apple iPad 2",
  "brand": "Apple",
  "price": 29500,
  "specs": {
   "Year": "2011",
   "Display": "9.7\" LCD",
   "Processor": "Apple A5",
   "RAM": "0.5 GB",
   "Storage": "16 GB",
   "Camera": "0.7 MP",
   "Battery": "6930 mAh"
  },
  "ram": 0.5,
  "storage": 16
 },
 {
  "id": "apple-ipad-3rd-gen",
  "category": "tablet",
  "name": "Apple iPad (3rd gen)",
  "brand": "Apple",
  "price": 30500,
  "specs": {
   "Year": "2012",
   "Display": "9.7\" Retina",
   "Processor": "Apple A5X",
   "RAM": "1 GB",
   "Storage": "16 GB",
   "Camera": "5 MP",
   "Battery": "11560 mAh"
  },
  "ram": 1,
  "storage": 16
 },
 {
  "id": "apple-ipad-4th-gen",
  "category": "tablet",
  "name": "Apple iPad (4th gen)",
  "brand": "Apple",
  "price": 31500,
  "specs": {
   "Year": "2012",
   "Display": "9.7\" Retina",
   "Processor": "Apple A6X",
   "RAM": "1 GB",
   "Storage": "16 GB",
   "Camera": "5 MP",
   "Battery": "11560 mAh"
  },
  "ram": 1,
  "storage": 16
 },
 {
  "id": "apple-ipad-5th-gen",
  "category": "tablet",
  "name": "Apple iPad (5th gen)",
  "brand": "Apple",
  "price": 28900,
  "specs": {
   "Year": "2017",
   "Display": "9.7\" Retina",
   "Processor": "Apple A9",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "8 MP",
   "Battery": "8827 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "apple-ipad-6th-gen",
  "category": "tablet",
  "name": "Apple iPad (6th gen)",
  "brand": "Apple",
  "price": 28000,
  "specs": {
   "Year": "2018",
   "Display": "9.7\" Retina",
   "Processor": "Apple A10 Fusion",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "8 MP",
   "Battery": "8827 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "apple-ipad-7th-gen",
  "category": "tablet",
  "name": "Apple iPad (7th gen)",
  "brand": "Apple",
  "price": 29900,
  "specs": {
   "Year": "2019",
   "Display": "10.2\" Retina",
   "Processor": "Apple A10 Fusion",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "8 MP",
   "Battery": "8827 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "apple-ipad-8th-gen",
  "category": "tablet",
  "name": "Apple iPad (8th gen)",
  "brand": "Apple",
  "price": 29900,
  "specs": {
   "Year": "2020",
   "Display": "10.2\" Retina",
   "Processor": "Apple A12 Bionic",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "8 MP",
   "Battery": "8827 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "apple-ipad-9th-gen",
  "category": "tablet",
  "name": "Apple iPad (9th gen)",
  "brand": "Apple",
  "price": 30900,
  "specs": {
   "Year": "2021",
   "Display": "10.2\" Retina",
   "Processor": "Apple A13 Bionic",
   "RAM": "3 GB",
   "Storage": "64 GB",
   "Camera": "8 MP",
   "Battery": "8557 mAh"
  },
  "ram": 3,
  "storage": 64
 },
 {
  "id": "apple-ipad-10th-gen",
  "category": "tablet",
  "name": "Apple iPad (10th gen)",
  "brand": "Apple",
  "price": 44900,
  "specs": {
   "Year": "2022",
   "Display": "10.9\" Liquid Retina",
   "Processor": "Apple A14 Bionic",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "7606 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "apple-ipad-11th-gen",
  "category": "tablet",
  "name": "Apple iPad (11th gen)",
  "brand": "Apple",
  "price": 34900,
  "specs": {
   "Year": "2025",
   "Display": "11\" Liquid Retina",
   "Processor": "Apple A16",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "7606 mAh",
   "Announced": "March 2025 (released 12 March 2025)",
   "Bluetooth": "5.3",
   "Build": "100% recycled aluminium enclosure",
   "CPU": "Apple A16, 5-core CPU",
   "Charging": "Via power adapter or USB-C to computer; 20 W USB-C power adapter in box",
   "Colors": "Silver, Blue, Pink, Yellow",
   "Dimensions": "248.6 x 179.5 x 7.0 mm",
   "GPU": "4-core GPU",
   "Loudspeaker": "Landscape stereo speakers",
   "Main camera": "12 MP Wide f/1.8, autofocus with Focus Pixels, Smart HDR 4",
   "OS": "iPadOS (original iPadOS 18.3.2)",
   "Ports": "USB-C connector, Smart Connector",
   "Positioning": "Digital compass, Wi-Fi, iBeacon micro-location, GPS/GNSS on cellular",
   "Protection": "Fingerprint-resistant oleophobic coating",
   "Resolution": "2360 x 1640 IPS, 264 ppi, 500 nits",
   "SIM": "eSIM on cellular models",
   "Selfie camera": "Landscape 12 MP Center Stage f/2.4",
   "Selfie video": "1080p@25/30/60fps",
   "Sensors": "Touch ID, three-axis gyro, accelerometer, barometer, ambient light",
   "Technology": "Cellular models: 5G sub-6 GHz, Gigabit LTE, UMTS/HSPA/HSPA+/DC-HSDPA, data only",
   "USB": "USB-C port, charging, DisplayPort, USB 2.0 up to 480 Mb/s",
   "Video": "4K@24/25/30/60fps, 1080p@25/30/60fps, 720p@30/60fps, slow-motion 1080p@120/240fps",
   "WLAN": "Wi-Fi 6 802.11ax, 2x2 MIMO, simultaneous dual band",
   "Weight": "477 g Wi-Fi / 481 g Wi-Fi + Cellular"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "apple-ipad-air",
  "category": "tablet",
  "name": "Apple iPad Air",
  "brand": "Apple",
  "price": 35800,
  "specs": {
   "Year": "2013",
   "Display": "9.7\" Retina",
   "Processor": "Apple A7",
   "RAM": "1 GB",
   "Storage": "16 GB",
   "Camera": "5 MP",
   "Battery": "8827 mAh"
  },
  "ram": 1,
  "storage": 16
 },
 {
  "id": "apple-ipad-air-2",
  "category": "tablet",
  "name": "Apple iPad Air 2",
  "brand": "Apple",
  "price": 35900,
  "specs": {
   "Year": "2014",
   "Display": "9.7\" Retina",
   "Processor": "Apple A8X",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "7340 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "apple-ipad-air-3",
  "category": "tablet",
  "name": "Apple iPad Air 3",
  "brand": "Apple",
  "price": 44900,
  "specs": {
   "Year": "2019",
   "Display": "10.5\" Retina",
   "Processor": "Apple A12 Bionic",
   "RAM": "3 GB",
   "Storage": "64 GB",
   "Camera": "8 MP",
   "Battery": "8134 mAh"
  },
  "ram": 3,
  "storage": 64
 },
 {
  "id": "apple-ipad-air-4",
  "category": "tablet",
  "name": "Apple iPad Air 4",
  "brand": "Apple",
  "price": 54900,
  "specs": {
   "Year": "2020",
   "Display": "10.9\" Liquid Retina",
   "Processor": "Apple A14 Bionic",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "7606 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "apple-ipad-air-5-m1",
  "category": "tablet",
  "name": "Apple iPad Air 5 (M1)",
  "brand": "Apple",
  "price": 54900,
  "specs": {
   "Year": "2022",
   "Display": "10.9\" Liquid Retina",
   "Processor": "Apple M1",
   "RAM": "8 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "7606 mAh"
  },
  "ram": 8,
  "storage": 64
 },
 {
  "id": "apple-ipad-air-6-11-inch-m2",
  "category": "tablet",
  "name": "Apple iPad Air 6 11-inch (M2)",
  "brand": "Apple",
  "price": 59900,
  "specs": {
   "Year": "2024",
   "Display": "11\" Liquid Retina",
   "Processor": "Apple M2",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "7606 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "apple-ipad-air-6-13-inch-m2",
  "category": "tablet",
  "name": "Apple iPad Air 6 13-inch (M2)",
  "brand": "Apple",
  "price": 79900,
  "specs": {
   "Year": "2024",
   "Display": "13\" Liquid Retina",
   "Processor": "Apple M2",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "9705 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "apple-ipad-air-7-11-inch-m3",
  "category": "tablet",
  "name": "Apple iPad Air 7 11-inch (M3)",
  "brand": "Apple",
  "price": 59900,
  "specs": {
   "Year": "2025",
   "Display": "11\" Liquid Retina",
   "Processor": "Apple M3",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "7606 mAh",
   "3.5mm jack": "No",
   "Announced": "2025, March 4",
   "Bluetooth": "5.3",
   "Build": "Aluminium enclosure",
   "Card slot": "No",
   "Charging": "USB-C, 20W adapter",
   "Colors": "Blue, Purple, Starlight, Space Gray",
   "Dimensions": "247.6 x 178.5 x 6.1 mm",
   "Keyboard": "Magic Keyboard support (optional)",
   "Loudspeaker": "Landscape stereo speakers",
   "Main camera": "12 MP wide f/1.8",
   "OS": "iPadOS",
   "Ports": "USB-C, Smart Connector",
   "Positioning": "GPS/GNSS (cellular models)",
   "Resolution": "2360 x 1640 pixels",
   "SIM": "eSIM (cellular models)",
   "Selfie camera": "12 MP Center Stage f/2.0",
   "Selfie video": "1080p at 25/30/60fps",
   "Sensors": "Touch ID, accelerometer, gyro, barometer, compass",
   "Technology": "Wi-Fi; cellular models 5G/LTE",
   "USB": "USB-C, USB 3 up to 10Gb/s",
   "Video": "4K at 24/25/30/60fps",
   "WLAN": "Wi-Fi 6E",
   "Weight": "460 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "apple-ipad-air-7-13-inch-m3",
  "category": "tablet",
  "name": "Apple iPad Air 7 13-inch (M3)",
  "brand": "Apple",
  "price": 79900,
  "specs": {
   "Year": "2025",
   "Display": "13\" Liquid Retina",
   "Processor": "Apple M3",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "9705 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "apple-ipad-mini",
  "category": "tablet",
  "name": "Apple iPad mini",
  "brand": "Apple",
  "price": 21900,
  "specs": {
   "Year": "2012",
   "Display": "7.9\" LCD",
   "Processor": "Apple A5",
   "RAM": "0.5 GB",
   "Storage": "16 GB",
   "Camera": "5 MP",
   "Battery": "4440 mAh"
  },
  "ram": 0.5,
  "storage": 16
 },
 {
  "id": "apple-ipad-mini-2",
  "category": "tablet",
  "name": "Apple iPad mini 2",
  "brand": "Apple",
  "price": 28900,
  "specs": {
   "Year": "2013",
   "Display": "7.9\" Retina",
   "Processor": "Apple A7",
   "RAM": "1 GB",
   "Storage": "16 GB",
   "Camera": "5 MP",
   "Battery": "6471 mAh"
  },
  "ram": 1,
  "storage": 16
 },
 {
  "id": "apple-ipad-mini-3",
  "category": "tablet",
  "name": "Apple iPad mini 3",
  "brand": "Apple",
  "price": 28900,
  "specs": {
   "Year": "2014",
   "Display": "7.9\" Retina",
   "Processor": "Apple A7",
   "RAM": "1 GB",
   "Storage": "16 GB",
   "Camera": "5 MP",
   "Battery": "6471 mAh"
  },
  "ram": 1,
  "storage": 16
 },
 {
  "id": "apple-ipad-mini-4",
  "category": "tablet",
  "name": "Apple iPad mini 4",
  "brand": "Apple",
  "price": 28900,
  "specs": {
   "Year": "2015",
   "Display": "7.9\" Retina",
   "Processor": "Apple A8",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "5124 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "apple-ipad-mini-5",
  "category": "tablet",
  "name": "Apple iPad mini 5",
  "brand": "Apple",
  "price": 34900,
  "specs": {
   "Year": "2019",
   "Display": "7.9\" Retina",
   "Processor": "Apple A12 Bionic",
   "RAM": "3 GB",
   "Storage": "64 GB",
   "Camera": "8 MP",
   "Battery": "5124 mAh"
  },
  "ram": 3,
  "storage": 64
 },
 {
  "id": "apple-ipad-mini-6",
  "category": "tablet",
  "name": "Apple iPad mini 6",
  "brand": "Apple",
  "price": 46900,
  "specs": {
   "Year": "2021",
   "Display": "8.3\" Liquid Retina",
   "Processor": "Apple A15 Bionic",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "5078 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "apple-ipad-mini-7",
  "category": "tablet",
  "name": "Apple iPad mini 7",
  "brand": "Apple",
  "price": 49900,
  "specs": {
   "Year": "2024",
   "Display": "8.3\" Liquid Retina",
   "Processor": "Apple A17 Pro",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "5078 mAh",
   "3.5mm jack": "No",
   "Announced": "2024, October 15",
   "Bluetooth": "5.3",
   "Build": "Aluminium enclosure",
   "Card slot": "No",
   "Charging": "USB-C",
   "Colors": "Space Gray, Starlight, Blue, Purple",
   "Dimensions": "195.4 x 134.8 x 6.3 mm",
   "Loudspeaker": "Landscape stereo speakers",
   "Main camera": "12 MP wide f/1.8",
   "OS": "iPadOS 18",
   "Ports": "USB-C",
   "Positioning": "GPS/GLONASS (cellular models)",
   "Resolution": "2266 x 1488 pixels",
   "SIM": "eSIM (cellular models)",
   "Selfie camera": "12 MP Center Stage f/2.4",
   "Selfie video": "1080p at 25/30/60fps",
   "Sensors": "Touch ID, accelerometer, gyro, barometer, compass",
   "Technology": "Wi-Fi; cellular models 5G/LTE",
   "USB": "USB-C, USB 3 up to 10Gb/s",
   "Video": "4K at 60fps",
   "WLAN": "Wi-Fi 6E",
   "Weight": "293 g (Wi-Fi), 297 g (cellular)"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "apple-ipad-pro-12-9-1st-gen",
  "category": "tablet",
  "name": "Apple iPad Pro 12.9 (1st gen)",
  "brand": "Apple",
  "price": 67900,
  "specs": {
   "Year": "2015",
   "Display": "12.9\" Retina",
   "Processor": "Apple A9X",
   "RAM": "4 GB",
   "Storage": "32 GB",
   "Camera": "8 MP",
   "Battery": "10307 mAh"
  },
  "ram": 4,
  "storage": 32
 },
 {
  "id": "apple-ipad-pro-9-7",
  "category": "tablet",
  "name": "Apple iPad Pro 9.7",
  "brand": "Apple",
  "price": 49900,
  "specs": {
   "Year": "2016",
   "Display": "9.7\" Retina",
   "Processor": "Apple A9X",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "12 MP",
   "Battery": "7306 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "apple-ipad-pro-10-5",
  "category": "tablet",
  "name": "Apple iPad Pro 10.5",
  "brand": "Apple",
  "price": 52900,
  "specs": {
   "Year": "2017",
   "Display": "10.5\" ProMotion",
   "Processor": "Apple A10X Fusion",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "8134 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "apple-ipad-pro-12-9-2nd-gen",
  "category": "tablet",
  "name": "Apple iPad Pro 12.9 (2nd gen)",
  "brand": "Apple",
  "price": 65900,
  "specs": {
   "Year": "2017",
   "Display": "12.9\" ProMotion",
   "Processor": "Apple A10X Fusion",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "10875 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "apple-ipad-pro-11-1st-gen",
  "category": "tablet",
  "name": "Apple iPad Pro 11 (1st gen)",
  "brand": "Apple",
  "price": 71900,
  "specs": {
   "Year": "2018",
   "Display": "11\" Liquid Retina 120Hz",
   "Processor": "Apple A12X Bionic",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "7812 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "apple-ipad-pro-12-9-3rd-gen",
  "category": "tablet",
  "name": "Apple iPad Pro 12.9 (3rd gen)",
  "brand": "Apple",
  "price": 89900,
  "specs": {
   "Year": "2018",
   "Display": "12.9\" Liquid Retina 120Hz",
   "Processor": "Apple A12X Bionic",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "12 MP",
   "Battery": "9720 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "apple-ipad-pro-11-2nd-gen",
  "category": "tablet",
  "name": "Apple iPad Pro 11 (2nd gen)",
  "brand": "Apple",
  "price": 71900,
  "specs": {
   "Year": "2020",
   "Display": "11\" Liquid Retina 120Hz",
   "Processor": "Apple A12Z Bionic",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "7538 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "apple-ipad-pro-12-9-4th-gen",
  "category": "tablet",
  "name": "Apple iPad Pro 12.9 (4th gen)",
  "brand": "Apple",
  "price": 89900,
  "specs": {
   "Year": "2020",
   "Display": "12.9\" Liquid Retina 120Hz",
   "Processor": "Apple A12Z Bionic",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "9720 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "apple-ipad-pro-11-m1",
  "category": "tablet",
  "name": "Apple iPad Pro 11 (M1)",
  "brand": "Apple",
  "price": 71900,
  "specs": {
   "Year": "2021",
   "Display": "11\" Liquid Retina 120Hz",
   "Processor": "Apple M1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "7538 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "apple-ipad-pro-12-9-m1",
  "category": "tablet",
  "name": "Apple iPad Pro 12.9 (M1)",
  "brand": "Apple",
  "price": 99900,
  "specs": {
   "Year": "2021",
   "Display": "12.9\" mini-LED 120Hz",
   "Processor": "Apple M1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "10758 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "apple-ipad-pro-11-m2",
  "category": "tablet",
  "name": "Apple iPad Pro 11 (M2)",
  "brand": "Apple",
  "price": 81900,
  "specs": {
   "Year": "2022",
   "Display": "11\" Liquid Retina 120Hz",
   "Processor": "Apple M2",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "7538 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "apple-ipad-pro-12-9-m2",
  "category": "tablet",
  "name": "Apple iPad Pro 12.9 (M2)",
  "brand": "Apple",
  "price": 112900,
  "specs": {
   "Year": "2022",
   "Display": "12.9\" mini-LED 120Hz",
   "Processor": "Apple M2",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "12 MP",
   "Battery": "10758 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "apple-ipad-pro-11-m4",
  "category": "tablet",
  "name": "Apple iPad Pro 11 (M4)",
  "brand": "Apple",
  "price": 99900,
  "specs": {
   "Year": "2024",
   "Display": "11\" OLED 120Hz",
   "Processor": "Apple M4",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "12 MP",
   "Battery": "8160 mAh",
   "3.5mm jack": "No",
   "Announced": "2024, May 7",
   "Bluetooth": "5.3",
   "Build": "Aluminium enclosure",
   "Card slot": "No",
   "Charging": "USB-C, 20W adapter",
   "Colors": "Silver, Space Black",
   "Dimensions": "249.7 x 177.5 x 5.3 mm",
   "Keyboard": "Magic Keyboard support (optional)",
   "Loudspeaker": "Four-speaker audio",
   "Main camera": "12 MP wide f/1.8, LiDAR",
   "OS": "iPadOS",
   "Ports": "USB-C (Thunderbolt/USB 4), Smart Connector",
   "Positioning": "GPS/GNSS (cellular models)",
   "Resolution": "2420 x 1668 pixels",
   "SIM": "eSIM (cellular models)",
   "Selfie camera": "12 MP Center Stage f/2.0",
   "Selfie video": "1080p at 25/30/60fps",
   "Sensors": "Face ID, accelerometer, gyro, barometer",
   "Technology": "Wi-Fi; cellular models 5G/LTE",
   "USB": "Thunderbolt / USB 4, USB-C",
   "Video": "4K at 24/25/30/60fps",
   "WLAN": "Wi-Fi 6E",
   "Weight": "444 g (Wi-Fi), 446 g (cellular)"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "apple-ipad-pro-13-m4",
  "category": "tablet",
  "name": "Apple iPad Pro 13 (M4)",
  "brand": "Apple",
  "price": 129900,
  "specs": {
   "Year": "2024",
   "Display": "13\" OLED 120Hz",
   "Processor": "Apple M4",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "12 MP",
   "Battery": "10290 mAh",
   "3.5mm jack": "No",
   "Announced": "2024, May 7",
   "Bluetooth": "5.3",
   "Build": "Aluminium enclosure",
   "Card slot": "No",
   "Charging": "USB-C, 20W adapter",
   "Colors": "Silver, Space Black",
   "Dimensions": "281.6 x 215.5 x 5.1 mm",
   "Keyboard": "Magic Keyboard support (optional)",
   "Loudspeaker": "Four-speaker audio",
   "Main camera": "12 MP wide f/1.8, LiDAR",
   "OS": "iPadOS",
   "Ports": "USB-C (Thunderbolt/USB 4), Smart Connector",
   "Positioning": "GPS/GNSS (cellular models)",
   "Resolution": "2752 x 2064 pixels",
   "SIM": "eSIM (cellular models)",
   "Selfie camera": "12 MP Center Stage f/2.0",
   "Selfie video": "1080p at 25/30/60fps",
   "Sensors": "Face ID, accelerometer, gyro, barometer",
   "Technology": "Wi-Fi; cellular models 5G/LTE",
   "USB": "Thunderbolt / USB 4, USB-C",
   "Video": "4K at 24/25/30/60fps",
   "WLAN": "Wi-Fi 6E",
   "Weight": "579 g (Wi-Fi), 582 g (cellular)"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "apple-ipad-pro-11-m5",
  "category": "tablet",
  "name": "Apple iPad Pro 11 (M5)",
  "brand": "Apple",
  "price": 99900,
  "specs": {
   "Year": "2025",
   "Display": "11\" OLED 120Hz",
   "Processor": "Apple M5",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "12 MP",
   "Battery": "8160 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "apple-ipad-pro-13-m5",
  "category": "tablet",
  "name": "Apple iPad Pro 13 (M5)",
  "brand": "Apple",
  "price": 129900,
  "specs": {
   "Year": "2025",
   "Display": "13\" OLED 120Hz",
   "Processor": "Apple M5",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "12 MP",
   "Battery": "10290 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "samsung-galaxy-tab-s-8-4",
  "category": "tablet",
  "name": "Samsung Galaxy Tab S 8.4",
  "brand": "Samsung",
  "price": 37900,
  "specs": {
   "Year": "2014",
   "Display": "8.4\" AMOLED",
   "Processor": "Exynos 5420",
   "RAM": "3 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "4900 mAh"
  },
  "ram": 3,
  "storage": 16
 },
 {
  "id": "samsung-galaxy-tab-s-10-5",
  "category": "tablet",
  "name": "Samsung Galaxy Tab S 10.5",
  "brand": "Samsung",
  "price": 44900,
  "specs": {
   "Year": "2014",
   "Display": "10.5\" AMOLED",
   "Processor": "Exynos 5420",
   "RAM": "3 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "7900 mAh"
  },
  "ram": 3,
  "storage": 16
 },
 {
  "id": "samsung-galaxy-tab-s2-8-0",
  "category": "tablet",
  "name": "Samsung Galaxy Tab S2 8.0",
  "brand": "Samsung",
  "price": 39900,
  "specs": {
   "Year": "2015",
   "Display": "8\" AMOLED",
   "Processor": "Exynos 5433",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "8 MP",
   "Battery": "4000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "samsung-galaxy-tab-s2-9-7",
  "category": "tablet",
  "name": "Samsung Galaxy Tab S2 9.7",
  "brand": "Samsung",
  "price": 39900,
  "specs": {
   "Year": "2015",
   "Display": "9.7\" AMOLED",
   "Processor": "Exynos 5433",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "8 MP",
   "Battery": "5870 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "samsung-galaxy-tab-s3",
  "category": "tablet",
  "name": "Samsung Galaxy Tab S3",
  "brand": "Samsung",
  "price": 47990,
  "specs": {
   "Year": "2017",
   "Display": "9.7\" AMOLED",
   "Processor": "Snapdragon 820",
   "RAM": "4 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "6000 mAh"
  },
  "ram": 4,
  "storage": 32
 },
 {
  "id": "samsung-galaxy-tab-s4",
  "category": "tablet",
  "name": "Samsung Galaxy Tab S4",
  "brand": "Samsung",
  "price": 57900,
  "specs": {
   "Year": "2018",
   "Display": "10.5\" AMOLED",
   "Processor": "Snapdragon 835",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "7300 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "samsung-galaxy-tab-s5e",
  "category": "tablet",
  "name": "Samsung Galaxy Tab S5e",
  "brand": "Samsung",
  "price": 35999,
  "specs": {
   "Year": "2019",
   "Display": "10.5\" AMOLED",
   "Processor": "Snapdragon 670",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "7040 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "samsung-galaxy-tab-s6",
  "category": "tablet",
  "name": "Samsung Galaxy Tab S6",
  "brand": "Samsung",
  "price": 59999,
  "specs": {
   "Year": "2019",
   "Display": "10.5\" AMOLED",
   "Processor": "Snapdragon 855",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "7040 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "samsung-galaxy-tab-s6-lite",
  "category": "tablet",
  "name": "Samsung Galaxy Tab S6 Lite",
  "brand": "Samsung",
  "price": 27999,
  "specs": {
   "Year": "2020",
   "Display": "10.4\" LCD",
   "Processor": "Exynos 9611",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "8 MP",
   "Battery": "7040 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "samsung-galaxy-tab-s7",
  "category": "tablet",
  "name": "Samsung Galaxy Tab S7",
  "brand": "Samsung",
  "price": 55999,
  "specs": {
   "Year": "2020",
   "Display": "11\" LCD 120Hz",
   "Processor": "Snapdragon 865+",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "8000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "samsung-galaxy-tab-s7-plus",
  "category": "tablet",
  "name": "Samsung Galaxy Tab S7+",
  "brand": "Samsung",
  "price": 79999,
  "specs": {
   "Year": "2020",
   "Display": "12.4\" AMOLED 120Hz",
   "Processor": "Snapdragon 865+",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "10090 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "samsung-galaxy-tab-s7-fe",
  "category": "tablet",
  "name": "Samsung Galaxy Tab S7 FE",
  "brand": "Samsung",
  "price": 46999,
  "specs": {
   "Year": "2021",
   "Display": "12.4\" LCD",
   "Processor": "Snapdragon 750G",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "8 MP",
   "Battery": "10090 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "samsung-galaxy-tab-s8",
  "category": "tablet",
  "name": "Samsung Galaxy Tab S8",
  "brand": "Samsung",
  "price": 58999,
  "specs": {
   "Year": "2022",
   "Display": "11\" LCD 120Hz",
   "Processor": "Snapdragon 8 Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "8000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "samsung-galaxy-tab-s8-plus",
  "category": "tablet",
  "name": "Samsung Galaxy Tab S8+",
  "brand": "Samsung",
  "price": 74999,
  "specs": {
   "Year": "2022",
   "Display": "12.4\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "10090 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "samsung-galaxy-tab-s8-ultra",
  "category": "tablet",
  "name": "Samsung Galaxy Tab S8 Ultra",
  "brand": "Samsung",
  "price": 108999,
  "specs": {
   "Year": "2022",
   "Display": "14.6\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "11200 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "samsung-galaxy-tab-s9",
  "category": "tablet",
  "name": "Samsung Galaxy Tab S9",
  "brand": "Samsung",
  "price": 72999,
  "specs": {
   "Year": "2023",
   "Display": "11\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 2",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "8400 mAh",
   "Announced": "Pre-order from 26 July 2023, general availability from 11 August 2023",
   "Bluetooth": "v5.3",
   "Build": "Armor Aluminum reinforced body",
   "CPU": "Qualcomm Snapdragon 8 Gen 2 for Galaxy",
   "Card slot": "microSD up to 1 TB",
   "Colors": "Beige, Graphite",
   "Dimensions": "165.8 x 254.3 x 5.9 mm",
   "Keyboard": "Book Cover Keyboard and Book Cover Keyboard Slim sold separately; S Pen included",
   "Loudspeaker": "Quad stereo speakers, Sound by AKG, Dolby Atmos",
   "Main camera": "Rear 13 MP AF",
   "OS": "Android 13.0",
   "Selfie camera": "Front 12 MP ultra-wide",
   "Technology": "5G model / LTE model / Wi-Fi, market-dependent",
   "USB": "USB Type-C",
   "WLAN": "Wi-Fi 6E, Wi-Fi Direct",
   "Water resistance": "IP68 (S Pen also IP68)",
   "Weight": "498 g Wi-Fi / 500 g 5G"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "samsung-galaxy-tab-s9-plus",
  "category": "tablet",
  "name": "Samsung Galaxy Tab S9+",
  "brand": "Samsung",
  "price": 90999,
  "specs": {
   "Year": "2023",
   "Display": "12.4\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 2",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "13 MP",
   "Battery": "10090 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "samsung-galaxy-tab-s9-ultra",
  "category": "tablet",
  "name": "Samsung Galaxy Tab S9 Ultra",
  "brand": "Samsung",
  "price": 108999,
  "specs": {
   "Year": "2023",
   "Display": "14.6\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Gen 2",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "13 MP",
   "Battery": "11200 mAh",
   "3.5mm jack": "No",
   "Announced": "2023, July 26",
   "Build": "Aluminium body",
   "Card slot": "microSDXC",
   "Charging": "45W fast charging",
   "Colors": "Beige, Graphite",
   "Dimensions": "326.4 x 208.6 x 5.5 mm",
   "Main camera": "13 MP wide f/2.0 + 8 MP ultrawide f/2.2",
   "OS": "Android 13, One UI 5.1",
   "Ports": "USB-C",
   "Resolution": "2960 x 1848 pixels",
   "SIM": "Nano-SIM/eSIM (cellular models)",
   "Selfie camera": "12 MP wide f/2.2 + 12 MP ultrawide f/2.4",
   "Selfie video": "4K at 30/60fps",
   "Technology": "Wi-Fi; cellular models 5G/LTE",
   "USB": "USB-C",
   "Video": "4K at 30/60fps",
   "Water resistance": "IP68",
   "Weight": "732 g (Wi-Fi), 737 g (5G)"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "samsung-galaxy-tab-s9-fe",
  "category": "tablet",
  "name": "Samsung Galaxy Tab S9 FE",
  "brand": "Samsung",
  "price": 36999,
  "specs": {
   "Year": "2023",
   "Display": "10.9\" LCD 90Hz",
   "Processor": "Exynos 1380",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "8 MP",
   "Battery": "8000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "samsung-galaxy-tab-s9-fe-plus",
  "category": "tablet",
  "name": "Samsung Galaxy Tab S9 FE+",
  "brand": "Samsung",
  "price": 46999,
  "specs": {
   "Year": "2023",
   "Display": "12.4\" LCD 90Hz",
   "Processor": "Exynos 1380",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "8 MP",
   "Battery": "10090 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "samsung-galaxy-tab-s10-plus",
  "category": "tablet",
  "name": "Samsung Galaxy Tab S10+",
  "brand": "Samsung",
  "price": 90999,
  "specs": {
   "Year": "2024",
   "Display": "12.4\" AMOLED 120Hz",
   "Processor": "Dimensity 9300+",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "13 MP",
   "Battery": "10090 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "samsung-galaxy-tab-s10-ultra",
  "category": "tablet",
  "name": "Samsung Galaxy Tab S10 Ultra",
  "brand": "Samsung",
  "price": 108999,
  "specs": {
   "Year": "2024",
   "Display": "14.6\" AMOLED 120Hz",
   "Processor": "Dimensity 9300+",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "13 MP",
   "Battery": "11200 mAh",
   "3.5mm jack": "No",
   "Announced": "2024, September 26",
   "Build": "Aluminium body",
   "Card slot": "microSDXC",
   "Charging": "45W fast charging",
   "Colors": "Moonstone Gray, Platinum Silver",
   "Dimensions": "326.4 x 208.6 x 5.4 mm",
   "Main camera": "13 MP wide f/2.0 + 8 MP ultrawide f/2.2",
   "OS": "Android 14, One UI 6.1.1",
   "Ports": "USB-C",
   "Resolution": "2960 x 1848 pixels",
   "SIM": "Nano-SIM/eSIM (cellular models)",
   "Selfie camera": "12 MP wide + 12 MP ultrawide",
   "Selfie video": "4K at 30fps",
   "Technology": "Wi-Fi; cellular models 5G/LTE",
   "USB": "USB-C",
   "Video": "4K at 30fps",
   "Water resistance": "IP68",
   "Weight": "718 g (Wi-Fi), 723 g (5G)"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "samsung-galaxy-tab-s10-fe",
  "category": "tablet",
  "name": "Samsung Galaxy Tab S10 FE",
  "brand": "Samsung",
  "price": 42999,
  "specs": {
   "Year": "2025",
   "Display": "10.9\" LCD 90Hz",
   "Processor": "Exynos 1580",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "8000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "samsung-galaxy-tab-s10-fe-plus",
  "category": "tablet",
  "name": "Samsung Galaxy Tab S10 FE+",
  "brand": "Samsung",
  "price": 55999,
  "specs": {
   "Year": "2025",
   "Display": "13.1\" LCD 90Hz",
   "Processor": "Exynos 1580",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "10090 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "samsung-galaxy-tab-s11",
  "category": "tablet",
  "name": "Samsung Galaxy Tab S11",
  "brand": "Samsung",
  "price": 80999,
  "specs": {
   "Year": "2025",
   "Display": "11\" AMOLED 120Hz",
   "Processor": "Dimensity 9400+",
   "RAM": "12 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "8400 mAh"
  },
  "ram": 12,
  "storage": 128
 },
 {
  "id": "samsung-galaxy-tab-s11-ultra",
  "category": "tablet",
  "name": "Samsung Galaxy Tab S11 Ultra",
  "brand": "Samsung",
  "price": 110999,
  "specs": {
   "Year": "2025",
   "Display": "14.6\" AMOLED 120Hz",
   "Processor": "Dimensity 9400+",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "13 MP",
   "Battery": "11600 mAh",
   "3.5mm jack": "No",
   "Announced": "2025, September 4",
   "Build": "Aluminium body",
   "Card slot": "microSDXC",
   "Charging": "45W USB PD",
   "Colors": "Gray, Silver",
   "Dimensions": "326.3 x 208.5 x 5.1 mm",
   "Main camera": "13 MP wide f/2.0 + 8 MP ultrawide f/2.2",
   "OS": "Android 16, One UI 8",
   "Ports": "USB-C",
   "Resolution": "2960 x 1848 pixels",
   "SIM": "Nano-SIM/eSIM (cellular models)",
   "Selfie camera": "12 MP ultrawide f/2.2",
   "Selfie video": "4K at 30fps",
   "Technology": "Wi-Fi; cellular models 5G/LTE",
   "USB": "USB-C",
   "Video": "4K at 30fps",
   "Water resistance": "IP68",
   "Weight": "692 g (Wi-Fi), 695 g (5G)"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "samsung-galaxy-tab-a-8-0-2015",
  "category": "tablet",
  "name": "Samsung Galaxy Tab A 8.0 (2015)",
  "brand": "Samsung",
  "price": 20900,
  "specs": {
   "Year": "2015",
   "Display": "8\" LCD",
   "Processor": "Snapdragon 410",
   "RAM": "1.5 GB",
   "Storage": "16 GB",
   "Camera": "5 MP",
   "Battery": "4200 mAh"
  },
  "ram": 1.5,
  "storage": 16
 },
 {
  "id": "samsung-galaxy-tab-a-9-7",
  "category": "tablet",
  "name": "Samsung Galaxy Tab A 9.7",
  "brand": "Samsung",
  "price": 25900,
  "specs": {
   "Year": "2015",
   "Display": "9.7\" LCD",
   "Processor": "Snapdragon 410",
   "RAM": "1.5 GB",
   "Storage": "16 GB",
   "Camera": "5 MP",
   "Battery": "6000 mAh"
  },
  "ram": 1.5,
  "storage": 16
 },
 {
  "id": "samsung-galaxy-tab-a-10-1-2016",
  "category": "tablet",
  "name": "Samsung Galaxy Tab A 10.1 (2016)",
  "brand": "Samsung",
  "price": 17990,
  "specs": {
   "Year": "2016",
   "Display": "10.1\" LCD",
   "Processor": "Exynos 7870",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "7300 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "samsung-galaxy-tab-a-8-0-2017",
  "category": "tablet",
  "name": "Samsung Galaxy Tab A 8.0 (2017)",
  "brand": "Samsung",
  "price": 17990,
  "specs": {
   "Year": "2017",
   "Display": "8\" LCD",
   "Processor": "Snapdragon 425",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "5000 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "samsung-galaxy-tab-a-10-5",
  "category": "tablet",
  "name": "Samsung Galaxy Tab A 10.5",
  "brand": "Samsung",
  "price": 26990,
  "specs": {
   "Year": "2018",
   "Display": "10.5\" LCD",
   "Processor": "Snapdragon 450",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "8 MP",
   "Battery": "7300 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "samsung-galaxy-tab-a-8-0-2019",
  "category": "tablet",
  "name": "Samsung Galaxy Tab A 8.0 (2019)",
  "brand": "Samsung",
  "price": 9999,
  "specs": {
   "Year": "2019",
   "Display": "8\" LCD",
   "Processor": "Snapdragon 429",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "8 MP",
   "Battery": "5100 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "samsung-galaxy-tab-a-10-1-2019",
  "category": "tablet",
  "name": "Samsung Galaxy Tab A 10.1 (2019)",
  "brand": "Samsung",
  "price": 14999,
  "specs": {
   "Year": "2019",
   "Display": "10.1\" LCD",
   "Processor": "Exynos 7904",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "8 MP",
   "Battery": "6150 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "samsung-galaxy-tab-a7",
  "category": "tablet",
  "name": "Samsung Galaxy Tab A7",
  "brand": "Samsung",
  "price": 17999,
  "specs": {
   "Year": "2020",
   "Display": "10.4\" LCD",
   "Processor": "Snapdragon 662",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "8 MP",
   "Battery": "7040 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "samsung-galaxy-tab-a7-lite",
  "category": "tablet",
  "name": "Samsung Galaxy Tab A7 Lite",
  "brand": "Samsung",
  "price": 11999,
  "specs": {
   "Year": "2021",
   "Display": "8.7\" LCD",
   "Processor": "Helio P22T",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "8 MP",
   "Battery": "5100 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "samsung-galaxy-tab-a8",
  "category": "tablet",
  "name": "Samsung Galaxy Tab A8",
  "brand": "Samsung",
  "price": 17999,
  "specs": {
   "Year": "2022",
   "Display": "10.5\" LCD",
   "Processor": "Unisoc T618",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "8 MP",
   "Battery": "7040 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "samsung-galaxy-tab-a9",
  "category": "tablet",
  "name": "Samsung Galaxy Tab A9",
  "brand": "Samsung",
  "price": 12999,
  "specs": {
   "Year": "2023",
   "Display": "8.7\" LCD 60Hz",
   "Processor": "Helio G99",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "8 MP",
   "Battery": "5100 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "samsung-galaxy-tab-a9-plus",
  "category": "tablet",
  "name": "Samsung Galaxy Tab A9+",
  "brand": "Samsung",
  "price": 20999,
  "specs": {
   "Year": "2023",
   "Display": "11\" LCD 90Hz",
   "Processor": "Snapdragon 695",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "8 MP",
   "Battery": "7040 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "samsung-galaxy-tab-a11",
  "category": "tablet",
  "name": "Samsung Galaxy Tab A11",
  "brand": "Samsung",
  "price": 12999,
  "specs": {
   "Year": "2025",
   "Display": "8.7\" LCD 90Hz",
   "Processor": "Helio G99",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "8 MP",
   "Battery": "5100 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "xiaomi-mi-pad",
  "category": "tablet",
  "name": "Xiaomi Mi Pad",
  "brand": "Xiaomi",
  "price": 12999,
  "specs": {
   "Year": "2014",
   "Display": "7.9\" LCD",
   "Processor": "Tegra K1",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "6700 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "xiaomi-mi-pad-2",
  "category": "tablet",
  "name": "Xiaomi Mi Pad 2",
  "brand": "Xiaomi",
  "price": 12999,
  "specs": {
   "Year": "2015",
   "Display": "7.9\" LCD",
   "Processor": "Intel Atom X5-Z8500",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "6190 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "xiaomi-mi-pad-3",
  "category": "tablet",
  "name": "Xiaomi Mi Pad 3",
  "brand": "Xiaomi",
  "price": 14999,
  "specs": {
   "Year": "2017",
   "Display": "7.9\" LCD",
   "Processor": "MediaTek MT8176",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "6600 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "xiaomi-mi-pad-4",
  "category": "tablet",
  "name": "Xiaomi Mi Pad 4",
  "brand": "Xiaomi",
  "price": 14999,
  "specs": {
   "Year": "2018",
   "Display": "8\" LCD",
   "Processor": "Snapdragon 660",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "13 MP",
   "Battery": "6000 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "xiaomi-pad-5",
  "category": "tablet",
  "name": "Xiaomi Pad 5",
  "brand": "Xiaomi",
  "price": 26999,
  "specs": {
   "Year": "2021",
   "Display": "11\" LCD 120Hz",
   "Processor": "Snapdragon 860",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "8720 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "xiaomi-pad-5-pro",
  "category": "tablet",
  "name": "Xiaomi Pad 5 Pro",
  "brand": "Xiaomi",
  "price": 34999,
  "specs": {
   "Year": "2021",
   "Display": "11\" LCD 120Hz",
   "Processor": "Snapdragon 870",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "8600 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "xiaomi-pad-6",
  "category": "tablet",
  "name": "Xiaomi Pad 6",
  "brand": "Xiaomi",
  "price": 26999,
  "specs": {
   "Year": "2023",
   "Display": "11\" LCD 144Hz",
   "Processor": "Snapdragon 870",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "8840 mAh",
   "Bluetooth": "5.2",
   "CPU": "Snapdragon 870 Mobile Platform, 7 nm",
   "Charging": "33 W wired, QC4/QC3+/PD3.0",
   "Colors": "Gravity Gray, Champagne, Mist Blue",
   "Dimensions": "253.95 x 165.18 x 6.51 mm",
   "Keyboard": "Xiaomi Pad 6 Keyboard",
   "Loudspeaker": "4 speakers, Dolby Atmos",
   "Main camera": "Rear 13 MP f/2.2 PDAF",
   "OS": "MIUI 14 for Pad, Android 13",
   "Protection": "Corning Gorilla Glass 3",
   "Resolution": "2880 x 1800 LCD, 144 Hz",
   "Selfie camera": "8 MP f/2.2",
   "Selfie video": "1080p@30fps, 720p@30fps",
   "Sensors": "Accelerometer, gyroscope, ambient light, hall",
   "USB": "Type-C, USB 3.2 Gen 1 5Gbps",
   "Video": "Rear 4K@30fps, 1080p@30fps, 720p@30fps",
   "WLAN": "Wi-Fi 6/5/4, 802.11a/b/g, 2.4/5 GHz",
   "Weight": "490 g"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "xiaomi-pad-6-pro",
  "category": "tablet",
  "name": "Xiaomi Pad 6 Pro",
  "brand": "Xiaomi",
  "price": 39999,
  "specs": {
   "Year": "2023",
   "Display": "11\" LCD 144Hz",
   "Processor": "Snapdragon 8+ Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "8600 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "xiaomi-pad-6-max",
  "category": "tablet",
  "name": "Xiaomi Pad 6 Max",
  "brand": "Xiaomi",
  "price": 49999,
  "specs": {
   "Year": "2023",
   "Display": "14\" LCD 120Hz",
   "Processor": "Snapdragon 8+ Gen 1",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "10000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "xiaomi-pad-6s-pro",
  "category": "tablet",
  "name": "Xiaomi Pad 6S Pro",
  "brand": "Xiaomi",
  "price": 44999,
  "specs": {
   "Year": "2024",
   "Display": "12.4\" LCD 144Hz",
   "Processor": "Snapdragon 8 Gen 2",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "50 MP",
   "Battery": "10000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "xiaomi-pad-7",
  "category": "tablet",
  "name": "Xiaomi Pad 7",
  "brand": "Xiaomi",
  "price": 27999,
  "specs": {
   "Year": "2024",
   "Display": "11.2\" LCD 144Hz",
   "Processor": "Snapdragon 7+ Gen 3",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "8850 mAh",
   "Bluetooth": "5.4",
   "CPU": "Snapdragon 7+ Gen 3 Mobile Platform, up to 2.8 GHz, 8-core, 4 nm",
   "Charging": "45 W wired, QC3+/PD3.0",
   "Colors": "Graphite Grey, Mirage Purple, Sage Green",
   "Dimensions": "251.22 x 173.42 x 6.18 mm",
   "Loudspeaker": "4 speakers, Dolby Atmos, Hi-Res Audio",
   "Main camera": "Rear 13 MP f/2.2 PDAF",
   "OS": "Xiaomi HyperOS 2, Android 15",
   "Protection": "Corning Gorilla Glass 3",
   "Resolution": "3200 x 2136 LCD, 144 Hz AdaptiveSync",
   "Selfie camera": "8 MP ultra-wide f/2.28",
   "Selfie video": "1080p@30fps, 720p@30fps",
   "Sensors": "Acceleration, gyroscope, ambient light, color temperature, electronic compass, hall, flicker, geomagnetic, proximity, infrared remote",
   "USB": "Type-C, USB 3.2 Gen 1 data transfer",
   "Video": "Rear 2160p@30fps, 1080p@30/60fps, 720p@30fps",
   "WLAN": "Wi-Fi 6e/5/4, 802.11a/b/g, 2.4/5 GHz, 2x2 MIMO, Wi-Fi Direct, Miracast",
   "Weight": "500 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "xiaomi-pad-7-pro",
  "category": "tablet",
  "name": "Xiaomi Pad 7 Pro",
  "brand": "Xiaomi",
  "price": 32999,
  "specs": {
   "Year": "2024",
   "Display": "11.2\" LCD 144Hz",
   "Processor": "Snapdragon 8s Gen 3",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "50 MP",
   "Battery": "8850 mAh",
   "3.5mm jack": "No",
   "Announced": "2024, October 29",
   "Card slot": "No",
   "Charging": "67W HyperCharge",
   "Colors": "Gray, Blue, Green",
   "Dimensions": "251.22 x 173.42 x 6.18 mm",
   "Main camera": "50 MP f/1.8",
   "OS": "HyperOS 2",
   "Ports": "USB-C",
   "Resolution": "3200 x 2136 pixels",
   "SIM": "No",
   "Selfie camera": "32 MP f/2.2",
   "Selfie video": "1080p at 30fps",
   "Sensors": "Accelerometer, gyro, ambient light, hall, side fingerprint, compass, proximity",
   "Technology": "Wi-Fi only",
   "USB": "USB Type-C 3.2 Gen 1",
   "Video": "4K at 30/60fps",
   "WLAN": "Wi-Fi 6E",
   "Weight": "500 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "redmi-pad",
  "category": "tablet",
  "name": "Redmi Pad",
  "brand": "Redmi",
  "price": 14999,
  "specs": {
   "Year": "2022",
   "Display": "10.61\" LCD 90Hz",
   "Processor": "Helio G99",
   "RAM": "3 GB",
   "Storage": "64 GB",
   "Camera": "8 MP",
   "Battery": "8000 mAh"
  },
  "ram": 3,
  "storage": 64
 },
 {
  "id": "redmi-pad-se",
  "category": "tablet",
  "name": "Redmi Pad SE",
  "brand": "Redmi",
  "price": 12999,
  "specs": {
   "Year": "2023",
   "Display": "11\" LCD 90Hz",
   "Processor": "Snapdragon 680",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "8 MP",
   "Battery": "8000 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "redmi-pad-pro",
  "category": "tablet",
  "name": "Redmi Pad Pro",
  "brand": "Redmi",
  "price": 21999,
  "specs": {
   "Year": "2024",
   "Display": "12.1\" LCD 120Hz",
   "Processor": "Snapdragon 7s Gen 2",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "8 MP",
   "Battery": "10000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "poco-pad",
  "category": "tablet",
  "name": "Poco Pad",
  "brand": "Poco",
  "price": 23999,
  "specs": {
   "Year": "2024",
   "Display": "12.1\" LCD 120Hz",
   "Processor": "Snapdragon 7s Gen 2",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "8 MP",
   "Battery": "10000 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "oneplus-pad",
  "category": "tablet",
  "name": "OnePlus Pad",
  "brand": "OnePlus",
  "price": 37999,
  "specs": {
   "Year": "2023",
   "Display": "11.61\" LCD 144Hz",
   "Processor": "Dimensity 9000",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "9510 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oneplus-pad-go",
  "category": "tablet",
  "name": "OnePlus Pad Go",
  "brand": "OnePlus",
  "price": 19999,
  "specs": {
   "Year": "2023",
   "Display": "11.35\" LCD 90Hz",
   "Processor": "Helio G99",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "8 MP",
   "Battery": "8000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oneplus-pad-2",
  "category": "tablet",
  "name": "OnePlus Pad 2",
  "brand": "OnePlus",
  "price": 39999,
  "specs": {
   "Year": "2024",
   "Display": "12.1\" LCD 144Hz",
   "Processor": "Snapdragon 8 Gen 3",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "9510 mAh",
   "Announced": "16 July 2024",
   "Bluetooth": "5.4",
   "CPU": "Qualcomm Snapdragon 8 Gen 3, octa-core",
   "Card slot": "None",
   "Charging": "67 W SUPERVOOC",
   "Colors": "Nimbus Gray",
   "Dimensions": "268.66 x 195.06 x 6.49 mm",
   "GPU": "Adreno 750",
   "Loudspeaker": "Stereo speakers, 6 speakers",
   "Main camera": "Rear 13 MP, LED flash",
   "OS": "Android 14 with OxygenOS 14.1",
   "Resolution": "2120 x 3000 IPS LCD, 144 Hz, Dolby Vision",
   "SIM": "Unsupported, no cellular connectivity",
   "Selfie camera": "8 MP",
   "Selfie video": "1080p@30fps",
   "Sensors": "Accelerometer, gyroscope, compass, color spectrum",
   "USB": "Type-C, USB 3.2 Gen 1",
   "Video": "Rear 4K@30fps, 1080p@30fps, gyro-EIS",
   "WLAN": "Wi-Fi 7",
   "Water resistance": "Unsupported",
   "Weight": "584 g"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "oneplus-pad-3",
  "category": "tablet",
  "name": "OnePlus Pad 3",
  "brand": "OnePlus",
  "price": 47999,
  "specs": {
   "Year": "2025",
   "Display": "13.2\" LCD 144Hz",
   "Processor": "Snapdragon 8 Elite",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "13 MP",
   "Battery": "12140 mAh",
   "3.5mm jack": "No",
   "Announced": "2025, June 5",
   "Build": "Metal unibody",
   "Card slot": "No",
   "Charging": "80W fast charging",
   "Colors": "Storm Blue, Frosted Silver",
   "Dimensions": "289.61 x 209.66 x 5.97 mm",
   "Keyboard": "Smart Keyboard support (optional)",
   "Loudspeaker": "Eight speakers",
   "Main camera": "13 MP",
   "OS": "Android 15, OxygenOS 15",
   "Ports": "USB-C",
   "Resolution": "3392 x 2400 pixels",
   "SIM": "No",
   "Selfie camera": "8 MP",
   "Selfie video": "1080p at 30fps",
   "Technology": "Wi-Fi only",
   "USB": "USB-C",
   "Video": "4K at 30fps",
   "Weight": "675 g"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "realme-pad",
  "category": "tablet",
  "name": "Realme Pad",
  "brand": "Realme",
  "price": 13999,
  "specs": {
   "Year": "2021",
   "Display": "10.4\" LCD",
   "Processor": "Helio G80",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "8 MP",
   "Battery": "7100 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "realme-pad-mini",
  "category": "tablet",
  "name": "Realme Pad Mini",
  "brand": "Realme",
  "price": 10999,
  "specs": {
   "Year": "2022",
   "Display": "8.7\" LCD",
   "Processor": "Unisoc T616",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "8 MP",
   "Battery": "6400 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "realme-pad-x",
  "category": "tablet",
  "name": "Realme Pad X",
  "brand": "Realme",
  "price": 19999,
  "specs": {
   "Year": "2022",
   "Display": "11\" LCD",
   "Processor": "Snapdragon 695",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "8340 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "realme-pad-2",
  "category": "tablet",
  "name": "Realme Pad 2",
  "brand": "Realme",
  "price": 19999,
  "specs": {
   "Year": "2023",
   "Display": "11.5\" LCD 120Hz",
   "Processor": "Helio G99",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "8 MP",
   "Battery": "8360 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "oppo-pad",
  "category": "tablet",
  "name": "Oppo Pad",
  "brand": "Oppo",
  "price": 34999,
  "specs": {
   "Year": "2022",
   "Display": "11\" LCD 120Hz",
   "Processor": "Snapdragon 870",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "8360 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "oppo-pad-air",
  "category": "tablet",
  "name": "Oppo Pad Air",
  "brand": "Oppo",
  "price": 16999,
  "specs": {
   "Year": "2022",
   "Display": "10.36\" LCD",
   "Processor": "Snapdragon 680",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "8 MP",
   "Battery": "7100 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "oppo-pad-2",
  "category": "tablet",
  "name": "Oppo Pad 2",
  "brand": "Oppo",
  "price": 39999,
  "specs": {
   "Year": "2023",
   "Display": "11.61\" LCD 144Hz",
   "Processor": "Dimensity 9000",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "13 MP",
   "Battery": "9510 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "oppo-pad-neo",
  "category": "tablet",
  "name": "Oppo Pad Neo",
  "brand": "Oppo",
  "price": 17999,
  "specs": {
   "Year": "2024",
   "Display": "11.4\" LCD 90Hz",
   "Processor": "Helio G99",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "8 MP",
   "Battery": "8000 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "oppo-pad-3-pro",
  "category": "tablet",
  "name": "Oppo Pad 3 Pro",
  "brand": "Oppo",
  "price": 47999,
  "specs": {
   "Year": "2024",
   "Display": "12.1\" LCD 144Hz",
   "Processor": "Snapdragon 8 Gen 3",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "13 MP",
   "Battery": "9510 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "vivo-pad",
  "category": "tablet",
  "name": "Vivo Pad",
  "brand": "Vivo",
  "price": 32999,
  "specs": {
   "Year": "2022",
   "Display": "11\" LCD 120Hz",
   "Processor": "Snapdragon 870",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "8040 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-pad-2",
  "category": "tablet",
  "name": "Vivo Pad 2",
  "brand": "Vivo",
  "price": 39999,
  "specs": {
   "Year": "2023",
   "Display": "12.1\" LCD 144Hz",
   "Processor": "Dimensity 9000",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "10000 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "vivo-pad-3-pro",
  "category": "tablet",
  "name": "Vivo Pad 3 Pro",
  "brand": "Vivo",
  "price": 47999,
  "specs": {
   "Year": "2024",
   "Display": "13\" LCD 144Hz",
   "Processor": "Dimensity 9300",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "13 MP",
   "Battery": "11500 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "iqoo-pad-2-pro",
  "category": "tablet",
  "name": "iQOO Pad 2 Pro",
  "brand": "iQOO",
  "price": 47999,
  "specs": {
   "Year": "2024",
   "Display": "13\" LCD 144Hz",
   "Processor": "Dimensity 9300+",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "13 MP",
   "Battery": "11500 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "lenovo-tab-m8",
  "category": "tablet",
  "name": "Lenovo Tab M8",
  "brand": "Lenovo",
  "price": 9999,
  "specs": {
   "Year": "2019",
   "Display": "8\" LCD",
   "Processor": "Helio A22",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "5 MP",
   "Battery": "5000 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "lenovo-tab-m10",
  "category": "tablet",
  "name": "Lenovo Tab M10",
  "brand": "Lenovo",
  "price": 13999,
  "specs": {
   "Year": "2019",
   "Display": "10.1\" LCD",
   "Processor": "Snapdragon 450",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "5 MP",
   "Battery": "4850 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "lenovo-tab-p11",
  "category": "tablet",
  "name": "Lenovo Tab P11",
  "brand": "Lenovo",
  "price": 24999,
  "specs": {
   "Year": "2021",
   "Display": "11\" LCD",
   "Processor": "Snapdragon 662",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "13 MP",
   "Battery": "7500 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "lenovo-tab-p11-pro",
  "category": "tablet",
  "name": "Lenovo Tab P11 Pro",
  "brand": "Lenovo",
  "price": 44999,
  "specs": {
   "Year": "2020",
   "Display": "11.5\" OLED",
   "Processor": "Snapdragon 730G",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "8600 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "lenovo-yoga-tab-11",
  "category": "tablet",
  "name": "Lenovo Yoga Tab 11",
  "brand": "Lenovo",
  "price": 29999,
  "specs": {
   "Year": "2021",
   "Display": "11\" LCD",
   "Processor": "Helio G90T",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "8 MP",
   "Battery": "7500 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "lenovo-yoga-tab-13",
  "category": "tablet",
  "name": "Lenovo Yoga Tab 13",
  "brand": "Lenovo",
  "price": 49999,
  "specs": {
   "Year": "2021",
   "Display": "13\" LCD",
   "Processor": "Snapdragon 870",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "8 MP",
   "Battery": "10200 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "lenovo-tab-p12-pro",
  "category": "tablet",
  "name": "Lenovo Tab P12 Pro",
  "brand": "Lenovo",
  "price": 59999,
  "specs": {
   "Year": "2021",
   "Display": "12.6\" AMOLED 120Hz",
   "Processor": "Snapdragon 870",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "13 MP",
   "Battery": "10200 mAh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "lenovo-tab-m9",
  "category": "tablet",
  "name": "Lenovo Tab M9",
  "brand": "Lenovo",
  "price": 12999,
  "specs": {
   "Year": "2023",
   "Display": "9\" LCD",
   "Processor": "Helio G80",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "8 MP",
   "Battery": "5100 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "lenovo-tab-extreme",
  "category": "tablet",
  "name": "Lenovo Tab Extreme",
  "brand": "Lenovo",
  "price": 89999,
  "specs": {
   "Year": "2023",
   "Display": "14.5\" OLED 120Hz",
   "Processor": "Dimensity 9000",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "13 MP",
   "Battery": "12300 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "lenovo-tab-p12",
  "category": "tablet",
  "name": "Lenovo Tab P12",
  "brand": "Lenovo",
  "price": 27999,
  "specs": {
   "Year": "2023",
   "Display": "12.7\" LCD 60Hz",
   "Processor": "Dimensity 7050",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "8 MP",
   "Battery": "10200 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "lenovo-tab-m11",
  "category": "tablet",
  "name": "Lenovo Tab M11",
  "brand": "Lenovo",
  "price": 17999,
  "specs": {
   "Year": "2024",
   "Display": "11\" LCD 90Hz",
   "Processor": "Helio G88",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "8 MP",
   "Battery": "7040 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "lenovo-tab-plus",
  "category": "tablet",
  "name": "Lenovo Tab Plus",
  "brand": "Lenovo",
  "price": 22999,
  "specs": {
   "Year": "2024",
   "Display": "11.5\" LCD 90Hz",
   "Processor": "Helio G99",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "8 MP",
   "Battery": "8600 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "lenovo-legion-tab",
  "category": "tablet",
  "name": "Lenovo Legion Tab",
  "brand": "Lenovo",
  "price": 42999,
  "specs": {
   "Year": "2024",
   "Display": "8.8\" LCD 144Hz",
   "Processor": "Snapdragon 8+ Gen 1",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "13 MP",
   "Battery": "6550 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "lenovo-yoga-tab-plus",
  "category": "tablet",
  "name": "Lenovo Yoga Tab Plus",
  "brand": "Lenovo",
  "price": 54999,
  "specs": {
   "Year": "2025",
   "Display": "12.7\" LCD 144Hz",
   "Processor": "Snapdragon 8 Gen 3",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "13 MP",
   "Battery": "10200 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "honor-pad-8",
  "category": "tablet",
  "name": "Honor Pad 8",
  "brand": "Honor",
  "price": 19999,
  "specs": {
   "Year": "2022",
   "Display": "12\" LCD",
   "Processor": "Snapdragon 680",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "5 MP",
   "Battery": "7250 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "honor-pad-x8",
  "category": "tablet",
  "name": "Honor Pad X8",
  "brand": "Honor",
  "price": 11999,
  "specs": {
   "Year": "2022",
   "Display": "10.1\" LCD",
   "Processor": "Helio G80",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "5 MP",
   "Battery": "5100 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "honor-pad-x9",
  "category": "tablet",
  "name": "Honor Pad X9",
  "brand": "Honor",
  "price": 14999,
  "specs": {
   "Year": "2023",
   "Display": "11.5\" LCD 120Hz",
   "Processor": "Snapdragon 685",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "5 MP",
   "Battery": "7250 mAh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "honor-pad-9",
  "category": "tablet",
  "name": "Honor Pad 9",
  "brand": "Honor",
  "price": 24999,
  "specs": {
   "Year": "2023",
   "Display": "12.1\" LCD 120Hz",
   "Processor": "Snapdragon 6 Gen 1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "8300 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "honor-magicpad-2",
  "category": "tablet",
  "name": "Honor MagicPad 2",
  "brand": "Honor",
  "price": 44999,
  "specs": {
   "Year": "2024",
   "Display": "12.3\" OLED 144Hz",
   "Processor": "Snapdragon 8s Gen 3",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "13 MP",
   "Battery": "10050 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "honor-pad-v9",
  "category": "tablet",
  "name": "Honor Pad V9",
  "brand": "Honor",
  "price": 34999,
  "specs": {
   "Year": "2024",
   "Display": "11.5\" LCD 144Hz",
   "Processor": "Dimensity 8350",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "10100 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "huawei-matepad-t10",
  "category": "tablet",
  "name": "Huawei MatePad T10",
  "brand": "Huawei",
  "price": 13999,
  "specs": {
   "Year": "2020",
   "Display": "9.7\" LCD",
   "Processor": "Kirin 710A",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "5 MP",
   "Battery": "5100 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "huawei-matepad-10-4",
  "category": "tablet",
  "name": "Huawei MatePad 10.4",
  "brand": "Huawei",
  "price": 27999,
  "specs": {
   "Year": "2020",
   "Display": "10.4\" LCD",
   "Processor": "Kirin 820",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "8 MP",
   "Battery": "7250 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "huawei-matepad-11",
  "category": "tablet",
  "name": "Huawei MatePad 11",
  "brand": "Huawei",
  "price": 34999,
  "specs": {
   "Year": "2021",
   "Display": "10.95\" LCD 120Hz",
   "Processor": "Snapdragon 865",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "7250 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "huawei-matepad-se",
  "category": "tablet",
  "name": "Huawei MatePad SE",
  "brand": "Huawei",
  "price": 14999,
  "specs": {
   "Year": "2022",
   "Display": "10.4\" LCD",
   "Processor": "Kirin 710A",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "5 MP",
   "Battery": "5100 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "huawei-matepad-11-5",
  "category": "tablet",
  "name": "Huawei MatePad 11.5",
  "brand": "Huawei",
  "price": 24999,
  "specs": {
   "Year": "2023",
   "Display": "11.5\" LCD 120Hz",
   "Processor": "Snapdragon 7 Gen 1",
   "RAM": "6 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "7700 mAh"
  },
  "ram": 6,
  "storage": 128
 },
 {
  "id": "huawei-matepad-pro-11",
  "category": "tablet",
  "name": "Huawei MatePad Pro 11",
  "brand": "Huawei",
  "price": 49999,
  "specs": {
   "Year": "2022",
   "Display": "11\" OLED 120Hz",
   "Processor": "Snapdragon 888",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "13 MP",
   "Battery": "8300 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "huawei-matepad-pro-13-2",
  "category": "tablet",
  "name": "Huawei MatePad Pro 13.2",
  "brand": "Huawei",
  "price": 74999,
  "specs": {
   "Year": "2023",
   "Display": "13.2\" OLED 144Hz",
   "Processor": "Kirin 9000s",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "13 MP",
   "Battery": "10100 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "huawei-matepad-pro-12-2",
  "category": "tablet",
  "name": "Huawei MatePad Pro 12.2",
  "brand": "Huawei",
  "price": 64999,
  "specs": {
   "Year": "2024",
   "Display": "12.2\" OLED 144Hz",
   "Processor": "Kirin 9000s",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "13 MP",
   "Battery": "10100 mAh"
  },
  "ram": 12,
  "storage": 256
 },
 {
  "id": "amazon-fire-7-2019",
  "category": "tablet",
  "name": "Amazon Fire 7 (2019)",
  "brand": "Amazon",
  "price": 5999,
  "specs": {
   "Year": "2019",
   "Display": "7\" LCD",
   "Processor": "MediaTek MT8163",
   "RAM": "1 GB",
   "Storage": "16 GB",
   "Camera": "2 MP",
   "Battery": "2980 mAh"
  },
  "ram": 1,
  "storage": 16
 },
 {
  "id": "amazon-fire-hd-8-2020",
  "category": "tablet",
  "name": "Amazon Fire HD 8 (2020)",
  "brand": "Amazon",
  "price": 8999,
  "specs": {
   "Year": "2020",
   "Display": "8\" LCD",
   "Processor": "MediaTek MT8168",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "2 MP",
   "Battery": "4750 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "amazon-fire-hd-10-2021",
  "category": "tablet",
  "name": "Amazon Fire HD 10 (2021)",
  "brand": "Amazon",
  "price": 14999,
  "specs": {
   "Year": "2021",
   "Display": "10.1\" LCD",
   "Processor": "Helio P60T",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "5 MP",
   "Battery": "6300 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "amazon-fire-7-2022",
  "category": "tablet",
  "name": "Amazon Fire 7 (2022)",
  "brand": "Amazon",
  "price": 6999,
  "specs": {
   "Year": "2022",
   "Display": "7\" LCD",
   "Processor": "MediaTek MT8168",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "2 MP",
   "Battery": "2980 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "amazon-fire-hd-8-2022",
  "category": "tablet",
  "name": "Amazon Fire HD 8 (2022)",
  "brand": "Amazon",
  "price": 9999,
  "specs": {
   "Year": "2022",
   "Display": "8\" LCD",
   "Processor": "MediaTek MT8169",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "2 MP",
   "Battery": "4750 mAh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "amazon-fire-max-11",
  "category": "tablet",
  "name": "Amazon Fire Max 11",
  "brand": "Amazon",
  "price": 24999,
  "specs": {
   "Year": "2023",
   "Display": "11\" LCD",
   "Processor": "MediaTek MT8188J",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "8 MP",
   "Battery": "7500 mAh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "amazon-fire-hd-10-2023",
  "category": "tablet",
  "name": "Amazon Fire HD 10 (2023)",
  "brand": "Amazon",
  "price": 15999,
  "specs": {
   "Year": "2023",
   "Display": "10.1\" LCD",
   "Processor": "Helio P60T",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "5 MP",
   "Battery": "6300 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "google-nexus-7-2012",
  "category": "tablet",
  "name": "Google Nexus 7 (2012)",
  "brand": "Google",
  "price": 15999,
  "specs": {
   "Year": "2012",
   "Display": "7\" LCD",
   "Processor": "Tegra 3",
   "RAM": "1 GB",
   "Storage": "8 GB",
   "Camera": "No camera",
   "Battery": "4325 mAh"
  },
  "ram": 1,
  "storage": 8
 },
 {
  "id": "google-nexus-10",
  "category": "tablet",
  "name": "Google Nexus 10",
  "brand": "Google",
  "price": 29999,
  "specs": {
   "Year": "2012",
   "Display": "10.1\" LCD",
   "Processor": "Exynos 5250",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "5 MP",
   "Battery": "9000 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "google-nexus-7-2013",
  "category": "tablet",
  "name": "Google Nexus 7 (2013)",
  "brand": "Google",
  "price": 20999,
  "specs": {
   "Year": "2013",
   "Display": "7\" LCD",
   "Processor": "Snapdragon S4 Pro",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "5 MP",
   "Battery": "3950 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "google-nexus-9",
  "category": "tablet",
  "name": "Google Nexus 9",
  "brand": "Google",
  "price": 28900,
  "specs": {
   "Year": "2014",
   "Display": "8.9\" LCD",
   "Processor": "Tegra K1",
   "RAM": "2 GB",
   "Storage": "16 GB",
   "Camera": "8 MP",
   "Battery": "6700 mAh"
  },
  "ram": 2,
  "storage": 16
 },
 {
  "id": "google-pixel-c",
  "category": "tablet",
  "name": "Google Pixel C",
  "brand": "Google",
  "price": 39999,
  "specs": {
   "Year": "2015",
   "Display": "10.2\" LCD",
   "Processor": "Tegra X1",
   "RAM": "3 GB",
   "Storage": "32 GB",
   "Camera": "8 MP",
   "Battery": "9240 mAh"
  },
  "ram": 3,
  "storage": 32
 },
 {
  "id": "google-pixel-tablet",
  "category": "tablet",
  "name": "Google Pixel Tablet",
  "brand": "Google",
  "price": 37999,
  "specs": {
   "Year": "2023",
   "Display": "10.95\" LCD",
   "Processor": "Google Tensor G2",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "8 MP",
   "Battery": "7020 mAh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "microsoft-surface-rt",
  "category": "tablet",
  "name": "Microsoft Surface RT",
  "brand": "Microsoft",
  "price": 29990,
  "specs": {
   "Year": "2012",
   "Display": "10.6\" LCD",
   "Processor": "Tegra 3",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "1.2 MP",
   "Battery": "31.5 Wh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "microsoft-surface-pro",
  "category": "tablet",
  "name": "Microsoft Surface Pro",
  "brand": "Microsoft",
  "price": 64990,
  "specs": {
   "Year": "2013",
   "Display": "10.6\" LCD",
   "Processor": "Intel Core i5-3317U",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "1.2 MP",
   "Battery": "42 Wh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "microsoft-surface-2",
  "category": "tablet",
  "name": "Microsoft Surface 2",
  "brand": "Microsoft",
  "price": 34990,
  "specs": {
   "Year": "2013",
   "Display": "10.6\" LCD",
   "Processor": "Tegra 4",
   "RAM": "2 GB",
   "Storage": "32 GB",
   "Camera": "5 MP",
   "Battery": "31.5 Wh"
  },
  "ram": 2,
  "storage": 32
 },
 {
  "id": "microsoft-surface-pro-2",
  "category": "tablet",
  "name": "Microsoft Surface Pro 2",
  "brand": "Microsoft",
  "price": 69990,
  "specs": {
   "Year": "2013",
   "Display": "10.6\" LCD",
   "Processor": "Intel Core i5-4200U",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "1.2 MP",
   "Battery": "42 Wh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "microsoft-surface-pro-3",
  "category": "tablet",
  "name": "Microsoft Surface Pro 3",
  "brand": "Microsoft",
  "price": 73990,
  "specs": {
   "Year": "2014",
   "Display": "12\" LCD",
   "Processor": "Intel Core i5-4300U",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "5 MP",
   "Battery": "42 Wh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "microsoft-surface-3",
  "category": "tablet",
  "name": "Microsoft Surface 3",
  "brand": "Microsoft",
  "price": 39990,
  "specs": {
   "Year": "2015",
   "Display": "10.8\" LCD",
   "Processor": "Intel Atom x7-Z8700",
   "RAM": "2 GB",
   "Storage": "64 GB",
   "Camera": "8 MP",
   "Battery": "28 Wh"
  },
  "ram": 2,
  "storage": 64
 },
 {
  "id": "microsoft-surface-pro-4",
  "category": "tablet",
  "name": "Microsoft Surface Pro 4",
  "brand": "Microsoft",
  "price": 89990,
  "specs": {
   "Year": "2015",
   "Display": "12.3\" LCD",
   "Processor": "Intel Core i5-6300U",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "8 MP",
   "Battery": "38 Wh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "microsoft-surface-pro-2017",
  "category": "tablet",
  "name": "Microsoft Surface Pro (2017)",
  "brand": "Microsoft",
  "price": 64990,
  "specs": {
   "Year": "2017",
   "Display": "12.3\" LCD",
   "Processor": "Intel Core i5-7300U",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "8 MP",
   "Battery": "45 Wh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "microsoft-surface-go",
  "category": "tablet",
  "name": "Microsoft Surface Go",
  "brand": "Microsoft",
  "price": 34999,
  "specs": {
   "Year": "2018",
   "Display": "10\" LCD",
   "Processor": "Intel Pentium Gold 4415Y",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "8 MP",
   "Battery": "26.12 Wh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "microsoft-surface-pro-6",
  "category": "tablet",
  "name": "Microsoft Surface Pro 6",
  "brand": "Microsoft",
  "price": 83990,
  "specs": {
   "Year": "2018",
   "Display": "12.3\" LCD",
   "Processor": "Intel Core i5-8250U",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "8 MP",
   "Battery": "45 Wh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "microsoft-surface-pro-7",
  "category": "tablet",
  "name": "Microsoft Surface Pro 7",
  "brand": "Microsoft",
  "price": 72990,
  "specs": {
   "Year": "2019",
   "Display": "12.3\" LCD",
   "Processor": "Intel Core i3-1005G1",
   "RAM": "4 GB",
   "Storage": "128 GB",
   "Camera": "8 MP",
   "Battery": "43.2 Wh"
  },
  "ram": 4,
  "storage": 128
 },
 {
  "id": "microsoft-surface-pro-x",
  "category": "tablet",
  "name": "Microsoft Surface Pro X",
  "brand": "Microsoft",
  "price": 99990,
  "specs": {
   "Year": "2019",
   "Display": "13\" LCD",
   "Processor": "Microsoft SQ1",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "10 MP",
   "Battery": "38.2 Wh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "microsoft-surface-go-2",
  "category": "tablet",
  "name": "Microsoft Surface Go 2",
  "brand": "Microsoft",
  "price": 42999,
  "specs": {
   "Year": "2020",
   "Display": "10.5\" LCD",
   "Processor": "Intel Pentium Gold 4425Y",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "8 MP",
   "Battery": "26.12 Wh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "microsoft-surface-pro-7-plus",
  "category": "tablet",
  "name": "Microsoft Surface Pro 7+",
  "brand": "Microsoft",
  "price": 84990,
  "specs": {
   "Year": "2021",
   "Display": "12.3\" LCD",
   "Processor": "Intel Core i3-1115G4",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "8 MP",
   "Battery": "50.4 Wh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "microsoft-surface-go-3",
  "category": "tablet",
  "name": "Microsoft Surface Go 3",
  "brand": "Microsoft",
  "price": 44999,
  "specs": {
   "Year": "2021",
   "Display": "10.5\" LCD",
   "Processor": "Intel Pentium Gold 6500Y",
   "RAM": "4 GB",
   "Storage": "64 GB",
   "Camera": "8 MP",
   "Battery": "26.12 Wh"
  },
  "ram": 4,
  "storage": 64
 },
 {
  "id": "microsoft-surface-pro-8",
  "category": "tablet",
  "name": "Microsoft Surface Pro 8",
  "brand": "Microsoft",
  "price": 104999,
  "specs": {
   "Year": "2021",
   "Display": "13\" LCD 120Hz",
   "Processor": "Intel Core i5-1135G7",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "10 MP",
   "Battery": "51.5 Wh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "microsoft-surface-pro-9-tablet",
  "category": "tablet",
  "name": "Microsoft Surface Pro 9",
  "brand": "Microsoft",
  "price": 105999,
  "specs": {
   "Year": "2022",
   "Display": "13\" LCD 120Hz",
   "Processor": "Intel Core i5-1235U",
   "RAM": "8 GB",
   "Storage": "128 GB",
   "Camera": "10 MP",
   "Battery": "47.7 Wh"
  },
  "ram": 8,
  "storage": 128
 },
 {
  "id": "microsoft-surface-go-4",
  "category": "tablet",
  "name": "Microsoft Surface Go 4",
  "brand": "Microsoft",
  "price": 49999,
  "specs": {
   "Year": "2023",
   "Display": "10.5\" LCD",
   "Processor": "Intel N200",
   "RAM": "8 GB",
   "Storage": "64 GB",
   "Camera": "8 MP",
   "Battery": "26.12 Wh"
  },
  "ram": 8,
  "storage": 64
 },
 {
  "id": "microsoft-surface-pro-10",
  "category": "tablet",
  "name": "Microsoft Surface Pro 10",
  "brand": "Microsoft",
  "price": 119999,
  "specs": {
   "Year": "2024",
   "Display": "13\" LCD 120Hz",
   "Processor": "Intel Core Ultra 5 135U",
   "RAM": "8 GB",
   "Storage": "256 GB",
   "Camera": "10.5 MP",
   "Battery": "48 Wh"
  },
  "ram": 8,
  "storage": 256
 },
 {
  "id": "microsoft-surface-pro-11",
  "category": "tablet",
  "name": "Microsoft Surface Pro 11",
  "brand": "Microsoft",
  "price": 111999,
  "specs": {
   "Year": "2024",
   "Display": "13\" LCD 120Hz",
   "Processor": "Snapdragon X Plus",
   "RAM": "16 GB",
   "Storage": "256 GB",
   "Camera": "10 MP",
   "Battery": "53 Wh"
  },
  "ram": 16,
  "storage": 256
 } ,
 {
  "id": "xiaomi-18",
  "category": "mobile",
  "name": "Xiaomi 18",
  "brand": "Xiaomi",
  "price": 76000,
  "specs": {
   "Year": "2026",
   "Display": "6.4\" AMOLED 120Hz",
   "Processor": "Snapdragon 8 Elite Gen 6",
   "RAM": "12 GB",
   "Storage": "256 GB",
   "Camera": "200+200+50 MP",
   "Battery": "7250 mAh",
   "Announced": "10 December 2026 (China)",
   "Bluetooth": "6.0",
   "Charging": "100W wired, 50W wireless, 27W reverse wired",
   "Colors": "Black, Ice Purple, White",
   "Dimensions": "151.8 x 72 x 8.41 mm",
   "Main camera": "200 MP f/1.67 OIS + 200 MP f/2.6 telephoto + 50 MP f/2.4 ultrawide (Leica-tuned)",
   "OS": "Android 17, HyperOS 4",
   "Price note": "China price CNY 5,499 (approx. Rs. 76,000) for 12GB + 256GB; India price not announced",
   "Resolution": "2436 x 1120 pixels",
   "Selfie camera": "50 MP f/2.2",
   "Variants": "12GB + 256GB, 12GB + 512GB, 16GB + 512GB, 16GB + 1TB",
   "WLAN": "Wi-Fi 7",
   "Water resistance": "IP68 + IP69",
   "Weight": "200 g"
  },
  "ram": 12,
  "storage": 256
 },
{
 "id": "huawei-pura-x-max",
 "category": "mobile",
 "name": "Huawei Pura X Max",
 "brand": "Huawei",
 "price": 194000,
 "specs": {
  "Year": "2026",
  "Display": "7.7\" foldable LTPO OLED 120Hz + 5.4\" cover",
  "Processor": "Kirin 9030 Pro",
  "RAM": "12 GB",
  "Storage": "256 GB",
  "Camera": "50+50+12.5 MP",
  "Battery": "5300 mAh",
  "Announced": "10 December 2026 (global debut, Istanbul; China April 2026)",
  "Charging": "66W wired, 50W wireless",
  "Colors": "Ice White, Midnight Black, Bordeaux Red, Olive Gold",
  "Main camera": "50 MP f/1.4-4.0 variable aperture OIS + 50 MP f/2.2 periscope telephoto 3.5x OIS + 12.5 MP ultrawide",
  "OS": "EMUI 16 (global)",
  "Price note": "Europe price EUR 1,849 (approx. Rs. 1,94,000) for 12GB + 256GB; EUR 1,999 for 12GB + 512GB; India price not announced",
  "Resolution": "1828 x 2584 inner, 1264 x 1848 cover",
  "Selfie camera": "8 MP (inner) + 8 MP (cover)",
  "Variants": "12GB + 256GB, 12GB + 512GB",
  "Water resistance": "IP58 + IP59",
  "Weight": "229 g"
 },
 "ram": 12,
 "storage": 256
},
{
 "id": "itel-a300x",
 "category": "mobile",
 "name": "itel A300x",
 "brand": "itel",
 "price": 11700,
 "specs": {
  "Year": "2026",
  "Display": "6.6\" IPS LCD 90Hz",
  "Processor": "Unisoc S561",
  "RAM": "4 GB",
  "Storage": "128 GB",
  "Camera": "8 MP",
  "Battery": "5000 mAh",
  "Announced": "10 December 2026",
  "Charging": "15W wired",
  "Colors": "Ice Blue, Polar Black, Wine Red",
  "Dimensions": "168.22 x 79.62 x 8.75 mm",
  "Main camera": "8 MP with LED flash, 1080p video",
  "OS": "Android 17 (Go Edition)",
  "Price note": "Official price not announced at launch; reported around USD 130 (approx. Rs. 11,700)",
  "Resolution": "720 x 1612 pixels",
  "Selfie camera": "5 MP",
  "Variants": "4GB + 128GB, 6GB + 128GB"
 },
 "ram": 4,
 "storage": 128
},
{
 "id": "cubot-kingkong-12",
 "category": "mobile",
 "name": "CUBOT KingKong 12",
 "brand": "CUBOT",
 "price": 19800,
 "specs": {
  "Year": "2026",
  "Display": "6.745\" HD+ LCD 120Hz",
  "Processor": "MediaTek Dimensity 6300",
  "RAM": "6 GB",
  "Storage": "128 GB",
  "Camera": "48+2 MP",
  "Battery": "10200 mAh",
  "Announced": "11 December 2026",
  "Charging": "33W wired",
  "Colors": "Black, Burgundy, Green",
  "Dimensions": "176.5 x 84.6 x 15.3 mm",
  "Main camera": "48 MP PDAF + 2 MP macro + auxiliary sensor, LED flash",
  "OS": "Android 17",
  "Price note": "Official price not announced at launch; reported around USD 220 (approx. Rs. 19,800); India price not announced",
  "Resolution": "720 x 1600 pixels",
  "Selfie camera": "16 MP",
  "Variants": "6GB + 128GB, 12GB + 256GB",
  "Water resistance": "IP68 + IP69K, MIL-STD-810H",
  "Weight": "374 g"
 },
 "ram": 6,
 "storage": 128
},
{
 "id": "vivo-s70",
 "category": "mobile",
 "name": "vivo S70",
 "brand": "vivo",
 "price": 47000,
 "specs": {
  "Year": "2026",
  "Display": "6.59\" AMOLED 144Hz",
  "Processor": "MediaTek Dimensity 8450",
  "RAM": "8 GB",
  "Storage": "256 GB",
  "Camera": "50+8 MP",
  "Battery": "8000 mAh",
  "Announced": "14 December 2026 (China; sale 18 December 2026)",
  "Charging": "90W wired",
  "Colors": "Clear Blue, Snow Elf, Starry Night Black",
  "Dimensions": "157.37 x 74.91 x 7.99 mm",
  "Main camera": "50 MP f/1.75 + 8 MP f/2.2 ultrawide",
  "OS": "OriginOS 7 (Android 17)",
  "Price note": "China price CNY 3,399 (approx. Rs. 47,000) for 8GB + 256GB; CNY 3,599 for 12GB + 256GB; CNY 3,999 for 12GB + 512GB; India price not announced",
  "Resolution": "1260 x 2750 pixels",
  "Selfie camera": "50 MP",
  "Variants": "8GB + 256GB, 12GB + 256GB, 12GB + 512GB",
  "WLAN": "Wi-Fi 7",
  "Weight": "206 g"
 },
 "ram": 8,
 "storage": 256
},
{
 "id": "vivo-s70-flagship-edition",
 "category": "mobile",
 "name": "vivo S70 Flagship Edition",
 "brand": "vivo",
 "price": 55000,
 "specs": {
  "Year": "2026",
  "Display": "6.59\" AMOLED 144Hz",
  "Processor": "Snapdragon 8s Gen 4",
  "RAM": "12 GB",
  "Storage": "256 GB",
  "Camera": "50+8+64 MP",
  "Battery": "8000 mAh",
  "Announced": "14 December 2026 (China; sale 18 December 2026)",
  "Charging": "90W wired",
  "Colors": "Clear Blue, Snow Elf, Starry Night Black",
  "Dimensions": "157.37 x 74.91 x 7.99 mm",
  "Main camera": "50 MP f/1.75 + 8 MP f/2.2 ultrawide + 64 MP f/2.65 periscope telephoto 3.1x optical zoom",
  "OS": "OriginOS 7 (Android 17)",
  "Price note": "China price CNY 3,999 (approx. Rs. 55,000) for 12GB + 256GB; CNY 4,499 for 12GB + 512GB; CNY 4,999 for 16GB + 512GB; India price not announced",
  "Resolution": "1260 x 2750 pixels",
  "Selfie camera": "50 MP",
  "Variants": "12GB + 256GB, 12GB + 512GB, 16GB + 512GB",
  "WLAN": "Wi-Fi 7",
  "Weight": "210 g"
 },
 "ram": 12,
 "storage": 256
},
{
 "id": "vivo-v80-fe",
 "category": "mobile",
 "name": "vivo V80 FE",
 "brand": "vivo",
 "price": 52999,
 "specs": {
  "Year": "2026",
  "Display": "6.59\" AMOLED 120Hz",
  "Processor": "MediaTek Dimensity 7400-Turbo",
  "RAM": "8 GB",
  "Storage": "128 GB",
  "Camera": "50+50 MP",
  "Battery": "7000 mAh",
  "Announced": "17 December 2026 (India; pre-booking open, sale reported from 23 December 2026)",
  "Charging": "90W wired",
  "Colors": "Canyon Red, Mist Green, Space Black",
  "Dimensions": "157.78 x 74.53 x 7.76 mm",
  "Main camera": "50 MP f/1.88 ZEISS OIS + 50 MP f/2.05 ZEISS ultrawide 120-degree",
  "OS": "OriginOS 7 (Android 17)",
  "Price note": "India price Rs. 52,999 for 8GB + 128GB; Rs. 59,999 for 8GB + 256GB",
  "Resolution": "1260 x 2750 pixels",
  "Selfie camera": "50 MP ZEISS",
  "Variants": "8GB + 128GB, 8GB + 256GB",
  "Water resistance": "IP68 + IP69",
  "Weight": "201 g"
 },
 "ram": 8,
 "storage": 128
},
{
 "id": "oneplus-turbo-7",
 "category": "mobile",
 "name": "OnePlus Turbo 7",
 "brand": "OnePlus",
 "price": 41000,
 "specs": {
  "Year": "2026",
  "Display": "6.78\" AMOLED 165Hz",
  "Processor": "MediaTek Dimensity 7550 Super",
  "RAM": "8 GB",
  "Storage": "256 GB",
  "Camera": "50+8 MP",
  "Battery": "10000 mAh",
  "Announced": "17 December 2026 (China; sale 18 December 2026)",
  "Charging": "80W wired, bypass charging",
  "Colors": "Speed Black, Sailing Blue",
  "Main camera": "50 MP f/1.8 OIS + 8 MP ultrawide",
  "OS": "ColorOS 17 (Android 17)",
  "Price note": "China price CNY 2,999 (approx. Rs. 41,000) for 8GB + 256GB; CNY 3,299 for 12GB + 256GB; CNY 3,699 for 12GB + 512GB; India price not announced",
  "Resolution": "1272 x 2772 pixels",
  "Selfie camera": "16 MP",
  "Variants": "8GB + 256GB, 12GB + 256GB, 12GB + 512GB",
  "Water resistance": "IP66 + IP68 + IP69 + IP69K",
  "Weight": "220 g"
 },
 "ram": 8,
 "storage": 256
},
{
 "id": "oneplus-turbo-7-pro",
 "category": "mobile",
 "name": "OnePlus Turbo 7 Pro",
 "brand": "OnePlus",
 "price": 59000,
 "specs": {
  "Year": "2026",
  "Display": "6.78\" LTPO AMOLED 165Hz (185Hz gaming)",
  "Processor": "Qualcomm Snapdragon 8 Gen 5",
  "RAM": "12 GB",
  "Storage": "256 GB",
  "Camera": "200+8 MP",
  "Battery": "9000 mAh",
  "Announced": "17 December 2026 (China; sale 18 December 2026)",
  "Charging": "100W wired, bypass charging",
  "Colors": "Decisive Purple, Obsidian Gray, Chasing Light White",
  "Main camera": "200 MP f/1.8 OIS + 8 MP ultrawide",
  "OS": "ColorOS 17 (Android 17)",
  "Price note": "China price CNY 4,299 (approx. Rs. 59,000) for 12GB + 256GB; CNY 4,699 for 16GB + 256GB; CNY 5,099 for 12GB + 512GB; CNY 5,499 for 16GB + 512GB; India price not announced",
  "Resolution": "1272 x 2772 pixels",
  "Selfie camera": "16 MP",
  "Variants": "12GB + 256GB, 16GB + 256GB, 12GB + 512GB, 16GB + 512GB",
  "Water resistance": "IP69K",
  "Weight": "217-223 g"
 },
 "ram": 12,
 "storage": 256
},
{
 "id": "redmi-pad-3",
 "category": "tablet",
 "name": "Redmi Pad 3",
 "brand": "Redmi",
 "price": 24600,
 "specs": {
  "Year": "2026",
  "Display": "11\" LCD 90Hz",
  "Processor": "MediaTek Helio G100-Ultra+",
  "RAM": "6 GB",
  "Storage": "128 GB",
  "Camera": "8 MP",
  "Battery": "10000 mAh",
  "Announced": "18 December 2026 (China; sale same day; India launch not announced)",
  "Charging": "18W wired (15W adapter in box)",
  "Colors": "Silver, Pink, Grey",
  "Main camera": "8 MP",
  "OS": "Xiaomi HyperOS 3",
  "Price note": "China price CNY 1,799 (approx. Rs. 24,600) for 6GB + 128GB; CNY 1,999 for 8GB + 128GB; CNY 2,499 for 8GB + 256GB; India price not announced",
  "Resolution": "2560 x 1600 pixels",
  "Selfie camera": "5 MP",
  "Variants": "6GB + 128GB, 8GB + 128GB, 8GB + 256GB",
  "Weight": "522 g"
 },
 "ram": 6,
 "storage": 128
},
{
 "id": "vivo-y32-5g",
 "category": "mobile",
 "name": "vivo Y32 5G",
 "brand": "vivo",
 "price": 28999,
 "specs": {
  "Year": "2026",
  "Display": "6.87\" LCD 120Hz",
  "Processor": "Qualcomm Snapdragon 4 Gen 2",
  "RAM": "4 GB",
  "Storage": "128 GB",
  "Camera": "50 MP",
  "Battery": "8000 mAh",
  "Announced": "18 December 2026 (India offline launch; global listing November 2026)",
  "Charging": "44W wired, 7.5W reverse charging (global listing; India charging speed not disclosed by vivo)",
  "Colors": "Sunlight Gold, Twilight Purple",
  "Main camera": "50 MP + 2 MP auxiliary",
  "OS": "OriginOS 6 (Android 16)",
  "Price note": "India offline price Rs. 28,999 for 4GB + 128GB; Rs. 33,499 for 6GB + 128GB",
  "Resolution": "1592 x 720 pixels",
  "Selfie camera": "8 MP",
  "Variants": "4GB + 128GB, 6GB + 128GB",
  "Water resistance": "IP68, IP69"
 },
 "ram": 4,
 "storage": 128
},
{
 "id": "lava-shark-3-5g",
 "category": "mobile",
 "name": "Lava Shark 3 5G",
 "brand": "Lava",
 "price": 13999,
 "specs": {
  "Year": "2026",
  "Display": "6.75\" LCD 120Hz",
  "Processor": "Unisoc T8200",
  "RAM": "4 GB",
  "Storage": "64 GB",
  "Camera": "13 MP",
  "Battery": "6000 mAh",
  "Announced": "21 December 2026 (India, offline retail)",
  "Charging": "18W wired (charger in box)",
  "Colors": "Himalayan White, Indus Black",
  "Main camera": "13 MP",
  "OS": "Android 16, Neo UI, Vayu AI",
  "Price note": "India price Rs. 13,999 for 4GB + 64GB offline; 128GB variant due January 2027, price not announced",
  "Resolution": "1612 x 720 pixels",
  "Selfie camera": "5 MP",
  "Variants": "4GB + 64GB; 128GB variant due January 2027",
  "Water resistance": "IP64, MIL-STD-810H",
  "Weight": "207 g"
 },
 "ram": 4,
 "storage": 64
},
{
 "id": "honor-play-11m",
 "category": "mobile",
 "name": "Honor Play 11m",
 "brand": "Honor",
 "price": 30300,
 "specs": {
  "Year": "2026",
  "Display": "6.61\" LCD 120Hz",
  "Processor": "Qualcomm Snapdragon 4 Gen 4",
  "RAM": "6 GB",
  "Storage": "128 GB",
  "Camera": "13 MP",
  "Battery": "7500 mAh",
  "Announced": "21 December 2026 (China; India launch not announced)",
  "Charging": "45W wired, wired reverse charging",
  "Colors": "Aquamarine, Inkstone Black, Floating Gold",
  "Main camera": "13 MP",
  "OS": "MagicOS 10 (Android 16)",
  "Price note": "China price CNY 2,199 (approx. Rs. 30,300) for 6GB + 128GB; India price not announced",
  "Resolution": "1604 x 720 pixels",
  "Selfie camera": "5 MP",
  "Variants": "6GB/8GB/12GB RAM, 128GB/256GB storage",
  "Water resistance": "IP64, SGS five-star durability",
  "Weight": "205 g"
 },
 "ram": 6,
 "storage": 128
},
{
 "id": "redmi-note-18",
 "category": "mobile",
 "name": "Redmi Note 18",
 "brand": "Redmi",
 "price": 20700,
 "specs": {
  "Year": "2026",
  "Display": "7\" AMOLED 120Hz",
  "Processor": "Qualcomm Snapdragon 4 Gen 4",
  "RAM": "6 GB",
  "Storage": "128 GB",
  "Camera": "50 MP",
  "Battery": "8888 mAh",
  "Announced": "22 December 2026 (China; sale same day; India launch not announced)",
  "Charging": "45W wired, 22.5W reverse charging, bypass charging",
  "Colors": "Black, White, Sky Blue",
  "Main camera": "50 MP f/1.8",
  "OS": "Xiaomi HyperOS 4 (Android 17)",
  "Price note": "China price CNY 1,499 (approx. Rs. 20,700) for 6GB + 128GB; up to CNY 1,899 for 8GB + 256GB; India price not announced",
  "Resolution": "2396 x 1080 pixels",
  "Selfie camera": "8 MP",
  "Variants": "6GB/8GB RAM, 128GB/256GB storage, microSD expandable",
  "Water resistance": "IP65",
  "Weight": "230 g"
 },
 "ram": 6,
 "storage": 128
},
{
 "id": "redmi-note-18-pro",
 "category": "mobile",
 "name": "Redmi Note 18 Pro",
 "brand": "Redmi",
 "price": 24900,
 "specs": {
  "Year": "2026",
  "Display": "6.83\" AMOLED 120Hz",
  "Processor": "MediaTek Dimensity 7300e-Ultra",
  "RAM": "8 GB",
  "Storage": "128 GB",
  "Camera": "50+2 MP",
  "Battery": "9350 mAh",
  "Announced": "22 December 2026 (China; sale same day; India launch not announced)",
  "Charging": "45W wired, 22.5W reverse charging",
  "Colors": "Black, Pearl White, Sky Blue, Crystal Purple",
  "Main camera": "50 MP f/1.8 OIS + 2 MP macro",
  "OS": "Xiaomi HyperOS 4 (Android 17)",
  "Price note": "China price CNY 1,799 (approx. Rs. 24,900) for 8GB + 128GB; CNY 2,099 for 8GB + 256GB; CNY 2,599 for 8GB + 512GB (launch discounts reported); India price not announced",
  "Resolution": "2772 x 1280 pixels",
  "Selfie camera": "8 MP",
  "Variants": "8GB + 128GB, 8GB + 256GB, 8GB + 512GB",
  "Water resistance": "IP66 + IP68 + IP69 + IP69K",
  "Weight": "225 g"
 },
 "ram": 8,
 "storage": 128
},
{
 "id": "redmi-note-18-pro-max",
 "category": "mobile",
 "name": "Redmi Note 18 Pro Max",
 "brand": "Redmi",
 "price": 29000,
 "specs": {
  "Year": "2026",
  "Display": "6.83\" AMOLED 120Hz",
  "Processor": "MediaTek Dimensity 7550-Ultra",
  "RAM": "8 GB",
  "Storage": "128 GB",
  "Camera": "50+2 MP",
  "Battery": "10080 mAh",
  "Announced": "22 December 2026 (China; sale same day; India launch not announced)",
  "Charging": "67W wired, 22.5W reverse charging",
  "Colors": "Black, Sky Blue, Crystal Red, Warm Glow",
  "Main camera": "50 MP f/1.59 OIS + 2 MP macro",
  "OS": "Xiaomi HyperOS 4 (Android 17)",
  "Price note": "China price CNY 2,099 (approx. Rs. 29,000) for 8GB + 128GB; CNY 2,399 for 8GB + 256GB; CNY 2,899 for 8GB + 512GB (launch discounts reported); India price not announced",
  "Resolution": "2772 x 1280 pixels",
  "Selfie camera": "32 MP",
  "Variants": "8GB + 128GB, 8GB + 256GB, 8GB + 512GB",
  "Water resistance": "IP66 + IP68 + IP69 + IP69K",
  "Weight": "229 g"
 },
 "ram": 8,
 "storage": 128
},
{
 "id": "oppo-reno-17-5g",
 "category": "mobile",
 "name": "Oppo Reno 17 5G",
 "brand": "Oppo",
 "price": 65000,
 "specs": {
  "Year": "2026",
  "Display": "6.56\" AMOLED 120Hz",
  "Processor": "Qualcomm Snapdragon 7 Gen 4",
  "RAM": "8 GB",
  "Storage": "256 GB",
  "Camera": "50+50+50 MP",
  "Battery": "8000 mAh",
  "Announced": "23 December 2026 (Indonesia/global; India launch not announced)",
  "Charging": "80W wired",
  "Colors": "Cozy Brown, Wonder Blue",
  "Main camera": "50 MP f/1.8 OIS + 50 MP telephoto f/2.8 + 50 MP ultrawide f/2.0",
  "OS": "ColorOS 17 (Android 17)",
  "Price note": "Indonesia launch price IDR 12,999,000 (approx. Rs. 65,000) for 8GB + 256GB; IDR 15,999,000 for 12GB + 512GB; India price not announced",
  "Resolution": "2624 x 1208 pixels",
  "Selfie camera": "50 MP",
  "Variants": "8GB + 256GB, 12GB + 512GB",
  "Weight": "206 g"
 },
 "ram": 8,
 "storage": 256
},
{
 "id": "oppo-reno-17-f-5g",
 "category": "mobile",
 "name": "Oppo Reno 17 F 5G",
 "brand": "Oppo",
 "price": 45000,
 "specs": {
  "Year": "2026",
  "Display": "6.57\" AMOLED 120Hz",
  "Processor": "MediaTek Dimensity 7360 Max",
  "RAM": "8 GB",
  "Storage": "128 GB",
  "Camera": "50+50+8 MP",
  "Battery": "7000 mAh",
  "Announced": "23 December 2026 (Indonesia; India launch not announced)",
  "Charging": "80W wired",
  "Colors": "Cozy Brown, Moonlight White, Wonder Blue",
  "Main camera": "50 MP f/1.8 OIS + 50 MP periscope telephoto f/2.8 (3.5x) + 8 MP ultrawide f/2.2",
  "OS": "ColorOS 17 (Android 17)",
  "Price note": "Indonesia launch price IDR 8,999,000 (approx. Rs. 45,000) for 8GB + 128GB; IDR 9,999,000 for 8GB + 256GB; regular IDR 9,499,000 / 10,999,000; India price not announced",
  "Resolution": "2372 x 1080 pixels",
  "Selfie camera": "50 MP",
  "Variants": "8GB + 128GB, 8GB + 256GB, microSD expandable",
  "Water resistance": "IP69K",
  "Weight": "196 g"
 },
 "ram": 8,
 "storage": 128
},
{
 "id": "oppo-a7-ultra",
 "category": "mobile",
 "name": "Oppo A7 Ultra",
 "brand": "Oppo",
 "price": 43000,
 "specs": {
  "Year": "2026",
  "Display": "6.78\" AMOLED 120Hz",
  "Processor": "MediaTek Dimensity 7400 Max",
  "RAM": "6 GB",
  "Storage": "256 GB",
  "Camera": "50+2 MP",
  "Battery": "12000 mAh",
  "Announced": "24 December 2026 (China; sale 26 December 2026; India launch not announced)",
  "Charging": "80W wired, 27W reverse wired",
  "Colors": "Snow White, Glowing Red, Sand Moon Grey",
  "Main camera": "50 MP f/1.8 OIS + 2 MP portrait/macro",
  "OS": "ColorOS 17 (Android 17)",
  "Price note": "China price CNY 3,099 (approx. Rs. 43,000) for 6GB + 256GB; CNY 3,299 for 8GB + 256GB; CNY 3,599 for 12GB + 256GB; CNY 3,799 for 8GB + 512GB; CNY 3,999 for 12GB + 512GB; first-sale discounts/subsidy in China; India price not announced",
  "Resolution": "2772 x 1272 pixels",
  "Selfie camera": "50 MP",
  "Variants": "6GB + 256GB, 8GB + 256GB, 12GB + 256GB, 8GB + 512GB, 12GB + 512GB",
  "Water resistance": "IP66 + IP68 + IP69 + IP69K",
  "Weight": "228 g"
 },
 "ram": 6,
 "storage": 256
},
{
 "id": "honor-tablet-x10-note",
 "category": "tablet",
 "name": "Honor Tablet X10 Note",
 "brand": "Honor",
 "price": 26000,
 "specs": {
  "Year": "2026",
  "Display": "7.5\" LTPS LCD 120Hz",
  "Processor": "Qualcomm Snapdragon 4 Gen 4",
  "RAM": "6 GB",
  "Storage": "128 GB",
  "Camera": "50 MP",
  "Battery": "9000 mAh",
  "Announced": "25 December 2026 (China pre-orders; sale 30 December 2026; India launch not announced)",
  "Charging": "45W wired",
  "Colors": "Obsidian Black, Moon Shadow White, Auspicious Red",
  "Main camera": "50 MP rear camera",
  "OS": "MagicOS 11",
  "Price note": "China price CNY 1,899 (approx. Rs. 26,000) for 6GB + 128GB; CNY 2,099 for 6GB + 256GB; CNY 2,399 for 8GB + 256GB; CNY 2,799 for 8GB + 512GB; China subsidy from CNY 1,614.15; India price not announced",
  "Resolution": "1920 x 1080 pixels",
  "Selfie camera": "5 MP",
  "Variants": "6GB + 128GB, 6GB + 256GB, 8GB + 256GB, 8GB + 512GB, expandable storage",
  "Water resistance": "IP66 + IP68 + IP69 + IP69K",
  "Weight": "278 g"
 },
 "ram": 6,
 "storage": 128
},
{
 "id": "nothing-phone-4c",
 "category": "mobile",
 "name": "Nothing Phone (4c)",
 "brand": "Nothing",
 "price": 23999,
 "specs": {
  "Year": "2026",
  "Display": "6.67\" LCD 120Hz",
  "Processor": "MediaTek Dimensity 6300",
  "RAM": "4 GB",
  "Storage": "128 GB",
  "Camera": "50 MP",
  "Battery": "5200 mAh",
  "Announced": "28 December 2026 (India launch; sale 8 January 2027)",
  "Charging": "18W wired, 7.5W reverse wired charging, no charger in box",
  "Colors": "Black, White, Blue",
  "Main camera": "50 MP (f/1.8, autofocus) + 5 MP ultrawide (115-degree field of view)",
  "OS": "Nothing OS (Android 16)",
  "Price note": "India price Rs. 23,999 for 4GB + 128GB; Rs. 21,999 effective with Rs. 2,000 bank offer; sale 8 January 2027 via Flipkart, Croma, Reliance Digital, Vijay Sales",
  "Resolution": "720 x 1600 pixels",
  "Selfie camera": "8 MP",
  "Variants": "4GB + 128GB, microSD expansion up to 2TB",
  "Water resistance": "IP52 (official specifications; some launch reports say IP54)",
  "Weight": "186 g"
 },
 "ram": 4,
 "storage": 128
},
{
 "id": "honor-x6f",
 "category": "mobile",
 "name": "Honor X6f",
 "brand": "Honor",
 "price": 18500,
 "specs": {
  "Year": "2026",
  "Display": "6.9\" LCD 120Hz + 2\" rear touchscreen",
  "Processor": "Unisoc T7250 (retailer listing; some reports say MediaTek Helio G81 Ultra)",
  "RAM": "6 GB",
  "Storage": "128 GB",
  "Camera": "50 MP",
  "Battery": "7000 mAh",
  "Announced": "29 December 2026 (Kazakhstan; India launch not announced)",
  "Charging": "45W wired",
  "Colors": "Orange, Gray, Black",
  "Main camera": "50 MP (f/1.8)",
  "OS": "Android 16",
  "Price note": "Kazakhstan price KZT 89,990 (about $198, approx. Rs. 18,500 converted) for 6GB + 128GB; KZT 129,990 (about $286) for 8GB + 128GB; India price not announced",
  "Resolution": "720 x 1600 pixels",
  "Selfie camera": "5 MP",
  "Variants": "6GB + 128GB, 8GB + 128GB",
  "Water resistance": "IP64",
  "Weight": "219.3 g (retailer listing; some reports say 189 g)"
 },
 "ram": 6,
 "storage": 128
},
{
 "id": "honor-play-90-pro",
 "category": "mobile",
 "name": "Honor Play 90 Pro",
 "brand": "Honor",
 "price": 36300,
 "specs": {
  "Year": "2026",
  "Display": "6.87\" TFT LCD 120Hz",
  "Processor": "Qualcomm Snapdragon 4 Gen 4",
  "RAM": "6 GB",
  "Storage": "256 GB",
  "Camera": "50 MP",
  "Battery": "8300 mAh",
  "Announced": "30 December 2026 (China listing; Notify Me status, India launch not announced)",
  "Charging": "45W wired, reverse wired charging",
  "Colors": "Sunrise Orange, Snowfield White, Midnight Black",
  "Main camera": "50 MP",
  "OS": "MagicOS 10.0 (Android 16)",
  "Price note": "China price CNY 2,599 (about $388, approx. Rs. 36,300 converted) for 6GB + 256GB; CNY 2,899 (about $432) for 8GB + 256GB; India price not announced; reports say same model number/specs as Honor Play 11",
  "Resolution": "1592 x 720 pixels",
  "Selfie camera": "5 MP",
  "Variants": "6GB + 256GB, 8GB + 256GB",
  "Water resistance": "IP68, IP69, IP69K",
  "Weight": "216.5 g"
 },
 "ram": 6,
 "storage": 256
},
{
 "id": "hmd-g55-pro",
 "category": "mobile",
 "name": "HMD G55 Pro",
 "brand": "HMD",
 "price": 23750,
 "specs": {
  "Year": "2026",
  "Display": "6.8\" 120Hz (panel/resolution undisclosed)",
  "Processor": "Not disclosed",
  "RAM": "8 GB",
  "Storage": "256 GB",
  "Camera": "48 MP",
  "Battery": "7000 mAh",
  "Announced": "30 December 2026 (Egypt retail launch; India launch not announced)",
  "Charging": "Not disclosed",
  "Colors": "Orange, Black (retailer images)",
  "Main camera": "48 MP + unspecified second lens",
  "OS": "Android (version not disclosed)",
  "Price note": "Egypt price EGP 13,599 (about $255, approx. Rs. 23,750 converted) for 8GB + 256GB; India price not announced",
  "Resolution": "Not disclosed",
  "Selfie camera": "Not disclosed",
  "Variants": "8GB + 256GB",
  "Water resistance": "Not disclosed"
 },
 "ram": 8,
 "storage": 256
},
{
 "id": "agm-h-max-pro",
 "category": "mobile",
 "name": "AGM H Max Pro",
 "brand": "AGM",
 "price": 28000,
 "specs": {
  "Year": "2026",
  "Display": "6.56\" HD+ 90Hz",
  "Processor": "Unisoc T7250",
  "RAM": "6 GB",
  "Storage": "128 GB",
  "Camera": "50 MP",
  "Battery": "10000 mAh",
  "Announced": "30 December 2026 (global official store; India launch not announced)",
  "Charging": "Not highlighted in launch announcement",
  "Main camera": "50 MP + 2 MP macro",
  "OS": "Android 16",
  "Price note": "Official store price $299 (approx. Rs. 28,000 converted) for 6GB + 128GB, US T-Mobile and Rest of the World versions; India price not announced",
  "Resolution": "HD+",
  "Selfie camera": "8 MP",
  "Variants": "6GB + 128GB, microSD expansion",
  "Water resistance": "IP68/IP69K, MIL-STD-810H"
 },
 "ram": 6,
 "storage": 128
},
{
 "id": "oppo-a7c",
 "category": "mobile",
 "name": "Oppo A7c",
 "brand": "Oppo",
 "price": 20200,
 "specs": {
  "Year": "2026",
  "Display": "6.75\" HD+ LCD 120Hz",
  "Processor": "Unisoc T7250",
  "RAM": "4 GB",
  "Storage": "64 GB",
  "Camera": "13 MP",
  "Battery": "7000 mAh",
  "Announced": "31 December 2026 (Egypt; India launch not announced)",
  "Charging": "15W wired, 5W USB OTG reverse charging",
  "Colors": "Feather White, Rock Grey",
  "Main camera": "13 MP (f/2.2, autofocus)",
  "OS": "Android (version not disclosed in launch reports)",
  "Price note": "Egypt retailer price EGP 11,500 (about $215, approx. Rs. 20,200 converted) for 4GB + 64GB; EGP 13,590 (about $254) for 4GB + 128GB; India price not announced",
  "Resolution": "1570 x 720 pixels",
  "Selfie camera": "5 MP",
  "Variants": "4GB + 64GB, 4GB + 128GB, memory card expansion",
  "Water resistance": "IP64",
  "Weight": "215 g"
 },
 "ram": 4,
 "storage": 64
}
];
