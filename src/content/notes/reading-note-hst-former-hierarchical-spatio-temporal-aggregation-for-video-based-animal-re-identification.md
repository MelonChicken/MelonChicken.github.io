---
title: "[Reading Note] HST-former: hierarchical spatio- temporal aggregation for video- based animal re-identification"
slug: "reading-note-hst-former-hierarchical-spatio-temporal-aggregation-for-video-based-animal-re-identification"
generated: true
status: "completed"
domain: 
  - "Re-Identification"
summary: "Automatic and high-precision video-based animal re-identification (Re-ID) has become an important tool for wildlife conservation and behavioral research. However, state-of-the-art image-based methods, while effective on static images, fail to make full use of the rich dynamic information in videos, such as gait and motion patterns."
type: "paper-review"
researchFields: 
  - "Video Understanding"
  - "Computer Vision"
featured: false
methods: 
  - "Vision Transformer"
date: "2026-11-03"
paperUrl: "https://www.nature.com/articles/s41598-026-46774-6"
otherSources: 
  - "https://github.com/cvlab-epfl/disk"
notion: "https://app.notion.com/p/Reading-Note-HST-former-hierarchical-spatio-temporal-aggregation-for-video-based-animal-re-ident-40d14b84a0f28052881be27a2aaac7b2"
---

<!-- This file is generated from Notion. Do not edit directly. -->

각 논문에는 다음 질문에 대한 짧은 답을 남기면 좋겠습니다.

- <strong>왜 읽는가?</strong> 내 문제 정의, baseline, 방법 설계, 평가 중 어디에 필요한가?

- <strong>무엇을 해결했는가?</strong> 기존 방법의 어떤 실패를 다뤘는가?

- <strong>왜 해결되는가?</strong> 핵심 아이디어가 어떤 가정에 의존하는가?

- <strong>무엇이 남았는가?</strong> Conclusion·Limitation에서 제시한 미해결 문제는 무엇인가?

- <strong>내가 검증할 수 있는가?</strong> 필요한 데이터·코드·연산 자원이 있는가?

## Paper Information

