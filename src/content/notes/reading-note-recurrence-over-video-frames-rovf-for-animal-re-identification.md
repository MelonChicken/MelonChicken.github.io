---
title: "[Reading Note] Recurrence over Video Frames (RoVF) for Animal Re-identification"
slug: "reading-note-recurrence-over-video-frames-rovf-for-animal-re-identification"
generated: true
status: "completed"
domain: 
  - "Animal Behavior"
  - "Re-Identification"
summary: "DINOv2 프레임 특징을 Perceiver 기반 순환 모듈로 누적하고 트랙·동시 출현 관계로 재식별을 학습한다. IJCV 최종판의 masked Top-1은 미어캣 46.5%, 북극곰 55.0%. 배경 제거, 평가 조건, 한계와 적용 아이디어를 정리."
type: "paper-review"
researchFields: 
  - "Video Understanding"
featured: false
methods: 
  - "Sequence Modeling"
  - "Weak Supervision"
  - "Data Preprocessing"
  - "Model Evaluation"
date: "2026-11-10"
paperUrl: "https://link.springer.com/article/10.1007/s11263-025-02709-8"
notion: "https://app.notion.com/p/Reading-Note-Recurrence-over-Video-Frames-RoVF-for-Animal-Re-identification-40614b84a0f280d9b253d2fdd4afdf90"
---

<!-- This file is generated from Notion. Do not edit directly. -->

| 속성              | 역할          | 권장 개수    |
| --------------- | ----------- | -------- |
| Research Theme  | 최상위 연구 축    | 노트당 1개   |
| Domain          | 구체적인 연구 분야  | 노트당 1~3개 |
| Methods         | 사용하거나 다룬 기술 | 제한 없음    |
| Type            | 문서 형식       | 1개       |
| Status          | 작성 상태       | 1개       |
| Related Project | 연결된 프로젝트    | 0~2개     |

## Paper Information

