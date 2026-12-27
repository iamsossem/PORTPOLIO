# 취업용 개인 포트폴리오 무드 시안

기준: `portfolio-site-wireframe.md`. 목적 문서와 와이어프레임의 구조는 유지한다.
범위는 P01 홈, P02 일하는 방식, P03 About, P04 Contact, P05 프로젝트 상세, M01 메뉴다.

## 전체 방향

**"나를 취재한 한 부의 신문"**. 지원자는 1면 인물, 프로젝트는 기사, 일하는 방식은 연재 코너처럼 구성한다.
신문지 느낌의 밝은 바탕에 먹색 글씨를 쓰고, 인쇄 주황 한 가지만 포인트로 쓰고, 선·단(칼럼)·글자 크기로 위계를 만든다. 장식보다 읽기 좋은 지면을 우선한다.

## 디자인 요소

| 항목 | 내용 |
|---|---|
| 바탕 | 신문지 베이지 `#D9D0C4`, 카드 `#EDE8DE` |
| 글자 | 먹색 `#29251F`, 보조 `#554B40` |
| 포인트 | 인쇄 주황 `#924A24` |
| 서체 | Instrument Serif, Playfair Display, Courier Prime, Noto Serif KR |
| 구분 | 가는 선, 이중선, 세로 단 |
| 버튼 | 글자 칸 + 화살표 칸의 이중 괘선 |
| 이미지 | PROCESS 사진은 흑백 망점, 올리면 원래 색으로 확대. 상세 이미지는 원래 색 |
| 야간판 | 종이와 잉크 색을 맞바꾼 어두운 화면(메뉴에서 전환) |

## 지면 느낌

- 홈은 1면, 상세는 속지(기사면), 메뉴는 끼워 넣은 목차 별지다.
- 첫 방문에는 인쇄기가 도는 화면이 걷히고 1면이 나온다.
- 섹션 제목은 흐린 인쇄가 또렷해지듯 나타난다.

## 참고한 레퍼런스

| 이름 | 링크 |
|---|---|
| Matteo M. Munno | [matteomunno.com](https://matteomunno.com/en) |

## 적용 매핑

| 레퍼런스 | 어느 부분을 | 내 사이트 어디에 |
|---|---|---|
| Matteo M. Munno | 큰 제호와 날짜 줄로 시작하는 1면 구성 | P01 홈 |
| Matteo M. Munno | 섹션 번호, 큰 제목, 지면 번호 표기 | 모든 섹션 제목, M01 메뉴 |
| Matteo M. Munno | 톱기사와 옆 단을 선으로 나눈 기사 목록, 유형 태그 | P01 대표 프로젝트 |
| Matteo M. Munno | 사진과 긴 소개 글을 나눈 인물 소개 | P03 About |
| Matteo M. Munno | 베이지 바탕, 먹색 글씨, 세리프와 고정폭 글꼴의 조합 | 전체 |

## 지켜야 할 것

- 레퍼런스의 문구, 제호, 사진은 가져오지 않는다. 구성과 분위기만 참고한다.
- 본문 글자는 데스크톱 17px, 모바일 16px 이상.
- 장식 때문에 프로젝트와 연락 방법이 뒤로 밀리지 않게 한다.

## 이미지·파일 목록 (md만으로는 만들 수 없으므로 함께 보관)

| 파일 | 크기 | 내용 |
|---|---|---|
| `src/assets/golla/box1.webp` | 51KB | PROCESS 지면 등 (02·05 문서의 파일 이름 참고) |
| `src/assets/golla/box2.webp` | 47KB | PROCESS 지면 등 (02·05 문서의 파일 이름 참고) |
| `src/assets/golla/cats.webp` | 72KB | PROCESS 지면 등 (02·05 문서의 파일 이름 참고) |
| `src/assets/golla/hero.webp` | 46KB | 고양이와 간식 도시락(대표) |
| `src/assets/golla/pollack.webp` | 37KB | PROCESS 지면 등 (02·05 문서의 파일 이름 참고) |
| `src/assets/golla/salmon.webp` | 39KB | PROCESS 지면 등 (02·05 문서의 파일 이름 참고) |
| `src/assets/golla/screen-box.webp` | 67KB | 박스 만들기 캡처 |
| `src/assets/golla/screen-cart.webp` | 35KB | 장바구니 캡처 |
| `src/assets/golla/screen-home.webp` | 86KB | PROCESS 지면 등 (02·05 문서의 파일 이름 참고) |
| `src/assets/suwon/audit.webp` | 34KB | 기존 검색 화면 점검 캡처(번호 1·2·3) |
| `src/assets/suwon/cover.webp` | 58KB | 데스크톱 메인 화면(대표) |
| `src/assets/suwon/design-system.webp` | 39KB | PROCESS 지면 등 (02·05 문서의 파일 이름 참고) |
| `src/assets/suwon/ia.webp` | 49KB | PROCESS 지면 등 (02·05 문서의 파일 이름 참고) |
| `src/assets/suwon/main.webp` | 82KB | PROCESS 지면 등 (02·05 문서의 파일 이름 참고) |
| `src/assets/suwon/responsive.webp` | 62KB | PROCESS 지면 등 (02·05 문서의 파일 이름 참고) |
| `src/assets/suwon/search.webp` | 64KB | 개선한 검색 결과(휴대폰) |
| `src/assets/suwon/step1.webp` | 45KB | 예약 1단계 |
| `src/assets/suwon/step2.webp` | 43KB | 예약 2단계 |
| `src/assets/suwon/step3.webp` | 45KB | 예약 3단계 |
| `src/assets/suwon/test-after.webp` | 16KB | 테스트 개선 후 |
| `src/assets/suwon/test-before.webp` | 16KB | 테스트 개선 전 |
| `src/assets/suwon/wireframe.webp` | 29KB | PROCESS 지면 등 (02·05 문서의 파일 이름 참고) |
| `public/stella-portfolio.pdf` | 2244KB | 전체 내용 PDF(20쪽). 같은 이름의 파일로 바꿔 넣을 수 있다 |

- 형식은 WebP. 파일이 없으면 화면에 자리표시가 나오거나 빌드가 실패하므로 같은 이름으로 넣는다.
- 골라담냥 사진과 화면은 my-shop 저장소와 배포한 사이트에서 가져왔다.
- `public/favicon.svg`는 코드로 05 문서에 담았다.
- PDF는 상세를 줄이기 전 내용으로 만든 것이라 KPT와 개요의 바뀐 표현은 들어 있지 않다.
