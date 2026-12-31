---
title: "[Reading Note] WildFin: An In-the-Wild Video Dataset for Fish Behavioral Recognition"
slug: "wildfin-fish-behavioral-recognition"
generated: true
status: "completed"
domain: 
  - "Animal Behavior"
  - "Action Recognition"
  - "Computer Vision"
summary: "고정 카메라로 어군을 촬영한 CoralCam과 다이버가 개별 어류를 따라가며 촬영한 FishFollow를 공개하고, 두 환경에서 이미지·비디오 모델의 프레임별 행동 분류 성능을 비교한다."
type: "paper-review"
researchFields: 
  - "Video Understanding"
  - "Computer Vision"
featured: true
methods: 
  - "Tracking"
  - "Classification"
  - "Model Evaluation"
date: "2026-12-30"
paperUrl: "https://arxiv.org/abs/2608.21281"
otherSources: 
  - "https://team-wildfin.github.io/"
notion: "https://app.notion.com/p/Reading-Note-WildFin-An-In-the-Wild-Video-Dataset-for-Fish-Behavioral-Recognition-44614b84a0f28066a13bdf4a837958be"
---

<!-- This file is generated from Notion. Do not edit directly. -->

각 논문에는 다음 질문에 대한 짧은 답을 남기면 좋겠습니다.

- <strong>왜 읽는가?</strong> 내 문제 정의, baseline, 방법 설계, 평가 중 어디에 필요한가?

- <strong>무엇을 해결했는가?</strong> 기존 방법의 어떤 실패를 다뤘는가?

- <strong>왜 해결되는가?</strong> 핵심 아이디어가 어떤 가정에 의존하는가?

- <strong>무엇이 남았는가?</strong> Conclusion·Limitation에서 제시한 미해결 문제는 무엇인가?

- <strong>내가 검증할 수 있는가?</strong> 필요한 데이터·코드·연산 자원이 있는가?

## Paper Information

