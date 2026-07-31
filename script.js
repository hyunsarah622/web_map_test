const places = [
  {
    name: '왕가네식당',
    category: 'food',
    emoji: '🍲',
    lat: 35.5821,
    lng: 129.3612,
    desc: '울산 북구의 대표 국밥 맛집! 든든한 돼지국밥과 수육이 일품이에요.'
  },
  {
    name: '태화강 국가정원',
    category: 'spot',
    emoji: '🌸',
    lat: 35.5498,
    lng: 129.3115,
    desc: '도심 속 힐링 공간. 사계절 꽃과 함께 산책하기 좋은 울산의 대표 명소예요.'
  },
  {
    name: '대왕암공원',
    category: 'spot',
    emoji: '🌊',
    lat: 35.4912,
    lng: 129.4315,
    desc: '바다와 기암괴석이 어우러진 절경! 일출 명소로도 유명한 울산 필수 코스예요.'
  },
  {
    name: '울산대공원',
    category: 'spot',
    emoji: '🎡',
    lat: 35.5308,
    lng: 129.2953,
    desc: '넓은 잔디밭과 동물원, 놀이시설이 있는 가족 나들이 최적의 장소예요.'
  },
  {
    name: '간절곶',
    category: 'spot',
    emoji: '🌅',
    lat: 35.3598,
    lng: 129.3601,
    desc: '한반도에서 가장 먼저 해가 뜨는 곳! 아름다운 등대와 일출이 감동적이에요.'
  },
  {
    name: '울산 장어골',
    category: 'food',
    emoji: '🐟',
    lat: 35.5384,
    lng: 129.3378,
    desc: '신선한 장어구이와 매운탕을 맛볼 수 있는 울산 로컬 맛집 거리예요.'
  },
  {
    name: '성남동 카페거리',
    category: 'food',
    emoji: '☕',
    lat: 35.5445,
    lng: 129.3290,
    desc: '개성 넘치는 카페들이 모여 있는 성남동. 브런치와 디저트 맛집이 가득해요.'
  },
  {
    name: '울산대교',
    category: 'spot',
    emoji: '🌉',
    lat: 35.5050,
    lng: 129.3850,
    desc: '밤에 LED 조명이 아름다운 울산의 랜드마크! 산책로에서 야경을 즐겨보세요.'
  },
  {
    name: '방어진항',
    category: 'food',
    emoji: '🦀',
    lat: 35.4965,
    lng: 129.4280,
    desc: '싱싱한 회와 해산물을 저렴하게 즐길 수 있는 울산 대표 수산시장이에요.'
  },
  {
    name: '울주 대운산',
    category: 'spot',
    emoji: '⛰️',
    lat: 35.6080,
    lng: 129.0450,
    desc: '4대 명산 중 하나! 단풍과 계곡이 아름다운 울산의 자연 명소예요.'
  }
];

const categoryLabels = {
  food: '🍽️ 울산 맛집',
  spot: '📍 가볼만한 곳'
};

let map;
let markers = [];
let activeCategory = 'all';

function createEmojiIcon(emoji) {
  return L.divIcon({
    className: '',
    html: `<div class="emoji-marker">${emoji}</div>`,
    iconSize: [32, 32],
    iconAnchor: [16, 32],
    popupAnchor: [0, -32]
  });
}

function buildPopupContent(place) {
  const catClass = place.category === 'food' ? 'food' : 'spot';
  return `
    <div class="popup-title">${place.emoji} ${place.name}</div>
    <span class="popup-category ${catClass}">${categoryLabels[place.category]}</span>
    <p class="popup-desc">${place.desc}</p>
  `;
}

function addMarker(place) {
  const marker = L.marker([place.lat, place.lng], {
    icon: createEmojiIcon(place.emoji)
  }).addTo(map);

  marker.bindPopup(buildPopupContent(place));
  marker.placeData = place;
  markers.push(marker);
  return marker;
}

function renderPlaceList(filteredPlaces) {
  const list = document.getElementById('place-list');
  list.innerHTML = '';

  filteredPlaces.forEach((place) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <div class="place-name">${place.emoji} ${place.name}</div>
      <div class="place-category">${categoryLabels[place.category]}</div>
    `;
    li.addEventListener('click', () => {
      map.setView([place.lat, place.lng], 15, { animate: true });
      const marker = markers.find((m) => m.placeData === place);
      if (marker) marker.openPopup();
    });
    list.appendChild(li);
  });
}

function filterPlaces(category) {
  activeCategory = category;

  markers.forEach((marker) => map.removeLayer(marker));
  markers = [];

  const filtered = category === 'all'
    ? places
    : places.filter((p) => p.category === category);

  filtered.forEach(addMarker);
  renderPlaceList(filtered);

  if (filtered.length > 0) {
    const bounds = L.latLngBounds(filtered.map((p) => [p.lat, p.lng]));
    map.fitBounds(bounds, { padding: [50, 50], maxZoom: 13 });
  }
}

function initMap() {
  map = L.map('map').setView([35.5384, 129.3114], 11);

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  places.forEach(addMarker);
  renderPlaceList(places);

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      filterPlaces(btn.dataset.category);
    });
  });
}

document.addEventListener('DOMContentLoaded', initMap);
