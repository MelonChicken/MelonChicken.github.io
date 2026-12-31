---
title: "[Reading Note] MooCap: A Multi-View Benchmark for Cow-Object-Human Interaction and Behavior Dynamics"
slug: "reading-note-moocap-a-multi-view-benchmark-for-cow-object-human-interaction-and-behavior-dynamics"
generated: true
status: "completed"
domain: 
  - "Animal Behavior"
  - "Action Recognition"
  - "Video Understanding"
summary: "MooCap은 소 43마리의 자극 반응을 다중 시점으로 기록해 행동 구간 분할, 자세 기반 행동 인식, 초기 사육군 분류를 평가한다. FACT의 프레임 정확도는 66.39%지만 구간 F1@0.50은 30.57%로, Animal TAS에서 짧은 접촉과 점진적 전환을 따로 분석할 이유를 보여준다."
type: "paper-review"
researchFields: 
  - "Video Understanding"
featured: false
methods: 
  - "Animal Behavior Recognition"
  - "Sequence Modeling"
  - "Spatial-Temporal Modeling"
  - "Classification"
  - "Model Evaluation"
date: "2026-12-29"
paperUrl: "https://openaccess.thecvf.com/content/CVPR2026/papers/Noronha_MooCap_A_Multi-View_Benchmark_for_Cow-Object-Human_Interaction_and_Behavior_Dynamics_CVPR_2026_paper.pdf"
otherSources: 
  - "https://dblp.org/rec/conf/cvpr/NoronhaNK26"
  - "https://cvpr.thecvf.com/virtual/2026/poster/38713"
notion: "https://app.notion.com/p/Reading-Note-MooCap-A-Multi-View-Benchmark-for-Cow-Object-Human-Interaction-and-Behavior-Dynamics-44514b84a0f280d9a80ee7ca14edb6ca"
---

<!-- This file is generated from Notion. Do not edit directly. -->

<strong>왜 읽는가?</strong> Animal TAS의 문제 정의와 비교 모델 선정에 쓴다. 특히 두 소가 가까이 있는 긴 구간 안에서 짧은 접촉을 어떻게 찾아낼지가 관심사다.

- <strong>무엇을 해결했는가?</strong> 같은 자극에 각 개체가 언제, 누구에게, 어떻게 반응했는지 비교할 수 있는 평가 환경을 만들었다.

- <strong>왜 가능한가?</strong> 자극과 공간을 통제하고 같은 시점의 행동·위치·자세를 연결한다. 비교하려는 반응이 영상에 드러난다는 가정이 필요하다.

- <strong>무엇이 남았는가?</strong> 점진적인 행동 전환, 상호작용 대상 구분, 새로운 개체와 환경에서의 일반화가 남는다.

- <strong>내가 검증할 수 있는가?</strong> 공개 I3D 특징으로 소규모 실험은 설계할 수 있다. 논문과 공개본의 레이블 체계가 달라 직접 재현 조건은 먼저 확인해야 한다.

## Paper Information

> <strong>Title:</strong> MooCap: A Multi-View Benchmark for Cow-Object-Human Interaction and Behavior Dynamics
>
> <strong>Authors:</strong> Ian Noronha¹, Heather Neave²,³, Upinder Kaur¹
>
> <strong>Affiliation:</strong> ¹ Agricultural &amp; Biological Engineering, Purdue University · ² Animal Science, Purdue University · ³ Animal and Veterinary Sciences, Aarhus University, Denmark
>
> <strong>arXiv ID:</strong> 미확인
>
> <strong>Topic:</strong> Temporal Action Segmentation, Animal Behavior Analysis, Multi-View Video, Cow–Object–Human Interaction, Pose-Based Behavior Recognition, Experimental Scenario Classification
>
> <strong>Venue:</strong> IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR 2026)
>
> <strong>Pages:</strong> 27324–27333

## 1. One-line Summary

MooCap은 소 43마리의 자극 반응을 다중 시점으로 기록해 행동 구간 분할, 자세 기반 행동 인식, 초기 사육군 분류를 평가한다. FACT의 프레임 정확도는 66.39%지만 구간 F1@0.50은 30.57%로, Animal TAS에서 짧은 접촉과 점진적 전환을 따로 분석할 이유를 보여준다.

