/*
 * 지도 링크 설정 파일
 * ------------------------------------------------------------
 * 기본값은 주소/장소명으로 검색하는 링크를 자동 생성합니다.
 * 정확한 장소 페이지 링크가 있다면 아래 MAP_OVERRIDES에 넣으면
 * 해당 링크가 우선적으로 쓰입니다.
 *
 * 예시:
 *   MAP_OVERRIDES.stay.naver = "https://naver.me/xxxxxxxx";
 *   MAP_OVERRIDES.restaurants["수아당"].google =
 *     "https://maps.app.goo.gl/xxxxxxxx";
 *
 * 네이버 지도: 검색 후 [공유] → [링크 복사]
 * 구글 지도:   검색 후 [공유] → [링크 복사]
 * ------------------------------------------------------------
 */
const MAP_OVERRIDES = {
  stay: { naver: "", google: "" },
  emergency: { naver: "", google: "" },
  restaurants: {},
  attractions: {},
  essentials: {}
};

const STAY_QUERY_KO = "동대문구 안암로 24길 31-6";
const STAY_QUERY_EN = "31-6 Anam-ro 24-gil, Dongdaemun-gu, Seoul";
const EMERGENCY_QUERY_KO = "고려대학교 안암병원 권역응급의료센터";
const EMERGENCY_QUERY_EN = "Korea University Anam Hospital Emergency Room Seoul";

function naverSearchUrl(query) {
  return "https://map.naver.com/p/search/" + encodeURIComponent(query);
}

function googleSearchUrl(query) {
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(query);
}

/**
 * 장소 링크 두 개(Naver / Google)를 HTML로 반환합니다.
 * override 값이 있으면 자동 생성 링크 대신 씁니다.
 */
function mapLinks(options) {
  const override = options.override || {};
  const naver = override.naver || naverSearchUrl(options.ko);
  const google = override.google || googleSearchUrl(options.en || options.ko);
  const cls = options.compact ? "map-links map-links--compact" : "map-links";
  return (
    '<div class="' + cls + '">' +
    '<a class="map-link" href="' + naver + '" target="_blank" rel="noreferrer">' +
    '<span class="map-dot map-dot--naver">N</span><span>' + options.naverLabel + '</span><b>↗</b></a>' +
    '<a class="map-link" href="' + google + '" target="_blank" rel="noreferrer">' +
    '<span class="map-dot map-dot--google">G</span><span>' + options.googleLabel + '</span><b>↗</b></a>' +
    '</div>'
  );
}