> <strong>Title:</strong> [Recurrence over Video Frames (RoVF) for Animal Re-identification](https://doi.org/10.1007/s11263-025-02709-8)
>
> <strong>Authors:</strong> Mitchell Rogers, Kobe Knowles 외 9명
>
> <strong>Affiliation:</strong> University of Auckland, Victoria University of Wellington, Princeton University, Aarhus University, Wellington Zoo
>
> <strong>arXiv ID:</strong> [2406.13002](https://arxiv.org/abs/2406.13002) — 2024 초기판: Recurrence over Video Frames (RoVF) for the Re-identification of Meerkats. 본 노트는 2026 IJCV 최종판 기준.
>
> <strong>Topic:</strong> Animal Re-identification, Video Representation Learning, DINOv2, Perceiver, Co-occurrence-based Triplet Mining, Background Segmentation
>
> <strong>Venue:</strong> International Journal of Computer Vision (<strong>IJCV</strong>) 2026, Volume 134, Article 106

## 1. One-line Summary

<strong>RoVF는 DINOv2의 프레임별 특징을 Perceiver 기반 순환 모듈로 누적하고, 같은 트랙·동시 출현 관계로 triplet을 구성해 전역 개체 ID가 부족한 동물 영상에서 재식별 임베딩을 학습하는 방법이다.</strong> 배경 단서에 의존하지 않도록 DINOv2–LDA–SAM2 마스킹도 함께 제안한다. [최종판 §3–5](https://doi.org/10.1007/s11263-025-02709-8)

## 2. Problem

- <strong>사람도 개체를 구분하기 어렵다.</strong> 미어캣·북극곰은 개체 간 외형 차이가 작고, 저해상도·자세 변화·가림·조명 변화가 겹친다.

- <strong>트랙 ID와 실제 개체 ID가 다르다.</strong> 미어캣은 화면 밖으로 나갔다 돌아오면 새 트랙 ID를 받는다. 따라서 ID가 다른 두 트랙을 무조건 다른 개체로 취급하면 잘못된 negative가 생긴다.

- <strong>배경이 지름길이 된다.</strong> 같은 트랙의 클립은 비슷한 배경을 공유하므로, 모델이 동물의 외형 대신 모래·나무·촬영 위치로 정답을 맞힐 수 있다.

- <strong>작은 데이터에서 영상 모델을 학습하기 어렵다.</strong> 단일 프레임은 단서가 부족하고, 큰 모델의 fine-tuning은 과적합 위험이 있다.

<strong>목표:</strong> 신뢰할 수 있는 트랙과 bounding box를 활용해 주석 부담을 줄이면서, 여러 프레임의 정보를 통합해 같은 개체를 검색한다. 이 연구가 제거하는 것은 주로 <strong>전역 identity 주석 의존성</strong>이며, 트랙·박스 주석까지 없는 설정은 아니다.

## 3. Method

### 3.1 입력과 데이터 구성

| 항목                 | 미어캣                                         | 북극곰                                          |
| ------------------ | ------------------------------------------- | -------------------------------------------- |
| 원본                 | Wellington Zoo 영상 20개, 각 12분                | PolarBearVidID, 13개체·1,431 시퀀스               |
| 입력 구성              | 10초 클립, 2 FPS로 20프레임                        | 시퀀스에서 20프레임 균등 추출                            |
| 입력 크기              | 224 × 224                                   | 224 × 224                                    |
| Train / Val / Test | 영상 단위 14 / 2 / 4 → 7,083 / 1,161 / 1,800 클립 | 개체별 시퀀스 70 / 10 / 20% → 1,006 / 145 / 280 클립 |
| identity 정보        | 전역 ID 없음, 트랙 ID와 동시 출현 정보 사용                | 실제 개체 ID를 사용해 negative 관계 구성                 |

미어캣의 548개 트랙 ID는 실제 동물 548마리를 뜻하지 않는다. 촬영 기간 성체는 15마리였으며, 화면 재진입 때 트랙이 분리된다. 전체 입력은 20프레임으로 준비하지만 모델별 실제 샘플링 수는 실험 설정에 따라 달라진다. [§3.1](https://link.springer.com/article/10.1007/s11263-025-02709-8#Sec4)

### 3.2 배경 제거: DINOv2–LDA–SAM2

1. DINOv2-Base의 patch feature를 추출한다. 더 촘촘한 초기 마스크를 위해 입력을 4배 확대한다.

2. 기존 bounding box로 대략적인 전경/배경 라벨을 만들고 <strong>LDA 이진 분류기</strong>를 학습한다.

3. patch 예측을 이진화·후처리하고, 목표 개체의 박스 안으로 마스크를 제한한다.

4. 20프레임 중 <strong>1·11·20번째 프레임</strong>의 초기 마스크를 SAM2 prompt로 주어 전체 클립으로 전파·정제한다.

![Figure 2. DINOv2–LDA 초기 마스크와 SAM2 전파를 결합한 배경 제거 과정.](/notion-assets/reading-note-recurrence-over-video-frames-rovf-for-animal-re-identification/42214b84a0f2816f9d9fe904cd5c622c.png)

*Figure 2. DINOv2–LDA 초기 마스크와 SAM2 전파를 결합한 배경 제거 과정.*

출처: Rogers et al. (2026), [원문 Figure 2](https://link.springer.com/article/10.1007/s11263-025-02709-8/figures/2). 원본 이미지, 변경 없음. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

### 3.3 ID 대신 관계로 만드는 hard triplet

- <strong>Anchor / Positive:</strong> 같은 연속 트랙에서 나온 서로 다른 클립.

- <strong>Negative:</strong> anchor 트랙과 적어도 한 프레임에 함께 등장한 다른 트랙. 동시에 보이면 서로 다른 개체라는 제약을 쓴다.

- 같은 트랙에서 최대 20개, negative 후보에서 최대 20개 클립을 뽑아 임베딩을 계산한다. positive 후보 중 가장 먼 쌍을 고르고, 이 쌍에 가장 가까운 negative를 선택한다. 그 negative와 더 가까운 positive 클립이 anchor가 된다.

- Euclidean distance 기반 triplet margin loss로 학습하며 margin은 1.0이다.

<strong>동시 출현하지 않았다는 사실은 같은 개체라는 증거도, 다른 개체라는 증거도 아니다.</strong> 이 관계를 임의로 negative 라벨로 바꾸지 않는 것이 중요하다. [§3.3, §3.6](https://link.springer.com/article/10.1007/s11263-025-02709-8)

### 3.4 RoVF: 프레임 특징을 순차적으로 누적

DINOv2-S → 프레임별 patch token → Perceiver 기반 recurrent unit → 최종 video embedding → 거리 기반 검색.

![Figure 4. 이미지 모델의 프레임별 특징을 순환 모듈이 누적해 영상 임베딩을 만드는 RoVF 구조.](/notion-assets/reading-note-recurrence-over-video-frames-rovf-for-animal-re-identification/42214b84a0f28195b9abc79b01cbb3ee.png)

*Figure 4. 이미지 모델의 프레임별 특징을 순환 모듈이 누적해 영상 임베딩을 만드는 RoVF 구조.*

출처: Rogers et al. (2026), [원문 Figure 4](https://link.springer.com/article/10.1007/s11263-025-02709-8/figures/4). 원본 이미지, 변경 없음. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

각 시점에서 이전 hidden state가 <strong>query</strong>, 현재 프레임의 특징이 <strong>key / value</strong>가 되어 cross-attention을 수행한다. 이어 transformer encoder로 state를 갱신하고, 펼친 뒤 선형층을 거쳐 영상 임베딩을 만든다.

- DINOv2-S 출력: 프레임당 257 token × 384차원.

- Perceiver hidden state: 257 × 384, 출력 임베딩: 384차원.

- RoVF 변형에서는 이미지 인코더를 고정하고 순환 모듈을 학습한다.

- 최종 성능이 가장 좋은 <strong>RoVF-st</strong>는 순환 출력에 평균 프레임 특징을 더한다. 사전학습된 외형 정보를 유지하면서 순환 모듈이 추가 정보를 학습하도록 한다.

- <strong>RoVF-af</strong>는 프레임 평균 patch feature로 hidden state를 초기화한다. af와 st를 함께 쓰는 변형, LSTM·GRU·BioCLIP 변형도 비교했다. [§3.4, §3.6](https://link.springer.com/article/10.1007/s11263-025-02709-8)

## 4. Key Idea

1. <strong>개체 이름 대신 확실한 관계를 학습 신호로 쓴다.</strong> “같은 트랙이면 같은 개체”, “동시에 나타난 서로 다른 트랙이면 다른 개체”라는 제약으로 metric learning을 구성한다.

2. <strong>좋은 이미지 표현에 영상 정보를 더한다.</strong> 사전학습 DINOv2를 활용하고, Perceiver의 반복 갱신으로 프레임 간 정보를 통합한다.

3. <strong>평균 특징을 안정적인 출발점으로 유지한다.</strong> 가장 좋은 st 변형은 평균 특징에 순환 출력을 더한다. 무작위로 초기화한 순환 모듈만 사용하는 구성보다 유리했다.

4. <strong>모델 구조만큼 평가 설계가 중요하다.</strong> 배경을 제거하고, 미어캣은 영상 단위로 나누어 인접 클립과 배경 공유에서 생기는 성능 부풀림을 줄인다.

단순히 “프레임 수를 늘렸다”는 것보다 <strong>약한 관계 supervision + 사전학습 표현 + 배경 통제</strong>의 조합으로 이해하는 것이 적절하다. [§3–5](https://link.springer.com/article/10.1007/s11263-025-02709-8)

## 5. Result

| 방법 / 지표                                     | 미어캣                    | 북극곰                    |
| ------------------------------------------- | ---------------------- | ---------------------- |
| <strong>RoVF-st, masked test Top-1</strong> | <strong>46.5%</strong> | <strong>55.0%</strong> |
| <strong>RoVF-st, masked test Top-3</strong> | <strong>71.0%</strong> | <strong>82.0%</strong> |
| 차선 모델 대비 Top-1 차이                           | +4.5%p                 | +27.5%p                |
| 차선 모델 대비 Top-3 차이                           | +1.0%p                 | +25.0%p                |

차선 모델은 지표·데이터셋별로 다를 수 있다. 단일 baseline 하나에 대한 공통 개선폭으로 해석하지 않는다. [§4.2.2, Table 3](https://link.springer.com/article/10.1007/s11263-025-02709-8#Tab3)

<strong>평가 조건:</strong> 각 데이터셋에서 동일 개체 클립 2개와 negative 9개로 100세트를 구성했다. 두 positive를 번갈아 query로 써서 <strong>200회 검색</strong>을 수행하며, 한 번의 gallery는 정답 1개 + negative 9개다. 정답이 가장 가까운 k개 안에 있으면 Top-k 성공으로 센다. 모든 주요 비교는 <strong>배경을 가린 test clip</strong>에서 수행했다. 군집으로 뭉친 사례나 배경 때문에 정답이 너무 명백한 사례는 수동 선별로 제외했다. 따라서 이 수치는 모든 개체를 대상으로 하는 무제한 검색 정확도가 아니다. [§3.5.2](https://link.springer.com/article/10.1007/s11263-025-02709-8)

### 배경 마스킹 성능

| DINOv2–LDA–SAM2 | 미어캣    | 북극곰    |
| --------------- | ------ | ------ |
| Pixel accuracy  | 94.36% | 97.26% |
| IoU             | 73.14% | 92.77% |

이 값은 <strong>분할 성능</strong>이며 개체 재식별 정확도와 다르다. 또한 제안 마스킹이 모든 조건에서 최고였던 것은 아니다. 미어캣에서는 SAM2의 bounding-box prompt baseline이 더 좋았고, 북극곰에서는 제안 방식이 더 좋았다. [Abstract, §4.1, Table 1](https://link.springer.com/article/10.1007/s11263-025-02709-8#Tab1)

<strong>추가 관찰:</strong> fine-tuning은 작은 데이터에서 여러 baseline의 성능을 낮췄다. 북극곰에서 배경을 가리지 않은 한 RoVF 모델은 Top-1 88.5%, Top-3 100%였지만, 이는 주 결과인 masked 평가와 조건이 달라 직접 섞어 비교하면 안 된다. [§4.2.2, §5](https://link.springer.com/article/10.1007/s11263-025-02709-8)

<strong>버전 주의:</strong> [2024 arXiv 초기판](https://arxiv.org/abs/2406.13002)은 미어캣 중심으로 Top-1 49%, 비교 DINOv2 42%를 보고한다. 위 표는 SAM2·북극곰 실험 등이 포함된 2026 IJCV 최종판 수치이며, 서로 다른 실험 결과다.

## 6. Limitation

<strong>논문이 명시하거나 실험에서 확인한 한계</strong>

- <strong>여러 개체가 붙어 있으면 마스크가 섞인다.</strong> 전경을 찾는 데 유용하지만, 개체별 instance 분리에는 한계가 있다. 박스 정확도와 초기 마스크 품질도 결과에 영향을 준다.

- <strong>전역 ID 없이 학습해도 주석은 필요하다.</strong> 미어캣에서는 트랙과 박스가 필요하고, 북극곰 실험에서는 실제 ID로 negative 관계를 만들었다. 두 실험의 supervision 수준이 동일하지 않다.

- <strong>사람보다 낫다는 정량 검증은 없다.</strong> 인간 성능 benchmark는 수행하지 않았다.

- <strong>다른 PolarBearVidID 논문 수치와 직접 비교하기 어렵다.</strong> 데이터 분할, triplet mining, 평가 방식이 다르다.

- <strong>최종 정확도에는 여전히 오류가 많다.</strong> Top-1 46.5% / 55.0%는 자동으로 모든 장기 identity를 확정하기에는 부족하다. [§3–5](https://link.springer.com/article/10.1007/s11263-025-02709-8)

<strong>비판적 해석 / 추가 검증 필요</strong>

- 같은 트랙 안의 positive만으로 학습하므로, 긴 시간 간격·다른 카메라·계절 변화에서 같은 개체를 연결하는 능력은 별도로 검증해야 한다.

- 북극곰의 학습·평가에는 같은 개체가 포함된다. unseen identity 또는 unseen zoo 일반화가 입증된 것으로 확대 해석하면 안 된다.

- 선별된 200회 검색과 작은 gallery를 사용했다. 전체 gallery 검색, 반복 샘플링에 따른 불확실성, 카메라·날짜 단위 분할에서의 성능도 확인할 필요가 있다.

- 순환 구조의 성능 향상만으로 행동·보행 특성을 실제로 학습했다고 단정할 수 없다. 프레임 순서 섞기와 평균 pooling 비교가 유용한 추가 실험이다.

## 7. Connection to My Research

| 연구 연결점           | 활용 방향                                     | 확인할 점                                    |
| ---------------- | ----------------------------------------- | ---------------------------------------- |
| 개체별 장기 행동 분석     | 끊어진 트랙을 연결해 개체별 행동 빈도·활동 예산·공간 이용을 누적     | 잘못된 연결이 행동 통계를 왜곡하는 정도                   |
| 다개체 tracking     | 가림 이후 재등장한 트랙의 연결 후보를 임베딩 거리로 검색          | 시간·공간 제약, 동시 출현 제약과 함께 검증                |
| 주석 비용 절감         | 전역 ID 전체를 붙이기 전에 신뢰도 높은 트랙 관계로 학습         | 트랙 내부 ID switch가 positive 라벨을 오염시키는지     |
| 행동 인식 / pose와 결합 | identity 표현과 pose 기반 행동 표현을 함께 활용하는 후속 실험 | 자세 변화에 강한 identity와 행동 변화에 민감한 표현의 역할 구분 |

<strong>연구 질문 제안:</strong> “전역 identity 주석이 제한된 다개체 영상에서, 트랙 관계와 영상 임베딩을 결합하면 개체별 행동 분석의 신뢰도를 얼마나 높일 수 있는가?” 논문은 행동 분류 개선 자체를 실증한 연구는 아니므로 후속 검증이 필요하다.

## 8. What I Can Apply

1. <strong>평균 pooling baseline부터 만든다.</strong> 사전학습 DINOv2를 고정하고 각 클립의 특징을 평균내어 검색 성능을 측정한다. RoVF가 주는 추가 이득과 비용을 판단하는 기준이다.

2. <strong>co-occurrence matrix를 만든다.</strong> 트랙 간 동시 출현을 cannot-link 제약으로 저장한다. 동시 출현하지 않은 쌍은 미확정으로 남긴다.

3. <strong>마스크 효과를 분리해서 본다.</strong> 원본 / box crop / SAM2 box prompt / DINOv2–LDA–SAM2 조건을 비교한다. 데이터 특성에 따라 box prompt가 더 적합할 수 있다.

4. <strong>작은 데이터에서는 인코더를 먼저 고정한다.</strong> 이후 부분 fine-tuning과 비교해 과적합 여부를 확인한다.

5. <strong>클립 누출을 막는다.</strong> 겹치는 클립이 train/test에 섞이지 않도록 원본 영상 단위로 나누고, 가능하면 날짜·카메라·개체 단위 분할도 추가한다.

6. <strong>검수 도구로 우선 활용한다.</strong> Top-3 후보와 거리를 제시하고 사람이 연결을 확정하는 방식으로 시작한다. 확신이 낮으면 연결을 보류한다.

위 항목은 논문의 관찰에서 도출한 <strong>적용 제안</strong>이며, 현재 데이터에 대한 검증 결과는 아니다.

## 9. Next Step

- [ ] 공식 코드와 데이터에서 IJCV 최종판에 대응하는 설정·가중치·평가 코드를 확인한다.

- [ ] 소규모 검증용 클립의 실제 identity와 트랙 오류를 사람이 확인한다.

- [ ] 영상 단위 분할을 고정하고 DINOv2 평균 pooling baseline을 측정한다.

- [ ] 원본/마스킹 입력의 검색 성능과 실패 사례를 비교한다.

- [ ] 동일한 평가 조건에서 RoVF-st를 비교한다. Top-1·Top-3뿐 아니라 전체 gallery의 mAP, 추론 시간, 메모리도 기록한다.

- [ ] 프레임 순서 섞기·프레임 수 변경·평균 특징 덧셈 제거 실험으로 성능 향상의 원인을 확인한다.

- [ ] 재식별 오류가 개체별 행동 빈도·활동 예산에 미치는 영향을 정량화한다.
