---
title: "[Reading Note] Frame-Guided Region-Aligned Representation for Video Person Re-Identification"
slug: "reading-note-frame-guided-region-aligned-representation-for-video-person-re-identification"
generated: true
status: "completed"
domain: 
  - "Person Re-Identification"
  - "Re-Identification"
summary: "FGRA는 클립의 첫 프레임을 기준으로 다른 프레임의 신체 영역을 정렬하고, 정렬 점수와 공간 어텐션으로 특징을 모아 비디오 속 인물을 재식별한다."
type: "paper-review"
researchFields: 
  - "Video Understanding"
featured: true
methods: 
  - "Spatial-Temporal Modeling"
  - "Feature Aggregation"
  - "re-identification"
  - "CNN"
date: "2026-11-10"
paperUrl: "https://ojs.aaai.org/index.php/AAAI/article/view/6632"
notion: "https://app.notion.com/p/Reading-Note-Frame-Guided-Region-Aligned-Representation-for-Video-Person-Re-Identification-41414b84a0f280808cb2c17e7cbb0089"
---

<!-- This file is generated from Notion. Do not edit directly. -->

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

## Paper Information

> Title: Frame-Guided Region-Aligned Representation for Video Person Re-Identification
>
> Authors: Zengqun Chen, Zhiheng Zhou, Junchu Huang, Pengyu Zhang, Bo Li
>
> Affiliation: South China University of Technology, China
>
> arXiv ID: 확인 필요
>
> Topic: Video-based Person Re-Identification, Region Alignment, Spatial-Temporal Modeling, Feature Aggregation, Video Understanding
>
> Venue: AAAI Conference on Artificial Intelligence (AAAI 2020), Vol. 34, No. 07
>
> Pages: 10591–10598
>
> DOI: [10.1609/aaai.v34i07.6632](https://doi.org/10.1609/aaai.v34i07.6632)
>
> 평가 데이터셋 · iLIDS-VID, PRID-2011, MARS
>
> 자료 · [AAAI 원문 PDF](https://ojs.aaai.org/index.php/AAAI/article/download/6632/6486)

## 1. One-line Summary

FGRA는 클립의 첫 프레임을 기준으로 다른 프레임의 신체 영역을 정렬하고, 정렬 점수와 공간 어텐션으로 특징을 모아 비디오 속 인물을 재식별한다.

<strong>Research Theme</strong> · Animal Re-ID

- <strong>왜 읽는가?</strong> 고정 참조 프레임을 이용한 공간 정렬을 Animal Video Re-ID의 비교 조건으로 설계하는 데 참고할 수 있다.

- <strong>무엇을 해결했는가?</strong> 자세나 크기가 변하면 같은 위치에서 자른 영역에 서로 다른 신체 부위가 들어가는 문제를 다뤘다. MARS에서 집계 방식을 평균 풀링으로 유지한 채 정렬 모듈을 추가하자 Rank-1이 81.7%에서 84.6%로, mAP가 74.7%에서 79.0%로 올랐다. [AAAI 원문, 표 2](https://ojs.aaai.org/index.php/AAAI/article/download/6632/6486)

- <strong>왜 해결되는가?</strong> 같은 클립에서 동일 부위의 특징 유사도가 유지된다는 가정 아래, 첫 프레임의 영역을 템플릿으로 삼아 depth-wise cross-correlation으로 다른 프레임의 대응 위치를 찾는다. 시간 방향에서는 정렬 점수, 공간 방향에서는 어텐션으로 특징을 집계한다.

- <strong>무엇이 남았는가?</strong> 논문에서는 영역을 4개에서 8개로 늘렸을 때 성능이 떨어졌다. 첫 프레임의 품질 저하와 큰 비강체 변형이 실제 부위 대응 정확도에 미치는 영향은 추가로 검증할 수 있다.

- <strong>내가 검증할 수 있는가?</strong> 논문에 평가 프로토콜과 구현 설정이 있다. 공식 구현은 확인되지 않아 재현에는 정렬 모듈 구현과 GPU 환경 점검이 필요하다. [AAAI 원문, 실험 설정](https://ojs.aaai.org/index.php/AAAI/article/download/6632/6486)

## 2. Problem

> 영상 속에서 보행자들은 보통 이동하고 있는 상태이기에 들쭉날쭉한 크기와 자세의 변화와 같은 spatial misalignment 문제가 존재하는데 이게 영상 기반의 사람 재식별 문제를 어렵게 한다.

person re-identification는 감시, 활동 분석, 트래킹과 같은 분야에서 활용되는 연구이다

감시카메라에서 보이는 목표 인물에 대해서 겹치지 않는 다른 카메라로부터 찍힌 사진들로부터 매칭되는 이미지셋을 찾아내는게 목적이다.

> 아래와 같은 이유로 인해 person re-identification가 어려워진다.

- cluttered background (복잡한 배경)

- occlusion

- heavy illumination changes

- non-rigid deformation of human bodies

- viewpoint variations across camera views

기존의 person re-ID의 경우 frame-level feature extraction을 한 뒤에 AVGPool이나 MaxPool을 활용해서 sequence-level features 를 생성했다.

부분적으로 객체가 가려지는 프레임이 존재하기에 추출된 sequence-level features는 보통 모든 프레임을 동등하게 취급하기에 오렴되고 그로 인해 성능저하가 발생한다.

그러던 와중 Region-based 방법론의 경우 사람의 전신을 단순히 하나의 특징 벡터로 만드는 대신, 신체 부위별로 <span class="notion-color-blue"><strong>중요한 특징(discriminative image regions)</strong></span>을 추출하고 이를 여러 프레임에 걸쳐 합치는(aggregate) 방식을 사용했다.

그런데 이것 역시 <span class="notion-color-blue"><strong>excessive background</strong></span> and <span class="notion-color-blue"><strong>body misalignment </strong></span>문제로 인해 성능이 나오지 않았다.

![Notion image](/notion-assets/reading-note-frame-guided-region-aligned-representation-for-video-person-re-identification/41414b84a0f280e0b53ada51e333bb39.png)

Source: Original Document

그래서 저자들은 이 문제를 해결하려 한다.

### 2.1. Related Works

2.1.1. Video-based Person Re-identification

사진 기반의 re-ID와 달리 video-based re-ID의 경우 더 풍부한 visual information을 제공한다 그렇기에 더 높은 retrieval 정확도를 제공한다.

⇒  CNN to extract per-frame feature and then utilized an RNN and temporal pooling for feature aggregation과 같이 <span class="notion-color-blue"><strong>CNN-RNN 구조</strong></span>로 시도되었음

하지만 RNN based model의 경우 모든 프레임을 동일한 중요도로 취급하기 때문에 저품질의 프레임이 많을 수록 전체 예측 성능이 나빠진다.

이 뒤에는 attention-based model이 각광을 받았는데, 그 뒤 최신 연구에서는 region-based video representations가 제안되고 misalignment 문제가 제시되었다.

<strong>Spatial Attention</strong> 기법은 비디오 기반의 인물 재식별 작업에서 어떤 문제를 겪고 있었는가

- <strong>배경 잡음의 문제:</strong> 인물 재식별 과정에서 Spatial Attention은 <span class="notion-color-blue"><strong>사람의 몸체와 같이 특징적인 부분을 강조하기 위해 이미지 전체에서 가중치를 계산한다</strong></span>. 하지만 보행자가 움직이거나 detector의 오류가 발생하면 정작 중요한 인물 부위가 아닌 <span class="notion-color-blue"><strong>과도한 배경 (Cluttered Backgrounds)이나 관련 없는 사물</strong></span>에 잘못된 Attention이 집중되는 현상이 발생한다

- <strong>일관성 결여:</strong> 영상 시퀀스 내에서 인물은 계속 움직이고 포즈가 변합니다. 기존의 방식은 각 프레임마다 독립적으로 Attention을 시도하기 때문에, 프레임마다 <span class="notion-color-blue"><strong>중요하다고 판단하는 영역이 계속 달라진다.</strong></span> 결과적으로 동일한 사람의 동일한 신체 부위를 <span class="notion-color-blue"><strong>일관성 </strong></span>있게 추적X

- <strong>탐지 오류에 따른 왜곡:</strong> 보행자 탐지 과정에서의 bounding box 오류는 Spatial Attention 에 영향을 준다. 잘못된 탐지 영역 내에서만 주의 집중이 일어나면 모델은 학습 과정에서 <span class="notion-color-blue"><strong>잘못된 saliency(현저성) </strong></span>정보를 생성하게 되어 결국 재식별 성능을 저하시킨다.

  > saliency, 현저성이 무슨 말인가?
  >
  > saliency란 이미지나 영상 속에서 시각적으로 <span class="notion-color-blue"><strong>가장 두드러지거나 정보 가치</strong></span>가<span class="notion-color-blue"><strong> 높다</strong></span>고 판단되는 영역

<span class="notion-color-blue"><strong>VRSTC (Video Re-ID with Spatio-Temporal Correction) </strong></span>: 비디오 기반 사람 재식별 연구

⇒ VRSTC는 데이터 품질 개선(가림 복원)에 집중하는 반면 <strong>FGRA</strong>는 특징 추출 단계에서 <span class="notion-color-blue"><strong>정렬(Alignment) 메커니즘을 통해 식별력이 높은 특징을 직접 학습</strong></span>하는 <span class="notion-color-blue"><strong>'판별적 표현 학습(Discriminative Representation Learning)'</strong></span>에 집중

2.1.2. Frame-Guided Feature Learning Strategy

> 서로 인접한 연속적인 프레임들은 서로에 대해 강한 관계성을 가지고 있을 것이다.

<span class="notion-color-blue"><strong>e.g. OSVOS (One-Shot Video Object Segmentation)</strong></span>는 비디오 내에서 <span class="notion-color-blue"><strong>특정 물체를 분할(segmentation)하는 컴퓨터 비전 기술</strong></span>

- <strong>배경 및 목적</strong>: OSVOS는 <span class="notion-color-blue"><strong>비디오의 첫 번째 프레임에 있는 물체에 대해 단 하나의 마스크(주석)</strong></span>만 제공되면, 이를 바탕으로 전체 비디오 시퀀스에서 해당 물체를 정확하게 분할해 내는 '원샷(One-shot)' 학습 기반의 기법

- <strong>논문과의 연관성</strong>: FGRA 모델을 설계하면서 이 OSVOS의 <span class="notion-color-blue"><strong>프레임 유도(Frame-guided)</strong></span> 전략에 영감을 받음. OSVOS가 첫 프레임의 정보를 바탕으로 나머지 프레임들의 객체 위치를 추적하듯, FGRA도 <strong>첫 프레임을 참조(reference) 프레임으로 삼아 템플릿 특징을 추출</strong>하고, 이를 통해 나머지 프레임들의 보행자 신체 부위를 정렬하는 방식을 채택했다.

- <strong>핵심 원리</strong>:

  - <span class="notion-color-blue"><strong>비디오의 연속된 프레임 사이에는 정보의 강한 상관관계</strong></span>가 존재한다.

  - OSVOS는 이를 이용해<span class="notion-color-blue"><strong> 시간적으로 일관된(temporally consistent) 세그멘테이션을 수행</strong></span>합니다.

  - 본 논문은 이를 비디오 사람 재식별(re-ID) 문제에 적용하여, 보행자의 신체 부위가 이동하거나 변형되더라도 첫 프레임의 특징을 가이드 삼아 정확하게 대응되는 부위를 찾아내도록 설계

  ⇒ 그럼 이걸 동물에도 적용을 시켜볼까

2.1.3. Cross Correlation Module

<span class="notion-color-blue"><strong>Cross Correlation(교차 상관)</strong></span>

: 시각적 객체 추적(visual tracking) 분야에서 영감을 얻어 기준 프레임(template)의 특징을 <span class="notion-color-blue"><strong>일종의 필터처럼 활용하여 다른 프레임에서 동일한 부위를 찾아내는 역할</strong></span>

> Depth-wise Cross Correlation의 원리

- <span class="notion-color-blue"><strong>템플릿 특징 활용: </strong></span>비디오 시퀀스의 첫 번째 프레임에서 학습된 특정 신체 부위의 특징(Template feature, $F_{t,i}$을 추출

- <span class="notion-color-blue"><strong>연산 수행: </strong></span>$F_{t,i}$를 커널로 사용하여 입력 프레임의 특징 $F_n$과 그룹 합성곱(group convolution) 연산을 수행 $M_{n,i} = f(F_{t,i}, F_n) = F_{t,i} * F_n$<br />여기서 $*$는 group convolution을 의미한다.

  ⇒ 이를 통해 두 특징 간의 유사도를 나타내는 $M_{n,i}$, 유사도 맵를 생성

  > 💡 <span class="notion-color-blue"><strong>Grouped CNN이 무엇인가?</strong></span>
  > > Standard Convolution 연산의 계산 복잡도를 줄이고 특징을 효율적으로 추출하기 위해 도입된 방식
  >
  >  Source: [https://deeplearningnotes.com/cnns/classical-backbones/grouped-convolution](https://deeplearningnotes.com/cnns/classical-backbones/grouped-convolution)
  >
  > 일반적인 합성곱에서는 <span class="notion-color-blue"><strong>입력 데이터의 모든 채널을 고려하여 출력 특징</strong></span>을 만든다.
  >
  > ![Notion image](/notion-assets/reading-note-frame-guided-region-aligned-representation-for-video-person-re-identification/41414b84a0f280278c44facada8d4df0.png)
  >
  > 예를 들어, 입력 채널이 $C_{in}$개라면 커널는 반드시 $C_{in}$개의 채널을 <span class="notion-color-blue"><strong>모두 포함<br /></strong></span>⇒ 연산량이 입력 채널 수에 비례하여 크게 증가합니다.
  >
  > ![Notion image](/notion-assets/reading-note-frame-guided-region-aligned-representation-for-video-person-re-identification/41414b84a0f280e9a6e5e8ab8f58d437.png)
  >
  > 그룹 합성곱은 입력 채널을 여러 개의 <span class="notion-color-blue"><strong>그룹(Group)</strong></span>으로 나누어 각각 따로 합성곱을 수행하는 방식
  >
  > ![Notion image](/notion-assets/reading-note-frame-guided-region-aligned-representation-for-video-person-re-identification/41414b84a0f28076a89bc9ccf6a1e570.png)
  >
  > - <span class="notion-color-blue"><strong>입력 채널 분할: </strong></span>입력 채널을 $g$개의 그룹으로 나눈다
  >
  > - <span class="notion-color-blue"><strong>독립적 연산: </strong></span>각 그룹마다 <span class="notion-color-blue"><strong>별도의 필터를 적용</strong></span>
  >
  > - <span class="notion-color-blue"><strong>최종 결합: </strong></span>모든 그룹에서 나온 결과물들을 하나로 합쳐서 최종 출력을 생성
  >
  > ---
  >
  > 왜 이 논문에서는 이 방식을 활용했을까
  >
  > - <span class="notion-color-blue"><strong>Depth-wise 연산: </strong></span>템플릿 특징 $F_{t,i}$의 각 채널이 입력 프레임$F_n$의 해당 채널에만 적용되는 방식
  >
  > - <span class="notion-color-blue"><strong>효율성: </strong></span>모든 채널을 섞지 않고 <span class="notion-color-blue"><strong>각 채널별로 유사도를 개별적으로 계산</strong></span> ⇒ 계산 자원을 낭비하지 않으면서도 특정 영역이 템플릿과 얼마나 유사한지 효과적으로 찾아낼 수 있다.

  <p class="notion-empty" aria-hidden="true"></p>

- 영역 강조: 생성된 유사도 맵 $M_{n,i}$는 보행자의 특정 신체 부위가 위치한 곳에서 높은 반응값

- 이 값을 원본 프레임 특징과 요소별 곱하여, 배경이나 노이즈를 제거하고 원하는 신체 부위만을 선명하게 강조한다.

이 방식은 <span class="notion-color-blue"><strong>수동으로 라벨링되지 않은 검출(detection) 결과값에서도 프레임 간의 공간적 대응 관계를 자동으로 찾아내어</strong></span>, 보행자의 자세 변화나 스케일 변화에도 불구하고 모델이 동일한 신체 부위를 일관되게 추적할 수 있게 해줍니다.

## 3. Method

### 3.1. Problem Definition

>
>
> Person re-identification can be implemented as a <span class="notion-color-blue"><strong>ranking task</strong></span>

<span class="notion-color-blue"><strong>Input : </strong></span>probe video sequence $Q = \{q_n|q_n ∈ R^D \}^N_{n=1}$

- $N$ is the sequence length

- $D$ is the dimension of an image

the video-based re-ID task aims to <span class="notion-color-blue"><strong>retrieve the same person </strong></span>by <span class="notion-color-blue"><strong>ranking gallery sequences </strong></span>based on the similarity between the probe sequence $Q$ and each gallery sequence<br />$G = \{g_n|g_n ∈ R^D \}^N_{n=1}$

<span class="notion-color-blue"><strong>Output : </strong></span>In the final search result list, the video sequences of the same person as the probe $Q$ are assigned the <span class="notion-color-blue"><strong>top rank</strong></span>, i.e. the highest ranking score.

## 4. Key Idea

![Notion image](/notion-assets/reading-note-frame-guided-region-aligned-representation-for-video-person-re-identification/41414b84a0f280ecacb8fa3b3dca7744.png)

Source: Original Document

> Frame-Guided Region-Aligned model (FGRA) for <span class="notion-color-blue"><strong>discriminative representation learning </strong></span>in two steps in an end-to-end manner
>
> 이전 프레임의 정보가 다음 프레임의 분석을 돕는 (Frame-Guided) 방식 (One-Shot Video Object Segmentation)
>
> ⇒  단순히 정보를 전달하는 것을 넘어, <span class="notion-color-blue"><strong>Guide Alignment Module (GAM)</strong></span>이라는 <span class="notion-color-blue"><strong>비모수적(non-parametric) 모듈</strong></span>을 통해 깊이 별 교차 상관(depth-wise cross correlation) 연산을 수행
>
> Non-parametric(비모수적) : <span class="notion-color-blue"><strong>학습 가능한 가중치(Learnable Parameters, 즉 별도의 파라미터)를 포함하지 않는 연산</strong></span>

> 💡 <span class="notion-color-gray_background">Non-parametric alignment module인 </span><span class="notion-color-blue"><strong>GAM(Guide Alignment Module)</strong></span><span class="notion-color-gray_background">이 왜 비모수적인가</span>
> > 1. "Non-parametric"의 의미: 추가 학습이 필요 없는 연산
>
> <strong>GAM은 새로운 파라미터를 생성X</strong>
>
> 논문에서 사용하는 <strong>Depth-wise Cross Correlation</strong>은 다음과 같은 수학적 원리를 따릅니다:<br />$M_{n,i} = f(F_{t,i}, F_n) = F_{t,i} * F_n$
>
> - 여기서 $F_{t,i}$는 <span class="notion-color-blue"><strong>템플릿 특징(Template Feature)</strong></span>이고, $F_n$은 <span class="notion-color-blue"><strong>현재 프레임의 특징(Frame Feature) </strong></span>⇒ 두 특징 맵 사이의 유사도를 계산하는 필터링
>
> - <strong>핵심:</strong> 이 과정에서 별도의 가중치 $W$를 학습시키는 것이 아니라, 이미 만들어진 $F_{t,i}$)를 Kernel처럼 사용하여 $F_n$을 스캔하는 것 ⇒ <strong>연산 로직은 고정되어 있고, 입력값들만 상호작용</strong>
>
> > 2. 왜 Alignment라고 부르나
>
> 보통 공간을 정렬하려면 좌표를 변환하거나(STN 등) 복잡한 변형 모델을 학습시켜야 하는데, 이는 연산량이 많고 불안정한 반면, 이 모듈은 다음과 같은 방식을 사용합니다:
>
> 1. <strong>Similarity Mapping</strong>: 템플릿$F_{t,i}$과 현재 프레임 $F_n$ 간의 <span class="notion-color-blue"><strong>유사도 맵 </strong></span>$M_{n,i}$ 을 구합니다. 이를 통해 현재 프레임에서 템플릿과 가장 유사한 (즉, 같은 신체 부위가 위치한) 공간 정보가 어디인지 강조 (highlight)합니다.
>
> 2. <strong>Hadamard Product</strong>: 유사도 맵을 원본 프레임 특징과 곱하여, 정렬되지 않은 노이즈 정보는 억제하고 템플릿과 일치하는 영역만을 추출합니다.
>
> ![Notion image](/notion-assets/reading-note-frame-guided-region-aligned-representation-for-video-person-re-identification/41414b84a0f280b88ae8ce28aeeefa5a.png)
>
> Source: Original Document
>
> ### 3. 연구자로서의 관점: 왜 좋은가요?
>
> - <strong>메모리 효율성</strong>: 학습해야 할 파라미터가 없으므로 모델의 파라미터 개수가 늘어나지 않습니다.
>
> - <strong>과적합(Overfitting) 방지</strong>: 정렬을 위한 복잡한 네트워크를 직접 학습시키면 데이터셋에 과적합되기 쉬운데, 이 방식은 수학적 연산으로 정렬을 수행하므로 훨씬 안정적입니다.
>
> - <strong>Plug-and-play</strong>: 모델의 아키텍처를 크게 바꾸지 않고도, 특징 추출기 뒤에 단순히 연산 과정을 추가하는 것만으로 '정렬 효과'를 낼 수 있습니다.
>
> <strong>요약하자면:</strong><br />Non-parametric은 <span class="notion-color-blue"><strong>"학습을 통해 가중치를 조정할 필요 없이, 단순히 특징 맵 간의 수학적 연산(Cross Correlation)만으로 자동으로 정렬을 수행하는 똑똑한 필터"</strong></span>라고 이해하시면 정확합니다.
>
> HST-Former에 적용하신다면, Transformer의 어텐션 맵을 만들기 전에 이렇게 <strong>Non-parametric하게 정렬된 토큰</strong>을 먼저 준비해주면, 어텐션 모듈이 훨씬 더 "의미 있는(정렬된)" 토큰들끼리 관계를 맺게 되어 성능 향상과 연산 효율을 동시에 잡을 수 있을 것입니다.
>
> 이 부분이 이해가 되셨나요? 추가로 이 연산 과정에서 파라미터가 전혀 없는 것인지, 아니면 전처리 과정이 더 필요한지 궁금하신 점이 있으신가요?

> 모델의 구조는 크게 Global Branch와 Local Branch 로 나뉜다.

- Global branch의 경우 전역 spatiotemporal features 를 추출해 상호 보완적 판별력(complementary discriminability)를 보강한다.

  - 영상 전체의 특징을 요약하여 <span class="notion-color-blue"><strong>인물의 전반적인 외형 정보(예: 옷의 색상, 체형 등)를 파악</strong></span>

- Local branch의 경우 지역적인 spatiotemporal features 를 <span class="notion-color-blue"><strong>region alignment</strong></span>와 <span class="notion-color-blue"><strong>feature aggregation </strong></span>두단계에 걸쳐서 추출한다

⇒ 전역 경로는 영상의 문맥적 정보를 제공하고, 지역 경로는 정밀한 부위별 세부 정보를 제공

CMC (Cumulative Matching Characteristics) curve는 비디오 기반 사람 재식별(Person Re-identification) 모델의 성능을 평가하는 가장 대표적인 지표입니다. 주요 내용은 다음과 같습니다.

정의: CMC 곡선은 검색 결과에서 정답 인물이 상위 &#92;(N&#92;)위 안에 포함될 확률을 나타내는 누적 정확도 그래프입니다.<br />작동 방식:<br />질의(Query) 영상과 가장 유사도가 높은 순서대로 갤러리(Gallery) 영상들을 나열합니다.<br />정답 인물이 1위, 5위, 10위 등 특정 순위(Rank) 안에 들어왔는지를 확인하여 누적된 비율을 계산합니다.<br />예를 들어, Rank-1 정확도는 가장 높은 점수를 받은 첫 번째 후보가 정답 인물일 확률을 의미하며, 이는 모델의 식별 능력을 가장 직관적으로 보여줍니다.

활용 목적: 보행자 재식별 작업은 정답이 딱 하나인 경우가 많기 때문에, 단순히 정답을 맞혔느냐(Precision)를 넘어 정답 인물을 얼마나 상위권에 배치했는지를 평가하는 것이 중요합니다. 따라서 CMC 곡선은 모델이 인물의 특징을 얼마나 정확하게 학습했는지(Ranking 성능)를 측정하는 척도로 사용됩니다.<br />mAP와의 관계: 논문에서는 CMC와 함께 &#42;&#42;mAP (mean Average Precision)&#42;&#42;를 사용합니다. CMC가 '첫 번째 정답이 어디에 위치하는가'에 집중한다면, mAP는 '모든 정답 인물 영상이 얼마나 상위권에 잘 배치되었는가'를 평가하여 전체적인 검색 품질을 종합적으로 보여줍니다.

## 5. Result

Experiments are conducted on benchmark datasets to demonstrate the effectiveness of the proposed method to solve the misalignment problem and the superiority of the proposed method to the existing video-based person re-identification methods.

![Notion image](/notion-assets/reading-note-frame-guided-region-aligned-representation-for-video-person-re-identification/41414b84a0f280ae849ed644a6268e7c.png)

## 6. Limitation

### 1. Feature Similarity가 동일한 신체 부위를 보장하지 않음

- 한계점: FGRA는 특징 유사도를 기반으로 프레임 간 영역을 정렬하지만, 외형이 비슷하다고 반드시 동일한 신체 부위인 것은 아님.

- 예시: 동물의 목과 몸통이 비슷한 털색을 가졌다면 서로 다른 부위를 동일한 영역으로 정렬할 수 있음.

- 연구 질문: Can feature similarity-based alignment maintain correct part correspondence under severe pose variations and non-rigid deformation?

### 2. Reference Frame의 품질에 대한 의존성

- 한계점: 각 클립의 첫 프레임을 정렬 기준으로 사용하므로, 해당 프레임이 가려지거나 흐릿하면 정렬 성능이 저하될 수 있음.

- 기존 대응: FGRA는 추론 과정에서 여러 클립과 Reference Frame을 사용해 영향을 완화함.

- 연구 질문: How does reference frame quality affect alignment accuracy and Re-ID performance?

### 3. 고정된 Spatial Region 분할의 한계

- 한계점: Reference Frame의 Feature Map을 4개 영역으로 분할하지만, 자세 변화에 따라 각 영역이 나타내는 실제 신체 부위가 달라질 수 있음.

- 예시: 서 있는 사람과 달리 웅크리거나 몸을 비튼 동물은 고정된 수평 영역이 실제 신체 부위와 일치하지 않을 수 있음.

- 연구 질문: Can adaptive region partitioning improve alignment robustness under large pose variations?

### 4. Temporal Dynamics 활용의 한계

- 한계점: FGRA는 여러 프레임의 공간 특징을 정렬하고 집계하지만, 움직임의 순서나 연속적인 신체 부위의 궤적을 명시적으로 모델링하지 않음.

- 예시: 고개를 왼쪽에서 오른쪽으로 돌리는 영상과 반대 방향으로 돌리는 영상의 움직임 차이를 충분히 반영하지 못할 수 있음.

- 연구 질문: Does explicit temporal motion modeling improve Re-ID performance beyond spatial alignment and temporal aggregation?

### 5. Region Alignment 정확도에 대한 직접적인 평가 부족

- 한계점: FGRA는 Rank-1 등 Re-ID 성능 향상을 보여주지만, 정렬된 영역이 실제 동일한 신체 부위인지 정량적으로 검증하지 않음.

- 문제점: Re-ID 정확도가 향상되더라도 실제 Region Correspondence가 정확해졌다고 단정할 수 없음.

- 연구 질문: How strongly does region correspondence accuracy correlate with Re-ID performance?

### 6. Cross-video Alignment 부재

- 한계점: 각 영상 내부의 프레임을 정렬한 후 독립적인 임베딩을 비교하므로, Query와 Gallery 영상 사이의 직접적인 Region Correspondence는 고려하지 않음.

- Trade-off: Cross-video Alignment는 정확도를 개선할 가능성이 있지만, 영상 쌍마다 추가적인 연산이 필요해 검색 효율이 저하될 수 있음.

- 연구 질문: Can cross-video region alignment improve Re-ID accuracy sufficiently to justify its additional computational cost?

## 7. Connection to My Research

[&#91;Idea Sketch&#93; Frame Order vs. Spatial Correspondence under Non-rigid Deformation](https://app.notion.com/p/41b14b84a0f280b8b753fea4d462f674)

[&#91;Reading Note&#93; CAViT: Contextual Alignment Vision Transformer for Video Object Re-identification](https://app.notion.com/p/41914b84a0f280b0a934e2eef3926d4a)는 인접 프레임을 참조한다. FGRA의 고정 참조 방식과 함께 보면 참조 프레임을 어떻게 선택하느냐가 정렬에 미치는 영향을 비교할 수 있다.

## 8. What I Can Apply

참조 프레임과 프레임 집합을 고정하고 나머지 프레임의 순서만 섞는다. 이 조건에서 FGRA 방식의 영역 정렬을 켜고 끄면, 참조 프레임 선택의 영향을 통제하면서 정렬의 기여를 비교할 수 있다.

## 9. Next Step

소규모 동물 tracklet에서 첫 프레임에 가림이나 블러를 단계적으로 적용한다. 각 조건의 Rank-1과 mAP를 비교하고, 부위 주석이 있는 표본에서는 정렬된 영역이 같은 부위를 가리키는지도 확인한다.
