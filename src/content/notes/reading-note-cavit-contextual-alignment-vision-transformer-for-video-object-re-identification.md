---
title: "[Reading Note] CAViT: Contextual Alignment Vision Transformer for Video Object Re-identification"
slug: "reading-note-cavit-contextual-alignment-vision-transformer-for-video-object-re-identification"
generated: true
status: "completed"
domain: 
  - "Person Re-Identification"
summary: "CAViT는 여러 모양의 패치와 인접 프레임을 참조하는 Temporal Shift Attention을 사용해, 자세 변화나 가림으로 생기는 프레임 간 공간 불일치를 완화하는 비디오 개체 재식별 모델이다."
type: "paper-review"
researchFields: 
  - "Video Understanding"
  - "Computer Vision"
featured: false
methods: 
  - "re-identification"
  - "Vision Transformer"
  - "Space-Time Attention"
  - "Spatial-Temporal Modeling"
date: "2026-11-15"
paperUrl: "https://www.ecva.net/papers/eccv_2022/papers_ECCV/html/6694_ECCV_2022_paper.php"
notion: "https://app.notion.com/p/Reading-Note-CAViT-Contextual-Alignment-Vision-Transformer-for-Video-Object-Re-identification-41914b84a0f280b0a934e2eef3926d4a"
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

| 범위                       | 읽는 목적                                                              |
| ------------------------ | ------------------------------------------------------------------ |
| Animal Re-ID             | 주요 문제, 대표 방법, 데이터셋, 평가 방식, 남은 한계 파악                                |
| Person Re-ID             | 고질적인 문제를 어떤 아이디어와 가정으로 해결했는지 이해                                    |
| 일반 방법을 특정 도메인에 적용한 다른 과제 | Detection·Segmentation·Classification 등에서 도메인 차이를 연구 기여로 연결한 방식 학습 |

각 논문에는 다음 질문에 대한 짧은 답을 남기면 좋겠습니다.

- <strong>왜 읽는가?</strong> 내 문제 정의, baseline, 방법 설계, 평가 중 어디에 필요한가?

- <strong>무엇을 해결했는가?</strong> 기존 방법의 어떤 실패를 다뤘는가?

- <strong>왜 해결되는가?</strong> 핵심 아이디어가 어떤 가정에 의존하는가?

- <strong>무엇이 남았는가?</strong> Conclusion·Limitation에서 제시한 미해결 문제는 무엇인가?

- <strong>내가 검증할 수 있는가?</strong> 필요한 데이터·코드·연산 자원이 있는가?

## <strong>Paper Information</strong>