> Title: [HST-former: hierarchical spatio-temporal aggregation for video-based animal re-identification](https://www.nature.com/articles/s41598-026-46774-6?utm_source=chatgpt.com)
>
> Authors: Xiaolu Zhang, Jiahao Wang, Qingshuai Wang, Suxing Liu, Jinhao Xie, Yong Luo
>
> Affiliation:
>
> - Fujian Forestry Vocational &amp; Technical College, China
>
> - Universiti Sains Malaysia, Malaysia
>
> - Mokwon University, South Korea
>
> - Guangzhou University, China
>
> arXiv ID: 확인된 arXiv 등록 정보 없음
>
> Topic: Animal Re-Identification, Video-based Re-ID, Hierarchical Spatio-Temporal Transformer, Feature Aggregation, Video Understanding, Metric Learning
>
> Venue: Scientific Reports, Volume 16, Article 16740 (2026)
>
> Published: April 9, 2026
>
> DOI: [10.1038/s41598-026-46774-6](https://doi.org/10.1038/s41598-026-46774-6?utm_source=chatgpt.com)
>
> Pages: Article 16740

## 1. One-line Summary

## 2. Problem

>
>
> <span class="notion-color-blue"><strong>Automatic and high-precision video-based animal re-identification (Re-ID)</strong></span> has become an important tool for wildlife conservation and behavioral research. However, state-of-the-art image-based methods, while effective on static images, fail to make full use of the <span class="notion-color-blue"><strong>rich dynamic information </strong></span>in videos, such as<span class="notion-color-blue"><strong> gait and motion patterns.</strong></span>

> ❓ <span class="notion-color-blue"><strong>Gait </strong></span><span class="notion-color-green_background">and </span><span class="notion-color-blue"><strong>motion patterns </strong></span><span class="notion-color-green_background">가 왜 중요했나?</span>
> > <strong>어떤 개념인가?</strong>
>
> - <span class="notion-color-blue"><strong>Gait, 걸음걸이</strong></span>: 개체마다 고유한 보폭, 다리의 움직임 리듬, 몸의 흔들림 등이 다릅니다. 이는 마치 사람의 지문이나 걸음걸이 패턴처럼 개체를 식별하는 데 매우 강력한 생체 인식(Biometric) 정보를 제공합니다.
>
> - <span class="notion-color-blue"><strong>Motion patterns</strong></span>, <span class="notion-color-blue"><strong>움직임 패턴</strong></span>: 동물이 먹이를 찾거나, <span class="notion-color-blue"><strong>이동하거나 휴식</strong></span>을 취하는 과정에서 보이는 반복적인 동작 흐름을 의미합니다. 이러한 패턴은 단순히 사진 한 장으로는 파악하기 어려운 개체만의 습성적 특징을 내포합니다.
>
> - <span class="notion-color-blue"><strong>정적 정보의 한계: </strong></span>기존의 이미지 기반 방식은 특정 순간의 외형(패턴, 색상 등)만을 분석합니다. 하지만 동물이 가려지거나, 조명이 변하거나, 단순히 포즈가 비슷할 경우 다른 개체를 같은 개체로 오인하는 False Positive 문제가 자주 발생합니다.
>
> > <span class="notion-color-blue"><strong>왜 중요한가?</strong></span>
>
> - <span class="notion-color-blue"><strong>역동적 정보의 가치 (Dynamic Information): </strong></span>동영상은 시간의 흐름에 따라 변화하는 동물의 움직임을 포함합니다.
>
> - <span class="notion-color-blue"><strong>식별 정확도 향상</strong></span>: HST-Former는 영상 속의 이러한 '시간적 변화'를 <span class="notion-color-blue"><strong>Hierarchical Spatio-Temporal Transformer Aggregator (HSTTA)</strong></span>를 통해 통합합니다. 즉, 단순히 여러 프레임을 모으는 것이 아니라, 각 프레임의 <span class="notion-color-blue"><strong>공간적 특징과 프레임 간</strong></span>의 <span class="notion-color-blue"><strong>시간적 연관성을 모두 학습</strong></span>하여 훨씬 더 <span class="notion-color-blue"><strong>변별력 있는 (discriminative)</strong></span> 고유의 <span class="notion-color-blue"><strong>'비디오 수준 기술자(video-level descriptor)'</strong></span>를 생성합니다.
>
> > 결론적으로, <span class="notion-color-blue"><strong>'gait and motion patterns'</strong></span>은 동물이 사진상으로는 서로 닮아 보일지라도, 그들이 움직이는 방식은 다르다는 점에 착안하여 식별의 정확도와 강인함(Robustness)을 극대화하기 위한 필수적인 데이터 요소라고 할 수 있다.

1. <strong>계층적 시공간 트랜스포머 집계기 (HSTTA)</strong>

   - <span class="notion-color-blue"><strong>문제점: </strong></span><strong>표준 Transformer</strong>는 비디오의 수많은 로컬 특징을 한꺼번에 처리하려고 하면, 시퀀스 길이에 따라 계산 복잡도가 $O(N^2)$로 급격히 증가합니다. <span class="notion-color-blue"><strong>이는 수만 개의 토큰을 다루어야 하는 비디오 환경에서 하드웨어 자원</strong></span>을 고갈시킵니다.

   - <span class="notion-color-blue"><strong>해결책:</strong></span> '공간 먼저, 시간 나중'의 2단계 전략을 사용합니다.

     - <strong>Stage 1 (프레임 내 요약)</strong>: Inducing Queries라는 학습 가능한 벡터 집합을 활용하여, 각 프레임마다 흩어진 수많은 로컬 특징을 소수의 대표적인 개념(세부 특징)으로 응축합니다. 이를 통해 시퀀스 길이를 획기적으로 줄입니다.

     - <strong>Stage 2 (프레임 간 통합)</strong>: 요약된 토큰들만을 사용하여 시간적 흐름에 따른 장기 의존성(long-range dependencies)을 모델링합니다. 이 방식은 계산 복잡도를 $O((T \cdot N)^2)$에서 훨씬 효율적인 수준으로 낮춰줍니다.

2. <strong>시공간 기하학적 검증 (Spatio-temporal consistency constraint)</strong>

   - <span class="notion-color-blue"><strong>문제점: </strong></span>기존의 2D 기하학적 검증은 단순히 정지된 이미지 한 장의 외형만 비교합니다. 이 경우 서로 다른 개체라도 우연히 비슷한 자세(pose)를 취하면 잘못된 매칭(False positive)이 발생할 위험이 큽니다.

   - <span class="notion-color-blue"><strong>해결책: </strong></span>2D 평면을 넘어 3D 시공간 (spacetime)으로 검증 범위를 확장했습니다.<br />두 비디오 클립 내의 대응되는 특징점들이 단순히 모양만 비슷한지 확인하는 것이 아니라, 시간 흐름에 따른 움직임 궤적(motion patterns)이 물리적으로 일치하는지를 검증합니다.

   > 이 과정에서 <span class="notion-color-blue"><strong>RANSAC 알고리즘 </strong></span>등을 통해 시공간적 일관성을 갖춘 <span class="notion-color-blue"><strong>인라이어(inliers)만</strong></span>을 추출하여 <span class="notion-color-blue"><strong>재순위화(re-ranking)</strong></span> 정확도를 극대화합니다.

### 2.1. Background

> Image-base processing ⇒ Video-based processing

Therefore, the development of efficient and accurate AIR technologies not only <span class="notion-color-blue"><strong>enhances our understanding of complex ecological phenomena </strong></span>in nature but also <span class="notion-color-blue"><strong>provides<br />crucial data support for species conservation</strong></span>, making it of both ecological and technical importance.

이전 Image processing  기술은 전통적인 수작업 방식의 feature extraction이 이루어졌는데 이는 accuracy와 efficiency 면에서 효과가 있었다. <strong>SIFT(Scale-Invariant Feature Transform)</strong>와 <strong>SURF(Speeded-Up Robust Features) </strong>

⇒ <span class="notion-color-blue"><strong>low accuracy</strong></span> and <span class="notion-color-blue"><strong>poor adaptability </strong></span>to different environments

⇒ Generative Adversarial Networks (GANs)를 활용한 Data Augmentation 과 transfer learning으로 <span class="notion-color-blue"><strong>cross-species recognition</strong></span>을 개선했다.

이후에 <span class="notion-color-blue"><strong>Video-based Recognition</strong></span>를 활용해 dynamic changes 포착이 가능해지면서 accuracy와robustness가 개선되었다.

⇒  video-based animal re-identification (Re-ID)가 등장하고 recognition과 tracking을 위한 영상 sequence에 대하여 다중 프레임 정보에 활용함으로써, 다른 환경과 시간에 따른 동물의 변화를 인식하는게 가능하지면서 인식 stability와 accuracy가 분명하게 향상되었다.

CNN + LSTM의 조합으로 영상에서 시공간적 정보를 더 효과적으로 모델링하게 되었다.

> Video Re-ID의 한계점

1. <span class="notion-color-blue"><strong>Lack of framework design:</strong></span> There is no end-to-end video animal Re-ID framework that effectively combines the <span class="notion-color-blue"><strong>robustness </strong></span>of sparse local features with the powerful <span class="notion-color-blue"><strong>temporal modeling capabilities of Transformers.</strong></span>

2. <span class="notion-color-blue"><strong>Computational complexity bottleneck:</strong></span> The $O(N^2)$ complexity of standard Transformers makes them unsuitable for directly processing the ultra-long sequences consisting of tens of thousands of local features in video.

3. <span class="notion-color-blue"><strong>Limitations of static verification: </strong></span>Existing <span class="notion-color-blue"><strong>2D geometric verification </strong></span>methods ignore the time dimension and are vulnerable to <span class="notion-color-blue"><strong>coincidental posture similarity</strong></span>, leading to false matches.

4. <span class="notion-color-blue"><strong>Lack of unified baseline: </strong></span>Current animal <span class="notion-color-blue"><strong>Re-ID research</strong></span> is highly fragmented, and there is no unified, species-agnostic baseline that has been validated across multiple datasets to handle both <span class="notion-color-blue"><strong>patterned and non-patterned </strong></span>species simultaneously.

### 2.2. Related Works

2.2.1. Image-based animal re-identification

1. <strong>Hand-crafted Feature Methods</strong>

   e.g. SIFT (Scale-Invariant Feature Transform), with the HotSpotter algorithm

   > <span class="notion-color-blue"><strong>HotSpotter Algorithm? </strong></span>
   >
   > 동물의 몸에 있는 <span class="notion-color-blue"><strong>고유한 무늬(점, 줄무늬, 반점 등)를 비교</strong></span>하여 동일한 개체인지 식별하는 전통적인 Computer Vision 기반 Animal Re-ID 알고리즘
   >
   > ![Notion image](/notion-assets/reading-note-hst-former-hierarchical-spatio-temporal-aggregation-for-video-based-animal-re-identification/40d14b84a0f2803c955cd6e21ec35728.png)
   >
   > Source: ChatGPT

   - <span class="notion-color-blue"><strong>SIFT</strong></span>: 고유한 무늬를 특징점으로 표현

   - <span class="notion-color-blue"><strong>LNBNN</strong></span>: 단순히 비슷한 무늬가 아니라 구별력 있는 무늬를 찾기, <span class="notion-color-blue"><strong>HotSpotter</strong></span>의 중요한 차별점은 <span class="notion-color-blue"><strong>Local Naive Bayes Nearest Neighbor (LNBNN) </strong></span>기반의 매칭 점수

     ⇒ 얼마나 비슷한가뿐 아니라 다른 개체들과 비교했을 때 얼마나 특별하게 비슷한가

   - <span class="notion-color-blue"><strong>Spatial Verification: </strong></span>특징점들의 위치 관계 검증

     | 관점     | 효과                   | 한계                           |
     | ------ | -------------------- | ---------------------------- |
     | 학습 데이터 | 별도의 딥러닝 학습이 필요 없음    | 학습을 통해 특징을 개선하기 어려움          |
     | 식별 특징  | 고유한 점·줄무늬에 강점        | 무늬가 없거나 유사한 개체에 취약           |
     | 종 간 적용 | 종별로 모델을 재학습할 필요가 없음  | 모든 종에서 높은 정확도를 보장하지 않음       |
     | 이미지 변화 | 크기·일부 시점 변화에 대응      | 심한 가림, 시점 변화, 흐림에 취약         |
     | 신규 개체  | Gallery에 새 이미지 추가 가능 | 새로운 개체인지 판단하는 임계값 설정이 어려움    |
     | 해석 가능성 | 어떤 특징점이 일치했는지 확인 가능  | 일치하는 특징점이 실제 개체 고유성을 보장하지 않음 |

2. <strong>Deep Metric Learning Methods</strong>

   - PIE 모델은 <strong>CNN</strong>를 활용하여 이미지 픽셀로부터 동물의 개체를 구분할 수 있는 전역적 특징(Global Discriminative Features)을 직접 학습합니다.

   - <strong>Deep Metric Learning:</strong> 이 모델의 목적은 동일한 개체의 이미지들이 Feature space에서 서로 가깝게 위치하도록 하고, 다른 개체의 이미지들은 서로 멀어지도록 학습시키는 것

   - <strong>성능과 한계:</strong>

     - <strong>강점:</strong> 기존의 수동으로 특징을 추출하던 방식(Hand-crafted features)보다 훨씬 뛰어난 인식 정확도와 효율성을 보여줍니다.

     - <strong>약점:</strong> 높은 성능을 내기 위해서는 <span class="notion-color-blue"><strong>대규모의 레이블링된 데이터(Labeled data)가 필수적</strong></span>입니다. 하지만 야생 동물 연구 현장에서는 이러한 대량의 데이터를 확보하기가 매우 어렵다는 실무적인 한계가 있다.

3. <strong>Hybrid Methods</strong>

   - ALFRE-ID : <span class="notion-color-blue"><strong>Learnable local features </strong></span>pretrained <span class="notion-color-blue"><strong>via deep learning </strong></span>(e.g., HesAffNet27, DISK28) which have <span class="notion-color-blue"><strong>stronger representational</strong></span> power than hand-crafted feature

   - Power of deep learning for feature extraction while avoiding the need for large labeled datasets

2.2.2. Video-based re-identification

- 가장 간단했던 프레임 병합 방식은 AVG pooling, Max pooling처럼 pooling 방식을 활용하는 것

  - temporal order of frames를 보존하지 못한다는 단점이 있음

  - low-quality frames에 대해 영향을 잘 받는다.

- RNN, LSTM and GRU을 적용했던게 다음 방법

  - hidden states로 historical information을 인코딩 했다.

  - long-range dependency를 잡기가 어려웠다.

  - vanishing or exploding gradients에 취약했다.

> 📕 <span class="notion-color-green_background"><strong>Dynamic pose disentanglement</strong></span>
> > 영상 속 동물의 <span class="notion-color-blue"><strong>개체 고유의 외형 정보와</strong></span> <span class="notion-color-blue"><strong>움직임(자세 변화) 정보</strong></span>를 서로 다른 요소로 분리하여 학습하는 기법
>
> - <strong>개념적 배경</strong>: <span class="notion-color-blue"><strong>영상 기반의 동물 재식별(Re-ID)</strong></span>에서 가장 큰 어려움 중 하나는 같은 개체라도 자세나 각도에 따라 모습이 완전히 다르게 보일 수 있다는 점입니다. <span class="notion-color-blue"><strong>동적 자세 분리</strong></span>는 모델이 동물의 <span class="notion-color-blue"><strong>누구인지(Identity)</strong></span>에 집중하게 하면서, <span class="notion-color-blue"><strong>어떻게 움직이고 있는지 (Pose/Gait)</strong></span>에 대한 정보는 부차적인 요소로 처리하도록 유도합니다.
>
> - <strong>왜 필요한가?</strong>: 단순한 CNN이나 pooling 방식은 자세 변화가 심할 경우 개체를 <span class="notion-color-blue"><strong>다른 동물로 오인할 가능성</strong></span>이 큽니다. 반면, <span class="notion-color-blue"><strong>동적 자세 분리 기술</strong></span>을 활용하면 모델이 특정 자세에 의존하지 않고, 변하지 않는 개체 고유의 생물학적 특징을 추출할 수 있게 됩니다.

<strong>Video-based Person Re-ID</strong>

1. <strong>Application scenario : </strong>

   | <p class="notion-empty" aria-hidden="true"></p> | Person Re-ID                                                                                       | HST-Former                                                                                                                                                                                                                                                          |
   | ----------------------------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | Operates in                                     | <span class="notion-color-blue"><strong>Controlled/semi-controlled </strong></span>environments    | <span class="notion-color-blue"><strong>Unconstrained</strong></span> wild environments                                                                                                                                                                             |
   | With                                            | <span class="notion-color-blue"><strong>fixed</strong></span> human postures and simple background | Random <span class="notion-color-blue"><strong>poses</strong></span>, Non-rigid <span class="notion-color-blue"><strong>deformations</strong></span>, and complex<br /><span class="notion-color-blue"><strong>backgrounds </strong></span>hierarchical aggregation |

2. <strong>Feature processing : </strong>

   - <span class="notion-color-blue"><strong>Person Re-ID </strong></span>methods typically rely on global body features

   - <span class="notion-color-blue"><strong>HST-Former </strong></span>: sparse local feature

     ⇒ This design is more suitable for <span class="notion-color-blue"><strong>wildlife Re-ID</strong></span>, as local features (e.g., spot patterns, facial details) are more robust to occlusion and deformation than global features.

3. <strong>Attention architecture : </strong>

   - <span class="notion-color-blue"><strong>Person Re-ID</strong></span>’s hierarchical attention adopts a <span class="notion-color-blue"><strong>single-scale frame-level </strong></span>and <span class="notion-color-blue"><strong>inter-frame<br />aggregation</strong></span>, which does not address the <span class="notion-color-blue"><strong>computational bottleneck </strong></span>of long sequence

   - <span class="notion-color-blue"><strong>HSTTA </strong></span>uses a <span class="notion-color-blue"><strong>two-stage hierarchical strategy </strong></span>(intra-frame summarization via inducing queries to inter-frame aggregation) to <span class="notion-color-blue"><strong>reduce complexity</strong></span>, enabling processing of <span class="notion-color-blue"><strong>ultra-long video sequences</strong></span>

4. <strong>Species agnosticism : </strong>

   > <strong>특정 동물 종에 국한되지 않고 다양한 야생 동물에게 범용적으로 적용할 수 있다.</strong>

   - <span class="notion-color-blue"><strong>Person Re-ID : </strong></span>a <span class="notion-color-blue"><strong>single species (humans) </strong></span>and <span class="notion-color-blue"><strong>lack adaptability </strong></span>to diverse wildlife

   - <span class="notion-color-blue"><strong>HST-Former</strong></span>’s universal framework–including optional pattern extraction, multi-scale temporal encoding, and species-agnostic motion modeling–enables effective Re-ID for <span class="notion-color-blue"><strong>both patterned (seals) </strong></span>and <span class="notion-color-blue"><strong>unpatterned (polar bears, meerkats) species</strong></span>

2.2.3. Transformers in computer vision

Transformer in <span class="notion-color-blue"><strong>natural language processing (NLP) field </strong></span>→ <span class="notion-color-blue"><strong>Vision Transformer (ViT)</strong></span>

- 어떻게 Video에 ViT를 적용하는가?

  1. Researchers began exploring Transformer applications in <span class="notion-color-blue"><strong>video understanding</strong></span>

     - Process spatio-temporal tubelets

     - Adopt <span class="notion-color-blue"><strong>hierarchical structures</strong></span> to model both <span class="notion-color-blue"><strong>spatial and temporal </strong></span>information

  2. 그 뒤에는 <span class="notion-color-blue"><strong>feature aggregation </strong></span>and matching tasks showing the advantage of <span class="notion-color-blue"><strong>self-attention mechanisms </strong></span>when processing <span class="notion-color-blue"><strong>unordered feature descriptors</strong></span>

     - optimizes the <span class="notion-color-blue"><strong>feature extraction process </strong></span>

     - demonstrates <span class="notion-color-blue"><strong>significant advantages</strong></span> in feature matching

     ⇒ Making our model more accurate and robust for <span class="notion-color-blue"><strong>video-level re-identification tasks</strong></span>

## 3. Method

> <strong>Input: A video tracklet consisting of </strong>$T$<strong> consecutive, cropped video frames: </strong>${I_1, I_2, ..., I_T }$<strong>. </strong>

![Notion image](/notion-assets/reading-note-hst-former-hierarchical-spatio-temporal-aggregation-for-video-based-animal-re-identification/40d14b84a0f280e2b985cc496f599327.png)

Source: Original Document

<strong>Core Steps:</strong>

1. <span class="notion-color-blue"><strong>Per-frame preprocessing &amp; local feature extraction: </strong></span>Each frame is independently processed to extract a large set of spatio-temporal local features.

   ![Notion image](/notion-assets/reading-note-hst-former-hierarchical-spatio-temporal-aggregation-for-video-based-animal-re-identification/40d14b84a0f280c5aab7d2ad9817cba0.png)

   ![Notion image](/notion-assets/reading-note-hst-former-hierarchical-spatio-temporal-aggregation-for-video-based-animal-re-identification/40d14b84a0f280f2963af349526f78aa.png)

   Source: Original Document

   >
   >
   > The core idea is to break down this <span class="notion-color-blue"><strong>long-sequence modeling problem </strong></span>into t<span class="notion-color-blue"><strong>wo more manageable sub-tasks </strong></span>by summarizing along the spatial dimension, then aggregating in a two-stage strategy along the temporal dimension

2. <span class="notion-color-blue"><strong>Spatio-temporal feature set construction: </strong></span>All local features and their spatio-temporal positions are organized into a structured input sequence for the Transformer.

3. <span class="notion-color-blue"><strong>Hierarchical spatio-temporal transformer aggregation (HSTTA): </strong></span>Our core module efficiently aggregates the thousands of local features into a single, fixed-dimension video-level descriptor.

4. <span class="notion-color-blue"><strong>Database retrieval: </strong></span>The generated video descriptor is used to perform an initial search against a database of known individuals.

5. <span class="notion-color-blue"><strong>Spatio-temporal reranking: </strong></span>A fine-grained spatio-temporal geometric consistency check is applied to the top-ranked candidates to refine the results.

## 3.1. HST-former Pipeline

3.1.1. Per-frame preprocessing and Local feature extration

> Provide <strong>high-quality features </strong>to the <span class="notion-color-blue"><strong>downstream Transformer aggregator</strong></span>

> 💡 <span class="notion-color-green_background"><strong>여기서 나온 ALFRE-ID가 대체 무엇인가? : Aggregated Local Features for Re-Identification</strong></span>
> 사전학습된<span class="notion-color-blue"><strong> Deep Local Feature를 추출</strong></span>한 뒤,<span class="notion-color-blue"><strong> Fisher Vector로 통합</strong></span>하여 동물의 고유한 무늬를 식별하는 <span class="notion-color-blue"><strong>Image-based Animal Re-ID</strong></span>
>
> >
>
> ![Notion image](/notion-assets/reading-note-hst-former-hierarchical-spatio-temporal-aggregation-for-video-based-animal-re-identification/41414b84a0f280c491fae54f1a82fe88.png)
>
> Source: Generated by ChatGPT
>
> 1. Deep Local Feature Extraction
>
> ---
>
> 1. Fisher Vector Aggregation
>
> ---
>
> 1. Geometric Verification

> 💡 <span class="notion-color-gray_background"><strong>DISK는 또 뭐지?</strong></span>
> <strong>DISK: Learning Local Features with Policy Gradient (NeurIPS 2020)</strong>
>
> DISK(DIScrete Keypoints)는 이미지에서 특징점(Keypoint)을 탐지하고, 각 특징점의 주변 시각 정보를 Descriptor로 표현하는 CNN 기반 Local Feature Extractor
>
> > <span class="notion-color-blue"><strong>Policy Gradient를 이용</strong></span>해 Keypoint Detection과 Description을 End-to-end로 학습
>
> 사람이 설계한 규칙이 아니라 신경망을 통해 어디에서 특징점을 뽑아야 하는지와 어떻게 표현해야 하는지를 함께 학습한다
>
> > Title: DISK: Learning Local Features with Policy Gradient
>
> ![Notion image](/notion-assets/reading-note-hst-former-hierarchical-spatio-temporal-aggregation-for-video-based-animal-re-identification/41414b84a0f280c6b6b3e1275dd9d3fc.png)
>
> Source: Original Document
>
> | 출력                   | Shape                | 의미                          |
> | -------------------- | -------------------- | --------------------------- |
> | Keypoint Score Map   | $H\times W\times1$   | 각 위치가 유용한 특징점일 가능성을 나타내는 점수 |
> | Dense Descriptor Map | $H\times W\times128$ | 각 위치를 표현하는 128차원 특징 벡터      |
>
> <strong>특징점은 어떻게 선택하는가?</strong>
>
> DISK는 Detection Map에서 점수가 높은 위치를 선택하지만, 학습 과정에서는 단순히 Top-K를 선택하지 않고 이미지를 작은 Grid Cell로 나누고, 각 Cell에서 특징점을 확률적으로 선택
>
> 특징점 $p$가 선택될 확률:
>
> $P(p\mid K^u)=\underbrace{\operatorname{softmax}(K^u)_p}_{\text{셀 내부 상대적 중요도}}\cdot \underbrace{\sigma(K_p^u)}_{\text{특징점 채택 확률}}$
>
> 1. 상대적 중요도: <span class="notion-color-blue"><strong>같은 Cell의 다른 위치보다 얼마나 유용</strong></span>한가?
>
> 2. 절대적 중요도: <span class="notion-color-blue"><strong>해당 위치를 특징점으로 선택할 만큼 충분히 유용</strong></span>한가?
>
> | 구분         | SIFT               | SuperPoint              | DISK                   |
> | ---------- | ------------------ | ----------------------- | ---------------------- |
> | 방식         | Handcrafted        | CNN                     | CNN (U-Net)            |
> | 특징점 검출     | DoG                | Learned Detector        | Probabilistic Detector |
> | Descriptor | Gradient Histogram | Learned Descriptor      | Learned Descriptor     |
> | 학습         | 불필요                | Self-supervised 방식 중심   | Policy Gradient        |
> | 최적화 초점     | 특징점의 안정성           | Detection + Description | 정확한 매칭의 기대 보상          |
> | 주요 활용      | Image Matching     | Image Matching, SLAM    | Image Matching, SfM    |

---

1. <strong>tone mapping </strong>: dynamically adjusts the image contrast to effectively enhance details under variable lighting conditions

   > 이미지의 밝기와 대비를 조정해서 어두운 영역이나 밝은 영역에 숨어 있는 시각적 특징을 더 잘 드러내는 전처리 방법 (<span class="notion-color-blue"><strong>서로 다른 영역의 밝기 차이</strong></span>를 조절해 <span class="notion-color-blue"><strong>Local Detail</strong></span>을 강조)
   >
   > ⇒ 하지만 생각보다 동물의 무늬가 개선되었는지를 눈으로 식별하기가 어려웠따.
   >
   > ![Notion image](/notion-assets/reading-note-hst-former-hierarchical-spatio-temporal-aggregation-for-video-based-animal-re-identification/41414b84a0f280b39a88dd3be05d566a.png)

   <p class="notion-empty" aria-hidden="true"></p>

2. To <strong>eliminate background interference </strong>and <strong>focus the model’s attention </strong>on the animal subject, we use a <span class="notion-color-blue"><strong>pre-trained instance segmentation model </strong></span>(e.g., Mask R-CNN49)

   > <strong>Mask R-CNN이란 무엇인가?</strong>
   >
   > | 출력            | 의미                | 예시               |
   > | ------------- | ----------------- | ---------------- |
   > | Class         | 어떤 종류의 객체인가?      | Bear             |
   > | Bounding Box  | 객체가 어디에 있는가?      | (x₁, y₁, x₂, y₂) |
   > | Instance Mask | 객체에 속하는 픽셀은 무엇인가? | H×W Binary Mask  |
   >
   > - Semantic Segmentation: 모든 북극곰 픽셀을 동일한 클래스로 분류
   >
   > - <span class="notion-color-blue"><strong>Instance Segmentation: 북극곰 A와 북극곰 B의 영역을 구분</strong></span>
   >
   > - Region-based CNN (R-CNN) : object region의 후보군들 중 관리 가능한 것들을 선택해서 각각의 RoI에 대해 CNN으로 평가하는 것
   >
   > >
   > >
   > > R-CNN was extended to allow attending to<br />RoIs on feature maps using RoIPool, leading to fast speed<br />and better accuracy
   > >
   > > BY Mask R-CNN  [https://arxiv.org/pdf/1703.06870](https://arxiv.org/pdf/1703.06870)
   >
   > ![Notion image](/notion-assets/reading-note-hst-former-hierarchical-spatio-temporal-aggregation-for-video-based-animal-re-identification/41414b84a0f280de88afd465784548ee.png)
   >
   > Source: Generated by GPT
   >
   > - <strong>Region Proposal Network (RPN) : </strong>Feature Map을 바탕으로 객체가 존재할 가능성이 높은 영역(Region Proposal)을 생성한다. 이미지에서 북극곰이 있을 법한 위치들을 후보로 찾는 단계
   >
   > - Mask R-CNN은 세 종류의 Loss를 함께 사용한다.
   >
   >   $L=L_{\mathrm{cls}}+L_{\mathrm{box}}+L_{\mathrm{mask}}$
   >
   >   | Loss                | 학습 목적               |
   >   | ------------------- | ------------------- |
   >   | $L_{\mathrm{cls}}$  | 객체 클래스 예측           |
   >   | $L_{\mathrm{box}}$  | Bounding Box 위치 정확도 |
   >   | $L_{\mathrm{mask}}$ | 객체의 픽셀별 Mask 예측     |
   >
   > | 구분           | Mask R-CNN                    | SAM 2                               |
   > | ------------ | ----------------------------- | ----------------------------------- |
   > | 발표           | ICCV 2017                     | 2024                                |
   > | 주요 구조        | CNN 기반 Two-stage              | Transformer 기반                      |
   > | 주된 목적        | 객체 탐지 + Instance Segmentation | Promptable Image/Video Segmentation |
   > | 입력           | 이미지                           | 이미지 또는 영상                           |
   > | 출력           | Class, Box, Mask              | 객체 Mask                             |
   > | Video Memory | 기본 구조에 없음                     | 있음                                  |
   > | 개체 ID 추적     | 기본적으로 지원하지 않음                 | 프롬프트 지정 객체의 시간적 전파 지원               |
   >
   > Mask R-CNN은 학습한 클래스에 해당하는 객체를 자동 탐지하고 분할할 수 있는 반면 SAM 2는 프롬프트 기반으로 지정한 객체를 영상 전체에 걸쳐 분할하는 데 강점

3. integrates a flexible, optional <strong>Pelt Pattern Extraction (가죽 패턴 추출 모델)  </strong>module based on the <span class="notion-color-blue"><strong>U-Net architecture</strong></span>

⇒ <span class="notion-color-blue"><strong>identify unique patterns </strong></span>of species like zebras and whale sharks and generate binarized pattern images

3.1.2. Spatio-temporal feature set construction

3.1.3. Hierarchical spatio-temporal transformer aggregation (HSTTA)

> 📕 <span class="notion-color-blue"><strong>HSTTA </strong></span><span class="notion-color-green_background"><strong>구조 정리</strong></span>
> <strong>1. Motivation</strong>
>
> 동물 영상에서<span class="notion-color-blue"><strong> 추출한 대량의 Local Feature</strong></span>를 하나의 Video-level Descriptor로 통합하는 것이 목적이다. 일반적인 Transformer는 Self-Attention의 계산 복잡도가 $O(N^2)$이므로 긴 영상에 직접 적용하기 어렵다.
>
> <strong>논문에서 제시한 예시</strong>
>
> - 100 Frames × 200 Local Features = 20,000 Tokens
>
> - Full Self-Attention: $20,000^2 = 4 \times 10^8$개의 Attention Score
>
> <strong>Solution:</strong> 전체 특징을 한 번에 처리하지 않고, Spatial → Temporal 순서로 나누어 계층적으로 집계한다.
>
> <strong>2. Architecture</strong>
>
> HSTTA는 두 단계로 구성된다.
>
> <strong>Stage 1: Intra-frame Summarization</strong>
>
> - 목적: 각 프레임의 Local Feature를 소수의 Summary Token으로 압축
>
> - 방법: Learnable Inducing Queries를 활용한 Cross-Attention
>
> - 입력: 프레임별 Local Feature Tokens
>
> - 출력: 프레임당 M개의 Summary Tokens
>
> <strong>Stage 2: Inter-frame Temporal Aggregation</strong>
>
> - 목적: 여러 프레임의 Summary Token을 통합하여 영상 전체의 특징 표현 학습
>
> - 방법: <strong>Standard Transformer Encoder </strong>+ <strong><code>CLS</code></strong> Token
>
> - 입력: 전체 프레임의 Summary Tokens
>
> - 출력: 하나의 Video-level Descriptor
>
> ---
>
> <strong>3. Stage 1 — Intra-frame Summarization</strong>
>
> 기존의 Mean Pooling이나 Random Sampling 대신, Set Transformer와 Perceiver에서 착안한 <strong>Inducing Query 기반 Cross-Attention</strong>을 사용한다.
>
> <strong>Inducing Query</strong>
>
> Inducing Query는 프레임 내부의 Local Feature 중 중요한 정보를 선택적으로 수집하도록 학습되는 Query Vector이다.
>
> $Q_{\mathrm{ind}}\in\mathbb{R}^{M\times D_{\mathrm{model}}}$
>
> - (M): 학습 가능한 Query 수 (예: 16)
>
> - (D&#95;&#123;&#92;mathrm&#123;model&#125;&#125;): Feature Dimension
>
> - 모든 프레임에서 동일한 Inducing Query 파라미터를 공유
>
> 각 프레임의 Local Feature를 Key와 Value로 사용하고, Inducing Query를 Query로 사용한다.
>
> $S_t=\operatorname{Attention}(Q_{\mathrm{ind}},Z_t,Z_t)$
>
> $\operatorname{Attention}(Q,K,V) =\operatorname{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V$
>
> | 요소        | 역할                             |
> | --------- | ------------------------------ |
> | Query (Q) | M개의 Learnable Inducing Queries |
> | Key (K)   | 프레임의 Local Feature Tokens      |
> | Value (V) | 프레임의 Local Feature Tokens      |
> | Output    | M개의 Summary Tokens             |
>
> <strong>Pooling과의 차이</strong>
>
> - Mean Pooling: 모든 특징을 동일한 비율로 평균화
>
> - Random Sampling: 일부 특징을 무작위 선택
>
> - Inducing Query: 학습된 Attention Weight에 따라 중요한 특징을 선택적으로 집계
>
> <strong>핵심:</strong> 단순한 Token 수 감소가 아니라 개체 식별에 유용한 정보를 최대한 보존하는 <em>Learnable Feature Aggregation</em>이다.
>
> 단, 정보 보존은 모델의 설계 목표이며, 압축 과정에서 정보 손실이 없다는 것이 수학적으로 보장되지는 않는다.
>
> ---
>
> <strong>4. Stage 2 — Inter-frame Temporal Aggregation</strong>
>
> <strong>Stage 1에서 생성한 프레임별 Summary Tokens</strong>를 시간순으로 연결하고, CLS Token을 추가하여 Transformer Encoder에 입력한다.
>
> $S_{\mathrm{in}}=[z_{\mathrm{cls}};S_1;S_2;\dots;S_T]$
>
> - $z_{\mathrm{cls}}$: 학습 가능한 CLS Token
>
> - $S_t$: 프레임 t의 Summary Tokens
>
> - 입력 Token 수: $T\times M+1$
>
> Transformer Encoder
>
> 각 Encoder Layer는 다음 구조를 갖는다.
>
> 1. Multi-Head Self-Attention (MHSA)
>
> 2. Residual Connection + Layer Normalization
>
> 3. Feed-Forward Network (FFN)
>
> 4. Residual Connection + Layer Normalization
>
> $A^{(l)}=\operatorname{MHSA}(S^{(l-1)})$
>
> $S'^{(l)}=\operatorname{LN}(S^{(l-1)}+A^{(l)})$
>
> $S^{(l)}=\operatorname{LN}(S'^{(l)}+\operatorname{FFN}(S'^{(l)}))$
>
> <span class="notion-color-blue"><strong>Self-Attention</strong></span>을 통해 서로 다른 프레임의 <span class="notion-color-blue"><strong>Summary Tokens 사이에서 특징을 통합</strong></span>한다.
>
> > <strong>CLS Token</strong>
>
> CLS Token은 전체 Spatio-Temporal Sequence의 정보를 통합하는 역할을 한다.
>
> 마지막 Encoder Layer의 CLS Token 출력을 최종 영상 특징 벡터로 사용한다.
>
> $\Phi_{\mathrm{video}}=(z_{\mathrm{cls}})^{(L)}$
>
> 최종적으로 하나의 영상이 $D_{\mathrm{model}}$차원의 Descriptor로 표현된다.
>
> ---
>
> <strong>5. Computational Efficiency</strong>
>
> | 구분                | Full Transformer | HSTTA          |
> | ----------------- | ---------------- | -------------- |
> | 입력 Local Tokens   | 20,000           | 20,000         |
> | 프레임별 압축           | 없음               | 200 → 16       |
> | Temporal Stage 입력 | 20,000           | 1,601 (CLS 포함) |
> | Attention Score 수 | 400,000,000      | 약 2,883,201    |
> | 목적                | 전체 Token 직접 처리   | 압축 후 특징 통합     |
>
> > <strong>Stage 1 — Cross-Attention</strong>
>
> $O\left(\sum_{t=1}^{T}MN_t\right)$
>
> > <strong>Stage 2 — Self-Attention</strong>
>
> $O((TM+1)^2)$
>
> 위 예시에서 두 Stage의 Attention Score 요소 수를 합하면 약 288만 개로, Full Attention 대비 약 139배 적다.
>
> 단, 이는 Attention Score 요소 수만 비교한 값이며 전체 연산량, 실행 시간, GPU 메모리 사용량의 감소 비율과 동일하지 않다.
>
> 또한 Stage 2는 여전히 $O((TM)^2)$ 복잡도를 가지므로, 영상 길이에 대해 완전한 선형 복잡도를 달성한 것은 아니다.
>
> ---

3.1.4. Database retrieval

3.1.5. Spatio-temporal reranking

## 4. Key Idea

> <span class="notion-color-blue"><strong>Hierarchical Spatio-Temporal Transformer Aggregator, HSTTA</strong></span>
>
> : a customized transformer architecture designed to process and integrate all local features from an entire animal trajectory.

1. 공간 우선 요약 (<span class="notion-color-blue"><strong>Intra-frame summarization with set attention</strong></span>)

- <strong>목적:</strong> 한 프레임 내에 존재하는 수백 개의 로컬 특징들을 소수의 의미 있는 정보로 압축하여 데이터의 차원을 줄입니다.

- <strong>방식: </strong>'유도 쿼리(Inducing Queries, $Q_{ind}$)'라는 학습 가능한 벡터 집합을 사용합니다. 이 쿼리들은 마치 특정 생물학적 특징(머리, 다리, 몸통 무늬 등)을 찾아내는 탐지기처럼 작동하여, 각 프레임의 특징 집합 $Z_t$으로부터 핵심적인 정보만 추출합니다. ($S_t = Attention(Q_{ind}, Z_t, Z_t)$)

- <strong>효과: </strong>이 과정을 통해 수만 개의 특징 데이터를 고정된 크기의 요약 토큰(Summary tokens)으로 변환하여, 이후 단계에서 트랜스포머가 처리해야 할 데이터 부담을 대폭 낮춥니다.

1. 시간적 집계 (<span class="notion-color-blue"><strong>Inter-frame temporal aggregation</strong></span>)

- <strong>목적: </strong>요약된 프레임 단위의 정보$(S_1, S_2, ..., S_T)$를 시간 순서대로 나열하여, 동물의 움직임이나 걸음걸이와 같은 '시간적 맥락'을 파악합니다

- <strong>방식: </strong>1단계에서 <span class="notion-color-blue"><strong>압축된 시퀀스를 일반적인 트랜스포머 인코더에 입력</strong></span>합니다. 이때 모델은 시간적 거리와 상관없이 프레임 간의 관계를 학습합니다.

- <strong>효과</strong>: 결과적으로 전체 비디오를 대표하는 하나의 고차원 특징 벡터$(\Phi_{video})$를 생성합니다. 이는 개체의 고유한 움직임 패턴까지 포함하고 있어, <span class="notion-color-blue"><strong>단순 이미지 기반 방법</strong></span>보다 훨씬 식별력이 높습니다.

> 📕 <span class="notion-color-green_background"><strong>Hierachical Transformer</strong></span>
> 긴 영상 데이터나 복잡한 특징 시퀀스를 처리할 때 발생하는 계산 복잡도 문제를 해결하기 위해, 정보를 계층적으로 (<strong>Hierarchically</strong>) 분할하여 처리하는 아키텍처
>
> ![Notion image](/notion-assets/reading-note-hst-former-hierarchical-spatio-temporal-aggregation-for-video-based-animal-re-identification/40d14b84a0f280b2af0ce0d3a29cb083.png)
>
> Source: Swin Transformer: Hierarchical Vision Transformer using Shifted Windows, [https://arxiv.org/abs/2103.14030](https://arxiv.org/abs/2103.14030)
>
> - <span class="notion-color-blue"><strong>Window-based Attention: </strong></span>이미지를 작은 Window로 나누어 각 Window 내부에서만 Attention을 계산합니다.
>
> - <span class="notion-color-blue"><strong>Shifted Window:</strong></span><span class="notion-color-blue"> </span>다음<span class="notion-color-blue"><strong> Block에서 Window의 위치</strong></span>를 이동시켜 서로 다른 Window에 속했던 Token 간 정보 교환을 가능하게 합니다.
>
> - <span class="notion-color-blue"><strong>Hierarchical Architecture:</strong></span><span class="notion-color-blue"> </span>Stage가 깊어질수록 공간 해상도를 낮추고 채널 수를 늘려 다중 스케일 특징을 추출합니다.
>
> > <span class="notion-color-blue"><strong>Window-based Self-Attention (W-MSA)</strong></span>
>
> ![Notion image](/notion-assets/reading-note-hst-former-hierarchical-spatio-temporal-aggregation-for-video-based-animal-re-identification/40d14b84a0f2807fb71bf7bb03217367.png)
>
> Source: Original Document
>
> ⇒ 일반 MSA는 Token 수 $hw$에 대해 Attention 연산량이 <span class="notion-color-blue"><strong>제곱으로 증가</strong></span>하지만, W-MSA는 Window 크기 $M$이 고정되어 있다면 전체 Token 수에 <span class="notion-color-blue"><strong>선형적으로 증가</strong></span>
>
> ⇒ Window 내부에서만 Attention을 수행하기 때문에 서로 다른 Window의 Token들이 직접 정보를 교환하기 어렵다는 문제
>
> > <span class="notion-color-blue"><strong>Shifted Window Self-Attention (SW-MSA)</strong></span>
>
> ![Notion image](/notion-assets/reading-note-hst-former-hierarchical-spatio-temporal-aggregation-for-video-based-animal-re-identification/40d14b84a0f280279affc49ecd74c7b7.png)
>
> ⇒ 이제 다음 Block에서 Window를 이동시키면 두 Window에 있던 일부 Token이 같은 Window에 포함되면서 상호작용할 수 있다.
>
> ![Notion image](/notion-assets/reading-note-hst-former-hierarchical-spatio-temporal-aggregation-for-video-based-animal-re-identification/40d14b84a0f2809e996edbaa3c0a9b13.png)
>
> | 구분           | ViT            | Swin Transformer |
> | ------------ | -------------- | ---------------- |
> | Attention 범위 | 전체 Token       | Window 내부        |
> | Window 이동    | 없음             | Shifted Window   |
> | 계층적 구조       | 기본형은 없음        | 4개의 Stage        |
> | 공간 해상도       | 기본형은 거의 일정     | Stage마다 감소       |
> | 특징 표현        | 단일 해상도 중심      | Multi-scale      |
> | 계산 효율성       | Token 수 증가에 불리 | 고해상도에 유리         |
>
> ⇒ 이제 다음 Block에서 Window를 이동시키면 두 Window에 있던 일부 Token이 같은 Window에 포함되면서 상호작용할 수 있다.
>
> - <strong>Hierarchical:</strong> Patch Merging으로 점차 공간 해상도를 낮추며 서로 다른 스케일의 특징을 추출하는 구조적 특성
>
> - <strong>Shifted Window: </strong>Window의 위치를 이동시켜 서로 다른 Window 사이의 정보 교환을 가능하게 하는 Attention 설계

> <strong>Main Idea:</strong>

- <strong>HST-former framework: </strong>We have proposed the first <span class="notion-color-blue"><strong>end-to-end video animal Re-ID pipeline,</strong></span> which integrates <span class="notion-color-blue"><strong>robust sparse local features</strong></span> and a<span class="notion-color-blue"><strong> time aggregator </strong></span>based on hierarchical transformers, enhancing the model’s ability to capture temporal variations in video data<strong>.</strong>

- <strong>Innovative HSTTA architecture: </strong><span class="notion-color-blue"><strong>Hierarchical Spatio-Temporal Transformer Aggregator (HSTTA) </strong></span>with a novel two-stage architecture (intra-frame spatial summarization, inter-frame temporal aggregation).

  - To address the computational bottleneck faced by standard Transformers when processing ultra-long video feature sequences.

  - <span class="notion-color-blue"><strong>Improves the efficiency of spatiotemporal feature aggregation (Set Attention Mechanism)</strong></span>

- <strong>Enhanced spatiotemporal geometric verification: </strong>

  - To extend traditional 2D geometric verification to 3D spatiotemporal space

  - To design a robust <span class="notion-color-blue"><strong>spatiotemporal reordering method</strong></span>

    ⇒ This method identifies spatiotemporal inliers by <span class="notion-color-blue"><strong>fitting a shared motion model to feature trajectories</strong></span>, effectively eliminating false positives caused by <span class="notion-color-blue"><strong>coincidental posture similarities</strong></span>.

- <strong>Comprehensive experimental validation:</strong> We conduct extensive experiments on four publicly available datasets to evaluate the performance of the HST-Former framework

## 5. Result

## 6. Limitation

1. <span class="notion-color-blue"><strong>Segmentation 및 Pattern Extraction 의존성</strong></span>

   ![Notion image](/notion-assets/reading-note-hst-former-hierarchical-spatio-temporal-aggregation-for-video-based-animal-re-identification/40d14b84a0f280b5bd0eda4d1b7ea3cf.png)

   Source: Original Document

   - HST-Former는 Mask R-CNN 기반 Instance Segmentation과 Tone Mapping의 품질에 크게 의존함.

   - Segmentation Accuracy가 70% 미만으로 떨어지면 Re-ID 성능이 크게 감소함.

   - Temporal Compensation을 통해 일부 Segmentation Error를 완화할 수 있지만, 심각한 오류까지 해결하지는 못함.

   - 저조도 환경에서 무늬 대비가 낮은 동물은 Pattern Extraction의 효과가 제한됨.

2. <span class="notion-color-blue"><strong>Non-rigid Deformation에 대한 강건성 부족</strong></span>

   - 동물의 움직임에 따른 신체 변형이 심할 경우 Spatio-Temporal Geometric Verification이 실패할 수 있음. (Fig. 6에서 이러한 실패 사례를 제시함.)

   - 따라서 자세와 신체 형태가 크게 변하는 상황에서 개체 식별의 안정성이 보장되지 않음.

3. <span class="notion-color-blue"><strong>제한적인 데이터셋 규모 및 일반화 검증</strong></span>

   - PolarBearVidID: 13 Individuals

   - Meerkat: 15 Individuals

   - 적은 개체 수로 인해 대규모 환경에서의 식별 성능을 충분히 검증하지 못함.

   - 다양한 촬영 환경을 포함하는 Large-scale Cross-scene Wildlife Dataset에 대한 일반화 성능은 추가 검증이 필요함.

### 2. Future Work

| 연구 방향                          | 현재 한계                           | 제안하는 접근                                      |
| ------------------------------ | ------------------------------- | -------------------------------------------- |
| Computational Efficiency       | HSTTA도 실시간·Edge 환경에서는 계산 비용이 높음 | Linear Attention, Attention Approximation    |
| Multi-modal Information Fusion | 시각 정보만 활용                       | Timestamp, GPS, Temperature 등 Metadata 결합    |
| Self-supervised Pre-training   | HSTTA 학습에 개체 ID Label 필요        | Frame Order Prediction, Contrastive Learning |

① Computational Efficiency

HSTTA는 기존 Full Self-Attention보다 계산량을 줄였지만, 여전히 긴 영상에서는 높은 연산 비용이 발생할 수 있음.

- Attention Approximation을 사용하는 효율적인 Transformer 구조 탐색

- Edge Device 및 Real-time Re-ID 환경으로 확장

- 시간축 Token 수에 대한 선형 복잡도 달성 검토

② Multi-modal Information Fusion

현재 HST-Former는 Visual Feature만 사용함.

그러나 Camera Trap 데이터에는 Timestamp, GPS, Temperature 등 추가 정보가 존재할 수 있음.

- Visual Feature와 Environmental Metadata를 Cross-Attention으로 결합

- 시공간적 맥락을 통해 개체 식별의 불확실성 감소 가능

- 단, 촬영 장소나 시간에 지나치게 의존하면 새로운 환경으로의 일반화 성능이 저하될 수 있음.

③ Self-supervised Pre-training

현재 Feature Extractor는 사전학습 모델을 활용하지만, HSTTA Aggregator는 여전히 지도학습 기반 Re-ID 데이터가 필요함.

저자들은 대규모 Unlabeled Wildlife Video를 활용한 Self-supervised Pre-training을 제안함.

- Frame Order Prediction: 프레임 순서 예측을 통해 시간적 관계 학습

- Contrastive Learning: 서로 관련된 영상 Clip의 표현을 가깝게 학습

- 목표: 소량의 개체 ID Label만으로도 효과적으로 Fine-tuning할 수 있는 범용 Spatio-Temporal Representation 학습

### Personally Consider as Limitation

1. Feature Extraction에서 사용된 모델들이 많고 사전학습된 모델이 많은데 이 중 학습이 필요한 모델은 어떻게 학습했는가?

| 구성 요소                        | 논문에 명시된 방식                              | 별도 학습 여부                    |
| ---------------------------- | --------------------------------------- | --------------------------- |
| Mantiuk Tone Mapping         | 기존 이미지 처리 알고리즘                          | 학습 불필요                      |
| Mask R-CNN                   | Pre-trained Instance Segmentation Model | 사전학습 사용 명시                  |
| U-Net Pattern Extraction     | Optional Pattern Extraction             | 가중치 출처·재학습 여부 불명확           |
| DISK                         | Deep Local Feature Extractor            | 학습된 추출기 사용, 논문에서 재학습 여부 불명확 |
| HSTTA                        | 제안한 Trainable Aggregator                | Triplet Loss로 지도학습          |
| Spatio-temporal Verification | 기하학적 검증 및 Re-ranking                    | 별도의 학습 과정 명시되지 않음           |

![Notion image](/notion-assets/reading-note-hst-former-hierarchical-spatio-temporal-aggregation-for-video-based-animal-re-identification/41414b84a0f28059b5eaecfc5f516f68.png)

이론적 효율성은 제시되었지만 실제 FLOPs라던지 정량적으로 비교 가능한 메트릭이 없어 효율성에 대해 알 수가 없다.

2. 재현성 제한의 문제

| 구성 요소       | 빠진 정보                                   | 재현에 미치는 영향              |
| ----------- | --------------------------------------- | ----------------------- |
| Mask R-CNN  | 정확한 가중치와 동물 종별 Fine-tuning 여부           | Segmentation 결과 달라짐     |
| U-Net       | Pattern Extraction용 학습 데이터 및 Checkpoint | 무늬 특징이 달라짐              |
| DISK        | 사용한 Checkpoint, 추가 Fine-tuning 여부       | Keypoint/Descriptor 달라짐 |
| Data Split  | Train/Validation/Test의 구체적인 개체·영상 분할    | 동일 평가 불가능               |
| HSTTA       | 정확한 Stage 2 Head 수, 입력 길이 및 세부 Mask 처리  | 구현별 차이 발생               |
| Re-ranking  | Motion Model, RANSAC의 정확한 파라미터          | 최종 순위 달라짐               |
| Random Seed | Seed 및 여러 번 반복 실험 여부                    | 수치의 안정성 검증 어려움          |

## 7. Connection to My Research

## 8. What I Can Apply

## 9. Next Step

# HST-former

<strong>핵심 내용:</strong> 프레임 내 Sparse Local Feature를 압축하고, 프레임 간 정보를 Transformer로 집계하여 Video-level Identity Descriptor를 생성하는 Animal Re-ID 프레임워크.

## 문제와 입출력

### 어떤 문제를 해결했는가?

기존 Image-based Animal Re-ID는 단일 이미지에 의존하므로 Pose Variation, Occlusion, Non-rigid Deformation으로 개체 식별에 필요한 특징이 부족해질 수 있다.

HST-Former는 여러 프레임의 Local Feature를 통합하여 영상 수준의 Identity Representation을 학습하고, 대량의 특징을 직접 Self-Attention으로 처리할 때 발생하는 (O(N^2)) 계산 비용을 줄이고자 한다.

- <strong>Input:</strong> 동일 개체의 Video Tracklet (연속 프레임 시퀀스)

- <strong>Task:</strong> Video-based Animal Re-Identification

- <strong>모델의 직접 Output:</strong> Video-level Identity Descriptor

- <strong>최종 시스템 Output:</strong> Gallery 내 개체 검색 및 Spatio-temporal Re-ranking

<strong>입력과 출력이 어떻게 이어지는가?</strong>

프레임마다 Local Feature를 추출한 뒤, Inducing Query로 프레임 내부 특징을 요약한다. 이후 Transformer Encoder가 프레임 간 특징을 통합하고, 최종 CLS Token을 영상 단위 Descriptor로 사용한다.

---

## 방법과 연구 메모

### 핵심 방법

<strong>Hierarchical Spatio-Temporal Transformer Aggregator (HSTTA)</strong>

- <strong>Stage 1 — Intra-frame Summarization:</strong> Learnable Inducing Query 기반 Cross-Attention으로 프레임별 Local Feature를 M개의 Summary Token으로 압축.

- <strong>Stage 2 — Inter-frame Aggregation:</strong> Summary Token들을 시간순으로 연결하여 Transformer Encoder로 통합.

- <strong>CLS Token:</strong> 영상 전체를 대표하는 Identity Descriptor 생성.

### 중간 처리 단계

1. <strong>Tone Mapping:</strong> 조명 변화에 따른 명암 및 대비 조정.

2. <strong>Mask R-CNN:</strong> Instance Segmentation으로 동물 영역과 배경 분리.

3. <strong>Optional Pattern Extraction:</strong> U-Net 기반으로 동물의 고유 무늬 추출.

4. <strong>DISK:</strong> 각 프레임에서 Keypoint와 Local Descriptor 추출.

5. <strong>Spatio-temporal Tokenization:</strong> Content, Spatial Position, Temporal Position Embedding 결합.

6. <strong>HSTTA:</strong> 프레임 내부 특징 압축 및 프레임 간 Aggregation.

7. <strong>Retrieval:</strong> Video Descriptor의 Cosine Similarity를 이용한 후보 검색.

8. <strong>Spatio-temporal Geometric Verification:</strong> 특징점 궤적의 기하학적 일관성을 이용해 상위 후보 Re-ranking.

### 동물 도메인에서의 문제

- <span class="notion-color-blue"><strong>Non-rigid Deformation:</strong></span><span class="notion-color-blue"> </span>동물의 신체 변형으로 Local Feature의 기하학적 관계가 달라짐.

- <span class="notion-color-blue"><strong>Pose / Viewpoint Variation:</strong></span><span class="notion-color-blue"> </span>자세와 관찰 각도에 따라 식별 가능한 신체 부위가 달라짐.

- <span class="notion-color-blue"><strong>Occlusion / Background Clutter:</strong></span><span class="notion-color-blue"> </span>동물의 일부가 가려지거나 배경 특징이 혼입됨.

- <span class="notion-color-blue"><strong>Species Diversity:</strong></span><span class="notion-color-blue"> </span>종마다 식별에 유용한 특징(무늬, 얼굴, 체형 등)이 다름.

이 문제들이 동물에서만 발생하는 것은 아니지만, 다양한 신체 구조와 비강체 움직임 때문에 기존 Person Re-ID 방법을 그대로 적용하기 어려울 수 있음.

### 남은 한계

<strong>① 재현성</strong>

- 공식 구현 코드 및 Pretrained Checkpoint를 확인하지 못함.

- Mask R-CNN, U-Net, DISK의 정확한 가중치 및 Fine-tuning 설정 불명확.

- Spatio-temporal Geometric Verification의 구체적인 Motion Model과 구현 파라미터 부족.

<strong>② 계산 효율성</strong>

- HSTTA의 Attention Complexity 감소는 이론적으로 설명됨.

- 전체 파이프라인의 FLOPs, Latency, Peak GPU Memory는 충분히 검증되지 않음.

- 전처리 및 Local Feature Extraction 비용을 포함한 효율성 비교가 필요함.

<strong>③ Temporal Modeling</strong>

- Temporal Transformer의 성능 기여는 Ablation으로 확인됨.

- 그러나 Multi-frame Appearance Aggregation과 실제 Temporal Order / Motion Information의 기여는 분리되지 않음.

<strong>④ Non-rigid Deformation</strong>

- Non-rigid Deformation, Occlusion, Erratic Movement를 포함한 Challenging Subset에서 성능을 평가함.

- 각 조건을 독립적으로 평가하지 않아 Non-rigid Deformation에 대한 순수한 강건성은 확인하기 어려움.

- 심한 변형에서는 Spatio-temporal Geometric Verification의 Motion Assumption이 깨질 수 있음.

<strong>⑤ 일반화</strong>

- PolarBearVidID는 13개체, Meerkat은 15개체로 규모가 작음.

- Large-scale Cross-scene / Cross-species Generalization 검증이 제한적임.

---

## 데이터와 평가

### Dataset

| Dataset                                                                 | 특징                     | 역할                              |
| ----------------------------------------------------------------------- | ---------------------- | ------------------------------- |
| [SealID](https://doi.org/10.23729/0f4a3296-3b10-40c8-9ad3-0cf00a5a4a53) | 57개체, 2,080 이미지        | 무늬 기반 Image Re-ID               |
| [PolarBearVidID](https://zenodo.org/records/7564529)                    | 13개체, 138,363 프레임      | Video Re-ID, Pose Variation     |
| [Meerkat](https://meerkat-dataset.github.io/re-id/)                     | 15개체, 논문 기준 10,044 프레임 | Video Re-ID, Social Interaction |

### Metric

- <strong>Top-1 Accuracy:</strong> 최상위 검색 후보가 정답인 비율.

- <strong>Top-3 / Top-5 Accuracy:</strong> 상위 K개 검색 결과에 정답이 포함되는 비율.

- <strong>Ablation:</strong> Inducing Query 및 Temporal Transformer 제거에 따른 성능 비교.

- <strong>Robustness:</strong> Segmentation 품질 저하와 Challenging Subset에서의 정확도 변화.

- <strong>Efficiency:</strong> Attention Complexity 및 Attention Matrix 규모 비교.

### Baseline

- <strong>ALFRE-ID:</strong> Deep Local Feature + Fisher Vector 기반 Image Re-ID.

- <strong>RoVF:</strong> Video-based Animal Re-ID의 주요 비교 모델.

- <strong>DINOv2 / BioCLIP / MegaDescriptor:</strong> 사전학습된 Visual Representation 기반 비교 모델.

- <strong>ResNet / TimeSformer / ViViT:</strong> CNN 및 Video Transformer 기반 비교 모델.

### 주요 결과

| Dataset               | 기존 주요 Baseline | HST-Former | Top-1 개선 |
| --------------------- | -------------- | ---------- | -------- |
| SealID (ALFRE-ID)     | 80.8%          | 82.22%     | +1.42%p  |
| Meerkat (RoVF)        | 44.2%          | 45.7%      | +1.5%p   |
| PolarBearVidID (RoVF) | 52.8%          | 53.9%      | +1.1%p   |

성능 개선은 보고되었지만 반복 실험에 따른 분산 및 통계적 유의성 검증이 부족하므로 개선의 안정성은 추가 확인이 필요함.

---

## 내 연구에서 읽는 이유

<strong>① Video-based Animal Re-ID의 설계 구조 참고</strong>

Image-level Feature를 Video-level Identity Representation으로 변환하는 과정과 Spatial / Temporal Aggregation의 역할을 이해하기 위함.

<strong>② Temporal Aggregation 비교 실험 설계</strong>

- Mean / Max Pooling

- Temporal CNN (1D Convolution)

- Transformer Attention

- Hierarchical Aggregation

동일한 Feature Extractor를 고정하고 Aggregator만 교체하여 정확도와 계산 비용을 비교하는 실험 구조 참고.

<strong>③ Failure Analysis 및 평가 프로토콜 참고</strong>

- Pose Variation / Non-rigid Deformation

- Occlusion / Segmentation Error

- Frame Quality Variation

- Temporal Order / Motion Information

각 조건을 독립적으로 구분하고, 조건별 Re-ID 성능 감소를 평가하는 방식 참고.

<strong>④ 연구 주장에 필요한 검증 수준 학습</strong>

- Ablation으로 모듈별 기여 분리

- Baseline의 학습 및 평가 조건 통제

- Accuracy뿐 아니라 Latency, FLOPs, Memory 측정

- 반복 실험과 통계적 불확실성 보고

- 사용한 데이터 분할과 Checkpoint 공개

### 최종 평가

HST-Former의 <strong>Hierarchical Feature Aggregation은 참고할 가치가 있는 아키텍처</strong>이지만, 논문의 재현성 및 일부 실험적 근거에는 한계가 존재함.

따라서 해당 모델을 직접적인 실험 Baseline으로 사용하기보다는 <strong>Video Re-ID 파이프라인 구성, Temporal Aggregation 비교, 실패 조건별 평가 설계</strong>를 참고한다.

<strong>핵심적으로 가져갈 연구 질문:</strong>

> Does temporal modeling provide identity-discriminative motion information beyond multi-frame appearance aggregation in animal video re-identification?
