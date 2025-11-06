const hex = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "A", "B", "C", "D", "E", "F"];
const btn = document.getElementById("btn");
const colorBtn = document.getElementById("colorBtn");
const colorSelect = document.getElementById("colorSelect");
const color = document.querySelector(".color");

// Add 100+ color options to the dropdown
const colorOptions = [
  "#FF0000", "#00FF00", "#0000FF", "#FFFF00", "#FF00FF", "#00FFFF", "#000000", "#FFFFFF",
  "#FFA500", "#FFC0CB", "#800080", "#008000", "#000080", "#808000", "#800000", "#808080",
  "#FFD700", "#FF69B4", "#9400D3", "#4B0082", "#008080", "#2E8B57", "#DC143C", "#FF4500",
  "#FF8C00", "#ADFF2F", "#90EE90", "#98FB98", "#32CD32", "#00FA9A", "#9ACD32", "#8FBC8F",
  "#3CB371", "#20B2AA", "#87CEFA", "#87CEEB", "#1E90FF", "#4169E1", "#00BFFF", "#191970",
  "#4682B4", "#5F9EA0", "#708090", "#778899", "#B0C4DE", "#E6E6FA", "#D8BFD8", "#DDA0DD",
  "#EE82EE", "#FFB6C1", "#FFC0CB", "#FF1493", "#C71585", "#DB7093", "#FFE4B5", "#FFDEAD",
  "#F5DEB3", "#DEB887", "#D2B48C", "#BC8F8F", "#F4A460", "#DAA520", "#B8860B", "#CD853F",
  "#F0E68C", "#EEE8AA", "#BDB76B", "#FDF5E6", "#FFFAF0", "#FAF0E6", "#F5F5DC", "#FFEBCD",
  "#FFEFD5", "#FFF8DC", "#F5DEB3", "#FFFACD", "#FAFAD2", "#FFFFE0", "#F0FFF0", "#F5FFFA",
  "#F0FFFF", "#F0F8FF", "#F8F8FF", "#F5F5F5", "#FFFFFF", "#000000", "#FF0000", "#00FF00",
  "#0000FF", "#FFFF00", "#FF00FF", "#00FFFF", "#800080", "#008000", "#000080", "#808000",
  "#800000", "#808080", "#FFA500", "#FFC0CB", "#FFD700", "#FF69B4", "#9400D3", "#4B0082",
  "#008080", "#2E8B57", "#DC143C", "#FF4500", "#FF8C00", "#ADFF2F", "#90EE90", "#98FB98",
  "#32CD32", "#00FA9A", "#9ACD32", "#8FBC8F", "#3CB371", "#20B2AA", "#87CEFA", "#87CEEB"
];

// Populate the dropdown with color options
colorOptions.forEach((colorOption) => {
  const option = document.createElement("option");
  option.value = colorOption;
  option.textContent = colorOption;
  colorSelect.appendChild(option);
});

btn.addEventListener("click", function () {
  let hexColor = "#";
  for (let i = 0; i < 6; i++) {
    hexColor += hex[getRandomNumber()];
  }
  color.textContent = hexColor;
  document.body.style.backgroundColor = hexColor;
});

colorBtn.addEventListener("click", function () {
  const selectedColor = colorSelect.value;
  document.body.style.backgroundColor = selectedColor;
  color.textContent = selectedColor;
});

function getRandomNumber() {
  return Math.floor(Math.random() * hex.length);
}