> <strong>Title:</strong> CAViT: Contextual Alignment Vision Transformer for Video Object Re-identification
>
> <strong>Authors:</strong> Jinlin Wu, Lingxiao He, Wu Liu, Yang Yang, Zhen Lei, Tao Mei, Stan Z. Li
>
> <strong>Affiliation:</strong>
>
> - Institute of Automation, Chinese Academy of Sciences (CAS)
>
> - University of Chinese Academy of Sciences (UCAS)
>
> - Centre for Artificial Intelligence and Robotics, HKISI, CAS
>
> - JD Explore Academy
>
> - Longfor Inc.
>
> - Westlake University
>
> <strong>Topic:</strong> Video Object Re-identification, Vision Transformer, Temporal Shift Attention, Spatio-Temporal Modeling, Contextual Alignment, Video Understanding
>
> <strong>Venue:</strong> European Conference on Computer Vision (ECCV 2022)
>
> <strong>Pages:</strong> 549–566 (18 pages, LNCS proceedings)
>
> <strong>DOI:</strong> [10.1007/978-3-031-19781-9&#95;32](https://link.springer.com/chapter/10.1007/978-3-031-19781-9_32) · LNCS 13674, Part XIV
>
> <strong>평가 데이터셋:</strong> MARS, MARS&#95;DL, LS-VID, PRID-2011, iLIDS-VID (사람), VVeRI-901-trial (차량)
>
> <strong>자료:</strong> [ECCV 원문 PDF](https://www.ecva.net/papers/eccv_2022/papers_ECCV/papers/136740535.pdf) · [공식 구현](https://github.com/KimWu1994/CAViT)

## 1. One-line Summary

CAViT는 여러 모양의 패치와 인접 프레임을 참조하는 Temporal Shift Attention을 사용해, 자세 변화나 가림으로 생기는 프레임 간 공간 불일치를 완화하는 비디오 개체 재식별 모델이다.

<strong>Research Theme</strong> · Animal Re-ID

- <strong>왜 읽는가?</strong> Animal Video Re-ID에서 프레임 순서와 프레임 간 공간 대응의 효과를 따로 측정하는 실험을 설계할 때, CAViT의 ViT 평균 풀링 baseline과 정렬 모듈을 참고할 수 있다.

- <strong>무엇을 해결했는가?</strong> 자세 변화, 가림, 검출 오차로 같은 신체 부위가 프레임마다 다른 위치에 나타나는 문제를 다뤘다. ViT 평균 풀링 baseline 대비 LS-VID에서 mAP가 2.8%p, Rank-1이 3.9%p 높았다. [ECCV 원문, §4.2](https://www.ecva.net/papers/eccv_2022/papers_ECCV/papers/136740535.pdf)

- <strong>왜 해결되는가?</strong> 인접 프레임에 같은 개체의 식별 단서가 남아 있다는 가정 아래, TSA가 서로 다른 위치의 패치에서 관련 특징을 가져온다. MPE는 여러 모양의 패치로 외형 단서를 표현하고, RPE는 프레임 차이로 시간에 따라 변하는 영역을 강조한다.

- <strong>무엇이 남았는가?</strong> 논문은 MARS의 ID switch가 성능 향상을 제한할 수 있다고 해석한다. 이전 프레임의 가림·블러에 따른 강건성과 비강체 변형이 큰 동물 영상으로의 적용 가능성은 추가 검증이 필요하다.

- <strong>내가 검증할 수 있는가?</strong> 공식 저장소에 PRID-2011 단일 GPU 학습·평가 예시가 있어 재현 출발점으로 삼을 수 있다. 데이터셋과 초기 가중치를 확보하고, 실제 환경에서 의존성과 GPU 메모리 요구량을 확인해야 한다. [공식 재현 안내](https://github.com/KimWu1994/CAViT#preparation)

## 2. Problem

> Video object re-identification (reID) aims at re-identifying <span class="notion-color-blue"><strong>the same object under non-overlapping cameras by matching the video tracklets </strong></span>with cropped video frames

> 💡 <span class="notion-color-gray_background">video tracklet이란</span>
> 영상에서 <span class="notion-color-blue"><strong>동일한 객체(사람, 동물, 차량 등)를 연속적으로 추적</strong></span><strong>하여 얻은 짧은 프레임 시퀀스</strong>
>
> ![Notion image](/notion-assets/reading-note-cavit-contextual-alignment-vision-transformer-for-video-object-re-identification/41b14b84a0f280f09859dc29e6e06949.png)
>
> - <strong>Tracklet : </strong>하나의 객체에 대한 비교적 짧은 추적 구간

Video Object Re-ID 분야에서는 기존의 접근 방식이 아래와 같은 한계점이 있었다

![Notion image](/notion-assets/reading-note-cavit-contextual-alignment-vision-transformer-for-video-object-re-identification/41b14b84a0f280b0b9e5ea80435dedcd.png)

Source: Original Document

- <strong>3D Solutions:</strong> 3D CNN을 이용하여 시간(Temporal)과 공간(Spatial) 정보를 동시에 학습하는 방식

  > 3D Solutions model the spatio-temporal interaction ⇒ Misalignment of adjacent frames

  ![Notion image](/notion-assets/reading-note-cavit-contextual-alignment-vision-transformer-for-video-object-re-identification/41b14b84a0f28019a055c561349b9ef8.png)

  객체가 움직임에 따라 자연스럽게 spatial misalignment가 발생한다.

- <strong>2D Solutions:</strong> 2D CNN으로 각 프레임의 공간 특징을 추출한 뒤, 별도의 Temporal Aggregation 모듈로 통합하는 방식

  > 2D Solutions adopt a divide-and-conquer strategy against the misalignment ⇒ cannot take advantage of spatio-temporal interactions

  ![Notion image](/notion-assets/reading-note-cavit-contextual-alignment-vision-transformer-for-video-object-re-identification/41b14b84a0f280c99823f52b2dc733e0.png)

   Spatial Feature Extraction과 Temporal Aggregation을 분리하기 때문에, <span class="notion-color-blue"><strong>공간적 특징이 시간에 따라 어떻게 변화하는지</strong></span>를 충분히 활용하지 못할 수 있다

  ⇒ <span class="notion-color-blue"><strong>시간 정보를 사용하는 시점과 표현 수준</strong></span><strong>이 제한된다</strong>

⇒ Contextual Alignment Vision Transformer를 통해 <strong> 3D CNN의 고정된 국소적 시공간 결합을 대신하여, </strong><span class="notion-color-blue"><strong>인접 프레임 사이의 의미적 대응 관계를 Attention으로 학습</strong></span><strong>하려는 것</strong>

| 비교 항목                | 3D CNN         | 기존 2D 방식             | CAViT                    |
| -------------------- | -------------- | -------------------- | ------------------------ |
| 기본 구조                | 3D Convolution | 2D CNN + Aggregation | 2D ViT + TSA             |
| 시간 정보 처리             | 특징 추출 중 결합     | 주로 후단에서 결합           | 특징 추출 중 결합               |
| 공간 대응                | 국소 커널 기반       | 명시적 대응이 없을 수 있음      | Attention 기반             |
| Spatial Misalignment | 취약할 수 있음       | 직접 결합을 회피            | Contextual Alignment로 완화 |
| 대표 기법                | I3D, SlowFast  | CNN + RNN/Pooling    | CAViT                    |

> 물론 각 기법에서 이러한 한계점을 인식하고 개선한 모델들도 존재하기 때문에 꼭 그렇다라고 말할 수 는 없다.

### 2.1. Related Works

![Notion image](/notion-assets/reading-note-cavit-contextual-alignment-vision-transformer-for-video-object-re-identification/41b14b84a0f280629097fc777db92054.png)

Source: Original Document

논문 작성 기준 2022년까지의 Video ReID의 흐름을 보면 MARS dataset에 대하여 30.7%에서 91.5%까지 rank-1 accuracy가 증가했음을 알 수 있다.

2.1.1. Video Re-identification

> <strong>3D solutions</strong>

Video reID를 바라보는 접근 중 하나느 spatio-temporal representation learning task로 바라본다는 것이다. temporal 정보를 전부 활용해서 C3D, P3D, SlowFast, I3D와 같은 3D 방법론이 제시되었다.

| 모델                        | 논문 / 학회                                                                                       | 핵심 아이디어                                                                 |
| ------------------------- | --------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| <strong>C3D</strong>      | <em>Learning Spatiotemporal Features with 3D Convolutional Networks</em> (ICCV 2015)          | 3D Convolution을 사용하여 공간과 시간 특징을 동시에 추출                                  |
| <strong>P3D</strong>      | <em>Learning Spatio-Temporal Representation with Pseudo-3D Residual Networks</em> (ICCV 2017) | 3D Convolution을 2D Spatial Conv와 1D Temporal Conv로 분해하여 계산 효율 개선        |
| <strong>I3D</strong>      | <em>Quo Vadis, Action Recognition? A New Model and the Kinetics Dataset</em> (CVPR 2017)      | ImageNet에서 사전학습된 2D CNN 필터를 3D로 확장(Inflation)하여 영상 학습에 활용               |
| <strong>SlowFast</strong> | <em>SlowFast Networks for Video Recognition</em> (ICCV 2019)                                  | 낮은 프레임 레이트의 Slow Pathway와 높은 프레임 레이트의 Fast Pathway를 결합하여 외형과 움직임을 함께 학습 |

하지만 인접한 프레임간의 misalignment로 인해 3D CNN은 배경과 겹침에서 문제를 겪었다

이걸 해결하기 위해서 3D alignment 합성곱층이 제안되었다.

한 예시로 나온것이 two-branch 3D CNN인데 optical flow를 잡는 branch와 spatial clues를 잡는 branch하나 해서 극복하려 한것.

다른 접근 중 하나는 3D non-local module (AP3D, Bicnet-tks, RFCne)를 만든 뒤에 3D CNN에 인접 프레임간의 정렬을 위해 삽입하는 방식이었다.

⇒ <strong> 프레임 간 특징의 대응 관계를 찾아주는 모듈을 추가</strong>

- <span class="notion-color-blue"><strong>Non-local Module</strong></span>은 현재 위치의 특징을 계산할 때, 고정된 주변 좌표뿐 아니라 <strong>다른 위치에 있는 특징과의 유사도</strong>를 활용하는 모듈

  > 가장 기본적인 Non-local 연산 ⇒ self attention과 유사하다.

  $y_i=\frac{1}{C(x)}\sum_j f(x_i,x_j)g(x_j)$

  - $x_i$: 기준 위치의 특징

  - $x_j$: 다른 공간 또는 시간 위치의 특징

  - $f(x_i,x_j)$: 두 특징 사이의 유사도

  - $g(x_j)$: 다른 위치에서 가져올 특징

  - $C(x)$: 정규화 항

  | 모델                                                                    | 학회         | 핵심 접근                                                                                                                                     |
  | --------------------------------------------------------------------- | ---------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
  | [<strong>AP3D</strong>](https://arxiv.org/abs/2007.08434)             | ECCV 2020  | Appearance-Preserving Module(APM)을 통해 <span class="notion-color-blue"><strong>인접 프레임의 특징을 픽셀 수준에서 정렬</strong></span>한 뒤 3D Convolution 수행 |
  | [<strong>BiCnet-TKS</strong>](https://arxiv.org/abs/2104.14783)       | CVPR 2021  | 서로 다른 공간적 단서를 보완적으로 학습하고, Temporal Kernel Selection으로 다양한 시간 범위의 움직임을 모델링                                                                 |
  | [<strong>RFCnet</strong>](https://doi.org/10.1109/TPAMI.2021.3079910) | TPAMI 2021 | 가림으로 누락된 신체 특징을 주변 공간 및 시간적 문맥을 통해 복원하는<span class="notion-color-blue"> Feature Completion</span> 접근                                      |

  ⇒ Convolution의 Locality에 제한되어 전체 프레임의 Misalignment를 충분히 해결하지 못한다고 주장된다.

> <strong>2D solutions</strong>

video reID를 접근하는 또 다른 방법은 set representation learning task로 바라보는 것이다. 먼저 2D CNN을 각 프레임에 대한 feature를 추출하기 위한 용도로 사용한 다음에 그 뒤에 AVGPool, MAXPool이나 RNN, attention mechanism과 같은 모듈을 활용해서 set average feature를 가지려는 시도가 있었다.

- permutation invariance가 존재할 것 같다.

  ![Notion image](/notion-assets/reading-note-cavit-contextual-alignment-vision-transformer-for-video-object-re-identification/41b14b84a0f280168c32f482e7a76750.png)

- 단순히 나열 정보가 없다는 어려움 RNN이나 1D CNN을 붙이면 될테니까. 중요한건 Spatio-Temporal Interaction이 약하다는 것.

  | <p class="notion-empty" aria-hidden="true"></p> | Spatio-Temporal Interaction 약함        | Spatio-Temporal Interaction 강함                                |
  | ----------------------------------------------- | ------------------------------------- | ------------------------------------------------------------- |
  | <strong>Order 정보 없음</strong>                    | Frame-wise CNN + Mean Pooling         | Position 없는 Cross-frame Attention                             |
  | <strong>Order 정보 있음</strong>                    | Frame-wise CNN + RNN (Global Feature) | Temporal Position을 활용하는 Patch-level Spatio-Temporal Attention |

  - <strong>H1:</strong> 다양한 프레임의 Appearance 정보를 집계하는 것만으로 충분하다.

  - <strong>H2:</strong> Appearance 외에도 Motion Dynamics와 Frame Order가 Identity 식별에 추가적인 정보를 제공한다.

2.1.2. Transformer Based reID

그런데 CNN의 locality 한계를 부수는 Transformer가 등장한 뒤에 image classification 과 object detection과같은 분야에서 CNN 기반의 구조보다 Transformer 구조가 더 우월성을 가지는 경우가 있었다.

e.g. DETR  : <strong>CNN Backbone + Transformer + FFN (Feed Forward Network)</strong>

![Notion image](/notion-assets/reading-note-cavit-contextual-alignment-vision-transformer-for-video-object-re-identification/41b14b84a0f280049219ff96e807da43.png)

Source: [https://wikidocs.net/145910](https://wikidocs.net/145910)

target information을 얻기 위해 존재해야하는 encoder와는 달리 decoder는 visual representation learning task를 위해서 필수적인 존재는 아니기에 decoder free methods가 제안되었다 ViT, Cross Vit, Swin transformer

⇒ patch embeddin gmodule을 선택하고 visual representation leraning을 위해서 self-attention mechanism을 도입했다.

이런 transformer의 발전으로 인해 객체 reID 과제의 경우 발전을 했고 iamge-bead object reID task의 경우 vanilla transformer를 활용해 partial person reID를 수행했는데ㅏ, 의미가 있던게 겹침과 부분적인 이미지들로 인한 misalignment에도 불구하고 robust representation을 얻었다는 점이다.

또 다른 연구에서는 pair-based cross-attention strategy를 제시하기도 했다.

> <strong>Pair-based Cross-Attention Strategy</strong>는 Re-ID에서 <span class="notion-color-blue"><strong>Query(Probe) 이미지와 Gallery 이미지를 하나의 쌍(Pair)</strong></span><strong>으로 묶고, 두 이미지의 특징 사이에 </strong><span class="notion-color-blue"><strong>Cross-Attention을 적용하여 유사도를 더 정확하게 계산</strong></span><strong>하는 방식</strong>
>
> ![Notion image](/notion-assets/reading-note-cavit-contextual-alignment-vision-transformer-for-video-object-re-identification/41b14b84a0f280d5bab0f2997e92fea8.png)
>
> ⇒ Transformer decoder를 feature postprocessing module로 사용해서 보지 못한 장면의 probe-gallery pair의 유사도를 계산했다.

이 밖에도 camera postion embedding, overlapping patch embedding, jigsaw patch module등 다양한 전략들이 cross-camera retrieval에 적합한 representation을 학습하기 위해서 제시되었다.

| 구분    | Pair-based Cross-Attention        | CAViT의 TSA                    |
| ----- | --------------------------------- | ----------------------------- |
| 비교 대상 | Query와 Gallery 이미지                | 동일 Tracklet의 인접 프레임           |
| 주요 목적 | 두 이미지 간 Matching Score 개선         | 시공간 특징 학습 및 정렬                |
| 적용 단계 | Feature Extraction 이후 Matching 단계 | Feature Extraction 내부         |
| 결과    | 쌍에 의존하는 유사도                       | Tracklet-level Representation |
| 계산 비용 | Gallery 후보마다 추가 연산                | 특징 추출 후 Embedding 재사용 가능      |

CAViT가 인용한 Liao &amp; Shao의 접근에서는 Transformer Decoder를 <span class="notion-color-blue"><strong>Feature Post-processing Module</strong></span>로 사용하여 Query–Gallery Pair의 Similarity Score를 보정

## 3. Method

### 3.1. Problem Formulation

Video object reID 의 목적 : gallery  set으로부터 query sequence와 동일한 오브잭트를 가져오자.

$P $ : Query Sequence,

$G = \{G_1, G_2, ..., G_K\}$ : gallery set ($K$개의 sequence를 포함하고 있으며 각각의 sequence는 여러개의 이미지들로 구성된다.)

$f_Q$ : query sequence $P$의 corresponding feature

$f_{G_K}$ : gallery sequence $G_K$의 corresponding feature

Objective Function : query와 가장 유사한 target gallery video 를 가져온다.

$G=\max\limits_{K}S(f_{G_K}, f_Q)
$

> The key of this task is how to extract discriminative representations from the given sequence $T = \{I^1, · · · , I^N \}$. $ f^T = φ(I^1, · · · , I^N )$
>
> ⇒ $ φ$의 경우 model인데 영상의 spatio-temporal clues로부터 discriminative representation을 추출하는 역할을 수행한다.

### 3.2. Contextual Alignment Feature Learning

그렇다면  φ는 어떻게 디자인 할 수 있는가? : 이게 이전에 나왔던 3D Solutions와 2D solutions.

⇒ 3D solution의 경우 3D CNN을 backbone으로 활용해서 전체 seuqnce에 대해 representation을 학습한다.

![Notion image](/notion-assets/reading-note-cavit-contextual-alignment-vision-transformer-for-video-object-re-identification/41b14b84a0f2804d8d81d4cef1df7d7e.png)

하지만 3D CNN Backbone의 경우 인접 프레임의 misalignment 문제에 영향을 받아 precise representation 추출이 어려워 진다.

⇒ 이를 해결하기 위해 나온 것이 2D Solutions. contextual interation을 버리고 divide-and-conquer 전략을 활용한다.

![Notion image](/notion-assets/reading-note-cavit-contextual-alignment-vision-transformer-for-video-object-re-identification/41b14b84a0f280f78068cb2bca13816d.png)

⇒  $φ_{2D}$를 통해 각 프레임에 대한 representation을 추출한 다음에 temporal modeling module인 ψ를 활용해서 합치는 것이다. 하지만 2D CNN representation에서는 temporal interaction을 반영하지 못하기 때문에  ψ의 성능은 제한되어있다.

⇒ 이런 딜레마를 해결하기 위해서 squence representation 문제를 contextual alignment task로 바라보았다.

![Notion image](/notion-assets/reading-note-cavit-contextual-alignment-vision-transformer-for-video-object-re-identification/41b14b84a0f2803d9591f4acd3c4b5a8.png)

Markov Chain에서 영감을 받아 바로 이전 프레임과 현재 프레임 간의 의존성에 초점을 맞춰 contextual alignment module을 제안한다

![Notion image](/notion-assets/reading-note-cavit-contextual-alignment-vision-transformer-for-video-object-re-identification/41b14b84a0f280288aafee353145a33e.png)

> 💡 <span class="notion-color-gray_background"><strong>그런데 이렇게 되면 Framed-Guided Strategy가 아닌가?</strong></span>
> CAViT는 이전 프레임을 참조하는 <span class="notion-color-blue"><em><strong>Adjacent-frame Contextual Alignment</strong></em></span>
>
> FGRA는 첫 번째 프레임을 기준으로 하는 <span class="notion-color-blue"><em><strong>Reference-frame Region Alignment</strong></em></span>
>
> 실제 구현은 ViT 내부의 Temporal Shift Attention(TSA)을 통한 Feature-level Contextual Interaction
>
> ![Notion image](/notion-assets/reading-note-cavit-contextual-alignment-vision-transformer-for-video-object-re-identification/41b14b84a0f280e79c70ce4c996e2687.png)
>
> | 구분           | FGRA (AAAI 2020)                     | CAViT (ECCV 2022)                |
> | ------------ | ------------------------------------ | -------------------------------- |
> | 기준 프레임       | 첫 번째 프레임                             | 인접 프레임                           |
> | Alignment 단위 | Body Region                          | Patch / Spatial Semantic Feature |
> | 핵심 연산        | Depth-wise Cross-correlation         | Temporal Shift Attention         |
> | 구조           | CNN + Region Alignment + Aggregation | Vision Transformer               |
> | 목표           | 신체 부위의 일관된 정렬                        | Contextual Alignment와 시공간 특징 학습  |
> | 제약           | 첫 프레임 Template의 품질에 민감               | 인접 프레임의 정보 품질 및 대응 관계에 영향받을 수 있음 |
>
> <strong>FGRA의 장점 </strong>
>
> <strong>: </strong> 동일한 Template을 모든 프레임에 적용하므로 <span class="notion-color-blue"><strong>일관된 신체 부위의 특징을 추출하려는 구조가 명확</strong></span>하다는 것입니다. 그러나 첫 프레임에서 <span class="notion-color-blue"><strong>특정 부위</strong></span>가 가려져 있거나 <span class="notion-color-blue"><strong>특징이 불분명</strong></span>하다면 이후 <span class="notion-color-blue"><strong>프레임에도 영향</strong></span>을 줄 수 있습니다.
>
> <strong>CAViT의 장점</strong>
>
> : <span class="notion-color-blue"><strong>하나의 고정된 Template</strong></span>에 의존하지 않고 <span class="notion-color-blue"><strong>인접 프레임의 특징</strong></span>을 활용한다는 점입니다. 반면 심한 움직임이나 가림이 발생하면 인접 프레임의 특징 대응도 불안정해질 수 있습니다.

> 그러면 CAViT 역시 인접 프레임의 품질이 떨어지면 영향을 받을 수 있는거 아닌가?
>
> ⇒ 3D CNN은 정렬되지 않은 공간적 특징을 <span class="notion-color-blue"><strong>고정된 국소 커널로 결합</strong></span>하는 것이 문제이고, <span class="notion-color-blue"><strong>CAViT는 Attention으로 유사한 특징</strong></span>을 선택적으로 결합하여 그 <span class="notion-color-blue"><strong>영향을 완화</strong></span>하려는 접근

| 상황               | 일반적인 3D CNN             | CAViT (TSA)                  |
| ---------------- | ----------------------- | ---------------------------- |
| 동일 부위의 위치 변화     | 고정 커널의 상대 좌표에 제약        | 다른 위치의 Patch를 참조 가능          |
| 인접 프레임에 가림 발생    | 가려진 영역이 특징 결합에 포함될 수 있음 | 유사도가 낮은 영역의 영향을 줄일 가능성       |
| 인접 프레임에 배경 잡음 발생 | 배경과 객체 특징이 혼합될 수 있음     | Attention이 관련 특징을 선택할 가능성    |
| 두 프레임 모두 특징이 불명확 | 복원 어려움                  | 마찬가지로 복원 어려움                 |
| 잘못된 객체가 추적됨      | 잘못된 객체 특징이 혼합될 수 있음     | 잘못된 객체에 높은 Attention이 부여될 위험 |

## 4. Key Idea

![Notion image](/notion-assets/reading-note-cavit-contextual-alignment-vision-transformer-for-video-object-re-identification/41a14b84a0f280e8b2aec8f6767d782a.png)

Source: Original Document

> we propose a Contextual Alignment Vision Transformer (CAViT) to the spatio-temporal interaction with a 2D solution.
>
> 1. Multi-shape Patch Embedding (MPE) module
>
> 2. Temporal Shift Attention (TSA) module
>
> ![Notion image](/notion-assets/reading-note-cavit-contextual-alignment-vision-transformer-for-video-object-re-identification/41a14b84a0f28041ac7ae55af136ece4.png)
>
> Source: Original Document
>
> $P$ : learnable 1D vector (spatial position in the current frame)
>
> $R$ : residual position embedding (temporal variation in the current frame)
>
> $x^t_0$ : patch embedding, input of temporal shift attention layer

### 4.1. Multi-shape Patch Embedding (MPE)

4.1.1. Residual Position Embedding (RPE)

ViT는 입력값의 순서에 대해 민감하지 않고 입력 받은 sequence의 개별 프레임들을 모두 동등하게 취급한다

⇒ attention power 가 연속적인 프레임에서 불필요한 정보들을 처리하느라 낭비된다

→ 그래서 temporal saliency information 에 집중하게끔 모델을 가이드해줄 수 있는 residual position embedding을 제안한다

> <strong>Temporal Saliency Information(시간적 현저성 정보) :</strong> 영상에서 <strong>시간에 따라 두드러지게 변화하는 영역이나 특징에 관한 정보</strong>
>
> | 구분    | Spatial Saliency | Temporal Saliency  |
> | ----- | ---------------- | ------------------ |
> | 기준    | 한 프레임 내부         | 서로 다른 시점의 프레임      |
> | 강조 대상 | 시각적으로 두드러진 영역    | 시간에 따라 변화한 영역      |
> | 예시    | 사람의 얼굴, 옷의 무늬    | 팔의 움직임, 자세 변화      |
> | 주요 정보 | Appearance       | Temporal Variation |
>
> 예를 들어 사람이 걷는 영상에서 옷의 색상은 거의 변하지 않지만, 다리와 팔의 위치는 계속 변한다. 이때 시간에 따른 변화가 두드러지는 영역을 <span class="notion-color-blue"><strong>Temporal Salient Region</strong></span>

$\mathcal R_{s_i}(I^t)=\mathcal F_{s_i}\left(\operatorname{Softmax}(I^t-I^{t-1})\right)$

- $I^t$: 현재 프레임

- $I^{t-1}$: 이전 프레임

- $I^t-I^{t-1}$: 두 프레임의 차이(Residual)

- $\operatorname{Softmax}$: 차이 값을 정규화하여 상대적으로 큰 변화를 강조

- $\mathcal F_{s_i}$: Patch Shape에 맞는 Linear Projection

4.1.2. Multi-shape Patch Embedding (MPE)

> provides rich semantic information to imporve th eability of feature representation

<strong>기존 ViT가 </strong><span class="notion-color-blue"><strong>고정된 16×16 크기의 Patch</strong></span><strong>만 사용하기 때문에, 다양한 크기와 형태의 객체 특징을 충분히 포착하기 어렵다</strong>

모든 신체 부위가 같은 공간적 크기와 형태를 갖지 않기 때문이다.

- 얼굴이나 작은 무늬는 상대적으로 작은 영역에 존재

- 몸통은 넓은 영역을 차지

- 다리나 팔은 길쭉한 형태

⇒ 그러면 패치를 다양하게 써보자!

![Notion image](/notion-assets/reading-note-cavit-contextual-alignment-vision-transformer-for-video-object-re-identification/41b14b84a0f28053afdfc088127a1327.png)

![Notion image](/notion-assets/reading-note-cavit-contextual-alignment-vision-transformer-for-video-object-re-identification/41b14b84a0f2808eb4f5eecab32cda2f.png)

$\mathcal F_{ s_i}$ : linear projection module of the <span class="notion-color-blue"><strong>i-th shape</strong></span>.

$\mathcal P_{s_i}$ : Spatial position embedding

서로 다른 형태의 Patch에서 특징을 추출하면 다양한 공간적 범위와 방향의 정보를 표현할 수 있다는 것이 저자들의 의도

- <strong>Image Pyramid:</strong> 이미지를 여러 해상도로 변환

- <strong>FPN:</strong> 여러 단계의 Feature Resolution 활용

- <strong>CAViT MPE:</strong> 동일 이미지에서 서로 다른 크기와 종횡비의 Patch를 추출

⇒ <strong>Multi-shape Embedding을 결합하여 다양한 Spatial Granularity의 특징을 활용하며, 구체적인 Fusion 방식은 구현 확인 필요</strong>

### 4.2. Temporal-Shift Attention (TSA)

Sequence에 대하여 $p^t_i$는 $I^t$ 의 $i$-th patch이고 $I^t$는 보행자 sequence의 $t$-th grame이다.

$W$는 Transformer와 마찬가지로 weight 로서 linear transformation을 통해 $Q, K, V$를 생성한다.

$\boxed{\begin{aligned}q_i^t &= p_i^t W_q\\k_i^t &= p_i^t W_k\\v_i^t &= p_i^t W_v\end{aligned}}$

이 뒤에는 TSA를 모델링하는데 아래와 같이 계산된다. (Markov Chain을 계속 생각하자)

![Notion image](/notion-assets/reading-note-cavit-contextual-alignment-vision-transformer-for-video-object-re-identification/41b14b84a0f2809cab84fc49fa4e9aeb.png)

$\gamma$를 Softmax 함수의 normalization factor라고 생각한다면 TSA는 아래와 같이 수식으로 전개할 수 있다.

![Notion image](/notion-assets/reading-note-cavit-contextual-alignment-vision-transformer-for-video-object-re-identification/41b14b84a0f2802cb5e3cafd4c6a5b14.png)

## 5. Result

### 5.1. Experiment Implement

5.1.1. Dataset

![Notion image](/notion-assets/reading-note-cavit-contextual-alignment-vision-transformer-for-video-object-re-identification/41b14b84a0f280f084f0c089d83f0596.png)

Source: Original Document

CAViT (ECCV 2022)의 실험 구성은 <span class="notion-color-blue"><strong>6개 Video Re-ID 데이터셋에서 Tracklet을 학습</strong></span><strong>하고, </strong><span class="notion-color-blue"><strong>CMC와 mAP로 개체 검색 성능을 평가</strong></span><strong>하는 방식</strong>

앞의 다섯 데이터셋은 <strong>Person Re-ID</strong>, 마지막 <strong>VVeRI-901-trial</strong>은 <strong>Vehicle Re-ID</strong>에 사용

> <strong>MARS와 MARS-DL의 차이 ⇒ </strong>데이터 품질이 Re-ID 성능에 영향을 준다.

| 항목          | MARS                                 | MARS-DL                  |
| ----------- | ------------------------------------ | ------------------------ |
| Detection   | DPM Detector                         | YOLOv4로 재검출              |
| Tracking/ID | GMMCP 기반 Tracklet                    | IDE 모델을 활용한 ID Switch 교정 |
| 주요 문제       | Bounding Box Misalignment, ID Switch | 기존 검출·추적 오류 완화           |
| 목적          | 기존 벤치마크                              | 정제된 데이터의 효과 평가           |

<strong>5.1.2. Evaluation Metric</strong>

| Metric                                                             | 의미                             | 평가 목적                            |
| ------------------------------------------------------------------ | ------------------------------ | -------------------------------- |
| <strong>Cumulative Matching Characteristics (CMC)  Rank-1</strong> | 정답 Identity가 검색 결과 1위에 등장하는 비율 | 가장 높은 순위의 식별 정확도                 |
| CMC Rank-5                                                         | 정답 Identity가 상위 5개에 포함되는 비율    | 상위 후보 검색 성공률                     |
| <strong>mAP</strong>                                               | Query별 Average Precision의 평균   | 여러 정답 Tracklet에 대한 전체 Ranking 품질 |

평가 프로토콜은 <strong>BiCnet-TKS (CVPR 2021)</strong> 를 따른다. 특히 논문에 따르면 CAViT는 데이터셋마다 보고하는 지표가 조금 다릅니다. MARS·LS-VID·MARS-DL에서는 주로<span class="notion-color-blue"><strong> mAP 및 Rank-1</strong></span>을, PRID-2011·iLIDS-VID에서는<span class="notion-color-blue"><strong> Rank-1/5</strong></span>를, VVeRI-901-trial에서는 <span class="notion-color-blue"><strong>mAP 및 Rank-1/5</strong></span>를 보고

> 💡 <span class="notion-color-gray_background"><strong>CMC란 무엇인가?</strong></span>
> CMC는 Query에 해당하는 정답 Identity가 Gallery 검색 결과의 상위 $k$개 안에 등장할 확률
>
> <strong>CMC Rank-1과 Rank-1 Accuracy는 일반적인 Re-ID 평가에서 사실상 같은 지표</strong>
>
> 차이는 CMC가 여러 Rank에 대한 성능을 나타내는 <strong>곡선 전체</strong>이고, Rank-1 Accuracy는 그 곡선의 첫 번째 값이다.
>
> | Metric | 결과 | 이유           |
> | ------ | -- | ------------ |
> | Rank-1 | 0  | 상위 1개에 정답 없음 |
> | Rank-3 | 1  | 상위 3개에 정답 존재 |
> | Rank-5 | 1  | 상위 5개에 정답 존재 |
>
> 수식으로 나타내면,
>
> $\operatorname{CMC}_q(k)=\mathbb{1}\left[\min_{j:y_j=y_q}\operatorname{rank}(j)\le k\right]$
>
> 전체 Query 수가 $Q$개라면,
>
> $\operatorname{CMC}(k)=\frac{1}{Q}\sum_{q=1}^{Q}\operatorname{CMC}_q(k)$
>
> 즉, 각 Query의 CMC를 평균한 것이 최종 CMC Curve
>
> | 용어                               | 의미                                      |
> | -------------------------------- | --------------------------------------- |
> | <strong>Rank-1 Accuracy</strong> | 검색 결과 1위가 정답 Identity인 Query의 비율        |
> | <strong>CMC Rank-1</strong>      | CMC 곡선에서 $k=1$인 값                       |
> | <strong>CMC Rank-5</strong>      | 검색 결과 상위 5개에 정답 Identity가 하나 이상 존재하는 비율 |
> | <strong>CMC Curve</strong>       | Rank-k에 따른 누적 검색 성공률을 나타내는 곡선           |
>
> ---
>
> <strong>Single-gallery-shot과 Multi-gallery-shot</strong>
>
> ![Notion image](/notion-assets/reading-note-cavit-contextual-alignment-vision-transformer-for-video-object-re-identification/41b14b84a0f2802fbc7bf5a78a863dd5.png)
>
> <strong>Single-gallery-shot</strong>에서는 Identity당 하나의 정답 후보만 존재하므로 CMC의 의미가 비교적 명확합니다.
>
> 반면 <strong>Multi-gallery-shot</strong>에서는 같은 Identity의 샘플이 여러 개 존재합니다.
>
> 이때 CMC를 계산할 때 모든 샘플을 사용할지, Identity당 하나만 선택할지에 따라 결과가 달라집니다.
>
> > The query will always match the “easiest” positive sample in the gallery while does not care other harder positive samples when computing CMC.

5.1.2.1. CMC Evaluation Protocol: CUHK03 vs. Market-1501

Multi-gallery-shot 환경에서는 하나의 Identity에 여러 Gallery Sample이 존재하므로, <strong>Gallery 구성 방식에 따라 CMC Rank-k Accuracy가 달라질 수 있다.</strong>

| 구분                          | CUHK03                     | Market-1501                          |
| --------------------------- | -------------------------- | ------------------------------------ |
| <strong>Gallery 구성</strong> | Identity당 1개 Sample 무작위 선택 | 모든 유효 Gallery Sample 사용              |
| <strong>Camera 조건</strong>  | Query와 Gallery는 서로 다른 카메라  | Query와 동일한 ID·카메라의 Gallery Sample 제외 |
| <strong>평가 방식</strong>      | Single-gallery-shot 반복 평가  | Multi-gallery-shot 평가                |
| <strong>반복 평가</strong>      | 무작위 Sampling 여러 번 후 평균     | 일반적으로 고정된 Gallery 사용                 |
| <strong>CMC 기준</strong>     | 무작위로 선택된 정답 Sample의 순위     | 가장 먼저 검색된 정답 Sample의 순위              |

> <strong>1. CUHK03 — Random Single-gallery-shot</strong>

각 Identity에서 Gallery Sample을 무작위로 하나씩 선택하여 평가한다.

예를 들어 Identity A에 대해 Gallery Sample이 5개 존재한다면,

$G_A={A_1,A_2,A_3,A_4,A_5}$

그중 하나를 무작위로 선택한다.

$A_j\sim\operatorname{Uniform}(G_A)$

- 모든 Identity에서 하나씩 선택하여 Gallery 구성

- CMC Rank-k Accuracy 계산

- Sampling을 여러 번 반복한 후 CMC 평균

<strong>특징:</strong> 어떤 Gallery Sample이 선택되는지에 따라 성능이 달라진다. 따라서 임의의 대표 Sample에 대한 평균적인 식별 성능을 평가한다.

> <strong>2. Market-1501 — Multi-gallery-shot</strong>

Identity별로 Gallery Sample을 하나만 선택하지 않고, 모든 유효한 Sample을 사용한다.

- Query와 동일한 Identity이면서 동일한 Camera에서 촬영된 Sample은 평가에서 제외

- 나머지 Gallery Sample을 Query와의 거리순으로 정렬

- 가장 먼저 등장한 정답 Identity의 순위로 CMC 계산

예를 들어 정답 Identity A가 Rank-2, Rank-5, Rank-8에 등장한다면,

- Rank-1 = 0

- Rank-2 = 1

- Rank-5 = 1

<strong>특징:</strong> 가장 검색하기 쉬운 Positive Sample 하나만 높은 순위에 있어도 CMC가 높게 나타날 수 있다. 다른 Positive Sample의 순위는 추가로 반영하지 않는다.

> <strong>3. 핵심 차이 및 한계</strong>

- <strong>CUHK03:</strong> Gallery Sample 선택에 따른 변동이 존재하며, 반복 Sampling으로 평균적인 성능을 측정한다.

- <strong>Market-1501:</strong> 여러 Positive Sample 중 최초로 검색된 정답만 CMC에 반영되므로, 어려운 Positive Sample에 대한 검색 성능이 충분히 드러나지 않을 수 있다.

- <strong>mAP:</strong> 모든 유효한 Positive Sample의 검색 순위를 고려하므로 Multi-gallery-shot 환경에서는 CMC와 함께 보고하는 것이 적절하다.

<strong>Conclusion:</strong> CMC Rank-1은 두 프로토콜에서 동일한 개념의 지표이지만, Gallery Sampling과 Camera Exclusion 방식이 달라 실제 평가 결과를 직접 비교할 수 없다. 따라서 Re-ID 벤치마크 비교에서는 Metric뿐 아니라 <strong>Evaluation Protocol의 일치 여부</strong>를 반드시 확인해야 한다.

<strong>5.1.3. Training Configuration</strong>

| Parameter             | 설정                         |
| --------------------- | -------------------------- |
| Identity Sampling     | 16 identities / batch      |
| Tracklet Sampling     | 4 sequences / identity     |
| Tracklet 수 / batch    | 64                         |
| Frame Sampling        | Restricted Random Sampling |
| Frames / Tracklet     | 8                          |
| 총 프레임 / batch         | 512                        |
| Input Resolution      | 256 × 128                  |
| Optimizer             | SGD                        |
| Initial Learning Rate | 0.01                       |
| LR Scheduler          | Cosine Decay               |
| Training Epochs       | 30                         |
| MPE Patch Shapes      | 16×16, 16×32, 32×16        |

![Notion image](/notion-assets/reading-note-cavit-contextual-alignment-vision-transformer-for-video-object-re-identification/41b14b84a0f2809fb38edc00e1079f1d.png)

> Data Augmentation

- Random Horizontal Flipping

- Padding

- Random Cropping

- Random Erasing

5.1.4. <strong>Pretraining 및 Fine-tuning 방식</strong>

<span class="notion-color-blue"><strong>공식 GitHub의 학습 설정 파일을 확인하면 사전학습 가중치와 실제 학습 방식</strong></span>을 알 수 있음

| 항목                  | 확인 내용                                                         |
| ------------------- | ------------------------------------------------------------- |
| Backbone            | ViT-Base / Patch16                                            |
| Feature Dimension   | 768                                                           |
| Pretraining 사용      | Yes                                                           |
| Pretrained Weight   | <code>jx&#95;vit&#95;base&#95;p16&#95;224-80ecf9dd.pth</code> |
| Weight 출처           | timm의 ViT-JAX 계열 체크포인트                                        |
| Pretraining Dataset | ImageNet 계열                                                   |
| Downstream Training | 각 Video Re-ID Dataset                                         |

```plain text
MODEL:
  BACKBONE:
    NAME: build_cavit_backbone
    DEPTH: base
    FEAT_DIM: 768
    PRETRAIN: True
    PRETRAIN_PATH: ../jx_vit_base_p16_224-80ecf9dd.pth
```

이 가중치는<span class="notion-color-blue"><strong> ImageNet 사전학습 ViT-Base</strong></span>로 널리 사용되며, <span class="notion-color-blue"><strong>ImageNet-21K 사전학습과 ImageNet-1K 학습을 거친 계열</strong></span>의 체크포인트로 보고됩니다. 다만 <strong>CAViT 논문 자체에는 사전학습 데이터셋의 세부 학습 이력이 명시</strong>

> <strong>Pretraining: ViT-Base/16 initialized with an ImageNet-pretrained timm checkpoint (JAX ViT weights)</strong>

<strong>5.1.5. Linear Probing인가, Fine-tuning인가?</strong>

현재까지 확인한 정보에 따르면 <strong>Full Fine-tuning에 가까운 학습 설정</strong>

| 방식                                | CAViT 해당 여부            | 근거                                                |
| --------------------------------- | ---------------------- | ------------------------------------------------- |
| From Scratch                      | X                      | Pretrained ViT 가중치 사용                             |
| Linear Probing                    | 해당하지 않는 것으로 판단         | Backbone 이외에 TSA, MPE 등을 학습하는 구조                  |
| Partial Fine-tuning               | 확인된 근거 없음              | 일부 Backbone Layer를 고정한다는 명시적 설정 미확인               |
| <strong>Full Fine-tuning</strong> | <strong>가장 유력</strong> | Pretrained Backbone을 초기화한 뒤 Re-ID 데이터셋에서 전체 모델 학습 |

![Notion image](/notion-assets/reading-note-cavit-contextual-alignment-vision-transformer-for-video-object-re-identification/41b14b84a0f280578c9ddaff96597f8a.png)

## 6. Limitation

![Notion image](/notion-assets/reading-note-cavit-contextual-alignment-vision-transformer-for-video-object-re-identification/41b14b84a0f28019b018dc5e21838ebc.png)

1. <strong>Lack of Explicit Spatial Alignment Validation:</strong> TSA의 효과를 Re-ID 성능과 Attention Map으로 검증했지만, 프레임 간 실제 신체 부위의 Spatial Correspondence가 정확하게 이루어졌는지는 정량적으로 검증하지 않았다.

2. <strong>Dependency on Adjacent-frame Quality:</strong> TSA는 현재 및 이전 프레임을 참조하기 때문에 Occlusion, Blur, Mis-detection에 영향을 받을 가능성이 있다. 다만 이는 구조적으로 예상되는 취약점이며 별도 실험 검증이 필요하다.

3. <strong>Ambiguous Temporal Saliency:</strong> RPE는 Pixel Difference를 Temporal Saliency로 활용하지만, 해당 변화가 Identity-discriminative Motion인지 조명·배경·검출 오차에 의한 Noise인지 구분하지 않는다.

4. <strong>Limited Evaluation under Non-rigid Deformation:</strong> Person/Vehicle Re-ID 데이터셋에서 검증되었으나, 심한 Non-rigid Deformation을 별도 조건으로 분리하거나 Animal Re-ID에서 검증하지 않았다.

5. <strong>Computational Efficiency and Ablation Limitations:</strong> MPE의 Multi-shape Representation은 성능을 개선하지만, 추가 연산 비용 대비 효율과 개별 모듈의 상호작용은 충분히 분석되지 않았다.

6. <strong>Sensitivity to Tracking Noise:</strong> MARS에서 ID Switch가 성능 개선을 제한한다는 점을 저자들이 보고하였다. 따라서 Contextual Alignment가 추적 오류를 완전히 해결하지는 못한다.

![Notion image](/notion-assets/reading-note-cavit-contextual-alignment-vision-transformer-for-video-object-re-identification/41b14b84a0f280459aeacca55229802a.png)

CAViT는 TSA를 통해 인접 프레임 간 Spatial Misalignment를 완화하고, Occlusion 및 Mis-detection이 존재하는 Video Re-ID 벤치마크에서 성능 개선을 보고하였다.

그러나 <strong>Reference Frame의 품질 저하를 독립적인 변수로 통제한 실험은 수행하지 않았다.</strong>

특히 이전 프레임의 Occlusion, Blur, Mis-detection 수준에 따라 TSA의 Alignment 및 Re-ID 성능이 어떻게 변화하는지는 확인되지 않았다.

따라서 TSA가 인접 프레임의 정보가 불완전한 환경에서도 안정적인 Spatial Correspondence를 학습하는지는 추가적인 검증이 필요하다.

<strong>Potential Research Question:</strong> How robust is Temporal Shift Attention to degradation of the adjacent reference frame?

## 7. Connection to My Research

[&#91;Idea Sketch&#93; Frame Order vs. Spatial Correspondence under Non-rigid Deformation](https://app.notion.com/p/41b14b84a0f280b8b753fea4d462f674)

## 8. What I Can Apply

같은 backbone과 프레임 집합을 사용해 프레임 순서 유지 여부와 패치 수준 정렬 유무를 교차 비교한다. 정렬을 사용하는 조건에서는 RPE와 이웃 프레임 선택도 통제한다. 프레임을 섞으면 순서와 실제 이웃 관계가 함께 바뀌기 때문이다.

## 9. Next Step

PRID-2011에서 공식 설정으로 재현 가능성을 먼저 점검한다. 동물 tracklet에서는 변형 강도별 Rank-1과 mAP를 비교하고, 참조 프레임의 가림·블러 강도를 조절해 TSA를 켰을 때와 껐을 때의 성능 변화를 측정하는 실험을 검토한다.
