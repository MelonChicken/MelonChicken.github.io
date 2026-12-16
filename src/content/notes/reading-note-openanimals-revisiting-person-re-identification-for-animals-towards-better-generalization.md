---
title: "[Reading Note] OpenAnimals: Revisiting Person Re-Identification for Animals Towards Better Generalization"
slug: "reading-note-openanimals-revisiting-person-re-identification-for-animals-towards-better-generalization"
generated: true
status: "completed"
domain: 
  - "Animal Behavior"
type: "paper-review"
researchFields: 
  - "ML"
featured: false
methods: 
  - "re-identification"
date: "2026-10-26"
paperUrl: "https://arxiv.org/abs/2410.00204"
notion: "https://app.notion.com/p/Reading-Note-OpenAnimals-Revisiting-Person-Re-Identification-for-Animals-Towards-Better-Generaliza-40514b84a0f280339a1cdfae1ec5f8a2"
---

<!-- This file is generated from Notion. Do not edit directly. -->

## Paper Information

> <strong>Title: </strong>OpenAnimals: Revisiting Person Re-Identification for Animals Towards Better Generalization
>
> <strong>Authors: </strong>Saihui Hou, Panjian Huang, Zengbin Wang, Yuan Liu, Zeyu Li, Man Zhang, Yongzhen Huang
>
> <strong>Affiliation:</strong>
>
> - School of Artificial Intelligence, Beijing Normal University
>
> - School of Artificial Intelligence, Beijing University of Posts and Telecommunications
>
> - WATRIX.AI
>
> arXiv ID: [2410.00204](https://arxiv.org/abs/2410.00204?utm_source=chatgpt.com)
>
> <strong>Topic: </strong>Animal Re-Identification, Person Re-Identification, Domain Generalization, Representation Learning, Metric Learning, Wildlife Monitoring
>
> <strong>Venue: </strong>ICCV 2025 (IEEE/CVF International Conference on Computer Vision)
>
> <strong>Pages: </strong>14369–14379 (11 pages)
>
> <strong>Published:</strong> October 2025 (arXiv 최초 공개: September 30, 2024)

## 1. One-line Summary

> Can the <span class="notion-color-blue"><strong>substantial research efforts and methodologies </strong></span>developed for person re-identification be effectively generalized to the <span class="notion-color-blue"><strong>domain of animal reidentification</strong></span>?

## 2. Problem

### 2.1. Introduction in Human Re-identification and Animal Re-identificaation

인간 re-identification task와 유사하게 computer vision을 기반으로 한 동물 re-identification은 특정 종에서 개별 동물을 인식하는 것에 초점을 둔다. 그런데 이때 동물 분야에서의 재식별 문제는 개체수 모니터링, 행동학 연구, 멸종위기종 보호 등 야생동물 연구와 보전에서 아래와 같은 이유로 중요하게 여겨진다

> 1. Non-invasive nature (비침습적 특성)

CV를 통해 동물의 신체에 직접적인 개입을 하지 않고 개체를 식별할 수 있다

- 침습적 방법: 동물에게 마이크로칩을 삽입하거나 신체 조직을 채취하는 방법

- 비침습적 방법: 카메라로 촬영한 동물의 외형, 무늬, 색상 등의 시각적 특징을 이용해 개체를 식별하는 방법

> 2. Potential for automated recognition (자동 인식 가능성)

사람이 직접 동물의 사진을 비교하고 개체를 식별하는 대신, AI 모델이 시각적 특징을 학습하여 자동으로 개체를 구별할 수 있다

1. 카메라 트랩(Camera Trap)으로 야생동물 사진을 수집합니다.

2. Re-ID 모델이 각 개체의 특징을 추출합니다.

3. 기존에 관찰된 개체와 새로운 사진을 비교합니다.

4. 동일 개체인지 판단합니다.

사람 재식별은 동물 재식별과 약간은 개념적으로 유사점이 있긴 하지만 두드러지는 차이점이 존재한다.

1. Species Diversity : 사람과 다르게 animal re-identification의 경우 하이에나, 표범, 바다거북, 고래상어 등 광범위한 종이 존재하기 떄문에 visual appearance와 behaviour 면에서 구별되는 문제점이 발생한다

2. Environmental Variablility : 사는 환경이 시공간측면에서 급격하게 달라진다. 하지만 사람을 대상으로 할 경우 대부분 도심 환경이 지배적이기 때문에 상대적으로 통제되고 일관된다.

3. Pose Variability : 공통 포즈가 동물 별로 천차만별이다. e.g. 하이에나와 표범의 사족보행 방식은 동일한가?

   - Quadrupedal: 네 다리를 사용하는, 사족의 (quad = 4, pedal = 발)

   - Locomotion: 신체가 한 위치에서 다른 위치로 이동하는 운동

4. Data Availability : 데이터 수집과 주석처리 과정이 야생환경에서는 어렵기 때문에 가능한 데이터가 제한되어있다 ⇒ robust &amp; generalization이 어렵다.

---

### 2.2. Related Works

2.2.1. Person Re-Identification

Person re-identification has been extensively studied as a <span class="notion-color-blue"><strong>specific retrieval problem across multiple camera views</strong></span>.

관심사가 관심 대상인 사람을 같은 카메라로 다른 시간대에 촬영했을때나 다른 카메라로 촬영했을때 정확하게 식별하는 것이 포인트였다. 이 분야는 크게 아래로 나누어진다고 한다.

1. Global Feature-Based Methods

   > 사람 이미지 전체를 대표하는 단일 global feature vector를 추출하는 것이 목표
   >
   > 원래는 image classification task에서 비롯되었지만 대규모 사람 데이터에 학습하며 preson retrieval에 적용되기도 했다.

2. Local Feature-Based Methods

   > Global feature를 작성하면서 이제는 세밀하고 단편적인 feature를 학습 해 더 자세하고 강건한 representation을 추출하는 것이 목표가 되었다
   >
   > human parsing, pose estimation, 간단한 horizontal partitioning 전략을 활용

3. Auxiliary Feature-Based Methods

   > camera view point, clothing attributes, haristyle feature와 같은 의미론적인 정보를 추가적으로 붙이면서 이렇게 이전에 수집한 global feature와 local feature를 더 개선했다.
   >
   > 이 연구 분야에서는 생성형 모델을 학습 데이터를 증강하는데 활용되는 전략을 제시했는데 그를 통해 model robustness와 generalization 을 향상 시켰다.

4. Video-Based Methods

   > image 기반 분석을 넘어 영상 기반의 방법론으로 넘어감. spatiotemporal 정보가 영상에서는 풍부하기에 이걸 re-identifiaction 성능을 향상하였다.
   >
   > temporal dynamics 포착, 노이즈가 있거나 특이적인 프레임을 다루는 법, 다양한 영상 길이를 다루는 법 등의 주요 과제를 제시했다

2.2.2. Animal Re-Identification

생물학적으로 생태학적으로 중요한 연국이긴 하지만 animal re-identifiacation연구의 경우 사람 대상에 비해 뒷전으로 미뤄졌었다.

1. <span class="notion-color-blue"><strong>Hand-Crafted Feature-Based Methods </strong></span>: <strong>SIFT(Scale-Invariant Feature Transform)</strong>와 <strong>SURF(Speeded-Up Robust Features)</strong>와 같은 전통적인 visual descriptor가 활용되었음 (WildID, Hotspotter) ⇒ 어느정도 유의미한 결과가 있긴 했지만 다변화 규모 증가 면에서는 어려움이 존재

   | 구분         | SIFT                         | SURF                   |
   | ---------- | ---------------------------- | ---------------------- |
   | 제안         | David Lowe, 1999/2004        | Bay et al., 2006       |
   | 핵심 목적      | 크기·회전 변화에 강건한 특징 추출          | SIFT와 유사한 목적을 더 빠르게 달성 |
   | 특징점 검출     | Difference of Gaussian (DoG) | Hessian Matrix 기반 검출   |
   | 특징 표현      | Gradient Histogram           | Haar Wavelet Response  |
   | Descriptor | 일반적으로 128차원                  | 기본적으로 64차원             |
   | 주요 특징      | 강건하고 구별력 있는 지역 특징            | 계산 효율을 높인 지역 특징        |

2. <span class="notion-color-blue"><strong>Deep Learning-Based Methods</strong></span> : feature extraction과 representation learning이에 대한 DL 모델들로 접근이 존재했음. 많은 연구들이 face recognition이나 person re-identification 분야에서 이미 존재하는 architecture를 최소한의 수정으로 동물 분야에 적용한게 많았음

   - standard backbone networks trained with <span class="notion-color-blue"><strong>triplet loss or ArcFace loss</strong></span>

   - Some works also employ pre-trained foundational models, like <span class="notion-color-blue"><strong>CLIP and DINOv2</strong></span>

⇒ 이 당시 기준으로는 그렇게 task-specific design이랄게 없었음

### 2.3. Approach

> 이런 맥락에서 저자들은 세가지 핵심 과제로 구체화함

1. <span class="notion-color-blue"><strong>Lack of a Flexible Codebase</strong></span>

   > 동물 개체 재식별에 특화된 알고리즘들을 통합하고, <span class="notion-color-blue"><strong>엄밀한 Ablation Study를 수행</strong></span>할 수 있도록 지원하는 동물 Re-ID 전용 코드베이스를 개발할 필요성

2. <span class="notion-color-blue"><strong>Unclear Generalization from Person Re-ID</strong></span>

   > person re-identification에서 발전한 기술과 방법론이 동물 분야에서도 유미한가를 모름

3. <span class="notion-color-blue"><strong>Necessity of a Strong Base Model</strong></span>

   > animal re-identification accross various species에서 robust baseline이 없다.

⇒ <span class="notion-color-blue"><strong>OpenAnimals, </strong></span>a flexible and extensible codebase designed specifically for animal re-identification.

⇒ <span class="notion-color-blue"><strong>ARBase, </strong></span>a strong base model that has been developed to meet the unique challenges of animal re-identification and to serve as a reliable foundation for future research.

이 두가지를 저자들을 제안함

## 3. Method

### 3.1. Dataset and Benchmarks

![Notion image](/notion-assets/reading-note-openanimals-revisiting-person-re-identification-for-animals-towards-better-generalization/40514b84a0f28016a988f1e2760e49e5.png)

Source: Original Document

> 벤치마크별 특징

| 데이터셋                                                                                                                                                                                              | 대상      | 주요 식별 단서     | 도전 과제                  |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ------------ | ---------------------- |
| [HyenaID](https://lila.science/datasets/hyena-id-2022/?utm_source=chatgpt.com)                                                                                                                    | 점박이하이에나 | 몸통의 점무늬      | 자세·촬영 방향 변화            |
| [LeopardID](https://lila.science/datasets/leopard-id-2022/?utm_source=chatgpt.com)                                                                                                                | 아프리카표범  | 몸의 반점·장미무늬   | 복잡한 배경, 개체 간 유사한 무늬    |
| [SeaTurtleID](https://openaccess.thecvf.com/content/WACV2024/html/Adam_SeaTurtleID2022_A_Long-Span_Dataset_for_Reliable_Sea_Turtle_Re-Identification_WACV_2024_paper.html?utm_source=chatgpt.com) | 바다거북    | 머리 비늘의 형태·배열 | 수중 촬영, 시간 경과에 따른 외형 변화 |
| WhaleSharkID                                                                                                                                                                                      | 고래상어    | 피부의 점무늬      | 수중 시점·조명 변화            |

왜 이런 구성으로 데이터셋을 준비했을까

1. 하이에나와 표범의 경우 terrestrial, 육지동물이고 나머지 두 종은 aquatic, 수생동물이다. ⇒ 서로 다른 환경에서의 방법론의 성능 평가 가능

2. lighting condition, occlusion, background clutter (어지럽게 흩어져있는 배경)와 같은 더 어려운 공변량 (covariates) 들이 존재하는 야생환경에서 수집되었다.

   - <strong>공변량: 독립변수 외에 종속변수에 영향을 미칠 수 있어 통제해야 하는 잠재적 변수(잡음인자)</strong>

3. 각 벤치마크가 상대적으로 많은 수의 샘플이 있는데 강건한 평가를 제공해준다.

> 데이터규모

| Dataset      | Train ID / 이미지 | Probe ID / 이미지 | Gallery ID / 이미지 |
| ------------ | -------------- | -------------- | ---------------- |
| HyenaID      | 145 / 1,535    | 110 / 220      | 111 / 1,374      |
| LeopardID    | 260 / 3,058    | 122 / 244      | 170 / 3,504      |
| SeaTurtleID  | 224 / 3,790    | 172 / 344      | 176 / 3,448      |
| WhaleSharkID | 320 / 3,847    | 197 / 394      | 223 / 3,452      |

- Train Set: Re-ID 모델의 특징 표현을 학습하는 데이터

- Probe Set (Query): 어떤 개체인지 찾아야 하는 질의 이미지

- Gallery Set: 질의 이미지와 비교하는 후보 이미지 집합

### 3.2. Experimental Settings

1. disjoint-set partition : 훈련 셋과 평가 셋이 서로 겹치지 않는다

2. ResNet50이 모든 모델에 대해 기본 백본으로 적용한다.

3. 평가할 때는 각 개체에 대해 두개의 샘플을 뽑아 query set으로 활용하고 나머지 샘플들은 Gallery Set으로 활용한다.

   | 용어          | 의미                  | 역할           |
   | ----------- | ------------------- | ------------ |
   | Query Set   | 식별하고자 하는 개체의 이미지 집합 | 검색에 사용하는 입력  |
   | Gallery Set | 비교 대상 이미지들의 집합      | 검색 대상 데이터베이스 |

4. 평가 메트릭은 Rank-1 accuracy (R1)와 mean Average Precision (mAP)를 활용한다.

   - <span class="notion-color-blue"><strong>Rank-1 Accuracy: </strong></span>각 Query에 대해 <span class="notion-color-blue"><strong>유사도가 가장 높은 Gallery 이미지</strong></span>가 동일한 Identity를 가진 이미지인지 확인하는 지표<br />$R1=\frac{\text{Rank 1이 정답인 Query 수}}{\text{전체 Query 수}}$

     - 한계: Rank 1만 확인하므로, <span class="notion-color-blue"><strong>정답 이미지가 1위에 한 장만 있고 나머지 정답들이 모두 하위에 있어도 성공으로 계산</strong></span>

   - <span class="notion-color-blue"><strong>Average Precision (AP) </strong></span>: AP는<span class="notion-color-blue"><strong> 하나의 Query에 대해 Gallery에서 정답 이미지들이 얼마나 높은 순위</strong></span>에 검색되는지 평가하는 지표

     $AP(q)=\frac{1}{N_q}\sum_{k=1}^{G}P_q(k)\cdot rel_q(k)$

     - $N_q$: Query $q$에 대응하는 유효한 정답 Gallery 이미지 수

     - $G$: 평가 대상 Gallery 이미지 수

     - $P_q(k)$: 상위 $k$개 검색 결과의 Precision

     - $rel_q(k)$: $k$번째 검색 결과가 정답이면 1, 아니면 0

   - <span class="notion-color-blue"><strong>mean Average Precision (mAP) </strong></span>: mAP는 모든 Query에서 계산한 AP의 평균

     $mAP=\frac{1}{Q}\sum_{q=1}^{Q}AP(q)$

     | 비교 기준      | Rank-1 Accuracy | mAP                        |
     | ---------- | --------------- | -------------------------- |
     | 평가 대상      | 검색 결과 1위        | 검색 순위 전체                   |
     | 정답 여러 장 고려 | 아니요             | 예                          |
     | 계산 방식      | 1위 정답 여부의 평균    | Query별 AP 평균               |
     | 장점         | 직관적이고 해석이 쉬움    | 검색 순위 품질을 상세하게 평가          |
     | 한계         | 나머지 검색 결과를 무시   | 정답 이미지 수와 Gallery 구성에 영향받음 |

5. FastReID에서 구현된 방식에 따라 configuration setting을 정했다.

### 3.3. Revisiting Person Re-ID for Animals

> 사람의 Re-ID에서 효과적이었던 학습 전략들이 동물 Re-ID에서도 동일하게 유효한가?

3.3.1. Revisiting BoT

![Notion image](/notion-assets/reading-note-openanimals-revisiting-person-re-identification-for-animals-towards-better-generalization/40614b84a0f2804cb22fdf261ad65051.png)

> 주요 전략들

1. <span class="notion-color-blue"><strong>Random Erasing</strong></span> : 입력 이미지에서 랜덤으로 직사각형 모양의 지역을 지우는데 occlusion issue를 해결하고 모델의 일반화 능력을 향상시킨다고 한다.

2. <span class="notion-color-blue"><strong>Label Smoothing</strong></span> :  one-hot label을 soft version으로 변환해 예측에 대해 과도한 확신을 방지해 overfitting의 가능성을 낮춘다.

3. <span class="notion-color-blue"><strong>Last Stride</strong></span> : backbone의 마지막 stride를 2에서 1로 수정함으로서 feature map의 spatial resolution을 증가하고 더 세밀한 feature extraction이 가능하게 한다.

4. <span class="notion-color-blue"><strong>BNNeck </strong></span>: Batch Normalization layer를 활용해 하나의 Feature에 Batch Normalization을 적용하여 <span class="notion-color-blue"><strong>서로 다른 두 Feature Space</strong></span>를 만든다 (Supervised Contrastive Learning)

![Notion image](/notion-assets/reading-note-openanimals-revisiting-person-re-identification-for-animals-towards-better-generalization/40614b84a0f28084aa9dcf584beb9580.png)

Source: Original Document

> 결론

1. Random Erasing의 경우 오히려 성능을 하락시켰는데 이 이유로 저자들은 동물 재식별에 필요한 무늬와 같은 정보가 유실된 것이 아닌가 추측함

2. Label Smooth , LAst Stride, BNNeck 은 적어도 제시된 데이터셋에 대하여는 성능을 향상시키는 것으로 보인다.

---

3.3.2. Revisiting AGW

> 주요 전략들

1. <span class="notion-color-blue"><strong>Non-Local Attention </strong></span>: self-attention을 활용해 모든 위치에서의 feature을 weighted sum을 계산함으로써 backbone을 강화했다.

2. <span class="notion-color-blue"><strong>Generanalized-mean Pooling </strong></span>: learnable pooling layer을 도입했는데 이건 이전에 쓰이던 max-pooling이나 average poolin을 대체했다 → 더 유연한 feature aggregation이 가능해진다.

   $f_k=\left(\frac{1}{|\Omega|}\sum_{i\in\Omega}x_{k,i}^{p}\right)^{1/p}
   $

   여기서 $p$는 학습 가능한 파라미터이며, 입력은 일반적으로 비음수 활성값으로 처리합니다.

   - $p=1$: Average Pooling과 동일

   - $p\to\infty$: Max Pooling에 가까워짐

   - $p$가 학습되면: 평균과 최대값 사이의 특징 집계 성질을 조절할 수 있음

3. <span class="notion-color-blue"><strong>Weighted Triplet Loss</strong></span> : positive와 negative 쌍에 대하여 상대적 거리를 최적화하는 이득이 있는데 이 과정에서 추가적인 파라미터를 요구하지 않는다.

   $L_{triplet}=\max(0,d_{ap}-d_{an}+m)$

   여러 Positive와 Negative에 가중치를 부여한다.

   - Anchor와 멀리 떨어진 Hard Positive에 더 큰 가중치

   - Anchor와 가까운 Hard Negative에 더 큰 가중치

   - 각 샘플의 거리 정보를 이용해 상대적으로 중요한 학습 사례에 집중

   e.g. $L_{WRT}=\log\left(1+\exp(d_p^w-d_n^w)\right)$

> 결론

![Notion image](/notion-assets/reading-note-openanimals-revisiting-person-re-identification-for-animals-towards-better-generalization/40614b84a0f280f3b46ef0fb7cec2f94.png)

Source: Original Document

> Rank-1 Accuracy 변화 (%p)

| 구성 요소               | Hyena | Leopard | SeaTurtle | WhaleShark |
| ------------------- | ----- | ------- | --------- | ---------- |
| Non-local Attention | +0.45 | +2.46   | +1.45     | −1.52      |
| GeM Pooling         | +0.91 | −2.05   | +0.29     | +1.01      |
| Weighted Triplet    | +0.91 | −0.41   | +1.74     | −1.27      |

> mAP 변화 (%p)

| 구성 요소               | Hyena | Leopard | SeaTurtle | WhaleShark |
| ------------------- | ----- | ------- | --------- | ---------- |
| Non-local Attention | −0.32 | +1.28   | +2.20     | +0.77      |
| GeM Pooling         | −0.42 | +1.12   | +1.91     | +1.36      |
| Weighted Triplet    | −1.08 | +2.02   | +2.48     | −0.09      |

> ❓ <span class="notion-color-green_background">근데 이 정보만으로 이 components (Non-local Attention, GeM Pooling, Weighted Triplet)이 different species 간의 일반화가 어려우며 </span><span class="notion-color-blue"><strong>none showing consistent effectiveness </strong></span><span class="notion-color-green_background">on at least three of the benchmarks라고 확언할 수 있는가?</span>
> > 구성 요소 제거에 따른 성능 차이는 <span class="notion-color-blue"><strong>대부분 1~2%p 수준</strong></span>이며, mAP 기준 일부 요소는 3개 데이터셋에서 개선을 보인다. 반복 실험에 따른 변동성도 보고되지 않았는데, 이러한 결과만으로 기존 Person Re-ID 기법의 Animal Re-ID 일반화가 제한적이라고 결론 내릴 수 있는가?
>
> ⇒ 조금 이 부분에서 느슨한 것 같지만 전체 연구 맥락에서는 그렇게 거슬리지는 않아 억셉된게 아닐까
>
> <p class="notion-empty" aria-hidden="true"></p>

---

3.3.3. Revisiting SBS

> unpublished method available in the FastReID repository. BoT에 추가적으로 디자인을 함

SBS가 무슨 특별한 구조나 전략이 아니라 BoT에 추가적으로 디자인을 하였기에 Stronger Baseline이라고 하는 것.

[https://github.com/JDAI-CV/fast-reid/blob/master/configs/Base-SBS.yml](https://github.com/JDAI-CV/fast-reid/blob/master/configs/Base-SBS.yml)

> 주요 전략

1. Freeze Training : backbone parmeter를 초반 몇 iteration 동안에는 잠궈놔 초반 학습 과정을 안정화한다.

   ![Notion image](/notion-assets/reading-note-openanimals-revisiting-person-re-identification-for-animals-towards-better-generalization/40614b84a0f280a38e70ef8411f5089d.png)

   > Freeze Training은 Linear Probing과 유사한 F<span class="notion-color-blue"><strong>rozen-Backbone 학습을 초기 단계에 수행</strong></span>한 뒤, Backbone을 Unfreeze하여 전체 모델을 Fine-tuning하는 학습 전략이다.

2. AutoAug : Data Augmentation strategy로 미리 정의된 Augmentation 탐색 공간에서 효과적인 데이터 증강 정책을 자동으로 탐색한다.

   Rotation, Color Adjustment, Translation 등 <span class="notion-color-blue"><strong>여러 변환의 종류·강도·적용 확률을 조합</strong></span>하여 정책 탐색

   ⇒ 탐색에 추가 계산 비용이 필요하며, 탐색된 정책이 다른 데이터셋에서도 최적이라는 보장은 없음

3. Cosine Annealing : 학습 과정에서 Learning Rate를 Cosine 함수 형태로 점진적으로 감소시키는 Learning Rate Scheduling 기법

4. Soft Margin Triplet Loss : Softplus 함수를 사용하여 부드러운 최적화가 가능하도록 만든 변형

   - 기존 Triplet Loss: $L_{\text{triplet}}=\max(0,d_{ap}-d_{an}+m)$

   - Soft Margin Triplet Loss: $L_{\text{soft}}=\log(1+\exp(d_{ap}-d_{an}))
     $

> 결론

![Notion image](/notion-assets/reading-note-openanimals-revisiting-person-re-identification-for-animals-towards-better-generalization/40614b84a0f28004bc64d72a200c3461.png)

Source: Original Document

1. person re-identification과는 달리 Freeze Training, AutoAug, Soft Margin Triplet Loss를 제거하면 대체로 성능이 올랐다.

2. Cosine Anealing의 경우 animal re-identification에서도 활용 가능할 만큼 일반적인 전략ㅇ이었다

⇒ SBS의 모든 학습 전략이 Animal Re-ID에서 일관된 성능 개선을 보이지는 않았다

---

3.3.4. Revisiting MGN

<span class="notion-color-blue"><strong>MGN(Multiple Granularity Network)</strong></span> : 하나의 이미지에서 전체적인 특징(Global Feature)과 신체 부위별 특징(Local/Part-based Feature)을 동시에 학습하는 것

가볍게 생각하면 pooling할때의 세부 전략

![Notion image](/notion-assets/reading-note-openanimals-revisiting-person-re-identification-for-animals-towards-better-generalization/40614b84a0f280e9ac55c05b87c22b8c.png)

> 결론

multi-granularity feature extraction 은 동물 분야에서도 여전히 유용한 전략이었다.

> Revisiting의 결론 : 기존의 person re-identification 분야에서 도입된 전략들은 대부분 limited generalization 을 가지고 있다. 물론 일부는 종간에서도 좋은 성능 개선을 보여준다.

## 4. Key Idea

| 구분  | OpenAnimals                             | ARBase                               |
| --- | --------------------------------------- | ------------------------------------ |
| 정체  | 연구용 소프트웨어 프레임워크                         | 동물 Re-ID용 베이스라인 모델                   |
| 목적  | 다양한 실험을 쉽게 수행                           | 동물 개체를 정확하게 식별                       |
| 구성  | Data, Model, Loss, Training, Evaluation | Backbone, Multi-branch, Head, Loss 등 |
| 산출물 | 실험 코드, 설정, 평가 결과                        | 학습된 특징 추출 모델                         |
| 기여  | 재현성·확장성·비교 실험 지원                        | 식별 성능 개선                             |

### 4.1. Codebase - OpenAnimals

> 저자들이 추구했던 requirement
>
> 1. Compatibility with Person Re-Identification
>
> 2. Support for Multiple Species

![Notion image](/notion-assets/reading-note-openanimals-revisiting-person-re-identification-for-animals-towards-better-generalization/40614b84a0f280c9b106d096c245e6c9.png)

Source: Original Document

[https://github.com/jdai-cv/fast-Reid](https://github.com/jdai-cv/fast-Reid)의 <span class="notion-color-blue"><strong>핵심적인 층들을 참고해서 구현</strong></span>했으며 여러 동물 종의 Re-ID 데이터셋을 지원하기 위해,<span class="notion-color-blue"><strong> 기존 WildlifeDatasets의 데이터 관리 및 구성 방식</strong></span>을 가져와 활용했다

- 이미지 경로 · 개체 ID · 분할 정보 등을 Pandas DataFrame의 공통 형식으로 관리

### 4.2. Base Model - ARBase

> 기존 Person Re-ID 기법들의 Ablation Study 결과를 바탕으로 동물의 신체적·시각적 특성을 고려하여 설계한 Animal Re-ID 전용 Baseline 모델

핵심 설계 원칙

- <span class="notion-color-blue"><strong>Simplicity</strong></span>: 복잡한 구조나 추가적인 알고리즘을 최소화

- <span class="notion-color-blue"><strong>Animal-oriented Design</strong></span>: 사람과 동물의 자세·외형 차이를 고려한 입력 및 특징 추출 설계

- <span class="notion-color-blue"><strong>Generalization</strong></span>: 다양한 동물 종의 Re-ID 데이터셋에서 안정적인 성능 확보

![Notion image](/notion-assets/reading-note-openanimals-revisiting-person-re-identification-for-animals-towards-better-generalization/40614b84a0f2805a9f57de2f3b64907e.png)

Source: Original Document

4.2.1. Data Module

> sampling dataset + performing data augmentation

1. 사람 Re-ID의 경우 대부분 세로가 더 긴 사진 해상도 및 크기를 가지고 있지만 (아무래도 사람은 세로로 기니까) 이런 지식이 동물에 적용되기란 어렵기 때문에 가로로 길거나 정사각형인 사진을 추천한다고 한다.

![Notion image](/notion-assets/reading-note-openanimals-revisiting-person-re-identification-for-animals-towards-better-generalization/40614b84a0f280e3b265dd42e26e98b8.png)

Source: Original Document

1. Random Erasing과 AutoAug의 경우 적용하지 않았고 오직 임의로 상하 뒤집기만 했다고 한다.

4.2.2. Backbone

> The Backbone module extracts identity-related features from the input data

| 기법              | 출처      | 역할                           |
| --------------- | ------- | ---------------------------- |
| Last Stride = 1 | BoT     | Feature Map 해상도 유지           |
| IBN             | IBN-Net | 외형 변화에 대한 강건성 개선             |
| Multi-branch    | MGN     | Global + Local Feature 동시 학습 |

1. <span class="notion-color-blue"><strong>Last Stride = 1 (BoT)</strong></span>

   - ResNet 마지막 Stage의 Stride를 2에서 1로 변경하여 Downsampling을 줄임.

   - Feature Map의 공간 해상도를 높게 유지해 개체 식별에 필요한 세밀한 특징(Fine-grained Feature)을 보존.

2. <span class="notion-color-blue"><strong>Instance-Batch Normalization (IBN)</strong></span>

   - Instance Normalization(IN)과 Batch Normalization(BN)을 결합.

   - IN: 조명, 배경 등 외형 변화에 강건한 특징 학습.

   - BN: 개체 식별에 필요한 내용 및 판별적 특징 정보 보존.

   > ❓ <span class="notion-color-green_background">IBN은 정확히 뭘 하고 싶은거지?</span>
   > > Batch Normalization (BN)
   >
   > BN은 동일한 채널에 대해 Batch에 포함된 여러 이미지와 공간 위치의 통계를 함께 계산합니다.
   >
   > $\mu_c^{BN}=\frac{1}{BHW}\sum_{b,h,w}X_{b,c,h,w}$ ⇒ Batch 전체의 평균과 분산으로 정규화
   >
   > > Instance Normalization (IN)
   >
   > 반면 IN은 각 이미지의 각 채널을 독립적으로 정규화합니다.
   >
   > $\mu_{b,c}^{IN}=\frac{1}{HW}\sum_{h,w}X_{b,c,h,w}$
   >
   > 따라서 다른 이미지의 통계를 사용하지 않고, 이미지마다 평균과 분산을 계산합니다.
   >
   > ---
   >
   > 그럼 이 두개를 어떻게 통합하겠다는건가?
   >
   > IBN-a는 Feature Map의 Channel을 두 그룹으로 나누고, 한쪽에는 IN을, 다른 쪽에는 BN을 적용
   >
   > ![Notion image](/notion-assets/reading-note-openanimals-revisiting-person-re-identification-for-animals-towards-better-generalization/40614b84a0f280e3b1fce43365ae03a8.png)

   > ❓ <span class="notion-color-green_background"><strong>애초에 Normalization이란 무엇인가?</strong></span>
   > Standardization → Scaling을 한다라고 기억하자
   >
   > $\boxed{\hat{x}=\frac{x-\mu}{\sqrt{\sigma^2+\epsilon}}}$
   >
   > - $\mu$: 평균
   >
   > - $\sigma^2$: 분산
   >
   > - $\epsilon$: 0으로 나누는 문제를 방지하는 작은 상수
   >
   > 이후 $y=\gamma\hat{x}+\beta$로 다시 scaling하면서 학습 가능한 Scale $\gamma$와 Shift $\beta$를 이용해 모델이 적절한 크기와 중심을 다시 학습할 수 있도록 한다.
   >
   > ![Notion image](/notion-assets/reading-note-openanimals-revisiting-person-re-identification-for-animals-towards-better-generalization/40614b84a0f280aca2c6d8b58ad47dc3.png)
   >
   > - BN은 전체 데이터셋이 아니라 <span class="notion-color-blue"><strong>현재 Mini-batch의 평균과 분산을 계산</strong></span>
   >
   > - Convolution에 비해 산술 연산량은 일반적으로 작지만, <span class="notion-color-blue"><strong>메모리 접근으로 인한 실행 비용</strong></span>은 존재
   >
   > - Training에서는 매 Iteration 통계를 계산하지만, Inference에서는 저장된 통계를 사용
   >
   > - 실제로 더 중요한 제약은 <span class="notion-color-blue"><strong>작은 Batch Size에서의 통계 안정성</strong></span>과 <span class="notion-color-blue"><strong>Batch 의존성</strong></span>
   >
   > > 그렇다면 왜 사용해야할까?
   >
   > Normalization을 사용하는 가장 중요한 이유는 <span class="notion-color-blue"><strong>신경망 내부의 Feature 값이 지나치게 크거나, 작거나, 불균형한 분포를 가질 때 학습이 어려워질 수 있기 때문</strong></span>입니다.
   >
   > 즉, Normalization은 단순히 평균을 0, 분산을 1로 만드는 것이 목적이 아니라, <span class="notion-color-blue"><strong>Gradient 기반 최적화가 원활하게 이루어지도록 Feature의 스케일을 조정</strong></span>하는 기법

3. <span class="notion-color-blue"><strong>Multi-branch Architecture (MGN)</strong></span>

   - Global, 2Parts, 3Parts Branch를 활용하여 서로 다른 Granularity의 특징을 추출.

   - Coarse-grained Feature: 이미지 전체의 전역적 특징.

   - Fine-grained Feature: 영역별 세밀한 지역 특징.

   - 두 특징을 결합하여 개체 간 구별력을 향상.

---

4.2.3. Head

> Backbone으로부터 추출한 feature를 처리하고 loss compuation을 준비한다.

1. Global Average Pooling (GAP)

   - CNN이 추출한 Feature Map의 공간 차원(H, W)을 평균내어 하나의 Feature Vector로 변환하는 연산

     $F\in\mathbb{R}^{C\times H\times W}$

     - $C$: Channel 수

     - $H$: Feature Map의 높이

     - $W$: Feature Map의 너비

   - 각 Branch에서 추출한 Global 및 Local Feature를 벡터로 집계.

     ![Notion image](/notion-assets/reading-note-openanimals-revisiting-person-re-identification-for-animals-towards-better-generalization/40614b84a0f280ccb264d84fbb84c208.png)

     ResNet-50의 출력이 <code>&#91;2048, 24, 24&#93;</code>라고 가정한다.

     | 방법                 | 결과          | 특징               |
     | ------------------ | ----------- | ---------------- |
     | Flatten            | 1,179,648차원 | 모든 공간 위치의 값을 보존  |
     | GAP                | 2048차원      | Channel별 평균만 유지  |
     | Global Max Pooling | 2048차원      | Channel별 최대값만 유지 |

     - GAP의 장점은 Feature 차원을 크게 줄이면서도 Channel마다 학습된 특징의 평균 활성화 정보를 남긴다

     - 단점은 위치 정보를 잃어버린다.

2. Linear Layer

   - Pooling된 Feature를 선형 변환하여 Feature Dimension을 조정.

   - 학습에 적합한 Embedding Space로 매핑.

3. BNNeck (BoT)

   - Batch Normalization을 활용하여 두 가지 Feature 표현을 구성.

   - <span class="notion-color-blue"><strong>BNNeck 이전 Feature</strong></span>: Triplet Loss 계산에 사용.

   - <span class="notion-color-blue"><strong>BNNeck 이후 Feature</strong></span>: Cross-Entropy Loss 계산에 사용.

   - <span class="notion-color-blue"><strong>서로 다른 학습 목적이 동일한 Feature에 직접 적용</strong></span>될 때 발생할 수 있는 간섭을 완화.

---

4.2.4. Loss

triplet loss $L_{tp}$와 cross-entropy loss $L_c$를 같이 활용한다.

![Notion image](/notion-assets/reading-note-openanimals-revisiting-person-re-identification-for-animals-towards-better-generalization/40614b84a0f280c881fcfcaf4b021364.png)

Source: Original Document

- $m$ is a margin hyper-parameter

- $d^i_{pos}$ and $d^i_{neg}$ represent the <span class="notion-color-blue"><strong>largest positive pair distance </strong></span>and <span class="notion-color-blue"><strong>the smallest negative pair distance </strong></span>for a sample

  ⇒ Batch-hard Triplet Mining을 사용하여 학습하기 어려운 Positive와 Negative를 선택

- Cross Entropy Loss에서는 <span class="notion-color-blue"><strong>Label Smoothing을 통해 정답 클래스에 대한 과도한 확신을 완화</strong></span>한다

  ![Notion image](/notion-assets/reading-note-openanimals-revisiting-person-re-identification-for-animals-towards-better-generalization/40614b84a0f280e3a2f6d0b34dacfda4.png)

  Source: Original Document

  - $y$ is the index of the <span class="notion-color-blue"><strong>ground-truth class</strong></span>

  - $ε $ is a small constant that encourages the model to be less confident during training.

---

4.2.5. Training and Testing

> Training

- Optimizer : Adam optimizer + cosine annealing 전략

> Testing

- BNNeck 이전의 feature를 활용해서 embedding을 계싼

- probe sample은 gallery set 중 가장 작은 euclidean distance를 가지고 있는 샘플의 identity label을 활용했다.

- metric : Rank-1 Accuracy, mean Average Precision

## 5. Result

### 5.1. Experiment Setup

- Datasets: HyenaID, LeopardID, SeaTurtleID, WhaleSharkID

- Baselines: BoT, AGW, SBS, MGN

- Evaluation Metrics: Rank-1 Accuracy(R1), mean Average Precision(mAP)

### 5.2. Performance Comparison

![Notion image](/notion-assets/reading-note-openanimals-revisiting-person-re-identification-for-animals-towards-better-generalization/40614b84a0f2803187d4fbfc4b9926e5.png)

Source: Original Document

SBS (초반 Freezing)을 제외하고는 일반적인 <span class="notion-color-blue"><strong>End-to-End Fine-tuning</strong></span>으로 진행되었다.

보다시피 person Re-ID 모델들이 바로 animal Re-ID에서 좋은 성능을 보여주지 못함

### 5.3. Ablation Study

![Notion image](/notion-assets/reading-note-openanimals-revisiting-person-re-identification-for-animals-towards-better-generalization/40614b84a0f28089bf7ccf0dacbc3c0f.png)

Source: Original Document

1. 기존 Person Re-ID 모델의 세로형 입력을 384×384 정사각형 입력으로 변경

   ⇒ 모든 비교 모델에서 <span class="notion-color-blue"><strong>R1이 증가</strong></span> ⇒ 기존 Person Re-ID 모델의 입력 설정을 동물 데이터에 맞게 조정하는 것만으로도 성능을 높일 수 있다는 근거

   - 성능 개선이 비율 때문인지 더 많은 공간 정보를 유지했기 때문인지는 구분불가

   ![Notion image](/notion-assets/reading-note-openanimals-revisiting-person-re-identification-for-animals-towards-better-generalization/40614b84a0f280628227f6c585673e16.png)

2. Head, Loss, Training에 대한 Ablation study

![Notion image](/notion-assets/reading-note-openanimals-revisiting-person-re-identification-for-animals-towards-better-generalization/40614b84a0f280f6a14ecd908688cd93.png)

Source: Original Document

BNNeck의 효과가 가장 크다.

- BNNeck 제거: HyenaID R1 −8.63%p, WhaleSharkID R1 −18.02%p

- Label Smoothing 제거: HyenaID R1 −5.00%p, WhaleSharkID R1 −1.02%p

- Cosine Annealing 제거: HyenaID R1 −1.36%p, WhaleSharkID R1 변화 없음

## 6. Limitation

첫째, 저자들은 여러 차례 generalization이라는 표현을 사용하지만, <span class="notion-color-blue"><strong>이 논문이 주로 검증하는 것은 각 동물 데이터셋 내에서 학습하지 않은 개체에 대한 검색 성능</strong></span>입니다. 한 동물 종에서 학습한 모델이 다른 종으로 얼마나 잘 전이되는지를 직접 검증한 것은 아닙니다.

둘째, ARBase는 기존 <span class="notion-color-blue"><strong>Person Re-ID 알고리즘을 동물에 적합하게 조합한 모델</strong></span>입니다. 그런데 Table 4에서 <span class="notion-color-blue"><strong>입력 해상도를 맞춘 기존 모델들도 상당한 성능 개선</strong></span>을 보여줍니다. 따라서 ARBase의 우월성을 더 명확하게 입증하려면 기존 모델 들에 대해서도 충분한 하이퍼파라미터 튜닝을 수행하고 동일한 계산 예산으로 비교하는 실험이 중요합니다.

셋째, 저자들이 제시한 동물 특성에 관한 설명은 직관적으로 설득력이 있지만, 실<span class="notion-color-blue"><strong>제 실패 원인을 생물학적·시각적 특성과 연결하는 세밀한 분석</strong></span>은 부족합니다. 예를 들어 어떤 종에서 어떤 무늬, 자세, 시점 변화 때문에 특정 기법이 실패했는지에 대한 직접적인 검증이 필요합니다.

## 7. Connection to My Research

## 8. What I Can Apply

### 8.1. Suggested Future Work

1. Attribute-assisted Animal Re-Identification : 성별이나 나이와 같은 semantic attribute를 활용해서 Re-ID에 적용해보기

2. Video-based Animal Re-Identification : 영상에 기반해서 더 풍부한 정보를 가지고 Re-ID 해보기

3. Generalizable Animal Re-Identification : 종에 상관 없이 generalizable한 Re-ID 해보기 (LLM을 활용해 보는 것으로 제시됨)

   <p class="notion-empty" aria-hidden="true"></p>

## 9. Next Step