## 2. Problem

<strong>같은 자세도 상대에 따라 의미가 달라진다.</strong> 고개를 숙인 소 한 마리만 보면 바닥을 탐색하는지, 다른 소의 몸을 핥는지 판단하기 어렵다. 수동 관찰 영상에서는 특정 자극에 반응하지 않은 것과 그 자극을 접할 기회가 없었던 것도 구별하기 어렵다.

- <strong>의미의 모호성</strong> — 가까이 서 있기, 접촉하기, 밀기는 겉모습이 비슷하다. 누가 누구에게 어떤 움직임을 보였는지가 중요하다.

- <strong>경계의 모호성</strong> — 다가가다 멈추고 코를 대는 과정은 연속적이다. 한 프레임을 기준으로 행동이 바뀌었다고 정하기 어렵다.

- <strong>길이와 빈도의 불균형</strong> — 20~25분 영상에서 오래 지속되는 상태를 잘 맞혀도 짧은 행동을 통째로 놓칠 수 있다.

  ![Notion image](/notion-assets/reading-note-moocap-a-multi-view-benchmark-for-cow-object-human-interaction-and-behavior-dynamics/44614b84a0f280f19f97c177689b906d.png)

  Source: Original Document

## 3. Method

### 수집과 주석

![Notion image](/notion-assets/reading-note-moocap-a-multi-view-benchmark-for-cow-object-human-interaction-and-behavior-dynamics/44614b84a0f2803ea21fee20260c3074.png)

![Notion image](/notion-assets/reading-note-moocap-a-multi-view-benchmark-for-cow-object-human-interaction-and-behavior-dynamics/44614b84a0f28040bd35e80127aa8840.png)

Source: Original Document

덴마크 한 시설에서 홀스타인 암소 43마리를 여러 대의 GoPro로 동기화해 촬영했다. 논문은 총 42시간, 개체별 기본 실험 평균 22.5분을 보고한다.

- 표 6 기준으로 낯선 환경, 새 물체, 사람 접근, 낯선 소와의 접촉 제한·허용이 기본 5조건이다. 어미가 남아 있는 일부 개체에만 어미와의 접촉 제한·허용을 추가했다.

  ![Notion image](/notion-assets/reading-note-moocap-a-multi-view-benchmark-for-cow-object-human-interaction-and-behavior-dynamics/44614b84a0f280ed9e04f5b89906100a.png)

  Source: Original Document

