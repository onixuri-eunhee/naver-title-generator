/**
 * 기능 켜기/끄기 깃발 — 페이지 공개 여부를 한 곳에서 관리.
 *
 * SHORTFORM_PAGE_ENABLED:
 *   2026-06-13 대표 지시로 숏폼 페이지 임시 비공개 (생성 품질 점검 중).
 *   true로 바꾸면 페이지·진입 버튼·새 영상 버튼이 모두 다시 보임.
 */
export const SHORTFORM_PAGE_ENABLED = false;

/**
 * IMAGE_PRO_ENABLED:
 *   2026-12-27 대표 결정으로 프리미엄 이미지 종료 (바깥 그림 AI 연결 만료).
 *   false면 메뉴·진입 카드가 숨고, 생성 API도 크레딧을 빼기 전에 막는다.
 */
export const IMAGE_PRO_ENABLED = false;
