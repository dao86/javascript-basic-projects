const colors = ["green", "red", "rgba(133,122,200)", "#f15025"];
const btn = document.getElementById("btn");
const colorBtn = document.getElementById("colorBtn");
const colorSelect = document.getElementById("colorSelect");
const color = document.querySelector(".color");

let currentColorHex = "#f1f5f8"; // Initial background color

// Function to convert color to hex format
function getHexColor(color) {
  if (color.startsWith('#')) {
    return color;
  }
  const result = color.match(/\d+/g);
  if (!result) return '';
  const r = parseInt(result[0]);
  const g = parseInt(result[1]);
  const b = parseInt(result[2]);
  return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

// Add 100+ color options with Chinese names to the dropdown
const colorOptions = [
  { name: '红色', value: '#FF0000' },
  { name: '绿色', value: '#00FF00' },
  { name: '蓝色', value: '#0000FF' },
  { name: '黄色', value: '#FFFF00' },
  { name: '紫色', value: '#FF00FF' },
  { name: '青色', value: '#00FFFF' },
  { name: '黑色', value: '#000000' },
  { name: '白色', value: '#FFFFFF' },
  { name: '橙色', value: '#FFA500' },
  { name: '粉色', value: '#FFC0CB' },
  { name: '深紫色', value: '#800080' },
  { name: '深绿色', value: '#008000' },
  { name: '深蓝色', value: '#000080' },
  { name: '橄榄绿', value: '#808000' },
  { name: '深红色', value: '#800000' },
  { name: '灰色', value: '#808080' },
  { name: '金色', value: '#FFD700' },
  { name: '亮粉色', value: '#FF69B4' },
  { name: '暗紫色', value: '#9400D3' },
  { name: '靛蓝色', value: '#4B0082' },
  { name: '青绿色', value: '#008080' },
  { name: '海洋绿', value: '#2E8B57' },
  { name: '深红色', value: '#DC143C' },
  { name: '橙红色', value: '#FF4500' },
  { name: '深橙色', value: '#FF8C00' },
  { name: '浅绿色', value: '#ADFF2F' },
  { name: '浅绿色', value: '#90EE90' },
  { name: '淡绿色', value: '#98FB98' },
  { name: '酸橙色', value: '#32CD32' },
  { name: '薄荷绿', value: '#00FA9A' },
  { name: '黄绿色', value: '#9ACD32' },
  { name: '森林绿', value: '#8FBC8F' },
  { name: '中绿色', value: '#3CB371' },
  { name: '浅绿色', value: '#20B2AA' },
  { name: '浅蓝色', value: '#87CEFA' },
  { name: '天蓝色', value: '#87CEEB' },
  { name: '深蓝色', value: '#1E90FF' },
  { name: '皇家蓝', value: '#4169E1' },
  { name: '亮蓝色', value: '#00BFFF' },
  { name: '午夜蓝', value: '#191970' },
  { name: '钢蓝色', value: '#4682B4' },
  { name: '蓝绿色', value: '#5F9EA0' },
  { name: '石板灰', value: '#708090' },
  { name: '浅石板灰', value: '#778899' },
  { name: '淡钢蓝', value: '#B0C4DE' },
  { name: '淡紫色', value: '#E6E6FA' },
  { name: '淡紫色', value: '#D8BFD8' },
  { name: '淡紫色', value: '#DDA0DD' },
  { name: '紫罗兰', value: '#EE82EE' },
  { name: '浅粉色', value: '#FFB6C1' },
  { name: '浅粉色', value: '#FFC0CB' },
  { name: '深粉色', value: '#FF1493' },
  { name: '紫红色', value: '#C71585' },
  { name: '淡紫色', value: '#DB7093' },
  { name: '小麦色', value: '#FFE4B5' },
  { name: '纳瓦霍白', value: '#FFDEAD' },
  { name: '小麦色', value: '#F5DEB3' },
  { name: ' burlywood', value: '#DEB887' },
  { name: ' tan', value: '#D2B48C' },
  { name: ' rosybrown', value: '#BC8F8F' },
  { name: ' sandybrown', value: '#F4A460' },
  { name: ' goldenrod', value: '#DAA520' },
  { name: ' darkgoldenrod', value: '#B8860B' },
  { name: ' peru', value: '#CD853F' },
  { name: ' khaki', value: '#F0E68C' },
  { name: ' palegoldenrod', value: '#EEE8AA' },
  { name: ' darkkhaki', value: '#BDB76B' },
  { name: ' oldlace', value: '#FDF5E6' },
  { name: ' floralwhite', value: '#FFFAF0' },
  { name: ' linen', value: '#FAF0E6' },
  { name: ' beige', value: '#F5F5DC' },
  { name: ' blanchedalmond', value: '#FFEBCD' },
  { name: ' papayawhip', value: '#FFEFD5' },
  { name: ' cornsilk', value: '#FFF8DC' },
  { name: ' wheat', value: '#F5DEB3' },
  { name: ' lemonchiffon', value: '#FFFACD' },
  { name: ' lightgoldenrodyellow', value: '#FAFAD2' },
  { name: ' lightyellow', value: '#FFFFE0' },
  { name: ' honeydew', value: '#F0FFF0' },
  { name: ' mintcream', value: '#F5FFFA' },
  { name: ' azure', value: '#F0FFFF' },
  { name: ' aliceblue', value: '#F0F8FF' },
  { name: ' ghostwhite', value: '#F8F8FF' },
  { name: ' whitesmoke', value: '#F5F5F5' },
  { name: ' gainsboro', value: '#DCDCDC' },
  { name: ' lightgrey', value: '#D3D3D3' },
  { name: ' silver', value: '#C0C0C0' },
  { name: ' darkgray', value: '#A9A9A9' },
  { name: ' dimgray', value: '#696969' },
  { name: ' black', value: '#000000' },
  { name: ' red', value: '#FF0000' },
  { name: ' lime', value: '#00FF00' },
  { name: ' blue', value: '#0000FF' },
  { name: ' yellow', value: '#FFFF00' },
  { name: ' fuchsia', value: '#FF00FF' },
  { name: ' aqua', value: '#00FFFF' },
  { name: ' maroon', value: '#800000' },
  { name: ' purple', value: '#800080' },
  { name: ' green', value: '#008000' },
  { name: ' navy', value: '#000080' },
  { name: ' olive', value: '#808000' },
  { name: ' teal', value: '#008080' },
  { name: ' silver', value: '#C0C0C0' },
  { name: ' gray', value: '#808080' },
  { name: ' orange', value: '#FFA500' },
  { name: ' pink', value: '#FFC0CB' },
  { name: ' gold', value: '#FFD700' },
  { name: ' hotpink', value: '#FF69B4' },
  { name: ' darkviolet', value: '#9400D3' },
  { name: ' indigo', value: '#4B0082' },
  { name: ' darkcyan', value: '#008B8B' },
  { name: ' seagreen', value: '#2E8B57' },
  { name: ' crimson', value: '#DC143C' },
  { name: ' orangered', value: '#FF4500' },
  { name: ' darkorange', value: '#FF8C00' },
  { name: ' chartreuse', value: '#7FFF00' },
  { name: ' lightgreen', value: '#90EE90' },
  { name: ' palegreen', value: '#98FB98' },
  { name: ' limegreen', value: '#32CD32' },
  { name: ' mediumspringgreen', value: '#00FA9A' },
  { name: ' yellowgreen', value: '#9ACD32' },
  { name: ' forestgreen', value: '#228B22' },
  { name: ' mediumseagreen', value: '#3CB371' },
  { name: ' lightseagreen', value: '#20B2AA' },
  { name: ' lightskyblue', value: '#87CEFA' },
  { name: ' skyblue', value: '#87CEEB' },
  { name: ' dodgerblue', value: '#1E90FF' },
  { name: ' cornflowerblue', value: '#6495ED' },
  { name: ' deepskyblue', value: '#00BFFF' },
  { name: ' midnightblue', value: '#191970' },
  { name: ' mediumblue', value: '#0000CD' },
  { name: ' darkblue', value: '#00008B' },
  { name: ' navy', value: '#000080' },
  { name: ' royalblue', value: '#4169E1' },
  { name: ' steelblue', value: '#4682B4' },
  { name: ' darkslateblue', value: '#483D8B' },
  { name: ' mediumslateblue', value: '#7B68EE' },
  { name: ' lightslategray', value: '#778899' },
  { name: ' slategray', value: '#708090' },
  { name: ' dodgerblue', value: '#1E90FF' },
  { name: ' aliceblue', value: '#F0F8FF' },
  { name: ' lavender', value: '#E6E6FA' },
  { name: ' thistle', value: '#D8BFD8' },
  { name: ' plum', value: '#DDA0DD' },
  { name: ' violet', value: '#EE82EE' },
  { name: ' orchid', value: '#DA70D6' },
  { name: ' fuchsia', value: '#FF00FF' },
  { name: ' magenta', value: '#FF00FF' },
  { name: ' mediumorchid', value: '#BA55D3' },
  { name: ' darkorchid', value: '#9932CC' },
  { name: ' darkviolet', value: '#9400D3' },
  { name: ' darkmagenta', value: '#8B008B' },
  { name: ' purple', value: '#800080' },
  { name: ' indigo', value: '#4B0082' },
  { name: ' darkslateblue', value: '#483D8B' },
  { name: ' darkblue', value: '#00008B' },
  { name: ' mediumblue', value: '#0000CD' },
  { name: ' blue', value: '#0000FF' },
  { name: ' midnightblue', value: '#191970' },
  { name: ' navy', value: '#000080' },
  { name: ' royalblue', value: '#4169E1' },
  { name: ' steelblue', value: '#4682B4' },
  { name: ' dodgerblue', value: '#1E90FF' },
  { name: ' deepskyblue', value: '#00BFFF' },
  { name: ' cornflowerblue', value: '#6495ED' },
  { name: ' skyblue', value: '#87CEEB' },
  { name: ' lightskyblue', value: '#87CEFA' },
  { name: ' lightblue', value: '#ADD8E6' },
  { name: ' powderblue', value: '#B0E0E6' },
  { name: ' paleturquoise', value: '#AFEEEE' },
  { name: ' lightcyan', value: '#E0FFFF' },
  { name: ' cyan', value: '#00FFFF' },
  { name: ' aqua', value: '#00FFFF' },
  { name: ' darkturquoise', value: '#00CED1' },
  { name: ' darkcyan', value: '#008B8B' },
  { name: ' teal', value: '#008080' },
  { name: ' mediumturquoise', value: '#48D1CC' },
  { name: ' lightseagreen', value: '#20B2AA' },
  { name: ' cadetblue', value: '#5F9EA0' },
  { name: ' darkolivegreen', value: '#556B2F' },
  { name: ' olive', value: '#808000' },
  { name: ' olivedrab', value: '#6B8E23' },
  { name: ' yellowgreen', value: '#9ACD32' },
  { name: ' limegreen', value: '#32CD32' },
  { name: ' lawngreen', value: '#7CFC00' },
  { name: ' chartreuse', value: '#7FFF00' },
  { name: ' greenyellow', value: '#ADFF2F' },
  { name: ' springgreen', value: '#00FF7F' },
  { name: ' mediumspringgreen', value: '#00FA9A' },
  { name: ' lightgreen', value: '#90EE90' },
  { name: ' palegreen', value: '#98FB98' },
  { name: ' darkseagreen', value: '#8FBC8F' },
  { name: ' mediumaquamarine', value: '#66CDAA' },
  { name: ' mediumseagreen', value: '#3CB371' },
  { name: ' seagreen', value: '#2E8B57' },
  { name: ' forestgreen', value: '#228B22' },
  { name: ' green', value: '#008000' },
  { name: ' darkgreen', value: '#006400' },
  { name: ' lime', value: '#00FF00' },
  { name: ' yellow', value: '#FFFF00' },
  { name: ' gold', value: '#FFD700' },
  { name: ' goldenrod', value: '#DAA520' },
  { name: ' darkgoldenrod', value: '#B8860B' },
  { name: ' orange', value: '#FFA500' },
  { name: ' darkorange', value: '#FF8C00' },
  { name: ' orangered', value: '#FF4500' },
  { name: ' red', value: '#FF0000' },
  { name: ' crimson', value: '#DC143C' },
  { name: ' firebrick', value: '#B22222' },
  { name: ' darkred', value: '#8B0000' },
  { name: ' maroon', value: '#800000' },
  { name: ' brown', value: '#A52A2A' },
  { name: ' saddlebrown', value: '#8B4513' },
  { name: ' sienna', value: '#A0522D' },
  { name: ' chocolate', value: '#D2691E' },
  { name: ' peru', value: '#CD853F' },
  { name: ' sandybrown', value: '#F4A460' },
  { name: ' burlywood', value: '#DEB887' },
  { name: ' tan', value: '#D2B48C' },
  { name: ' rosybrown', value: '#BC8F8F' },
  { name: ' moccasin', value: '#FFE4B5' },
  { name: ' navajowhite', value: '#FFDEAD' },
  { name: ' peachpuff', value: '#FFDAB9' },
  { name: ' mistyrose', value: '#FFE4E1' },
  { name: ' lavenderblush', value: '#FFF0F5' },
  { name: ' seashell', value: '#FFF5EE' },
  { name: ' snow', value: '#FFFAFA' },
  { name: ' honeydew', value: '#F0FFF0' },
  { name: ' mintcream', value: '#F5FFFA' },
  { name: ' azure', value: '#F0FFFF' },
  { name: ' aliceblue', value: '#F0F8FF' },
  { name: ' ghostwhite', value: '#F8F8FF' },
  { name: ' whitesmoke', value: '#F5F5F5' },
  { name: ' gainsboro', value: '#DCDCDC' },
  { name: ' lightgrey', value: '#D3D3D3' },
  { name: ' silver', value: '#C0C0C0' },
  { name: ' darkgray', value: '#A9A9A9' },
  { name: ' dimgray', value: '#696969' },
  { name: ' black', value: '#000000' }
];

// Populate the dropdown with color options
colorOptions.forEach((colorOption) => {
  const option = document.createElement("option");
  option.value = colorOption.value;
  option.textContent = colorOption.name;
  colorSelect.appendChild(option);
});

// Mock data for methanol main contract (MA) from Jan to Oct 2025
const methanolData = [
  { month: '2025-01', volume: 1234567, openInterest: 890123, high: 2800, low: 2500, open: 2600, close: 2750 },
  { month: '2025-02', volume: 1345678, openInterest: 901234, high: 2900, low: 2600, open: 2700, close: 2850 },
  { month: '2025-03', volume: 1456789, openInterest: 912345, high: 3000, low: 2700, open: 2800, close: 2950 },
  { month: '2025-04', volume: 1567890, openInterest: 923456, high: 3100, low: 2800, open: 2900, close: 3050 },
  { month: '2025-05', volume: 1678901, openInterest: 934567, high: 3200, low: 2900, open: 3000, close: 3150 },
  { month: '2025-06', volume: 1789012, openInterest: 945678, high: 3300, low: 3000, open: 3100, close: 3250 },
  { month: '2025-07', volume: 1890123, openInterest: 956789, high: 3400, low: 3100, open: 3200, close: 3350 },
  { month: '2025-08', volume: 1901234, openInterest: 967890, high: 3500, low: 3200, open: 3300, close: 3450 },
  { month: '2025-09', volume: 2012345, openInterest: 978901, high: 3600, low: 3300, open: 3400, close: 3550 },
  { month: '2025-10', volume: 2123456, openInterest: 989012, high: 3700, low: 3400, open: 3500, close: 3650 }
];

// Function to create main table
function createMainTable(data) {
  const tableContainer = document.createElement('div');
  tableContainer.className = 'table-container';

  // Header row
  const headerRow = document.createElement('div');
  headerRow.className = 'table-row table-header';
  const headers = ['期货品种名称', '月份', '成交量', '持仓量', '最高价', '最低价', '开盘价', '收盘价'];
  headers.forEach(header => {
    const cell = document.createElement('div');
    cell.className = 'table-cell';
    cell.textContent = header;
    headerRow.appendChild(cell);
  });
  tableContainer.appendChild(headerRow);

  // Data rows
  data.forEach(item => {
    const row = document.createElement('div');
    row.className = 'table-row';

    const nameCell = document.createElement('div');
    nameCell.className = 'table-cell';
    nameCell.textContent = '甲醇主力(MA)';

    const monthCell = document.createElement('div');
    monthCell.className = 'table-cell';
    monthCell.textContent = item.month;

    const volumeCell = document.createElement('div');
    volumeCell.className = 'table-cell';
    volumeCell.textContent = item.volume;

    const openInterestCell = document.createElement('div');
    openInterestCell.className = 'table-cell';
    openInterestCell.textContent = item.openInterest;

    const highCell = document.createElement('div');
    highCell.className = 'table-cell';
    highCell.textContent = item.high;

    const lowCell = document.createElement('div');
    lowCell.className = 'table-cell';
    lowCell.textContent = item.low;

    const openCell = document.createElement('div');
    openCell.className = 'table-cell';
    openCell.textContent = item.open;

    const closeCell = document.createElement('div');
    closeCell.className = 'table-cell';
    closeCell.textContent = item.close;

    row.appendChild(nameCell);
    row.appendChild(monthCell);
    row.appendChild(volumeCell);
    row.appendChild(openInterestCell);
    row.appendChild(highCell);
    row.appendChild(lowCell);
    row.appendChild(openCell);
    row.appendChild(closeCell);

    tableContainer.appendChild(row);
  });

  // Add 5 empty rows to reach 15 total rows
  for (let i = 0; i < 5; i++) {
    const emptyRow = document.createElement('div');
    emptyRow.className = 'table-row';
    for (let j = 0; j < 8; j++) {
      const emptyCell = document.createElement('div');
      emptyCell.className = 'table-cell';
      emptyRow.appendChild(emptyCell);
    }
    tableContainer.appendChild(emptyRow);
  }

  return tableContainer;
}

// Function to calculate statistics
function calculateStats(data) {
  let highestVolumeMonth = '';
  let highestVolume = 0;
  let highestOpenInterestMonth = '';
  let highestOpenInterest = 0;

  data.forEach(item => {
    if (item.volume > highestVolume) {
      highestVolume = item.volume;
      highestVolumeMonth = item.month;
    }
    if (item.openInterest > highestOpenInterest) {
      highestOpenInterest = item.openInterest;
      highestOpenInterestMonth = item.month;
    }
  });

  return { highestVolumeMonth, highestVolume, highestOpenInterestMonth, highestOpenInterest };
}

// Function to create statistics table
function createStatsTable(stats) {
  const statsContainer = document.createElement('div');
  statsContainer.className = 'table-container stats-table';

  // Header row
  const headerRow = document.createElement('div');
  headerRow.className = 'table-row table-header';
  const headers = ['统计类型', '月份', '数值'];
  headers.forEach(header => {
    const cell = document.createElement('div');
    cell.className = 'table-cell';
    cell.textContent = header;
    headerRow.appendChild(cell);
  });
  statsContainer.appendChild(headerRow);

  // Highest volume row
  const volumeRow = document.createElement('div');
  volumeRow.className = 'table-row';

  const volumeTypeCell = document.createElement('div');
  volumeTypeCell.className = 'table-cell';
  volumeTypeCell.textContent = '成交量最高';

  const volumeMonthCell = document.createElement('div');
  volumeMonthCell.className = 'table-cell';
  volumeMonthCell.textContent = stats.highestVolumeMonth;

  const volumeValueCell = document.createElement('div');
  volumeValueCell.className = 'table-cell';
  volumeValueCell.textContent = stats.highestVolume;

  volumeRow.appendChild(volumeTypeCell);
  volumeRow.appendChild(volumeMonthCell);
  volumeRow.appendChild(volumeValueCell);
  statsContainer.appendChild(volumeRow);

  // Highest open interest row
  const openInterestRow = document.createElement('div');
  openInterestRow.className = 'table-row';

  const oiTypeCell = document.createElement('div');
  oiTypeCell.className = 'table-cell';
  oiTypeCell.textContent = '持仓量最高';

  const oiMonthCell = document.createElement('div');
  oiMonthCell.className = 'table-cell';
  oiMonthCell.textContent = stats.highestOpenInterestMonth;

  const oiValueCell = document.createElement('div');
  oiValueCell.className = 'table-cell';
  oiValueCell.textContent = stats.highestOpenInterest;

  openInterestRow.appendChild(oiTypeCell);
  openInterestRow.appendChild(oiMonthCell);
  openInterestRow.appendChild(oiValueCell);
  statsContainer.appendChild(openInterestRow);

  return statsContainer;
}

// Initialize tables
const container = document.querySelector('.container');
const mainTable = createMainTable(methanolData);
const stats = calculateStats(methanolData);
const statsTable = createStatsTable(stats);

// Append tables to container
container.appendChild(mainTable);
container.appendChild(statsTable);