- BORIS로 23개 행동과 공간 4구역을 기록했다. 관찰자 간 일치 기준은 Cohen’s κ &gt; 0.8이다. <strong>39개 키포인트를 수동 표시한 범위는 약 3,000프레임</strong>이다.

  > 💡 <span class="notion-color-gray_background"><strong>코헨의 카파(Cohen's κ)</strong></span><span class="notion-color-gray_background">는 </span><span class="notion-color-gray_background"><strong>두 명의 평가자(또는 모델과 정답 레이블)가 </strong></span><span class="notion-color-blue"><strong>범주형 데이터를 평가할 때, 우연히 맞출 확률을 보정한 일치도</strong></span><span class="notion-color-gray_background"><strong>를 재는 통계 지표</strong></span><span class="notion-color-gray_background"> 단순 일치율(정확도)만 보면 클래스가 한쪽으로 쏠렸을 때 과대평가되기 쉬운데, 이를 걸러내려고 사용한다.</span>
  > $\kappa =\frac{p_{o}-p_{e}}{1-p_{e}}$

### 세 과제는 정답의 단위가 다르다

1. <strong>프레임마다 무슨 행동을 하는가?</strong> 자르지 않은 영상에서 매 프레임의 행동을 예측해 시작과 끝을 복원한다. FACT, LTContext, DiffAct 등과 비지도 TSA-ActionSeg를 평가했다.

   ![Notion image](/notion-assets/reading-note-moocap-a-multi-view-benchmark-for-cow-object-human-interaction-and-behavior-dynamics/44614b84a0f28078a806f1b4efbef9d6.png)

   Source: Original Document

   > 어떤 점이 이 과제를 어렵게 하는가?

   1. <strong>높은 의미론적 복잡성 (Semantic Complexity) : </strong>여러 기능적 범주에 걸쳐 있고 미세한 차이를 지닌 동물 행동의 높은 의미론적 복잡성은 비지도(unsupervised) 발견을 어렵게 만든다.

   2. <strong>행동 전환의 시간적 모호성 (Temporal Ambiguity) :</strong> 상태 간의 경계가 뚜렷하기보다 점진적인 경우가 많아 행동 전환이 모호하다.

2. <strong>자세만으로 어떤 행동인지 알 수 있는가?</strong> 39개 관절의 궤적을 해부학적 연결 그래프로 구성해 7개 행동을 분류한다.

   ![Notion image](/notion-assets/reading-note-moocap-a-multi-view-benchmark-for-cow-object-human-interaction-and-behavior-dynamics/44614b84a0f2807eb93ffd75090a16b7.png)

   Source: Original Document

3. <strong>현재 행동에서 과거 양육 이력을 알아낼 수 있는가?</strong> 이유 후 촬영한 영상으로 어릴 때 어미와 하루 23시간 접촉, 10시간 접촉, 출생 직후 분리 중 어느 집단이었는지 예측한다. 7개 시나리오는 평가 조건이고 정답은 3개 사육군이다.

   ![Notion image](/notion-assets/reading-note-moocap-a-multi-view-benchmark-for-cow-object-human-interaction-and-behavior-dynamics/44614b84a0f2809d9c0dfac61ddb7b83.png)

   Source: Original Document

## 4. Key Idea

<strong>자극을 정해 두면 반응까지 걸린 시간에도 의미가 생긴다.</strong>

예를 들어 새 물체를 제시한 뒤 처음 다가갈 때까지의 시간과 그 옆에 머문 시간을 구분할 수 있다. 이런 반응 패턴이 초기 경험과 관련될 수 있다는 가정이 세 번째 과제로 이어진다.

![Notion image](/notion-assets/reading-note-moocap-a-multi-view-benchmark-for-cow-object-human-interaction-and-behavior-dynamics/44514b84a0f28047b30ad6025fb045ca.png)

Source: Original Document

> 중앙에서 실험 구역과 상대를 확인한 뒤 오른쪽 그림 2의 정답과 FACT 예측을 위아래로 비교한다. 긴 구간 중간에 예측 색이 바뀌는 곳과 짧은 정답 구간이 사라지는 곳을 구별해 본다. 오른쪽 아래 그림 3은 지속시간과 발생 횟수를 따로 보여준다.

## 5. Result

### 행동 구간 분할

| 지도 모델                 | MoF (%)                | F1@0.10 | F1@0.25 | F1@0.50                |
| --------------------- | ---------------------- | ------- | ------- | ---------------------- |
| <strong>FACT</strong> | <strong>66.39</strong> | 40.76   | 36.94   | <strong>30.57</strong> |
| LTContext             | 48.87                  | 34.99   | 26.33   | 17.81                  |
| DiffAct               | 35.65                  | 19.83   | 11.57   | 3.31                   |

<strong>왜 두 점수가 다를까?</strong> MoF는 맞힌 프레임 비율이고 F1@0.50은 같은 행동의 예측 구간과 정답 구간이 시간상 IoU 0.5 이상으로 겹치는지를 본다. 예를 들어 100프레임 중 90프레임이 근접, 10프레임이 접촉일 때 모두 근접으로 예측해도 MoF는 90%다. 접촉 검출은 0건이다. 실제 오류가 경계 이동, 누락, 과분할 중 어디서 비롯됐는지는 별도 분석이 필요하다.<br />비지도 TSA-ActionSeg에서 MoF 최고는 FINCH 14.73%로 FACT와 51.66%p 차이다. 비지도 표의 F1 최고는 TW-FINCH 9.75%다. 지도 학습의 F1@0.50과 같은 척도인지 확인 없이 직접 비교하지 않는다.

### 자세 기반 인식

![Notion image](/notion-assets/reading-note-moocap-a-multi-view-benchmark-for-cow-object-human-interaction-and-behavior-dynamics/44614b84a0f2807fb6d2fcf10c75ee27.png)

![Notion image](/notion-assets/reading-note-moocap-a-multi-view-benchmark-for-cow-object-human-interaction-and-behavior-dynamics/44614b84a0f2807c9e1cead47d0dbc7a.png)

Source: Original Document

평균 F1은 MS-G3D <strong>0.39</strong>, AMGCN 0.36, 2S-AGCN 0.26이다. 주의 집중은 2S-AGCN 0.62, 위협은 AMGCN 0.50으로 클래스별 우위가 바뀐다. MS-G3D는 그림 4에서 밀기를 맞히고 근접을 놀이로 오인했다. 다만 근접 F1은 0.50으로 세 모델 중 가장 높다. 한 장면의 실패를 그 행동 전체의 약점으로 일반화하기 어렵다.

### 초기 사육군 분류

![Notion image](/notion-assets/reading-note-moocap-a-multi-view-benchmark-for-cow-object-human-interaction-and-behavior-dynamics/44614b84a0f28064b221d21fc491bb67.png)

Source: Original Document

UniFormer가 7조건 평균 정확도 <span class="notion-color-blue"><strong>84.23%</strong></span>로 가장 높았다. TimeSformer는 어미와의 제한 접촉에서 96.67%, 사람 접근에서 22.22%였다. 어떤 상황을 보여 주는지에 따라 같은 모델의 결과가 크게 달라진다.

## 6. Limitation

- <strong>저자가 밝힌 한계</strong> · 43마리, 단일 품종·시설, 고정 시점으로 다른 농장과 방목 환경에서의 성능은 알기 어렵다. 어미 재회 실험은 일부 개체만 참여해 조건별 표본도 다르다.

- <strong>해석할 때 주의할 점</strong> · 사육군 예측 성공만으로 성격이나 복지 상태, 양육 방식의 인과 효과를 입증할 수 없다. 개체 외형과 촬영 조건을 기억했을 가능성도 검토해야 한다. 조건별 결과만으로 미학습 시나리오에 대한 전이 성능을 알 수도 없다.

- <strong>재현 전 확인할 점</strong> · 본문은 학습 설정을 보충자료 A1로 넘긴다. 제공된 PDF만으로는 분할 단위, 입력 길이, 학습 자원을 확정하기 어렵다. 표 5의 AMGCN이 인용한 문헌 42는 ST-GCN 논문이므로 실제 구현도 확인해야 한다.

## 7. Connection to My Research

### 주석에서 남긴 질문

<strong>“Spatially localized and temporally sparse”가 무슨 뜻인가?</strong><br />요리 영상에서 컵을 집는 순간을 떠올리면 된다. 단서는 손과 컵 주변에 집중되고, 해당 동작은 영상 중 잠깐 나타난다. 소의 경계 상태는 머리 방향, 몸통 자세, 발의 움직임이 서서히 함께 변할 수 있다. 저자가 §4.1에서 강조한 대비다. 사람 TAS에도 연속적인 전환이 있으므로 동물만의 특성이라고 단정하기는 어렵다.<br />

<strong>Re-ID와 비슷하다는 직관을 어떻게 살릴까?</strong><br />시점과 가림이 바뀌어도 같은 개체를 연결해야 접근 거리와 접촉 방향의 시간 변화를 계산할 수 있다. Re-ID의 목표는 ‘누구인가’, TAS의 목표는 ‘언제 무엇을 하는가’다. ID가 바뀌는 순간을 행동 경계로 잘못 잡는지 검사하면 두 문제의 연결을 실험할 수 있다.<br />

<strong>Animal TAS 선행 벤치마크가 부족한데 왜 이 모델들인가?</strong><br />주석대로 FACT 자체에 소 전용 구조를 제안하지 않았다. 논문의 기여는 평가 과제를 만든 데 있다. 아래는 과제와 모델이 맞는 이유를 해석한 것으로, 저자가 후보 선정의 최적성을 검증한 것은 아니다.

- <strong>TAS</strong> · 프레임과 구간을 함께 보는 FACT, 긴 시간 문맥을 다루는 LTContext, 확산 기반 DiffAct로 서로 다른 분할 방식을 비교한다. TSA-ActionSeg는 정답 없이도 행동 구조를 찾을 수 있는지 묻는다.

- <strong>GCN</strong> · 이미 주어진 관절 궤적의 연결과 움직임을 다룬다. 이 실험은 자세의 정보량을 보는 행동 분류이므로 Animal TAS 전용 모델이 없어도 성립한다.

- <strong>Video Transformer</strong> · 입력이 영상이고 정답은 사육군 하나다. 탐색을 시작하기까지 걸린 시간이나 경계 상태의 지속시간처럼 여러 프레임에 걸친 단서를 활용할 수 있다. 모델이 실제로 그 단서를 썼는지는 별개다.<br /><strong>Skeleton을 쓰면 개인정보가 보호되나?</strong><br />RGB 대신 좌표만 저장하면 사람 얼굴이나 배경의 노출을 줄일 여지는 있다. 촬영 원본을 어떻게 처리했는지, 궤적으로 재식별할 수 있는지는 평가하지 않았다. 이 논문에서 직접 측정한 것은 자세만으로 행동을 구별하는 성능이다.<br /><strong>‘잠재 표현형’이란 결국 무엇인가?</strong><br />저자가 가정한 것은 초기 경험의 흔적이 이후 행동 패턴에 남을 수 있다는 점이다. 예컨대 낯선 물체에 얼마나 빨리 접근하는지가 단서가 될 수 있다. 실제 채점 기준은 기록된 사육군이다. 과제명만 보고 기질 점수나 실험 장면을 예측한다고 읽으면 혼동된다.

## 8. What I Can Apply

<strong>연구 질문</strong> · 전환이 느려서 경계를 놓치는 경우와 상대를 구별하지 못해 행동 이름을 틀리는 경우를 분리하면 각각 어떤 정보가 도움이 될까?

1. <strong>경계 가설</strong> · 같은 FACT 입력에서 기존 정답과 경계 주변만 부드럽게 만든 정답을 비교한다. 짧은 행동이 지워지지 않는지 지속시간별 재현율과 F1@0.50을 함께 본다.

2. <strong>관계 가설</strong> · 영상 특징만 사용한 경우, 머리·꼬리 등 부위별 자세를 추가한 경우, 상대와의 거리·방향·접근 속도까지 추가한 경우를 같은 분할에서 비교한다. 근접·접촉·밀기 간 혼동이 줄어드는지 본다.

3. <strong>오류 해석</strong> · 정답과 예측을 포스터처럼 나란히 그려 구간 누락, 한 행동을 여러 조각으로 나눈 오류, 경계 이동, 클래스 혼동을 따로 센다. 위 실험들은 후속 제안이다.

## 9. Next Step

- [ ] [공식 저장소 README](https://github.com/ARIESPurdue/MooCap#readme)의 공개본은 영상 49개, 대상 ID 9개, 레이블 109개, 학습 39개·테스트 10개다. mapping.txt에서 행동·공간·대상 ID가 섞인 항목을 확인하고 논문 23개 행동과의 대응표를 확보한다.

- [ ] split 파일에서 동일 개체와 같은 사건의 다른 시점이 양쪽에 섞이는지 점검한다. 대상 ID가 포함된 라벨은 새 개체 평가 전에 행동과 역할로 분리할 수 있는지 확인한다.

- [ ] 제공 I3D 특징과 프레임 정답의 길이를 대조한 후 FACT로 한 시퀀스의 예측 타임라인을 만든다. 논문 설정과 다르면 공개본 예비 실험으로 기록한다.

- [ ] 주석에서 표시한 후속 독서 순서 · FACT(문헌 25) → LTContext(2) → DiffAct(22) → 비지도 TSA-ActionSeg(7). 사람 행동의 계층 구조는 Breakfast(17), 자세 그래프는 MS-G3D(23)를 참고한다.
