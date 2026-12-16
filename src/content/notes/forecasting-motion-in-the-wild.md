---
title: "[Reading Note] Forecasting Motion in the Wild"
slug: "forecasting-motion-in-the-wild"
generated: true
status: "completed"
domain: 
  - "Animal Behavior"
  - "Video Understanding"
  - "Representation Learning"
summary: "Dense point trajectories를 중간 표현으로 활용하고, 첫 RGB 프레임과 과거 움직임을 조건으로 Diffusion Transformer를 통해 미래 궤적과 가려짐을 예측하는 연구. 다양한 동물 종의 비강체 움직임을 모델링하며, MammalMotion 데이터셋 구축에는 segmentation, point tracking, camera stabilization을 활용한다."
type: "paper-review"
researchFields: 
  - "Video Understanding"
  - "Self-supervised Learning"
featured: false
methods: 
  - "Tracking"
  - "Tokenization"
  - "Spatial-Temporal Modeling"
  - "Data Preprocessing"
  - "Video Object Segmentation"
date: "2026-11-27"
paperUrl: "https://arxiv.org/abs/2604.01015"
otherSources: 
  - "https://motion-forecasting.github.io/"
notion: "https://app.notion.com/p/Reading-Note-Forecasting-Motion-in-the-Wild-42514b84a0f280f594bff2c0b31cd272"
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

