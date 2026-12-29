---
title: "[Reading Note] BehaVERT: A Transformer-Based Motion Language Model for Decoding Behavioral Semantics in Mice"
slug: "reading-note-behavert-a-transformer-based-motion-language-model-for-decoding-behavioral-semantics-in-mice"
generated: true
status: "completed"
domain: 
  - "Animal Behavior"
  - "Action Recognition"
  - "Transformer"
type: "paper-review"
researchFields: 
  - "Video Understanding"
featured: true
methods: 
  - "Animal Behavior Recognition"
  - "Sequence Modeling"
  - "Tokenization"
  - "Multi-Head Attention"
  - "Classification"
date: "2026-12-22"
paperUrl: "https://link.springer.com/article/10.1007/s11263-026-02834-y"
otherSources: 
  - "https://doi.org/10.1007/s11263-026-02834-y"
  - "https://shinseungj.github.io/behavior-annotator/"
  - "https://shinseungj.github.io/annotator/"
notion: "https://app.notion.com/p/Reading-Note-BehaVERT-A-Transformer-Based-Motion-Language-Model-for-Decoding-Behavioral-Semantics--44414b84a0f281f18462cc85dac2437d"
---

<!-- This file is generated from Notion. Do not edit directly. -->

## Paper Information

> <strong>Title:</strong> BehaVERT: A Transformer-Based Motion Language Model for Decoding Behavioral Semantics in Mice
>
> <strong>Authors:</strong> Seung Jae Shin¹, Junesu Lee², Chang Ko¹, Daesoo Kim¹,²
>
> <strong>Affiliation:</strong> ¹ Brain &amp; Cognitive Sciences, KAIST · ² Biological Sciences, KAIST, Daejeon, Republic of Korea
>
> <strong>arXiv ID:</strong> 미확인
>
> <strong>Topic:</strong> Pose-Based Action Recognition, Animal Behavior Analysis, Motion Language Modeling, Transformer, Temporal Context, Behavioral Clustering
>
> <strong>Venue:</strong> International Journal of Computer Vision (IJCV), Vol. 134 (2026)
>
> <strong>Pages:</strong> Article 303 (38 pages)

## 1. One-line Summary

BehaVERT는 생쥐의 <strong>한 프레임에 담긴 골격 전체를 토큰 하나로</strong> 바꾼 뒤, 앞뒤 움직임을 함께 읽어 매 순간의 행동이나 구간 전체의 상태를 예측한다.

> <strong>읽으면서 든 질문</strong>　자연어를 배제하면 사람이 이름 붙이기 어려운 미세한 행동까지 맥락으로 이해할 수 있지 않을까?

<strong>논문을 읽고 구분할 점</strong>　여기서 language는 움직임에 순서와 조합이 있다는 가정이다. 문장이나 단어를 입력하지 않고도 좌표 복원만으로 행동 간 관계가 나타났다. 다만 ‘공격’처럼 사람이 정한 범주를 예측하는 단계에는 행동 라벨을 썼다. 자연어를 추가했을 때 미세 행동 구분이 좋아지는지는 이 실험으로 판단할 수 없다.

## 2. Problem

### 왜 반복되는 행동에 주목할까?　pp. 1–4

같은 자세라도 상대에게 다가가는 중인지 멀어지는 중인지에 따라 의미가 달라진다. 일정한 움직임이 반복되면 그 단위(motif)의 빈도·지속 시간·전이 순서를 셀 수 있다. 이렇게 연속적인 움직임을 관찰 가능한 단위로 나누면 개체나 실험 조건 사이의 차이를 비교할 수 있다.

신경과학과 의생명 연구에서 중요한 질문은 <strong>어떤 행동 단서가 실험 가설을 뒷받침하는가</strong>이다. 저자들은 이 질문에 답하기 어렵게 만드는 세 가지 문제를 짚는다.