> <strong>Title:</strong> [WildFin: An In-the-Wild Video Dataset for Fish Behavioral Recognition](https://openreview.net/forum?id=LwHoNviVyB)
>
> <strong>Authors:</strong> Abigail G. Grassick¹, Jerome Tze-Hou Hsu¹, Ethan Lin¹, Ziang Liu¹, Max Whitton¹, Madelyn Hair², Liam Gutierrez², Haozheng Yu¹, Kristin Branson³, Vivek Jayaraman³, Michael A. Gil², Andrew M. Hein¹, Jennifer J. Sun¹ (앞 세 명 공동 제1저자)
>
> <strong>Affiliation:</strong> ¹ Cornell University · ² University of Colorado Boulder · ³ HHMI Janelia Research Campus
>
> <strong>arXiv ID:</strong> [2608.21281v2](https://arxiv.org/abs/2608.21281v2) — WildFin: An In-the-Wild Dataset for Fish Behavioral Recognition
>
> <strong>Topic:</strong> Fish Behavior Recognition, Underwater Video Analysis, Frame-Level Action Classification, Vision Foundation Models, Dataset Benchmarking
>
> <strong>Venue:</strong> [ECCV 2026 Workshop on Marine Vision (MARINE)](https://lab.jenjsun.com/publications.html) · Oral Presentation
>
> <strong>Pages:</strong> [1–31](https://arxiv.org/pdf/2608.21281v2) (arXiv v2, 부록 포함)

## 1. One-line Summary

WildFin은 야생 어류의 행동을 개체별·프레임별로 분류하는 벤치마크로, <strong>돌진을 당하는 순간에는 연속 프레임이 얼마나 중요한지, 서식지처럼 한 장으로도 알 수 있는 정보는 무엇인지</strong> 비교할 수 있다.

## 2. Problem

수중 카메라로 몇 시간씩 촬영할 수 있어도 수십 마리 중 누가 언제 무엇을 했는지 판독하려면 전문가가 필요하다. 특히 입을 벌리는 짧은 순간과 수분간 이어지는 먹이 탐색을 같은 시간 해상도로 기록해야 한다.

> 💬 <span class="notion-color-blue_background"><strong>여기서 pivotal models는 무슨 뜻이고 왜 중요할까?</strong></span>
> 여기서 <strong>pivotal models</strong>는 생태·신경과학의 중요한 연구 대상인 모델 생물을 뜻한다. 예를 들어 다른 개체가 접근했을 때 물고기가 언제 몸을 틀어 피했는지 알아야 외부 자극과 반응의 관계를 연구할 수 있다. 그래서 행동의 종류와 함께 시점과 개체 ID가 중요하다.

### 2.1. Related Works

<strong>2.1.1. Video analysis and vision foundation models</strong>

요즘 패러다임 자체가 task-specific 한 모델을 활용하는 것이 아니라 vision-based foundation model을 어떻게 활용할 것인가에 초점을 맞춘다.

현대의 video foundation 모델은 attention mechanisms 나 temporal masking를 활용해서 temporal modeling을 다룬다.

⇒ 이 논문에서는 fish behavior classification in in-situ underwater video의 과제를 수행하기 위해 VideoMAE, DINOv3, V-JEPA 2를 활용한다.

VideoMAE는 가려진 시공간 패치의 픽셀을 복원하고 V-JEPA 2는 가린 영역의 특징 표현을 예측하도록 사전학습한다. WildFin에서는 두 모델에 연속 영상을 주고, DINOv3와 ResNet50에는 단일 프레임을 줬다. 따라서 모델 간 차이에는 입력 길이와 사전학습 방식의 영향이 함께 들어간다.

<strong>2.1.2. Methods and Datasets for Underwater Imagery</strong>

수중 데이터셋에 대해 관심은 높아지고 있지만 대부분은 영상이 아닌 정적 이미지이다.

detecting, classifying, and segmenting marine animals와 같은 태스크를 위한 데이터셋은 많지만 comprehensive behavior annotations를 담은 데이터셋은 거의 없다

⇒ Behaviour Annotation이 담긴 데이터셋은 잘 없다

> 💬 <span class="notion-color-blue_background"><strong>수중 영상의 후방 산란이나 화질 저하를 다룬 모델이 있을까?</strong></span>
> [Sea-thru](https://openaccess.thecvf.com/content_CVPR_2019/papers/Akkaynak_Sea-Thru_A_Method_for_Removing_Water_From_Underwater_Images_CVPR_2019_paper.pdf)는 거리 정보를 이용해 후방 산란과 빛의 감쇠를 추정한다. [UnDIVE](https://openaccess.thecvf.com/content/WACV2025/papers/Srinath_UnDIVE_Generalized_Underwater_Video_Enhancement_using_Generative_Priors_WACV_2025_paper.pdf)는 수중 비디오의 화질과 프레임 간 일관성을 다룬다. WildFin에서의 효과는 미검증이다. 같은 트랙의 원본과 보정본을 비교해 입 주변의 미세한 변화가 보존되는지 Feeding F1로 확인해 볼 수 있다.
>
> ![Notion image](/notion-assets/wildfin-fish-behavioral-recognition/44614b84a0f28097a71ce2fa3c696728.png)
>
> ![Notion image](/notion-assets/wildfin-fish-behavioral-recognition/44614b84a0f280e2aa0eff404818f6b1.png)
>
> [https://openaccess.thecvf.com/content&#95;CVPR&#95;2019/papers/Akkaynak&#95;Sea-Thru&#95;A&#95;Method&#95;for&#95;Removing&#95;Water&#95;From&#95;Underwater&#95;Images&#95;CVPR&#95;2019&#95;paper.pdf](https://openaccess.thecvf.com/content_CVPR_2019/papers/Akkaynak_Sea-Thru_A_Method_for_Removing_Water_From_Underwater_Images_CVPR_2019_paper.pdf)
>
> ![Notion image](/notion-assets/wildfin-fish-behavioral-recognition/44614b84a0f280959e9dd1e2d6e74444.png)
>
> [https://openaccess.thecvf.com/content/WACV2025/papers/Srinath&#95;UnDIVE&#95;Generalized&#95;Underwater&#95;Video&#95;Enhancement&#95;using&#95;Generative&#95;Priors&#95;WACV&#95;2025&#95;paper.pdf](https://openaccess.thecvf.com/content/WACV2025/papers/Srinath_UnDIVE_Generalized_Underwater_Video_Enhancement_using_Generative_Priors_WACV_2025_paper.pdf)

<strong>2.1.3. Computer vision for animals</strong>

Computer vision for animals는 Computer Science와 Biology의 교집합이고 scalable analysis of in-situ animal behavior, movement, and species interactions를 가능하게 한다. 또한 neuroscience, behavioral analysis, and ecology에 기여하고 있다.

실험실 환경이 아니라 실제 자연에서의 행동 데이터 수집에서 다음과 같은 해결해야할 문제점이 발생한다고 한다.

- highly variable lighting

- unrestricted camera viewpoints

- visually cluttered or occluded backgrounds.

MammAlps가 그나마 이런 어려움을 보여주었지만 수중 환경은 dynamic illumination, varying turbidity, and poor contrast등 더 어려운 요소들이 존재한다. + 애초에 CV 분야에서 물고기가 그렇게 표준적인 대상이 아니다 ⇒ 일관된 해부학적 기준점이 부족하고, 빛을 반사하거나 반투명한 신체를 가진 경우가 많으며, 매우 다양한 신체 형태와 움직임 특성을 가지고 있기 때문

행동의 시간축에서의 다양성도 어렵게 하는 요소이다. ⇒ 물고기는 장시간 지속되는 먹이 탐색 행동부터 1초 미만의 순간적인 도피 동작까지 다양한 행동을 보이기 때문

> <strong>Temporal Scale Variability</strong>

또한 CV 분야에서 동물 행동이 어려운 이유는 극도로 불균형하다는 점에 있다. 평범한 행동이 지배적이고 드물지만 생태학적으로 가치있는 것들이 별로 없기 때문이다. <span class="notion-color-blue"><strong>(Long-tailed Distribution)</strong></span>

CalMS21, Fly vs Fly, MammAlps에서도 이런 문제가 발생한다고 한다.

2.1.4. Datasets in Animal Behaviour

> 💬 <span class="notion-color-blue_background"><strong>동물 행동 데이터셋을 TAS에 쓰려면 어떤 라벨이 필요할까?</strong></span>
> <strong>TAS(Temporal Action Segmentation)에 쓸 수 있는지 판단하는 기준</strong>은 같은 개체를 시간순으로 따라갈 수 있고, 행동이 언제 시작하고 끝나는지 복원할 수 있는가이다. 영상에서 뽑은 이미지에 물고기 박스만 있으면 탐지기 학습까지 가능하다.

<strong>수중 이미지 데이터셋</strong> · 규모는 각 논문 또는 공개본 기준이며 지표는 과제별 평가 예시다.

| 데이터셋                                                            | 규모와 라벨                                        | 활용 과제와 지표                    |
| --------------------------------------------------------------- | --------------------------------------------- | ---------------------------- |
| [FathomNet](https://www.nature.com/articles/s41598-022-19939-2) | 2022년 7월 기준 84,454장, 위치 주석 175,873개           | 해양 생물 탐지 AP, 종 분류 정확도        |
| [DeepFish](https://arxiv.org/abs/2008.12603)                    | FishClf 39,766장, FishLoc 3,200장, FishSeg 620장 | 출현 분류 정확도, 개체 수 MAE, 분할 mIoU |
| [MarineInst20M](https://github.com/zhengziqiang/MarineInst)     | 이미지 242만 장, 마스크 1,920만 개                      | 개체 분할 mask AP, 개체 crop 생성    |
| [OzFish](https://github.com/open-AIMS/ozfish)                   | 약 8만 crop, 박스 4.5만 개, 507종                    | 종 분류 Top-1, 탐지 AP            |
| [Brackish](https://vap.aau.dk/the-brackish-dataset/)            | 14,674장 중 12,444장에 대상 박스 존재                   | 가시성에 따른 탐지 성능 비교, mAP        |

> 💬 <span class="notion-color-blue_background"><strong>FathomNet, DeepFish, MarineInst20M으로 TAS를 바로 학습할 수 있을까?</strong></span>
> WildFin 서론에서 언급한 두 자료는 FathomNet과 DeepFish다. 위 다섯 자료는 위치 추정이나 수중 특징 학습에 쓸 수 있지만, 이 라벨만으로는 행동 경계를 지도학습할 수 없다.

<strong>동물 행동 데이터셋</strong> · 개체별 연속 라벨과 클립 단위 분류를 구분해서 보기

| 데이터셋                                                                                                                                                                 | 규모와 관찰 단위                                       | 과제와 지표 예시                               |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------- | --------------------------------------- |
| [CalMS21](https://arxiv.org/abs/2104.02710)                                                                                                                          | 마우스 두 마리의 pose, 라벨 100만 프레임 이상과 미라벨 600만 프레임    | 프레임별 사회 행동 분류 F1·mAP                    |
| [Fly vs Fly](https://data.caltech.edu/records/zrznw-w7386)                                                                                                           | 초파리 한 쌍, 22시간, 상호작용 10종과 자세 궤적                  | 행동 시점 검출, 클래스별 AP·mAP                   |
| [PAIR-R24M](https://datasetcatalog.nlm.nih.gov/dataset?q=0002627691)                                                                                                 | 쥐 18쌍, 24개 시점, RGB 2,430만 프레임과 3D 모션 캡처         | 3D 자세 추정, 관절 위치 오차(MPJPE). 행동 라벨 별도 필요  |
| [Bar et al.](https://shir3bar.github.io/larval-fish-page/)                                                                                                           | 자어 영상 37개, 약 2,900만 프레임에서 선별한 4,563개 클립         | 순간 포식 동작 검출, Precision–Recall 곡선        |
| [ChimpACT](https://github.com/ShirleyMaxx/ChimpACT)                                                                                                                  | 침팬지 영상 163개, 160,500프레임, 박스·ID·자세·행동            | 추적 IDF1, 행동 mAP. 개체와 행동 연결에 참고          |
| [MammAlps](https://openaccess.thecvf.com/content/CVPR2025/papers/Gabeff_MammAlps_A_Multi-view_Video_Behavior_Monitoring_Dataset_of_Wild_Mammals_CVPR_2025_paper.pdf) | 야생 포유류 영상 14시간 이상, 개체 트랙 8.5시간, 단일 개체 클립 6,135개 | 종·행동 분류, 여러 시점의 장기 사건 이해, F1·mAP        |
| [KABR](https://imageomics.org/KABR/)                                                                                                                                 | 드론으로 기린·얼룩말을 따라간 개체별 영상 10시간 이상, 프레임별 행동 8종     | 행동 분류 mAP. CoralCam처럼 개체 중심 입력을 만들 때 참고 |

> 💬 <span class="notion-color-blue_background"><strong>2025–2026년 CVPR·ICCV·ECCV에서는 어떤 논문이 이 데이터셋을 사용했나?</strong></span>
> - [SciVid · ICCV 2025](https://openaccess.thecvf.com/content/ICCV2025/papers/Hasson_SciVid_Cross-Domain_Evaluation_of_Video_Models_in_Scientific_Applications_ICCV_2025_paper.pdf)는 CalMS21과 Fly vs Fly에서 동결한 비디오 모델에 동일한 예측 모듈을 붙여 mAP를 비교했다. WildFin에서 backbone과 head의 효과를 분리할 때 참고할 만하다.
>
> - [MammAlps · CVPR 2025](https://openaccess.thecvf.com/content/CVPR2025/papers/Gabeff_MammAlps_A_Multi-view_Video_Behavior_Monitoring_Dataset_of_Wild_Mammals_CVPR_2025_paper.pdf)는 데이터셋을 공개하면서 개체별 행동과 여러 카메라에 걸친 사건을 별도로 평가했다. 같은 개체의 짧은 동작과 장면 전체의 사건을 구분하는 예다.
>
> - [Language Does Matter · CVPR 2026](https://openaccess.thecvf.com/content/CVPR2026/papers/Zhou_Language_Does_Matter_for_Cross-Domain_Few-Shot_Visual_Feature_Enhancement_CVPR_2026_paper.pdf)는 DeepFish를 소수의 예시로 새 환경에 적응하는 객체 탐지 실험에 사용했다. 시간축 행동 평가는 포함하지 않는다.

## 3. Method

### 3.1. Dataset

![Notion image](/notion-assets/wildfin-fish-behavioral-recognition/44614b84a0f2806e9b7eecb140a417d6.png)

Source: Original Document

3.1.0. Data Curation and Annotation

> The primary task defined by WildFin is <span class="notion-color-blue"><strong>frame-level, multi-label behavior classification</strong></span>: given a video clip and a tracked individual, assign a behavioral label to every frame.

> 💬 <span class="notion-color-blue_background"><strong>WildFin은 어떤 데이터셋을 만들었나?</strong></span>
> 고정 카메라로 여러 개체를 담은 <strong>CoralCam</strong>과 다이버가 한 개체를 따라가는 <strong>FishFollow</strong>를 공개했다. 두 데이터셋 모두 대상 개체의 행동을 프레임별로 기록한다.

| 구분           | CoralCam                      | FishFollow                        |
| ------------ | ----------------------------- | --------------------------------- |
| 영상 길이        | 1.2시간                         | 8시간                               |
| 데이터 규모       | 213개 개체 Track                 | 81개 영상                            |
| 카메라          | 고정                            | 이동                                |
| 관찰 방식        | 다개체 관찰                        | 특정 개체 집중 관찰                       |
| 개체 탐지 결과     | 제공                            | 대상 박스·마스크 없음                      |
| 전문가 검증 Track | 제공                            | 별도 추적 없이 직접 주석                    |
| 배경 변화        | 상대적으로 적음                      | 상대적으로 많음                          |
| 주요 난점        | 가림, 개체 구분                     | 카메라 움직임, 배경 변화                    |
| 적합한 연구       | Multi-agent Behavior Analysis | Fine-grained Behavior Recognition |

![Notion image](/notion-assets/wildfin-fish-behavioral-recognition/44614b84a0f280a28c39eaa3ca7baa92.png)

Source: Original Document

행동마다 지속 시간이 다르다. 60fps에서 연속 16프레임은 약 0.27초다. 순간적인 입 움직임은 볼 수 있어도, 먹이를 찾다가 다른 장소로 이동하는 과정 전체를 한 번에 보기는 어렵다.

3.1.1. CoralCam : stationary multi-agent reef recordings

퀴라소 산호초 12곳에 고정한 GoPro로 촬영했다. 수심 3–5m, 1080p·60fps, 총 258,998프레임이다. 한 화면에 수십~수백 마리가 있어 아래 순서로 라벨링했다.

1. <strong>Detection</strong> — 전문가가 3종에 대해 박스 21,116개를 표시했다. 이 데이터로 학습한 YOLOv8의 AP@0.5는 74.5%였다.

2. <strong>Tracking</strong> — BoT-SORT로 프레임별 박스를 연결했다. 전문가가 길게 이어지는 트랙 213개를 선별하고 박스와 개체 ID를 검수했다.

3. <strong>Behavior</strong> — 선별한 개체의 crop을 보며 프레임별로 주석을 달았다. 입이 가려져 판단할 수 없는 경우를 따로 기록했다. 일부 영상에서 주석자 간 F1은 0.74였다.

> 💬 <span class="notion-color-blue_background"><strong>CoralCam에서 실제로 평가한 라벨은 무엇인가?</strong></span>
> 부록의 실제 F1 표에는 Mouth Not Visible, Feeding, Being Charged가 나온다. Being Charged는 다른 물고기가 대상 개체를 향해 돌진하는 상황이다. 행동 목록에 있는 C-turn(몸을 C자로 굽히는 놀람 반응)은 이 세 열에 없다.

> 💬 <span class="notion-color-blue_background"><strong>COCO 형식이란? 박스만으로 개체를 추적할 수 있을까?</strong></span>
> [COCO 형식](https://github.com/cocodataset/cocoapi/issues/102)은 JSON에서 이미지 목록(images), 종류 목록(categories), 개별 주석(annotations)을 ID로 연결한다. bbox의 네 값은 왼쪽 위 x, y와 너비, 높이다. 행동 분석에는 프레임 번호와 track ID를 이용해 이 박스가 어느 개체의 행동과 연결되는지도 알아야 한다.
>
> > COCO segmentation format seems to be a list which contains multiple polygons.

3.1.2. FishFollow : mobile focal-follow videos

다이버가 앵무고기류나 양쥐돔류 한 마리를 따라가며 촬영한 4K·60fps 영상 81개, 총 1,799,894프레임이다. 시작할 때 손으로 대상을 가리킨다. 이후 <strong>별도의 탐지·추적 단계나 대상 박스·마스크 없이 전체 화면</strong>을 보며 라벨링했다.

- BORIS에서 행동의 시작·종료 시점을 기록하고 프레임별 라벨로 변환한 뒤 전문가가 검토했다. 영상의 35%는 두 번째 전문가가 독립적으로 주석을 달았다.

- 20개 항목에는 서식지(산호·모래 등), 이동·정지, 물어뜯는 위치, 단독·사회적 먹이 탐색, 공격을 한 쪽과 받은 쪽, 대상 변경·시야 이탈 등이 포함된다.

- 예를 들어 산호 지형에서 혼자 먹이를 찾는 동안 Coral Habitat과 Solo Foraging이 동시에 성립할 수 있다. <strong>한 프레임에 여러 항목이 켜지는 multi-hot 출력</strong>이 필요한 이유다.

### 3.2. Benchmark protocol

- <strong>분할</strong> — 촬영 장소·날짜가 겹치지 않도록 약 7:3으로 나눴다. CoralCam은 트랙 150/63개, FishFollow는 영상 57/24개가 train/test다. train의 10%를 validation으로 떼어 40 epoch 중 validation mAP가 가장 높은 체크포인트를 골랐다.

- <strong>입력</strong> — <span class="notion-color-blue"><strong>CoralCam은 개체 crop</strong></span>, <span class="notion-color-blue"><strong>FishFollow는 전체 화면</strong></span>에서 출발한다. 두 경우 모두 resize와 center crop을 거쳐 <span class="notion-color-blue"><strong>224×224</strong></span>로 맞춘다. 이미지 모델은 한 장, 비디오 모델은 건너뛰지 않고<span class="notion-color-blue"><strong> 연속 16장</strong></span>을 본다.

- <strong>학습</strong> — backbone을 동결하고 특징을 미리 추출한다. 토큰을 균등 평균하거나 학습 가능한 query 하나로 가중합한 뒤 2층 MLP로 분류한다. ResNet50은 전체 fine-tuning도 비교했다.

- <strong>불균형</strong> — 각 행동과 행동 없음(null)이 같은 확률로 뽑히도록 샘플링한다. 이 조건에서 BCE와 쉬운 예시의 손실 비중을 낮추는 focal loss를 비교했다.

- <strong>평가</strong> — 클래스별로 F1·precision·recall을 구해 각각 평균한다. 주 결과는 정답 주변 ±7프레임(60fps에서 약 ±0.12초)을 허용한다. 예를 들어 100번 프레임이 정답이면 105번의 예측도 허용 범위 안이다. 구간 전체의 겹침을 재는 IoU와는 다르다.

> 💬 <span class="notion-color-blue_background"><strong>CoralCam에서는 한 마리만 잘라서 모델에 넣었나?</strong></span>
> 그렇다. CoralCam은 검증한 트랙을 따라 <strong>한 개체를 잘라낸 이미지나 영상</strong>을 쓴다. FishFollow는 다이버가 따라가는 대상이 이미 정해져 있어 <strong>전체 화면</strong>을 입력으로 쓴다.

## 4. Key Idea

![Notion image](/notion-assets/wildfin-fish-behavioral-recognition/44614b84a0f28036b4bcea45b5fc774b.png)

Source: Original

> 기존의 데이터셋에 비해 어떤 부분이 유용하고 모델 평가 파이프라인을 어떤 식으로 짜면 좋을지에 대해 나타냄

> 💬 <span class="notion-color-blue_background"><strong>WildFin에서 행동 인식이 어려운 이유는?</strong></span>
> - 빠르게 움직이는 개체
>
> - 미묘한 행동 간 차이(예: 섭식과 공격 행동)
>
> - 드물게 발생하는 행동
>
> - 수중 영상 특유의 심각한 시각적 방해 요소

> The challenges to this problem include: fast-moving subjects, subtle behaviors (e.g., grazing vs. aggression), rare behaviors, and severely obstructive visual conditions unique to underwater imagery, including dynamic illumination, back-scatter, and variable water clarity &#91;32, 46, 52&#93;.

⇒ 아래처럼 일반화해서 볼수도 있다

- <strong>Fine-grained Behavior Recognition:</strong> 섭식과 바닥 쪼기처럼 유사한 행동 구분

- <strong>Long-tailed Behavior Recognition:</strong> 드물게 발생하는 행동의 인식

- <strong>Environmental Robustness:</strong> 조명, 가림, 촬영 환경 변화에 강건한 행동 인식

> WildFin was collected using standard ecological field protocols; thus, it captures the complexities (e.g. dynamic lighting, occlusions, and varied perspectives) that <span class="notion-color-blue"><strong>current models must overcome to be useful for scientific discovery.</strong></span>
>
> 본문에서도 이런 과제가 앞으로 모델들이 해결해야할 것이라고 명시한다

## 5. Result

![Notion image](/notion-assets/wildfin-fish-behavioral-recognition/44614b84a0f28071af82d723035313bd.png)

![Notion image](/notion-assets/wildfin-fish-behavioral-recognition/44614b84a0f2809480bafd3f9aa3495d.png)

Source: Original Document

### 5.1. 이미지 모델과 비디오 모델 비교

> 💬 <span class="notion-color-blue_background"><strong>시간 정보는 어느 행동에서 효과가 컸나?</strong></span>
> CoralCam에서 돌진을 당하는 행동을 구별할 때 차이가 가장 컸다. 입 모양이나 서식지처럼 한 장에 단서가 보이는 경우에는 이미지 모델도 경쟁력이 있었다.
>
> 각 backbone에서 가장 높은 F1을 낸 설정끼리 비교한 결과다. 모든 모델의 pooling과 loss가 동일한 조건은 아니다.

- <strong>CoralCam</strong> — VideoMAE-L의 macro-F1은 0.450, DINOv3-L은 0.329였다. 두 모델의 Aggression은 0.332 대 0.007로 크게 벌어졌지만 Biting은 0.510 대 0.490이었다. 입의 모양은 한 장에서도 보이고, 돌진은 두 개체 사이 거리가 빠르게 줄어드는 과정을 봐야 구분하기 쉽다.

- <strong>FishFollow</strong> — 전체는 VideoMAE-L 0.387, DINOv3-L 0.380으로 차이가 0.007이다. Habitat은 DINOv3-L이 0.594로 더 높았다. VideoMAE-L도 Social 0.121, Bites 0.149에 그쳤다. 전체 점수만 보면 상호작용 인식의 어려움이 가려진다.

- <strong>ResNet50</strong> — 동결에서 전체 미세조정으로 바꾸면 CoralCam은 0.286 → 0.358, FishFollow는 0.361 → 0.321이다. CoralCam에서도 Aggression은 여전히 0이다. 작은 CNN을 비교군에 넣되 행동별로 볼 필요가 있다.

### 5.2. Pooling과 클래스 불균형

> 💡 <span class="notion-color-yellow_background"><strong>토큰을 하나로 모으는 과정이 성능 병목일까?</strong></span>
> <strong>CoralCam에서 focal loss를 고정</strong>하고 부록의 동일 모델 두 행을 비교했다.
>
> | Backbone   | Mean → Cross-Attention | macro-F1 변화 |
> | ---------- | ---------------------- | ----------- |
> | VideoMAE-L | 0.230 → 0.450          | +0.220      |
> | V-JEPA 2-L | 0.356 → 0.097          | −0.259      |
>
> 같은 특징을 어떻게 모으느냐에 따라 결과가 크게 달라진다. 저자는 V-JEPA 2가 여러 토큰에 정보를 분산해 담기 때문에 한 query가 일부 토큰에 집중하면 단서를 놓칠 수 있다고 추정한다. 시간축을 한 벡터로 압축하는 것 자체가 병목인지는 이 비교만으로 알 수 없다.

<strong>Focal loss도 모델별로 다르다.</strong> CoralCam에서 attention을 고정하면 BCE → focal 전환 시 VideoMAE-B는 0.362 → 0.288, VideoMAE-L은 0.261 → 0.450이다. 저자가 제시한 희귀 공격 행동 과적합 가설을 모든 VideoMAE에 적용하기는 어렵다.

<strong>별도 탐지 실험</strong>은 train/val/test 70/20/10으로 나눴다. RT-DETR-L이 AP@0.5 0.807, AP@0.75 0.525, mAP@&#91;0.5–0.95&#93; 0.477로 가장 높았다. 트랙 생성에 사용한 YOLOv8과 구분해서 볼 것.

## 6. Limitation

<strong>CoralCam에서 잘 추적되는 개체가 행동 데이터에 남는다.</strong> 가까운 개체는 종을 혼동하는 경우가 많고, 작고 먼 개체는 탐지 단계에서 누락되기 쉽다. 길고 가림이 적은 트랙을 고르면 급격히 방향을 바꾸거나 돌진하는 순간에 추적이 끊긴 사례가 빠진다. 전체 프레임에서 Feeding은 0.85%, Being Charged는 0.081%, C-turn은 0.014%에 불과하다.

> 💬 <span class="notion-color-blue_background"><strong>화면 일부만 정답을 만들면 전체 추적 성능을 평가할 수 있을까?</strong></span>
> 검증된 213개 트랙만으로 장면 전체의 추적 성능을 평가할 수 없다. 화면 일부만 정답을 만들어도 경계 밖으로 나갔다가 들어온 개체의 ID가 유지됐는지 놓칠 수 있다. 행동 F1은 선별된 트랙이 주어졌을 때의 점수다.

<strong>FishFollow에서는 누구의 행동인지 모호하다.</strong> 옆 물고기가 먹이를 물어도 모델은 화면 안에 섭식이 있었다는 이유로 대상의 섭식으로 예측할 수 있다. 카메라 중앙에 항상 대상이 있다는 가정도 가림이나 방향 전환에서 깨진다.

<strong>행동 경계에는 사람 사이에도 오차가 있다.</strong> FishFollow의 주석자 간 F1은 허용 오차 0.25초에서 0.78이다. 0.5초에서는 본문 0.93과 부록 평균 0.86(중앙값 0.916)이 일치하지 않는다. 허용 폭을 넓히면 일치도가 오른다는 경향만 해석하고, 모델 평가의 ±7프레임과 구분한다.

## 7. Connection to My Research

> 💡 <span class="notion-color-yellow_background"><strong>CoralCam에 Broiler 연구처럼 전체 화면을 넣어도 될까?</strong></span>
> 먼저 출력의 단위를 정해야 한다. 같은 프레임에서 A는 먹이를 먹고 B는 공격을 받을 수 있다. 화면 전체에 행동 벡터 하나만 출력하면 어느 개체의 행동인지 구분할 수 없다. 선별되지 않은 물고기는 행동 라벨이 없어서 화면 전체의 음성 예시로 간주하기도 어렵다.
>
> <strong>개체별 TAS라면 Turkey 연구에서 메모한 two-stage 방식</strong>을 먼저 시도할 수 있다.
>
> 1. 검증된 track으로 대상을 고정하고
>
> 2. 그 개체의 시간순 특징에서 매 프레임의 행동을 예측한다.
>
> > 전체 화면을 활용할 때도 대상 bbox를 표시하거나 해당 영역의 특징을 따로 뽑아 주변 맥락과 결합한다. 이때 주변 개체의 접근이 Being Charged 인식에 도움이 되는지 볼 수 있다.

## 8. What I Can Apply

> 💡 <span class="notion-color-yellow_background"><strong>입력 범위와 시간축 압축의 영향을 어떻게 분리해 검증할까?</strong></span>
> 1. 동일한 CoralCam 트랙에서 개체 crop → 주변까지 확장한 crop → 전체 화면과 대상 박스를 비교한다. 같은 모델과 시간 길이를 쓰고 Feeding과 Being Charged의 F1을 나눠 본다.
>
> 2. 입력 범위를 고정하고 mean, cross-attention, 시간 순서를 유지한 특징 시퀀스와 temporal head를 비교한다. 마지막 조건은 공간축만 먼저 pooling하고 시간별 예측을 남긴다.
>
> 3. 원 논문의 ±7프레임 macro-F1과 정확히 일치해야 하는 0프레임 F1을 함께 보고한다. 구간 지속시간도 평가하려면 클래스별 연속 양성 프레임을 구간으로 묶고, 같은 클래스끼리 일대일 매칭해 segmental F1@IoU 0.1/0.25/0.5를 추가한다. 동시 행동은 그대로 유지한다.

## 9. Next Step

- [ ] [WildFin 공개 자료](https://team-wildfin.github.io/)에서 원본 프레임·박스·track ID·행동을 한 트랙에 맞춰 시각화한다. 특히 부록의 Mouth Not Visible, Feeding, Being Charged가 본문의 Biting·Aggression 집계와 어떻게 연결되는지 확인한다.

- [ ] CoralCam에서 단일 프레임 DINOv3-L과 16프레임 VideoMAE-L을 먼저 재현한다. 후자는 attention + focal에서 macro-F1 0.450이 기준이다. 비용이 제한되면 ResNet50과 VideoMAE-B도 비교 후보로 둔다.

- [ ] 동결 특징을 저장해 head 비교에 재사용한다. 저자 기준 A6000/H100에서 backbone 하나의 특징 추출은 CoralCam 약 3 GPU시간, FishFollow 약 20 GPU시간, head 학습은 실험당 약 1–10 GPU시간이었다.

- [ ] 같은 test 트랙에서 예측이 틀린 구간을 가림, 주변 개체 혼동, 행동 경계 오차로 나눈다. 어느 오류가 줄었는지 확인한 뒤 자동 추적 입력으로 확장한다.