> <strong>Title:</strong> Forecasting Motion in the Wild
>
> <strong>Authors:</strong> Neerja Thakkar, Shiry Ginosar, Jacob Walker, Jitendra Malik, João Carreira, Carl Doersch
>
> <strong>Affiliation:</strong> UC Berkeley, Google DeepMind, Toyota Technological Institute at Chicago (TTIC)
>
> <strong>arXiv ID:</strong> [2604.01015](https://arxiv.org/abs/2604.01015?utm_source=chatgpt.com)
>
> <strong>Topic:</strong> Animal Motion Forecasting, Dense Point Trajectories, Behavior Prediction, Diffusion Transformer, Non-Rigid Motion, Video Understanding, Cross-Species Generalization
>
> <strong>Venue:</strong> ECCV 2026 (European Conference on Computer Vision)
>
> <strong>Pages:</strong> pp. 260–280 (21 pages)

## 1. One-line Summary

![Notion image](/notion-assets/forecasting-motion-in-the-wild/42514b84a0f280ec8245d13476b249b5.png)

Source : [https://motion-forecasting.github.io/](https://motion-forecasting.github.io/)

Dense point trajectories를 visual token으로 구성하고 conditional diffusion transformer로 다양한 동물의 미래 움직임과 가려짐을 예측한다.

<strong>Input:</strong> <strong>첫 RGB frame + 초기 point coordinates + optional observed trajectory/visibility history + optional displacement vector.</strong>

<strong>Output:</strong> Future 2D point trajectories + visibility. Raw RGB video는 전처리 입력이며 모델이 영상 픽셀을 직접 생성하지 않는다.

<p class="notion-empty" aria-hidden="true"></p>

## 2. Problem

### 2.1. Representation of animal motion (pp. 1–3)

- Pixel Forecasting: 미래 RGB 영상 전체를 생성해야 하므로 appearance, lighting, camera motion과 실제 object dynamics가 얽힌다.

- Parameterized 3D Models: 물리적으로 구조화된 표현이지만 종별 모델과 강한 사전 지식에 의존하고 세밀한 변형을 놓칠 수 있다.

- Animal-specific challenge: 다양한 morphology, non-rigid motion, long-tailed species distribution, partial observability.

> 💡 <span class="notion-color-purple_background"><strong>보라색 강조 — Structure without sacrificing generality (p. 2)</strong></span>
> Dense 2D point trajectory는 raw pixels와 full 3D parameterization 사이의 mid-level representation이다. 종별 skeleton을 정의하지 않아도 위치 변화 자체를 모델링할 수 있다.

> ❓ <span class="notion-color-red_background"><strong>필기 p. 2 — 왜 Pixel Forecasting은 비효율적인가?</strong></span>
> 같은 보행이라도 털 색깔, 배경, 조명, 카메라 위치가 다르면 픽셀값이 달라진다. 움직임 예측과 직접 관련 없는 변화까지 재현해야 하므로 학습 목표가 복잡해진다. 단, 이 논문에서 모든 pixel model 대비 데이터 효율을 통제 실험으로 입증한 것은 아니다.

> ❓ <span class="notion-color-red_background"><strong>필기 p. 2 — Carefully modeled categories / object-specific priors</strong></span>
> 사람의 SMPL처럼 관절 연결, 신체 형태, 변형 방식이 사전에 정의된 모델을 뜻한다. 다른 종으로 확장할 때 이러한 구조와 파라미터를 새롭게 정의해야 할 수 있다.

> ❓ <span class="notion-color-red_background"><strong>필기 pp. 1–3 — 영어 및 표현</strong></span>
> - disentangle: 얽힌 요인을 분리하다.
>
> - analogous token: 언어 토큰에 대응하는 유사한 표현 단위.
>
> - poorly structured: 예측에 필요한 구조가 명시적으로 드러나지 않는.
>
> - morphology: 형태·신체 구조.
>
> - non-rigid agent: 관절 운동이나 형태 변형이 발생하는 대상.
>
> - unconstrained: 촬영 환경이나 행동에 강한 제약이 없는.
>
> - long-tailed: 일부 종류에 데이터가 집중되고 많은 희귀 종류에는 데이터가 적은 분포. 여기서는 <span class="notion-color-blue"><strong>종·행동·움직임의 다양성과 희소성</strong></span>을 지칭한다.

> ❓ <span class="notion-color-red_background"><strong>필기 p. 2 — Johansson’s biological motion study &#91;29&#93;</strong></span>
> Johansson (1973), Visual perception of biological motion and a model for its analysis. 신체 일부를 점으로 나타낸 point-light display에서도 <span class="notion-color-blue"><strong>점들의 상대적인 움직임으로 생물학적 운동을 인지할 수 있다는 고전 연구</strong></span>. <span class="notion-color-blue"><strong>정적인 점보다 시간적 변화가 의미를 전달</strong></span>한다는 논문의 동기다. 다만 이것이 모든 행동 의미를 점 궤적만으로 충분히 표현할 수 있다는 증거는 아니다.
>
> > The phenomenon was first documented by Swedish perceptual psychologist, Gunnar Johansson, in 1973.[&#91;1&#93;](https://en.wikipedia.org/wiki/Biological_motion_perception#cite_note-Johansson1973-1) There are many [brain](https://en.wikipedia.org/wiki/Brain) areas involved in this process, some similar to those used to perceive [faces](https://en.wikipedia.org/wiki/Face). While humans complete this process with ease, from a [computational neuroscience](https://en.wikipedia.org/wiki/Computational_neuroscience) perspective there is still much to be learned as to how this complex perceptual problem is solved. One tool which many research studies in this area use is a display [stimuli](https://en.wikipedia.org/wiki/Stimulus_(physiology)) called a point light walker.

### 2.2. Related Work (pp. 4–5)

![Notion image](/notion-assets/forecasting-motion-in-the-wild/42914b84a0f280aa9eaed366eb79d6a5.png)

| Research area              | Prior work                                                                     | 차이점                              |
| -------------------------- | ------------------------------------------------------------------------------ | -------------------------------- |
| Pixel Forecasting          | Regression, GAN, VAE, Video Diffusion                                          | 미래 픽셀 또는 시각 latent 생성            |
| Point Track Forecasting    | ATM &#91;79&#93;, Track2Act &#91;5&#93;, EC-Flow &#91;11&#93;, WHN &#91;7&#93; | 로봇 조작 또는 상대적으로 단순한 물체 운동에서 궤적 예측 |
| Behavioral Forecasting     | Human trajectory, autonomous driving, QuadForecaster &#91;52&#93;              | 사람·자동차·제한된 동물 환경 중심              |
| Animal Pose &amp; Behavior | DeepLabCut, SLEAP, MagicPony, Ponymation                                       | Pose annotation, 3D 복원, 종별 모델링   |

> ❓ <span class="notion-color-red_background"><strong>필기 p. 4 — Regression과 Diffusion의 차이</strong></span>
> 결정론적 regression은 하나의 답을 출력한다. MSE를 사용하면 여러 가능한 미래의 평균에 수렴해 영상이 흐려질 수 있다. Diffusion은 노이즈 제거 과정을 학습하여 동일한 과거에서 여러 plausible futures를 샘플링할 수 있다. Diffusion 역시 회귀 형태의 denoising loss로 학습할 수 있으므로 둘은 완전히 배타적인 개념이 아니다.

> <strong>다른 Representation Learning 방식과의 본질적인 차이</strong>

| 모델   | 학습 목표             | Representation의 의미           |
| ---- | ----------------- | ---------------------------- |
| DINO | 서로 다른 View 간 일관성  | 관측 조건이 달라져도 유지되는 특징          |
| MAE  | Masked Patch 복원   | 관측되지 않은 픽셀을 추정하는 데 필요한 특징    |
| JEPA | 관측되지 않은 Latent 예측 | 추상적인 수준에서 예측 가능한 특징          |
| DiT  | Noise Prediction  | 데이터 분포와 복원 방향을 추정하는 데 필요한 특징 |

> ❓ <span class="notion-color-red_background"><strong>필기 p. 4 — High-quality point tracking 관련 논문</strong></span>
> &#91;14&#93; BootsTAP: Bootstrapped Training for Tracking-Any-Point; &#91;15&#93; TAPIR: Tracking Any Point with Per-frame Initialization and Temporal Refinement; &#91;32&#93; CoTracker3; &#91;33&#93; CoTracker; &#91;89&#93; TAPNext. <span class="notion-color-blue"><strong>Tracking은 관측 영상에서 동일 지점의 대응을 추정하는 과제</strong></span>이고 <span class="notion-color-blue"><strong>forecasting은 관측하지 않은 미래 위치를 생성</strong></span>하는 과제다.
>
> | Model      | 주요 기여                                    | 개선의 중심                           |
> | ---------- | ---------------------------------------- | -------------------------------- |
> | TAPIR      | Per-frame Matching + Temporal Refinement | Correspondence                   |
> | BootsTAP   | Teacher-Student Bootstrapping            | Real-world Generalization        |
> | CoTracker  | Joint Multi-point Tracking               | Spatial &amp; Temporal Relations |
> | CoTracker3 | Architecture 단순화 + Pseudo-labeling       | Data Efficiency                  |
> | TAPNext    | Sequential Token Prediction              | Online Tracking                  |

> ❓ <span class="notion-color-red_background"><strong>필기 p. 4 — Conditional DiT / Latent Diffusion / Kubric</strong></span>
> - <strong>Conditional DiT: </strong>이미지·과거 움직임·목표 등의 조건과 noisy target을 받아 Transformer로 denoising.
>
> - <strong>Latent diffusion: </strong>원본 픽셀 대신 압축 latent에서 diffusion을 수행.
>
> - <strong>Kubric &#91;20&#93;: </strong>렌더링 기반 <span class="notion-color-blue"><strong>합성 데이터 생성 프레임워크</strong></span>로 물체 이동 및 추적 등의 정답을 생성할 수 있다.
>
> ---
>
> <strong>논문명:</strong> [What Happens Next? Anticipating Future Motion by Generating Point Trajectories](https://arxiv.org/abs/2509.21592) (2025)
>
> WHN은 미래 RGB 픽셀을 직접 생성하는 대신 <span class="notion-color-blue"><strong>Point Trajectory를 예측</strong></span>하여 움직임을 모델링하는 접근
>
> ![Notion image](/notion-assets/forecasting-motion-in-the-wild/42914b84a0f2802e883bdcd14870f6a7.png)
>
> 정확히는 이 WHN 연구에서 [<strong>Long-Term Point Tracking</strong>](https://github.com/google-research/kubric/tree/main/challenges/point_tracking)<strong>과 같은 Task에 대한 결과를 지칭하는 것 같다</strong>
>
> > <strong>현재 논문과의 관계</strong>
>
> | 구분       | WHN                          | Forecasting Motion in the Wild |
> | -------- | ---------------------------- | ------------------------------ |
> | Task     | Point Trajectory Forecasting | Animal Motion Forecasting      |
> | 주요 검증 환경 | Kubric 기반 단순 물체 운동           | 실제 야생 동물 영상                    |
> | Point 구조 | Grid Constraint 존재           | Unordered Set                  |
> | 움직임      | 단순 물체 운동 중심                  | 복잡한 Non-rigid Motion           |
> | 핵심 표현    | Point Trajectory             | Dense Point Trajectory         |

> 💡 <span class="notion-color-purple_background"><strong>보라색 강조 — Computational Ethology (p. 5)</strong></span>
> DeepLabCut과 SLEAP은 pose annotation 부담을 줄였지만 <span class="notion-color-blue"><strong>행동 자체의 수동 정의 및 라벨링 문제</strong></span>는 남는다. 이 논문은 행동 라벨 없이 자동 추출한 움직임을 학습 대상으로 사용한다. 행동의 의미를 직접 학습하거나 분류하는지는 별도 문제다.

## 3. Method

![Notion image](/notion-assets/forecasting-motion-in-the-wild/42914b84a0f28009b990ea496e2846c7.png)

Source: Original Document

### 3.1. Problem Formulation (pp. 5–6)

- $X ∈ R^{(T×N×2)}$: N개 표면 점의 T시점 2D 좌표.

- $O ∈ R^{(T×N)}$: visibility indicator, 1 = visible, 0 = occluded.

- Conditioning: I (첫 RGB 프레임), X와 O의 과거 구간, optional displacement d.

- Output: 미래 X 및 O의 조건부 생성 분포.

- d는 마지막 시점에서 보이는 점들의 시작-끝 변위 평균이다. 정답 d를 제공하는 평가와 과거 관측만 제공하는 평가를 구분한다.

> ❓ <span class="notion-color-red_background"><strong>필기 p. 6 — Normalize 한다는 의미?</strong></span>
> 첫 동물 crop의 좌상단을 (0,0), 우하단을 (1,1)로 좌표계를 변환한다. 예를 들어 crop의 폭 W, 높이 H, 시작점 (a,b)라면 $((x-a)/W,(y-b)/H)$. 크기 차이를 줄이지만 미래 점이 crop 밖으로 이동하면 범위 밖 값이 가능하다. camera stabilization과는 별도 처리다.

### 3.2. Diffusion Target Parameterization (p. 6)

$$
v_n^t=x_n^{t+1}-x_n^t
$$

$$
Z_0^{\mathrm{diff}}=\{\gamma V,\beta O\}
$$

- 절대 좌표 X는 초기 위치의 영향이 크며 인접 시점 값이 강하게 상관된다.

- Occluded point의 실제 위치는 알 수 없다. 앞뒤 visible point 사이의 displacement를 보간하고 끝부분의 보간 불가 구간은 0으로 둔다.

- 따라서 frame-to-frame displacement $V$와 visibility $O$를 <span class="notion-color-blue"><strong>diffusion </strong></span>대상으로 사용한다.

> ❓ <span class="notion-color-red_background"><strong>필기 p. 6 — Scaling parameters γ, β의 역할</strong></span>
> V는 작은 연속 변위이고 O는 0/1 값이므로 <span class="notion-color-blue"><strong>두 입력의 수치 범위가 다르다</strong></span>.
>
> 각각 스케일을 조절하여 Gaussian noise와 비교 가능한 크기로 만들고, 한 채널이 loss와 denoising을 과도하게 지배하지 않도록 한다.

> ❓ <span class="notion-color-red_background"><strong>빨간색 단어 p. 6 — Untenable / interpolate</strong></span>
> - <span class="notion-color-blue"><strong>untenable</strong></span>: 유지하거나 성립시키기 어려운. 장기간 추적에서 가려짐이 없다고 가정하기 어렵다는 의미.
>
> - <span class="notion-color-blue"><strong>interpolate</strong></span>: 알려진 관측값 사이를 보간하다.

### 3.3. DDPM Training (pp. 6–7)

$$
Z_\tau=\sqrt{\bar\alpha_\tau}Z_0+\sqrt{1-\bar\alpha_\tau}\epsilon,\quad\epsilon\sim\mathcal N(0,I)
$$

$$
\mathcal L=\mathbb E\left[\|Z_0-f_\theta(Z_\tau,Z^{\mathrm{cond}},\tau)\|_1\right]
$$

- Gaussian noise schedule: 0.0001 → 0.02, 1000 training steps.

- 모델은 noisy trajectory 및 조건을 입력받고 clean target Z0를 직접 예측한다.

- L1 loss로 원래 target과 예측 target의 차이를 최소화한다.

> ❓ <span class="notion-color-red_background"><strong>필기 pp. 6–7 — DDPM이 무엇이고, 식 (2)는 일반 Diffusion과 어떻게 다른가?</strong></span>
> DDPM은 <span class="notion-color-blue"><strong>Denoising Diffusion Probabilistic Models &#91;26&#93;</strong></span>이다.
>
> - Forward process는 데이터를 점차 Gaussian noise로 오염시키고 reverse model은 이를 제거하도록 학습한다.
>
> - 대표적인 DDPM 구현은 추가한 noise ε를 예측하는 MSE objective를 쓰지만, 이 논문은 clean displacement/visibility Z0를 직접 예측하는 <span class="notion-color-blue"><strong>L1 objective</strong></span>를 선택한다.
>
> - DDPM 전체가 반드시 ε prediction만 사용하는 것은 아니다. τ는 diffusion noise 단계이고 t는 영상 시간이다.

![Notion image](/notion-assets/forecasting-motion-in-the-wild/42914b84a0f2804e903af006b97b17ac.png)

Source: <strong>Scalable Diffusion Models with Transformers, </strong>[https://arxiv.org/abs/2212.09748](https://arxiv.org/abs/2212.09748)

> DiT의 구조는 이런 식이다.

| 구분              | DDPM                                     | DiT                                 |
| --------------- | ---------------------------------------- | ----------------------------------- |
| Full Name       | Denoising Diffusion Probabilistic Models | Diffusion Transformer               |
| 발표              | NeurIPS 2020                             | ICCV 2023                           |
| 유형              | 확률적 생성 모델 Framework                      | Neural Network Architecture         |
| 핵심 역할           | Noise 추가 및 제거 과정 정의                      | Noise 또는 Clean Data 예측              |
| 주요 기술           | Gaussian Noise, Markov Chain             | Self-Attention, Tokenization, AdaLN |
| 원래 논문의 Backbone | U-Net                                    | Transformer                         |

원래 DiT 논문에서도 기존 Diffusion Framework를 유지하면서 U-Net을 Transformer로 대체하는 것

> DDPM은 프레임워크고 DiT는 모델이라고 생각하는 것이 좋다

### 3.4. Per-track Token &amp; DiT (Fig. 2, pp. 5, 7–8)

![Notion image](/notion-assets/forecasting-motion-in-the-wild/42914b84a0f280cc86f8d15402389d69.png)

Source: Original Document

1. 첫 frame의 animal bounding box에 각 방향 50% margin을 추가하고 frozen DINOv3 feature map을 추출한다.

   > ❓ <span class="notion-color-red_background"><strong>필기 p. 7 — 50% margin의 기준</strong></span>
   > - bounding box를 각 방향으로 50% 확장한다고 명시한다.
   >
   > - 원래 폭 W, 높이 H에 대해 양쪽 각각 0.5W, 위아래 각각 0.5H를 더하면 clipping 이전 crop 크기는 2W×2H이다.
   >
   > - 주변 환경과 움직임 범위를 포함할 수 있지만 background bias 가능성도 있다.

2. 각 point의 초기 좌표에서 local visual feature를 bilinear interpolation으로 얻는다.

   > ❓ <span class="notion-color-red_background"><strong>필기 p. 7 — Bilinear interpolation은 무엇인가?</strong></span>
   > DINOv3의 patch feature map은 원본 이미지보다 해상도가 낮다. Query point가 feature grid 사이에 위치하면 인접 네 feature를 거리 기반 가중합해 해당 지점의 feature vector를 구한다. 이는 가려진 trajectory 좌표의 시간적 보간과 다른 연산이다.
   >
   > <span class="notion-color-yellow_background">단위가 다른 두 feature를 하나의 동일한 vector space에서 표현하자</span>
   >
   > ![Notion image](/notion-assets/forecasting-motion-in-the-wild/42914b84a0f2800ebfc5c9846d2b761c.png)
   >
   > > <strong>bilinear interpolation</strong> is a method for [interpolating](https://en.wikipedia.org/wiki/Interpolation) functions of two variables (e.g., <em>x</em> and <em>y</em>) using repeated [linear interpolation](https://en.wikipedia.org/wiki/Linear_interpolation). It is usually applied to functions sampled on a 2D [rectilinear grid](https://en.wikipedia.org/wiki/Rectilinear_grid), though it can be generalized to functions defined on the vertices of (a [mesh](https://en.wikipedia.org/wiki/Polygon_mesh) of) arbitrary [convex](https://en.wikipedia.org/wiki/Convex_polygon) [quadrilaterals](https://en.wikipedia.org/wiki/Quadrilateral).

3. 과거 displacement를 sinusoidal embedding하고 γ를 적용한다. Visibility history는 scalar로 유지하며 β를 적용한다.

   > ❓ <span class="notion-color-red_background"><strong>필기 p. 7 — Noisy velocities는 왜 입력에 포함되는가?</strong></span>
   > Diffusion model은 clean history만 보고 단번에 미래를 회귀하는 모델이 아니다. 학습 시 미래 target에 noise를 추가해 입력하고, 추론 시에는 random noise에서 출발하여 반복적으로 정제한다. Clean history와 noisy future의 역할을 구분해야 하며, 실제 미래 정답을 inference에 직접 입력하는 것은 아니다.

4. Clean history, DINOv3 feature, noisy velocity 및 noisy visibility를 channel 방향으로 concatenate한다.

5. Linear projection 후 초기 2D point 좌표 기반 sinusoidal positional encoding을 더한다.

6. N개 track token을 DiT에 입력하고 각 token의 output을 linear projection하여 clean trajectory를 예측한다.

7. Diffusion timestep τ와 optional d는 global conditioning으로 AdaLN을 통해 각 block에 전달한다.

$$
Z_n=[Z_{\tau,n}^{\mathrm{diff}},f_n^{\mathrm{DINO}},V_{1:T_c},O_{1:T_c}]
$$

> ❓ <span class="notion-color-red_background"><strong>왜 RoPE 대신 초기 위치의 sinusoidal encoding을 사용하는가?</strong></span>
> | 구분                       | Spatial Sinusoidal PE | Spatial RoPE              |
> | ------------------------ | --------------------- | ------------------------- |
> | 적용 위치                    | Token Embedding에 가산   | Attention의 Q, K에 회전 적용    |
> | 공간 정보                    | 초기 절대 위치를 직접 제공       | 상대적인 공간 위치를 Attention에 반영 |
> | 구현 복잡도                   | 상대적으로 단순              | Attention 연산 수정 필요        |
> | 학습 파라미터                  | 불필요                   | 기본 방식에서는 불필요              |
> | Permutation Equivariance | 유지 가능                 | 유지 가능                     |
>
> 현재 논문에서는 <strong>각 Point가 초기 이미지에서 어느 위치에 존재하는지를 직접적인 조건 정보로 제공하고 싶었던 것으로 해석</strong>한다. point 간의 상대적 위치는 그렇게 중요하지 않다.
>
> 일반적인 Sequence Index 기반 Positional Encoding을 적용하면 Point Sampling 순서에 따라 불필요한 위치 관계가 형성되어 <span class="notion-color-blue"><strong>Permutation Equivariance가 훼손</strong></span>될 수 있다.
>
> 이를 방지하기 위해 각 Point의 초기 공간 좌표 (x, y)를 Sinusoidal Encoding하여 Token Embedding에 더한다. 이를 통해 <span class="notion-color-blue"><strong>임의의 Token 배열 순서와 무관하게 실제 공간 위치 정보를 모델에 제공</strong></span>할 수 있다.
>
> 다만 초기 공간 좌표를 기반으로 하는 2D RoPE 역시 동일한 순서 문제를 해결할 수 있다. 논문에서는 두 방식에 대한 Ablation Study를 수행하지 않았으므로 Sinusoidal Encoding을 선택한 것이 성능상 더 우수하다고 단정할 수 없다.

> 💡 <span class="notion-color-purple_background"><strong>핵심 구분 — Unordered set ≠ unordered time sequence</strong></span>
> Token 간 순서는 무의미하지만<span class="notion-color-blue"><strong> token 내부의 시간별 displacement 및 visibility는 순서대로 구성</strong></span>된다. 정확히는 <span class="notion-color-blue"><strong>track-wise output이 입력 permutation에 따라 동일하게 재배열되는 permutation equivariance</strong></span>이며, 예측된 track의 집합은 permutation-invariant하다. 이 논문은 시간 순서가 필요 없다고 주장하는 것이 아니다.

> ❓ <span class="notion-color-red_background"><strong>필기 p. 8 — Adaptive Layer Normalization (AdaLN)</strong></span>
> 일반 LayerNorm은 <span class="notion-color-blue"><strong>feature를 정규화한 뒤 학습된 scale/shift를 적용</strong></span>한다. AdaLN은 timestep과 displacement 같은 조건에서 scale/shift를 생성해 각 Transformer block의 정규화 결과를 조절한다. 따라서 global condition을 모든 track에 전달할 수 있다.

### 3.5. DDIM Sampling (p. 8)

> ❓ <span class="notion-color-red_background"><strong>필기 p. 8 — DDIM, non-Markovian, 식 (3)–(4)</strong></span>
> DDIM(Denoising Diffusion Implicit Models &#91;68&#93;)은 DDPM과 동일한 timestep별 marginal을 유지하면서<span class="notion-color-blue"><strong> 더 적은 reverse sampling 단계로 생성</strong></span>할 수 있다. Markovian은 다음 상태가 현재 상태에만 의존하는 성질이며 <span class="notion-color-blue"><strong>non-Markovian은 그러한 제한을 완화</strong></span>한다.
>
> - 식 (3)은 현재 noisy state와 예측 clean state로부터 noise 방향을 역산한다.
>
> - 식 (4)는 그 방향을 이용해 더 낮은 noise 단계로 이동한다. η=0이면 추가 random noise 항이 사라져 동일 초기 noise에 대해 결정론적이다. 초기 seed가 다르면 다른 미래를 생성할 수 있다.

- 100 inference steps vs 1000 training diffusion steps; 저자는 약 10배 sampling 가속과 작은 품질 저하를 보고한다.

- 최종 좌표는 초기 좌표에 예측 displacement를 누적합하여 복원한다.

### 3.6. Stage 1 — MammalMotion Data Processing (pp. 8–9, Appendix 9)

| Stage                         | Method                                                                                | Output                         |
| ----------------------------- | ------------------------------------------------------------------------------------- | ------------------------------ |
| Quality filtering             | FPS ≥29.9, resolution ≥200,000 pixels, dynamic range ≥0.55                            | 539h → 약 280h (본문은 약 300h로 표현) |
| Shot detection                | BootsTAPIR, 100-frame window, 50 random points, visible ratio &lt;6%                  | Shot boundaries                |
| Detection                     | Grounding-DINO, animal prompt, confidence 0.35                                        | Bounding boxes                 |
| Segmentation                  | VideoSAM, 낮은 IoU 및 높은 confidence query frame, 양방향 propagation                         | Animal masks                   |
| Point sampling &amp; tracking | 최대 8초 sub-shot, 500 points, 75% inverse distance transform + 25% uniform, BootsTAPIR  | Trajectories + visibility      |
| Camera stabilization          | Mask dilation 32 px, 약 300 background points, RANSAC homography, inlier ratio &gt;50% | Stabilized trajectories        |
| Normalization                 | Initial crop 기준 좌표 정규화                                                                | Training examples              |

> ❓ <span class="notion-color-red_background"><strong>필기 p. 3 — Robust shot detection / camera-motion compensation의 맥락</strong></span>
> <strong>필기 p. 9 — RANSAC과 Homography</strong>
>
> 영상에서 관측되는 움직임을 카메라에 의한 움직임과 객체 자체의 움직임으로 분리하는 과정

> ❓ <span class="notion-color-red_background"><strong>필기 p. 9 — Parallax와 world coordinates</strong></span>
> Parallax(시차)는 카메라 위치가 변할 때 깊이가 다른 물체의 상대적 영상 위치가 다르게 변하는 현상. World coordinates는 카메라 좌표와 독립적인 실제 공간 기준 좌표다. 이 논문의 homography는 정지 카메라 또는 원거리 촬영에서 시차가 작다는 가정 아래 world coordinates를 근사할 뿐, 실제 3D 세계 좌표를 복원하지 않는다.

> 💡 <span class="notion-color-purple_background"><strong>핵심 — Point annotation은 없어지는 것이 아니라 자동화된다</strong></span>
> 500개 query point는 첫 프레임 한 곳에서 모두 추출하는 것이 아니라 sub-shot의 시간축에서 균등하게 frame을 샘플링한 뒤 각 animal mask 내부에서 뽑는다. 75% boundary-biased sampling은 다리·꼬리 같은 얇은 구조를 포함하기 위한 것이다. 이후 BootsTAPIR가 궤적과 visibility를 생성한다.

### 3.7. Stage 2 — Model Training (Appendix 11)

| Item             | Setting                                            |
| ---------------- | -------------------------------------------------- |
| Architecture     | DiT-B, 12 blocks, hidden dim 768, 12 heads         |
| Visual backbone  | Frozen DINOv3                                      |
| Input            | 최대 320 tracks, 최소 valid 32, padding attention mask |
| Temporal setting | 15 FPS, 총 32 timesteps, conditioning 4, future 28  |
| Optimizer        | Adam, LR 5e-4, cosine annealing, warmup 5 epochs   |
| Training         | Batch 64, 16 GPUs, 140 epochs, gradient clipping 5 |
| EMA              | 0.9997, evaluation/inference에 EMA weights 사용       |

## 4. Key Idea

1. <strong>Dense point trajectories as visual tokens</strong>

   점 하나의 전체 궤적을 token으로 구성함으로써 category-specific skeleton 없이 동물의 비강체 움직임을 표현한다. 이는 discrete language token이 아니라 연속적인 vector token이다

2. <strong>Appearance와 Motion의 분리</strong>

   출력 공간을 pixel이 아닌 displacement와 visibility로 제한하고 local DINOv3 feature는 조건으로 제공한다. 따라서 appearance는 완전히 제거되지 않고 예측에 필요한 prior로 사용된다.

3. <strong>Spatial set modeling + temporal trajectory modeling</strong>

   DiT attention은 여러 점의 관계를 함께 모델링한다. Point token의 배열 순서에는 불변인 집합 표현을 목표로 하지만 각 trajectory의 시간 순서는 보존한다.

4. <strong>Generative forecasting with explicit occlusion</strong>

   미래가 하나로 결정되지 않는다는 점을 diffusion으로 처리하고 visibility도 예측한다. 서로 다른 seed는 서로 다른 미래를 생성한다.

> 📝 <span class="notion-color-blue_background"><strong>필기 p. 1–3 — Symbolic representation인가?</strong></span>
> Dense point는 사람이 의미를 부여한 symbolic body part나 행동 label이 아니다. Pixel보다 구조화된 continuous mid-level representation이다. Generation이 잘 된다는 것과 encoder가 행동 의미를 학습한다는 것은 구분해야 한다.

## 5. Result

### 5.1. Evaluation (pp. 10–11)

All-species MammalMotion 및 Panthera-only subset(사자, 호랑이, 표범)에서 validation split을 평가한다. Motion bucket은 평균 frame-to-frame displacement 0.5 px 미만, 0.5–1.5 px, 1.5 px 초과로 구분한다. All-species에서는 species×behavior stratified sampling을 사용한다.

| Metric                                                      | Meaning                                                         |
| ----------------------------------------------------------- | --------------------------------------------------------------- |
| <strong>ADE (Average Displacement Error) ↓</strong>         | 전체 예측 시점에서 Visible Point의 예측 좌표와 실제 좌표 간 평균 제곱 유클리드 거리          |
| <strong>FDE (Final Displacement Error) ↓</strong>           | 마지막 Timestep에서 예측 좌표와 실제 좌표 간 위치 오차                             |
| <strong>PWT (Points Within Threshold) ↑</strong>            | 256×256 Crop 기준 거리 임계값(1, 2, 4, 8, 16 px) 이내에 존재하는 예측 Point의 비율 |
| <strong>FD(V) (Fréchet Distance of Velocity) ↓</strong>     | 예측 및 실제 속도 분포 간 차이                                              |
| <strong>FD(A) (Fréchet Distance of Acceleration) ↓</strong> | 예측 및 실제 가속도 분포 간 차이                                             |
| <strong>Trajectory Variance</strong>                        | 예측 움직임의 크기와 다양성이 Ground Truth와 얼마나 유사한지 평가                      |
| <strong>FVMD (Fréchet Video Motion Distance) ↓</strong>     | 시공간적 움직임의 방향과 크기를 나타내는 Histogram Feature의 분포 차이                 |
| <strong>VMD (Video Motion Distance) ↓</strong>              | 개별 Sample의 예측 및 실제 Motion Feature 간 유클리드 거리.                    |

- <strong>Example-level Metrics:</strong> ADE, FDE, PWT, VMD — 개별 예측 결과의 정확도 평가

- <strong>Distribution-level Metrics:</strong> FD(V), FD(A), Trajectory Variance, FVMD — 생성된 움직임 분포가 실제 동물의 움직임 분포와 얼마나 유사한지 평가

### 5.2. All Data / High Motion (Tables 1–2, p. 14)

| Method            | ADE ↓ | FDE ↓ | PWT ↑  | FVMD ↓ |
| ----------------- | ----- | ----- | ------ | ------ |
| No motion         | 0.325 | 0.596 | 12.44% | 481.99 |
| Constant velocity | 0.286 | 0.591 | 11.94% | 210.47 |
| WHN               | 0.262 | 0.538 | 11.62% | 280.77 |
| Track2Act         | 0.136 | 0.294 | 21.79% | 76.28  |
| Ours (uncond.)    | 0.119 | 0.275 | 26.01% | 49.30  |
| Oracle velocity   | 0.110 | 0.156 | 14.70% | 326.80 |
| Ours (cond.)      | 0.068 | 0.103 | 31.50% | 40.24  |

Source: Thakkar et al., arXiv v1, Tables 1–2. FVMD는 논문의 표 스케일을 그대로 사용.

> ❓ <span class="notion-color-red_background"><strong>평가 해석 — Best-of-5와 Oracle conditioning</strong></span>
> 생성 모델의 example-level metric은 5번 샘플 중 각 metric에 가장 좋은 결과를 선택한다. 결정론적 baseline은 single sample이므로 평가 조건 차이가 있다. Ours (cond.)에는 실제 미래 displacement가 제공되므로 과거만 이용하는 일반 forecasting과 구분해야 한다. Uncond.는 d를 제공하지 않는다는 뜻이며 이미지와 motion history는 사용한다.

### 5.3. Motion Distribution (Fig. 4, p. 9; Fig. 9, p. 25)

![Notion image](/notion-assets/forecasting-motion-in-the-wild/42914b84a0f2807ca1f7d02eecee64e8.png)

Source: Original Document

> ❓ <span class="notion-color-red_background"><strong>필기 p. 9 — Log-normal vs power law, Lévy flights</strong></span>
> - Log-normal은 양의 변수 D의 log(D)가 normal distribution을 따르는 경우다.
>
> - Power law는 꼬리에서 확률밀도가 D의 거듭제곱에 비례하는 형태다.
>
> - Lévy flight는 드문 긴 이동이 나타나는 heavy-tailed random walk 모델이다. 저자들은 시작-끝 평균 변위 histogram에서 log-normal이 power law보다 더 잘 맞는다고 보고했고 x/y 변위도 따로 확인했다.

![Notion image](/notion-assets/forecasting-motion-in-the-wild/42914b84a0f2802394a3e73ea67fbea8.png)

### 5.4. Qualitative / Generalization

- Rare species에서도 plausible motion을 생성하며, seed 변화로 서로 다른 미래를 생성할 수 있다.

- 실제 미래 d를 변형해 방향과 움직임 크기를 조절하는 결과를 제시한다.

- Human, butterfly, LEGO robot 등 OOD 예시를 제시하나 일부 인간·비포유류 영상이 MammalNet에 존재함을 저자가 인정한다.

- All-data model의 high-motion FVMD 49.30, PWT 26.01%와 Panthera model의 84.79, 20.68%를 비교해 종간 transfer 가능성을 주장한다. 평가 집합과 학습 규모가 동시에 달라 순수 cross-species transfer 효과로 확정할 수는 없다.

- Stable Video Diffusion과의 비교는 주로 qualitative comparison이며 동일 compute/data budget의 정량 비교가 아니다.

## 6. Limitation

본 논문의 핵심은 Motion Forecasting Architecture뿐 아니라, <span class="notion-color-blue"><strong>예측에 필요한 Motion Information을 정의하고 불필요한 정보를 제거하는 과정</strong></span>에도 존재한다.

Dense Point Trajectory를 통해 Pixel-level Prediction의 비효율을 줄이고, Camera-motion Compensation을 통해 Motion Space 내부에서도 카메라에 의해 발생한 움직임을 제거한다.

이는 Motion Representation 자체에도 Task-irrelevant Information이 존재한다는 점을 시사한다.

따라서 Animal Video Understanding에서는 다음 두 가지 관점을 함께 고려할 필요가 있다.

- <strong>Motion Component:</strong> 어떤 종류의 움직임을 보존하거나 제거해야 하는가?

- <strong>Temporal Granularity:</strong> 어느 수준의 시간적 구조와 순서를 보존해야 하는가?

### 논문에서 확인된 한계

- Detection 누락 및 VideoSAM mask 오류 (Appendix 12.2).

- 장기 point tracking의 신뢰성 한계로 최대 8초 sub-shot 사용.

- Camera stabilization 실패 7% 제거 (Appendix 9.5).

- 일반적인 미래 예측은 ground-truth displacement 없이 평가해야 함.

> 📝 <span class="notion-color-blue_background"><strong>기존 대화와 필기에서 도출한 비판 — Stage 1 의존성</strong></span>
> Segmentation이 실패하면 sampling할 신체 부위가 누락되거나 배경 점이 혼입된다. Background mask 오류는 homography 추정에도 영향을 준다. 학습·평가 모두 tracker가 생성한 pseudo ground truth를 쓰므로 실제 물리적 움직임과 tracker의 오류를 분리하기 어렵다. Mask quality별 forecasting ablation이나 독립 수동 trajectory 정답 비교는 이 PDF에서 확인되지 않았다.

> 📝 <span class="notion-color-blue_background"><strong>필기 p. 3 — Occlusion을 알아도 예측 자체가 어려운 경우</strong></span>
> Visibility는 관측 가능 여부를 알려줄 뿐, 가려진 신체 부위의 실제 위치 또는 이후 행동을 확정하지 않는다. Linear interpolation은 편의적 target 구성이고, 실제 occluded motion의 정답으로 보기는 어렵다.

> 📝 <span class="notion-color-blue_background"><strong>Motion Forecasting ≠ Behavior Understanding</strong></span>
> ADE, FDE, FVMD 등은 궤적의 위치 및 통계적 운동 품질을 평가한다. 행동 label, semantic embedding, 사회적 관계를 평가하지 않는다. 예측을 잘 한다는 사실만으로 행동 의미 이해를 입증할 수 없다. 별도의 behavior downstream 평가가 필요하다.

> 📝 <span class="notion-color-blue_background"><strong>Encoder 전용 가능성</strong></span>
> DiT는 독립적인 Behavior Encoder가 아니라 noisy trajectory를 조건부 denoising하는 모델이다. 중간 feature를 재사용하려면 timestep/noise 설정, point pooling 및 input preprocessing을 새로 정의해야 한다. DINOv3만 떼어 쓰면 point preprocessing 없이도 가능하지만 논문의 학습된 motion forecasting 표현을 사용하는 것은 아니다.

## 7. Connection to My Research

### 기존 Animal Re-ID 연구와의 연결

| Prior work             | 연결점                                                            |
| ---------------------- | -------------------------------------------------------------- |
| FGRA / CAViT / TC-ViT  | 프레임 간 spatial correspondence 및 local temporal correlation      |
| HST-Former / RoVF      | 여러 관측 프레임의 정보를 통합하는 temporal representation                    |
| MAE / V-JEPA           | reconstruction과 prediction objective에 따른 표현의 차이                |
| VAME / BAMS (추가 탐색 후보) | 미래 motion prediction 및 multi-timescale behavior representation |

> 📝 <span class="notion-color-blue_background"><strong>Task-dependent Temporal Order</strong></span>
> Animal Re-ID에서는 여러 자세의 appearance aggregation 효과와 순서 자체의 효과를 분리해야 한다. 본 논문은 point 집합의 순서는 제거하지만 point 내부 시간 순서를 보존한다. BAMS의 미래 분포 예측은 또 다른 종류의 order 제약 완화다. 서로 다른 순서 축(point index, frame time, behavior event)을 혼동하지 말아야 한다.

> 📝 <span class="notion-color-blue_background"><strong>Research Question — Temporal Granularity</strong></span>
> 어떤 행동 및 과제에서 어느 수준의 시간 정보가 중요한가? Temporal resolution(FPS), duration, granularity(표현 단위), order, prediction horizon을 구분한다. 예: grooming 세부 동작 순서는 중요하지 않을 수 있으나 접근→접촉→후퇴의 사회적 상호작용은 순서가 의미를 가질 수 있다. 이는 검증할 가설이며 본 논문의 결론이 아니다.

> 📝 <span class="notion-color-blue_background"><strong>Animal-specific representation</strong></span>
> 종마다 신체 구조 및 행동 속도가 다르다는 점은 본 논문의 동기와 기존 연구 관심사를 연결한다. 다만 범용 V-JEPA 등으로 해결 가능한지 검증하지 않고 동물 전용 encoder의 필요성을 주장할 수는 없다. Species-agnostic motion과 species-agnostic behavior는 서로 다른 일반화 문제다.

## 8. What I Can Apply

### 아이디어 1. Motion-supervised Video Representation (제안)

Training: Raw Video → Video Encoder; segmentation/point tracking으로 생성한 motion target은 auxiliary supervision으로만 사용.

Inference: Raw Video → Motion-aware Encoder → Behavior Representation. 추론 단계에서 segmentation 및 tracking을 제거하는 것이 목표다. 학습 데이터의 pseudo-label 오류는 여전히 남는다.

### 아이디어 2. Temporal Order / Granularity Pilot (제안)

| Condition     | 검증 목적               |
| ------------- | ------------------- |
| Ordered       | 정상 시간 구조            |
| Local shuffle | 미세 시간 순서 민감도        |
| Block shuffle | 국소 움직임 유지, 장기 순서 교란 |
| Reverse       | 시간 방향의 영향           |
| Mean pooling  | 순서 불변 baseline      |

같은 영상과 같은 encoder에서 평가하고 행동 label이 실제로 변하는 transformation은 별도로 해석한다. Shuffle의 distribution shift를 시간 정보 손실과 구분해야 한다.

### 아이디어 3. Motion Prediction vs Behavior Understanding (제안)

동일 데이터로 static feature, V-JEPA video feature, observed trajectory feature, forecasting-pretrained feature를 frozen linear probe로 비교한다. 입력 정보, pretraining 데이터 및 연산량 차이를 통제하거나 명시한다. 예측 성능과 행동 인식 성능의 상관관계를 분석하되 causal effect로 단정하지 않는다.

## 9. Next Step

- [ ] DDPM / DDIM / DiT의 기본 구조와 clean-target prediction, AdaLN 정리.

- [ ] Johansson (1973) biological motion, BootsTAPIR, Track2Act, WHN 확인.

- [ ] BAMS 및 VAME 정독: 미래 순서와 distribution objective, temporal scale별 ablation 확인.

- [ ] MABe22와 BEAST 평가 protocol을 바탕으로 V-JEPA 비교 계획 검토.

- [ ] Segmentation 및 tracking 품질 의존성을 검증할 최소 실험 설계.

- [ ] Motion/behavior representation 연구의 기존 선행연구와 차별점 추가 확인.