- <strong>접근성</strong>　EthoVision과 Observer XT 등을 이용한 수작업이나 특정 실험장에 맞춘 규칙에는 비용과 시간이 든다. 웹에서 키포인트와 행동 구간을 표시할 수 있게 한 이유도 여기에 있다.

- <strong>표준화</strong>　실험실마다 좌표계·파일 형식·평가 절차가 다르면 모델 차이와 데이터 차이를 구분하기 어렵다. 저자들은 5개 벤치마크를 가공하고 과제별 평가를 제시했다.

- <strong>해석 가능성</strong>　예측 시점의 자세, 임베딩, attention, 신뢰도를 함께 보면 모델이 주목한 장면을 원영상과 대조할 수 있다.

### 관련 연구를 입력과 목표로 구분하기

| 접근        | 대표 사례                                    | 무엇을 얻는가                                                                                          |
| --------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------ |
| 자세 추정     | DeepLabCut, LEAP, DANNCE, Lightning Pose | 영상에서 신체 부위별 2D·3D 좌표를 추적한다. 이후 행동 분석의 입력이다.                                                      |
| 비지도 행동 발견 | VAME, Keypoint-MoSeq                     | VAME는 자세 시계열의 잠재표현을 군집화한다. Keypoint-MoSeq는 생성모형으로 관측 궤적을 설명하는 잠재 행동 단위와 전환 시점을 추론한다.             |
| 지도 행동 분류  | MARS, SimBA, DeepEthogram                | 앞의 두 방법은 주로 추적한 자세에서 특징을 계산한다. DeepEthogram은 영상에서 직접 행동을 분류한다.                                   |
| 사람 행동 인식  | ST-GCN, MS-G3D, CTR-GCN, PoseConv3D      | 앞의 세 모델은 관절과 시간의 연결을 그래프로 다룬다. PoseConv3D는 관절 위치를 히트맵으로 쌓아 3D 합성곱을 적용한다. NTU RGB+D는 이 분야의 벤치마크다. |

<strong>내 메모 · 생성모형을 이해에 쓸 수 있나?</strong>　가능하다. Keypoint-MoSeq에서는 관측된 궤적을 만들어 낼 수 있는 잠재 상태를 역으로 추정한다. 다만 이렇게 찾은 한 단위가 전문가의 행동 분류표(ethogram) 한 항목과 일치한다는 보장은 없다.

## 3. Method

### 영상에서 행동까지　Fig. 1 · pp. 3, 5–6

![Notion image](/notion-assets/reading-note-behavert-a-transformer-based-motion-language-model-for-decoding-behavioral-semantics-in-mice/44514b84a0f2817aa358f03ca24ba695.png)

<em>Fig. 1 · Shin et al. (2026), p. 3. 위쪽 (a)는 입력과 예측 과정이다. 아래 (b–c)는 임베딩에서 선택한 시점을 실제 자세와 나란히 확인하는 방법을 보여준다.</em>

1. <strong>키포인트를 추출한다.</strong> 코·귀·척추·꼬리 등 정해 둔 지점의 위치를 매 프레임 (x, y) 또는 (x, y, z)로 기록한다. 영상에서 이 좌표를 얻는 추정기가 앞단에 있다.

2. <strong>프레임을 토큰으로 바꾼다.</strong> 개체 A마리, 개체당 K개 점, 좌표 m차원이면 한 프레임의 입력 길이는 A×K×m이다. 예를 들어 두 마리의 2D 점 7개씩을 이어 붙이면 숫자 28개가 된다. 이를 선형층으로 768차원에 투영한다. 같은 시점의 두 개체가 토큰 하나에 들어간다.

3. <strong>시간 문맥을 학습한다.</strong> 고정 사인·코사인 위치 인코딩을 더하고 양방향 Transformer 12층, 층당 12개 헤드를 거친다. 저자들은 학습형 위치 임베딩보다 고정 방식의 성능이 일관되게 좋았다고 보고했다.

<strong>내 메모 · 둘 다 선형층 하나인데 왜 하나는 시퀀스 모델인가?</strong>　차이는 선형층에 어떤 벡터를 몇 개 넣는지에 있다. 앞뒤 시점의 정보는 이미 인코더에서 섞였다.

| 예측 단위 | 분류기에 넣는 값                                                                                | 예시                                       |
| ----- | ---------------------------------------------------------------------------------------- | ---------------------------------------- |
| 프레임   | 각 시점의 은닉벡터 hₜ에 같은 선형층과 softmax를 적용해 T개 출력                                                | 지금 공격 중인가?                               |
| 구간    | 맨 앞에 추가한 <code>&#91;CLS&#93;</code>가 self-attention으로 구간 정보를 모은다. 마지막 층의 이 벡터로 한 번 분류한다. | 이 구간의 생쥐 조합은 KO–KO, KO–WT, WT–WT 중 무엇인가? |
| 영상 파일 | 각 구간의 예측 클래스에 최고 확률만큼 표를 더해 합이 가장 큰 클래스를 선택한다.                                           | 여러 구간의 판단을 영상 하나의 결과로 통합                 |

### 학습 데이터 구성　Fig. 2 · pp. 6–8

![Notion image](/notion-assets/reading-note-behavert-a-transformer-based-motion-language-model-for-decoding-behavioral-semantics-in-mice/44514b84a0f2816dad00d64442299fef.png)

<em>Fig. 2 · Shin et al. (2026), p. 7. (a) 같은 행동이 창의 끝과 중앙에 각각 놓일 수 있다. (b) 좌표에 적용하는 네 가지 변환이다.</em>

- <strong>Temporal unfolding</strong>　길이 T의 창을 T/2씩 옮긴다. T가 64라면 1–64, 33–96, 65–128 프레임을 읽는다. 첫 창의 끝에 걸친 행동을 다음 창에서 앞뒤 맥락과 함께 볼 수 있다.

- <strong>Delayed augmentation</strong>　처음 뽑힌 구간은 그대로 사용하고 재사용할 때 반사·회전·이동·좌표 잡음 중 1~2개를 적용한다. 실험장 경계를 벗어나면 위치를 보정하거나 변환을 버린다.

- <strong>Dynamic proportional batch sampling</strong>　행동 c가 포함된 구간을 모아 학습 비율 p에 따라 약 ⌈p×B⌉개를 뽑는다. p가 1%, 배치 크기가 32면 목표는 1개다. 매 배치에서 희귀 행동이 빠질 가능성을 줄인다. 클래스별 수를 똑같이 맞추지는 않는다. 한 구간이 여러 행동을 포함할 수 있어 실제 구성은 확인해야 한다.

- <strong>최적화</strong>　AdamW, 유효 배치 512. 전체 스텝의 첫 10% 동안 학습률을 선형으로 올린 뒤 최댓값의 10%까지 낮춘다. 데이터별 설정은 부록 Tables 16–17에 있다.

### 사전학습과 분류 손실　pp. 7–8, 13, 35

<strong>Masked Keypoint Modeling(MKM)</strong>　64프레임 구간에서 개별 좌표값의 50%를 무작위로 0으로 바꾼다. 복원기(Linear → GELU → LayerNorm → Linear)는 가린 위치에서만 원래 값과의 평균제곱오차를 줄인다. 이후 복원기를 버리고 임베딩과 인코더를 유지한 채 새 분류 헤드를 학습한다.

<strong>내 메모 · 어떤 데이터로 복원했나?</strong>　CalMS21의 모든 과제와 모든 분할에서 행동 라벨을 제외한 좌표를 사용했다. 이후 Task 1 훈련 세트로 미세조정했다. 따라서 평가 영상의 좌표까지 사전학습에서 접한 조건이다.

<strong>Focal loss 복습</strong>　정답 확률이 p일 때 일반 교차엔트로피에 (1−p)ᵞ를 곱한다. γ가 2라면 p가 0.9인 쉬운 예시는 0.01배, p가 0.2인 어려운 예시는 0.64배가 된다. [메모에 남긴 설명 링크](https://gaussian37.io/dl-concept-focal_loss/)

- 프레임 분류는 클래스 빈도의 역수로 가중한 CE와 focal loss를 (1−α)와 α 비율로 섞는다. 전자는 희귀 클래스, 후자는 어려운 사례에 더 큰 비중을 준다.

- 구간 상태 분류는 확률로 계산한 macro F1을 이용해 1−F1을 최소화한다.

## 4. Key Idea

### 행동을 언어처럼 본다는 가정은 어떻게 검증했나?　pp. 21–23

![Notion image](/notion-assets/reading-note-behavert-a-transformer-based-motion-language-model-for-decoding-behavioral-semantics-in-mice/44514b84a0f281e98d9bf0753d542316.png)

<em>Fig. 5 · Shin et al. (2026), p. 22. (a–b)는 순서를 섞었을 때의 성능 차이, (c)는 지도학습한 PAIR-R24M, (d)는 좌표만 복원한 CalMS21의 임베딩이다.</em>

<strong>순서가 중요한가?</strong>　같은 프레임을 원래 순서로 넣은 성능에서 무작위로 섞은 성능을 뺀 값이 TOS다. CalMS21에서는 긴 구간일수록 이 차이가 커졌다. 순서를 더 많이 활용하는 것과 최종 분류 성능이 더 좋은 것은 별개의 문제다.

<strong>행동 이름을 가르치기 전에도 구조가 보이나?</strong>　그림 (d)가 메모와 가장 직접적으로 연결된다. 연구진은 MKM으로만 학습한 인코더에서 특징을 꺼낸 다음, 분석할 때 행동 라벨별로 묶었다. 저자들은 주성분 축을 사회적 관여도와 번식 맥락으로 해석했다. 이 축의 의미는 사람이 사후에 붙인 해석이다.

<strong>전문가 개념과의 일치가 곧 language alignment인가?</strong>　행동 분류표와의 일치는 발견된 패턴이 관찰자가 정한 행동 기준에 얼마나 대응하는지 묻는다. 자연어 설명과 움직임을 공통 임베딩 공간에 맞추는 학습은 별도 과제다. 이 차이 때문에 자연어 없이 표현을 학습하고, 전문가의 기준으로 나중에 평가할 수 있다.

## 5. Result

### CalMS21 Task 1에서 실제로 이긴 것은?　Table 1 · p. 13

거주 개체의 공간에 다른 개체를 들이는 resident–intruder 실험이다. 세 행동의 프레임별 F1을 각각 구한 뒤 단순 평균한다.

| 모델                         | Attack                 | Investigation          | Mount                  | 평균 F1                          |
| -------------------------- | ---------------------- | ---------------------- | ---------------------- | ------------------------------ |
| MS-G3D                     | 0.802                  | 0.713                  | 0.827                  | 0.781 ± 0.002                  |
| 1D Conv + task programming | 0.789                  | 0.817                  | 0.880                  | 0.829 ± 0.004                  |
| MABe 2021 Task 1 우승 모델     | <strong>0.827</strong> | 0.852                  | 0.913                  | 0.864 ± 0.011                  |
| BehaVERT                   | 0.748                  | 0.871                  | 0.925                  | 0.848 ± 0.003                  |
| BehaVERT + MKM             | 0.790                  | <strong>0.887</strong> | <strong>0.931</strong> | <strong>0.869 ± 0.001</strong> |

<strong>내 메모 · 우승 모델을 넘었다는 게 핵심인가?</strong>　MKM을 추가하면 자체 기준선에서 평균 F1이 0.021 오르고, 우승 모델보다 0.005 높다. 가장 큰 자체 개선은 Attack(+0.042)인데, 이 행동에서는 우승 모델과 MS-G3D가 여전히 앞선다. 표의 평균 차이만으로 통계적 우위까지 주장하기는 어렵다.

<strong>그래프 모델도 비교할 가치가 있다.</strong>　클립 전체를 한 동작으로 분류할 때는 시간축의 특징을 평균내는 등 하나의 벡터로 압축할 수 있다(global temporal pooling). 프레임별 시작·종료 시각을 예측하려면 시간축을 유지해야 한다. 저자들은 이 과정에서 기존 모델의 구조를 바꾼 점도 비교 성능에 영향을 주었을 수 있다고 설명한다.

### 메모 이후에 확인한 결과

- <strong>시간 창</strong>　Task 1의 별도 길이 실험에서 평균 F1은 32프레임 0.830, 128프레임 0.851, 1,024프레임 0.747이었다. 긴 문맥이 항상 유리하지는 않았다(Table 2).

- <strong>미세 행동</strong>　Task 3의 7개 행동 평균 F1은 0.403이다. Intromission은 0.803, Mount Attempt는 0.076이었다. 시도와 완결처럼 가까운 행동을 나눌 때 평균만 보면 실패를 놓친다(Table 3).

- <strong>좌표의 품질</strong>　SBeA 원본 3D 좌표를 저자들의 재구성 좌표로 바꾸자 단일 개체 평균 F1은 0.507 → 0.636, 상호작용은 0.420 → 0.445였다. 그러나 Far는 0.653 → 0.356으로 떨어졌다(Tables 12–13).

- <strong>데이터 정리의 기여</strong>　SBeA 유전자형 분류에서 원래 절대좌표를 쓴 경우와 중심 정렬·표준화를 적용한 경우의 평균 F1은 각각 0.298과 0.566이었다(Table 15).

## 6. Limitation

- <strong>관측의 한계</strong>　가림이나 개체 ID 교환으로 코 위치가 흔들리면 접촉과 접근의 구분도 흔들릴 수 있다. 자세에 충분히 드러나지 않는 내부 상태에는 발성·생리 신호·환경 맥락이 필요할 수 있다.

- <strong>해석의 한계</strong>　MABe22 계통 분류에서 마지막 층의 집중된 attention은 정답 여부보다 예측 확신과 강하게 연결됐다. 정답 사례에서 입과 입의 접촉에 높은 가중치가 나타났지만, 그 행동이 판단의 원인인지는 별도 개입으로 확인해야 한다(Fig. 8).

- <strong>일반화의 한계</strong>　저자들은 골격이 더 다른 종 사이의 전이, 긴 시간대의 행동을 여러 해상도로 분석하는 방법, 전문가 평가와 생물학적 근거를 통한 검증을 후속 과제로 남겼다(pp. 34–35).

## 7. Connection to My Research

> <strong>내 메모 · 캡스톤</strong>　언어로 먼저 범주를 정하지 않으면 같은 행동 안에 숨어 있는 미세한 차이를 더 잘 찾을 수 있을까? VAME처럼 자세에서 얻은 임베딩을 써 볼 수 있을까?

<strong>실험 제안</strong>　우선 같은 ‘Investigation’ 안에서 상대의 얼굴 쪽으로 접근하는 구간과 몸통을 탐색하는 구간을 사람이 구별할 수 있는지 확인한다. 그다음 VAME와 MKM 임베딩에서 각각 가까운 장면을 검색한다. 평가자가 모델 이름을 모르는 상태에서 상위 5개 중 같은 세부 행동의 비율을 매긴다. 이 비교는 표현에 미세한 차이가 남는지를 본다. 자연어의 효과까지 검증하려면 동일한 인코더에 행동 설명을 추가해 학습한 조건이 더 필요하다.

<strong>내 메모 · 어떤 키포인트가 유의미하다고 방어할까?</strong>　정확하게 추적되는 점과 행동 판별에 필요한 점을 따로 검증한다. 예컨대 ‘얼굴 탐색은 상대의 코에 대한 접근 방향이 중요하다’는 가설을 세울 수 있다.

1. <strong>관찰 단서</strong>　접촉 전 두 코의 거리 변화와 머리 방향을 기록한다. 근접 장면을 따로 표본 추출해 수동 좌표와의 오차, ID 교환 여부를 확인한다.

2. <strong>대조 실험</strong>　코 좌표를 제외하고 재학습한 모델과 같은 수의 다른 점을 제외한 모델을 비교한다. 얼굴 탐색에서만 성능이 더 떨어지는지 본다.

3. <strong>해석</strong>　근접 장면에서 추적 오차가 큰 경우에는 낮은 점수를 곧바로 행동 단서의 부재로 해석하지 않는다.

<strong>내 메모 · 연구 기여</strong>　여러 데이터셋을 실제 실험에 쓸 수 있게 통합한 점도 중요해 보인다. SBeA의 MATLAB 파일 변환, 중심 정렬, 다중 카메라 3D 복원과 추가 라벨링이 그 예다. Table 15는 전처리의 가치를 뒷받침한다. 심사에서 어떤 요인이 게재를 결정했는지는 확인할 수 없다.

## 8. What I Can Apply

### 실험 질문별 벤치마크 선택　§3.6 및 §4

| 데이터                           | 논문에서 다룬 입력과 과제                               | 후속 실험에 쓸 지점                                           |
| ----------------------------- | -------------------------------------------- | ----------------------------------------------------- |
| <strong>CalMS21</strong>      | 두 생쥐의 사회행동. Task 1은 3종, Task 3은 희귀 행동 7종     | Task 1로 기준선을 잡고 Task 3에서 미세 행동과 오분류를 확인               |
| <strong>MABe22</strong>       | 5,566개 클립. 이동·접촉·주시와 계통·조명 등 상태              | 같은 자세 입력으로 프레임 행동과 구간 상태를 비교. 계통 분류 F1과 시간 회귀 MSE를 구분 |
| <strong>DeepEthogram</strong> | 기존 행동 라벨에 저자들이 개체당 11개 점을 추가. 얼굴·몸 그루밍 등 6범주 | 영상과 자세 입력 비교. 논문 가공본에 좌표가 포함됐는지 먼저 확인                 |
| <strong>SBeA</strong>         | 다중 카메라 3D 자세, 단독·사회행동, 유전자형 조합               | 좌표계와 복원 방식에 따른 변화, 구간 예측과 영상 단위 투표 비교                 |
| <strong>PAIR-R24M</strong>    | 랫드의 단독·사회행동. 실험장 기준 좌표 정규화와 경계 밖 추적 오류 보정    | 랫드에서 생쥐로 전이할 때 공통 키포인트와 행동 정의 확인                      |

<strong>우선 적용할 전략</strong>　영상 단위로 분할을 고정한 뒤 50% 중첩 창부터 시험한다. DeepEthogram에서 기본 모델 0.379, 중첩만 0.396, 증강만 0.420, 둘을 함께 썼을 때 0.483이었다(Table 9). 효과를 구분하려면 이 네 조건을 따로 기록한다.

## 9. Next Step

- [ ] [저자 코드](https://github.com/ShinSeungJ/BehaVERT)에서 CalMS21 입력 형식·분할 파일·MKM 체크포인트의 학습 범위를 확인한다.

- [ ] Task 1에서 64·128프레임을 비교한다. 비중첩과 50% 중첩 조건에서 같은 원본 프레임을 평가에 중복 집계하지 않는다.

- [ ] 사전학습 없음 / 훈련 영상만 MKM / 논문의 전체 분할 MKM을 구분해 행동별 F1과 평균을 기록한다.

- [ ] Task 3에서 비례 샘플링을 켜고 끈 뒤 희귀 행동이 없는 배치 비율, 반복 사용 횟수, 행동별 precision·recall을 확인한다.

- [ ] 가까운 장면 검색과 키포인트 제거 실험으로 세부 행동 구분에 필요한 단서를 검증한다.

[논문 원문](https://doi.org/10.1007/s11263-026-02834-y) · [행동 구간 주석 도구](https://shinseungj.github.io/behavior-annotator/) · [키포인트 주석 도구](https://shinseungj.github.io/annotator/)
