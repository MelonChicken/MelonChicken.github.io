---
title: "[Reading Note] Temporal Correlation Vision Transformer for Video Person Re-Identification"
slug: "reading-note-temporal-correlation-vision-transformer-for-video-person-re-identification"
generated: true
status: "completed"
domain: 
  - "Re-Identification"
type: "paper-review"
researchFields: 
  - "Video Understanding"
  - "Computer Vision"
featured: false
methods: 
  - "re-identification"
date: "2026-11-19"
paperUrl: "https://ojs.aaai.org/index.php/AAAI/article/view/28424"
notion: "https://app.notion.com/p/Reading-Note-Temporal-Correlation-Vision-Transformer-for-Video-Person-Re-Identification-42014b84a0f2801f98f3cd3372ece853"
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

> <strong>Title:</strong> [Temporal Correlation Vision Transformer for Video Person Re-Identification](https://ojs.aaai.org/index.php/AAAI/article/view/28424?utm_source=chatgpt.com)
>
> <strong>Authors:</strong> Pengfei Wu, Le Wang, Sanping Zhou, Gang Hua, Changyin Sun
>
> <strong>Affiliation:</strong>
>
> - Xi'an Jiaotong University, China (Pengfei Wu, Le Wang, Sanping Zhou)
>
> - Wormpex AI Research (Gang Hua)
>
> - Anhui University, China (Changyin Sun)
>
> <strong>arXiv ID:</strong> 확인되지 않음 (AAAI 공식 공개본 이용 가능)
>
> <strong>Topic:</strong> Video Person Re-Identification, Vision Transformer, Temporal Correlation Attention, Feature Alignment, Occlusion Handling, Learnable Temporal Aggregation
>
> <strong>Venue:</strong> AAAI 2024 (38th AAAI Conference on Artificial Intelligence), Vol. 38, No. 6
>
> <strong>Pages:</strong> 6083–6091 (9 pages)
>
> <strong>DOI:</strong> [https://doi.org/10.1609/aaai.v38i6.28424](https://doi.org/10.1609/aaai.v38i6.28424?utm_source=chatgpt.com)
>
> <strong>Paper PDF:</strong> [https://ojs.aaai.org/index.php/AAAI/article/download/28424/28828](https://ojs.aaai.org/index.php/AAAI/article/download/28424/28828?utm_source=chatgpt.com)

### <strong>논문을 읽을 목적</strong>

<strong>핵심 연구 문제:</strong> Video Re-ID에서 프레임 간 Feature Misalignment 및 Occlusion으로 발생하는 특징 오염을 어떻게 완화할 것인가?

이 논문은 두 가지 모듈을 제안합니다.

- <strong>Temporal Correlation Attention (TCA):</strong> 프레임 간 특징을 정렬하고 시간적 상관관계를 활용하여 비대상 객체의 영향을 억제합니다.

- <strong>Learnable Temporal Aggregation (LTA):</strong> 모든 프레임을 동일하게 평균 내는 대신, 프레임별 특징의 완전성을 고려하여 가중 집계합니다.

현재 읽고 있는 CAViT 및 FGRA와 연결해서, <strong>프레임 간 정렬 문제와 오염된 프레임의 영향력을 줄이는 방법</strong>에 집중하면 좋겠습니다.

특히 TCA의 정렬 방식과 LTA의 프레임 가중치 계산 방식이 동물 영상에서도 타당한지 검토할 만합니다. 다만 사람 Re-ID에서의 성능 향상이 동물 영상으로 그대로 전이된다고 가정해서는 안 됩니다.

## <strong>Reading Note — TCViT (AAAI 2024)</strong>

논문 정리 | TCViT | FGRA·CAViT 후속 학습

<strong>논문:</strong> [Wu et al., AAAI 2024](https://ojs.aaai.org/index.php/AAAI/article/view/28424?utm_source=chatgpt.com)

## <strong>1. One-line Summary</strong>

Video Person Re-ID에서 프레임 간 특징을 정렬하고, 가려지거나 불완전한 프레임의 영향을 줄이기 위해 <em>Temporal Correlation Attention(TCA)과 Learnable Temporal Aggregation(LTA)</em>을 제안한 연구.

## <strong>2. Problem</strong>

Video Re-ID에서는 동일 인물이라도 프레임에 따라 모습이 달라지며, 특히 두 가지 문제가 발생함.

- <strong>Feature Misalignment:</strong> 사람의 움직임이나 Bounding Box 위치 변화로 동일한 신체 부위가 서로 다른 Patch에 나타남.

- <strong>Occlusion:</strong> 다른 사람이 가리면 비대상 객체의 특징이 섞이거나 식별에 필요한 정보가 사라짐.

기존 방법들은 프레임 간 관계를 학습하지만, 잘못 정렬된 특징이나 Occlusion을 충분히 억제하지 못할 수 있음.

또한 Mean Pooling은 모든 프레임을 동일하게 취급하므로 품질이 낮은 프레임도 최종 Video Embedding에 반영함.

### <strong>2.1 Related Works — 기존 접근과 남은 문제</strong>

원문의 Introduction과 Related Work를 기준으로 정리. 논문의 Related Work는 <strong>Video Person Re-ID</strong>와 <strong>Correlation Filtering</strong>의 두 축으로 구성됨.

<strong>① Video Person Re-ID: 시공간 관계를 어떻게 활용했는가?</strong>

기존 연구는 Optical Flow, RNN, Graph Convolution, 3D Convolution 등으로 프레임 사이의 관계를 학습함. TCViT의 Introduction은 이를 다음 두 흐름으로 구분함.

| 흐름        | 기본 방식                                                                                  | 원문이 지적하는 한계                                                           |
| --------- | -------------------------------------------------------------------------------------- | --------------------------------------------------------------------- |
| One-stage | 3D Convolution이나 Graph Network 등으로 시공간 특징을 함께 학습                                       | 가림·프레임 간 위치 불일치가 특징을 오염시킬 수 있음. 일부 Graph 기반 방법은 추가 Pose Estimator가 필요 |
| Two-stage | 프레임별 특징을 추출한 뒤 시간축으로 집계. CAViT(Wu et al., 2022), VRSTC(Hou et al., 2019) 등이 이 흐름으로 소개됨 | 프레임 내부의 가림을 완화하더라도, 집계 단계에서 프레임을 동일하게 취급하면 불완전한 프레임의 영향이 남을 수 있음      |

위 구분과 한계는 TCViT 저자들의 논문 내 설명이며, 모든 기존 방법이 동일한 제약을 가진다는 뜻은 아님.

<strong>② Misalignment·Occlusion: 무엇을 보정했는가?</strong>

| 대표 연구                                                                       | 핵심 접근                                                                                            | TCViT가 연결하는 문제                                                   |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------- |
| AP3D — Gu et al., 2020, ECCV                                                | 인접 프레임의 Feature Map을 중심 프레임에 맞게 재구성하여 특징 정렬                                                      | 정렬을 수행하는 것과 가림으로 섞인 비대상 특징을 억제하는 것은 별개의 문제                       |
| VRSTC — Hou et al., 2019, CVPR                                              | 가려지지 않은 프레임의 정보를 이용해 가려진 신체 부위 복원                                                                | 가림 복원과 프레임 사이의 정렬을 함께 고려할 필요                                     |
| Spatial-Temporal Correlation and Topology Learning — Liu et al., 2021, CVPR | Keypoint Estimator로 신체 부위의 Local Feature를 추출하고 프레임 간 대응 부위의 관계 학습                                | 추가 Pose Estimation에 의존하며, 대상과 가림 객체의 상대적인 움직임 차이를 직접 활용하는 접근은 아님 |
| Dense Interaction Learning — He et al., 2021, ICCV                          | CNN Feature Map을 수평 영역으로 나누고, Global Feature의 안내로 여러 규모·세분도의 Local Feature 사이 Dense Attention 수행 | 부위 간 상호작용을 학습하는 것에 더해, 어떤 특징이 실제 대상 인물에 속하는지 구분할 단서가 필요          |

TCViT 저자들은 기존 정렬·복원 접근이 두 문제 중 하나에 치우치거나, 프레임 간 상관관계로 두 문제를 암묵적으로 처리한다고 설명함. 이에 <strong>명시적인 Patch Alignment 이후, 대상과 비대상 인물의 Relative State 차이를 이용해 특징을 재가중</strong>하는 방향을 제시함.

<strong>③ Correlation Filtering: Tracking 기법을 정렬에 어떻게 가져왔는가?</strong>

| 연구 흐름                                                      | 기존 역할                                                 | TCViT에서의 활용                                                                               |
| ---------------------------------------------------------- | ----------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| Adaptive Correlation Filter — Bolme et al., 2010           | 목표 응답과 실제 응답의 오차를 줄이는 필터를 학습하여 객체 추적                  | 프레임 사이의 대상 위치 차이를 추정하는 기술적 배경                                                             |
| Circulant Structure·Kernel Method — Henriques et al., 2012 | Cyclic Shift로 학습 샘플을 구성하고 Kernel Method를 이용한 효율적인 추적  | KCF 기반 위치 편차 계산의 기반                                                                       |
| KCF — Henriques et al., 원문 인용 2014                         | HOG Feature를 활용하는 Kernelized Correlation Filter 기반 추적 | TCViT는 RGB 이미지에서 직접 Correlation Filtering을 수행하고, 인접 프레임의 최대 응답 위치 차이로 Patch 정렬에 필요한 편차 계산 |

즉, TCViT에서 Correlation Filter는 <strong>Identity를 분류하는 모델이 아니라, 특징 정렬에 필요한 위치 편차를 구하는 수단</strong>으로 사용됨.

<strong>④ Related Works에서 TCViT로 이어지는 연구 공백</strong>

- <strong>정렬:</strong> 같은 신체 부위가 서로 다른 Patch에 위치하면 시간적 상관관계 자체가 부정확해질 수 있음 → TCA의 Filter-based Patch Alignment.

- <strong>비대상 특징 억제:</strong> 정렬 후에도 가림 객체의 특징이 남음 → Bounding Box 기준으로 대상은 상대적으로 정적이고 비대상은 동적이라는 단서를 활용하는 Correlation Attention.

- <strong>프레임 집계:</strong> 공간적 특징을 보정하더라도 프레임별 정보의 완전성은 다름 → 분류 점수의 안내를 받는 LTA로 가중 집계.

<strong>읽을 때의 핵심:</strong> TCViT의 문제 설정은 “시간 정보를 더 학습하자”에서 한 단계 나아가, <strong>정렬 → 대상 특징 강조 → 프레임 품질을 고려한 집계</strong>를 연결하는 데 있음. 다만 Relative State와 분류 점수가 각각 대상 소속 여부와 프레임 완전성을 얼마나 정확히 대변하는지는 별도의 검증 문제로 남음.

## <strong>3. Method</strong>

TCViT는 ViT Backbone에 두 모듈을 결합함.

![Notion image](/notion-assets/reading-note-temporal-correlation-vision-transformer-for-video-person-re-identification/42014b84a0f2804ba00de31d5775dbd7.png)

### <strong>TCA — Temporal Correlation Attention</strong>

1. <strong>Patch Alignment:</strong> KCF(Kernelized Correlation Filter)를 활용하여 프레임 사이의 Patch 위치 차이를 보정.

2. <strong>Temporal Correlation:</strong> 정렬된 특징과 시간적 평균 특징의 유사도를 계산.

3. <strong>Feature Reweighting:</strong> 시간적으로 일관성이 높은 특징을 강조하고 상대적으로 불일치하는 특징을 억제.

핵심 가정은 대상 인물의 특징이 비대상 인물의 특징보다 시간적으로 일관되게 나타날 가능성이 높다는 것임.

### <strong>LTA — Learnable Temporal Aggregation</strong>

Mean Pooling 대신 학습 가능한 가중치로 프레임을 결합.

$$
F_{\mathrm{video}} = \sum_{t=1}^{T} w_t F_t
$$

- $F_t$: 각 프레임의 Feature

- $w_t$: 학습된 프레임별 가중치

- Identity Classification Score를 활용하는 MSE 기반 Loss로 가중치 학습을 유도.

단, Classification Score는 실제 Occlusion 비율을 직접 측정하는 값은 아님.

[출처: 원문 Method, pp. 6085–6087](https://ojs.aaai.org/index.php/AAAI/article/download/28424/28828)

## <strong>4. Key Idea</strong>

<strong>Temporal Correlation을 단순한 시간 정보 학습뿐 아니라, 어떤 특징이 실제 대상 객체에 속하는지 추정하는 데 활용한다는 점.</strong>

기존 연구와 비교하면 다음과 같음.

| FGRA                                | CAViT                                 | TCViT                                    |
| ----------------------------------- | ------------------------------------- | ---------------------------------------- |
| Reference Frame 기반 Region Alignment | Temporal Shift Attention을 통한 시공간 상호작용 | Correlation 기반 비대상 특징 억제 및 학습 가능한 프레임 집계 |
| 대응 영역 정렬 중심                         | 시공간 특징 학습 중심                          | 정렬과 신뢰도 기반 집계 중심                         |

특히 TCViT는 Spatial Feature 수준의 TCA와 Frame-level Aggregation 수준의 LTA를 모두 사용한다는 차이가 있음.

## <strong>5. Result</strong>

### <strong>5.1 Evaluation Setup — 무엇을 어떻게 평가했는가?</strong>

<strong>Task: Video-to-Video Person Re-Identification</strong>

입력은 여러 프레임으로 구성된 영상이며, 출력은 해당 영상의 Identity Embedding임. Query 영상과 Gallery 영상의 특징 유사도를 비교하여 동일한 개체를 검색함.

<strong>검색 과정 예시</strong>

Query Video (ID A) → Video Embedding 추출 → Gallery Videos (ID B, ID A, ID C)와 유사도 비교 → 검색 순위 산출

| 검색 순위  | Gallery ID | 판정            |
| ------ | ---------- | ------------- |
| Rank 1 | ID A       | Correct Match |
| Rank 2 | ID B       | 다른 ID         |
| Rank 3 | ID C       | 다른 ID         |

검색 과정의 개념 예시이며 논문 측정값이 아님.

<strong>Datasets</strong>

| Dataset   | 대상 및 특징                                        | 평가 목적                 |
| --------- | ---------------------------------------------- | --------------------- |
| MARS      | 다중 카메라, 검출 오류와 ID Switch가 포함된 대규모 Person Re-ID | 복잡한 실제 환경에서의 식별 성능    |
| LS-VID    | 다양한 카메라·장면의 대규모 영상                             | 주요 성능 비교 및 Ablation   |
| iLIDS-VID | 비교적 작은 규모, Occlusion이 많은 데이터                   | 제한된 데이터와 가림 상황에서의 식별  |
| VVeRI-901 | 차량 영상 Re-ID                                    | 사람 외 객체 종류에 대한 적용 가능성 |

<strong>Metrics</strong>

- <strong>Rank-1:</strong> Query에 대해 첫 번째로 검색된 Gallery의 ID가 정답인 비율.

- <strong>Rank-5:</strong> 상위 5개 검색 결과 안에 정답 ID가 포함된 Query의 비율.

- <strong>mAP:</strong> 모든 Query에 대해 관련 영상이 검색 순위 전반에서 얼마나 높은 위치에 배치되는지 평가한 Average Precision의 평균.

이 지표들은 Retrieval 성능을 측정함. 실제 Patch Alignment의 정확도나 Occlusion 인식 정확도를 직접 측정하지는 않음.

<strong>Training / Evaluation Protocol</strong>

- ViT Backbone 사용.

- 기본 실험에서 8-frame 입력 사용.

- Identity Classification 및 Triplet 기반 Re-ID 학습 목표를 사용하며, LTA에는 분류 점수 기반 MSE 학습 신호를 추가.

- 학습된 Video Embedding을 이용하여 Query–Gallery Retrieval 수행.

- 논문에서 보고된 SOTA 모델들과 동일 데이터셋의 성능을 비교.

주의할 점은 8-frame 설정이 모든 데이터셋과 모든 실험의 Sampling Protocol이 동일하다는 뜻은 아니라는 것임. 정확한 학습·추론 시점 Sampling과 다회 평가 여부는 공식 구현 부재를 고려하여 재현 단계에서 별도 확인이 필요함.

### <strong>5.2 Evaluation Protocol 검증 체크리스트</strong>

논문의 점수 재현을 위해서는 단순히 같은 데이터셋을 사용하는 것만으로 충분하지 않음. 특히 아래 사항을 공식 PDF와 실험 코드 기준으로 대조해야 함.

| 확인 항목                       | 검증 이유                                   | 현재 기록 상태        |
| --------------------------- | --------------------------------------- | --------------- |
| 데이터 분할 및 ID 중복              | 학습·평가 Identity 누출 방지                    | 데이터셋별 원문 재확인 필요 |
| Query / Gallery 구성          | 카메라 제약과 동일 영상 제거 방식에 따라 Rank-1·mAP 달라짐  | 데이터셋별 원문 재확인 필요 |
| Frame Sampling              | 8-frame 입력의 학습·테스트 샘플링과 반복 횟수가 점수에 영향   | 세부 프로토콜 재확인 필요  |
| Backbone 사전학습 및 Fine-tuning | TCA·LTA 자체의 개선과 Backbone 효과 구분          | 설정 재확인 필요       |
| Loss 구성과 학습률                | 동일 모델도 학습 Recipe에 따라 점수가 달라짐            | 설정 재확인 필요       |
| 반복 평가와 분산                   | 작은 데이터셋에서 분할·시드에 따른 변동 고려               | 반복 횟수 재확인 필요    |
| 추론 시간 측정 조건                 | 입력 길이, GPU, Batch Size를 맞춰야 1.44× 비교 가능 | 측정 환경 재확인 필요    |

<strong>Ablation의 해석 범위:</strong> 모듈을 제거했을 때 Retrieval 점수가 달라지는 것은 확인할 수 있지만, 정렬된 Patch가 실제 동일한 신체 부위인지, LTA의 가중치가 실제 Occlusion 수준을 반영하는지는 직접 검증하지 않음. 이 구분은 이후 Animal Video 실험의 Research Gap으로 활용 가능.

### <strong>5.3 Quantitative Results — 실제 성능</strong>

| Dataset              | Rank-1 (%) | Rank-5 (%) | mAP (%) |
| -------------------- | ---------- | ---------- | ------- |
| LS-VID               | 90.1       | —          | 83.1    |
| MARS                 | 91.7       | —          | 87.6    |
| iLIDS-VID            | 94.3       | 99.3       | —       |
| VVeRI-901 (8 frames) | 63.9       | —          | 69.0    |

공개된 논문 결과 요약 기준. '—'는 이 정리에서 수치를 확인하지 않은 항목임.

[출처: 원문 Tables 3–4, p. 6088](https://ojs.aaai.org/index.php/AAAI/article/download/28424/28828)

MARS에서 높은 정확도를 보였으며 LS-VID에서도 기존 모델보다 성능이 개선됨. 차량 영상에서도 성능 향상이 보고되었으나, 이는 별도의 차량 데이터에 대한 평가이지 학습 없이 새로운 도메인에 적응하는 Zero-shot Generalization 실험은 아님.

### <strong>5.4 Ablation Study — 각 방법이 실제로 효과가 있었는가?</strong>

가장 중요한 평가 부분은 LS-VID에서 수행한 구성 요소 제거 실험임.

| Model                      | Rank-1 (%)            | mAP (%)               | 추론 시간                  |
| -------------------------- | --------------------- | --------------------- | ---------------------- |
| ViT Baseline               | 88.2                  | 80.5                  | 1.00×                  |
| Baseline + TCA             | 89.2                  | 81.4                  | 1.40×                  |
| Baseline + LTA             | 89.3                  | 82.0                  | 1.02×                  |
| <strong>TCA + LTA</strong> | <strong>90.1</strong> | <strong>83.1</strong> | <strong>1.44×</strong> |

[출처: 원문 Table 1, p. 6087](https://ojs.aaai.org/index.php/AAAI/article/download/28424/28828)

- <strong>TCA의 효과:</strong> mAP +0.9%p. 특징 정렬 및 Correlation을 통해 성능 향상이 관찰되지만 추론 시간도 크게 증가.

- <strong>LTA의 효과:</strong> mAP +1.5%p. 상대적으로 적은 추론 비용으로 Mean Pooling 대비 성능 개선.

- <strong>두 모듈의 결합:</strong> mAP +2.6%p. 정렬과 집계 방식의 개선이 상호 보완적으로 작용할 가능성을 보여줌.

추가적으로 수행한 세부 실험:

| 실험                 | 비교 내용             | 관찰 결과                    |
| ------------------ | ----------------- | ------------------------ |
| Patch Alignment    | KCF 정렬 적용 여부      | TCA mAP 81.0 → 81.4      |
| LTA Guidance       | MSE Loss 유무       | LTA mAP 81.0 → 82.0      |
| TCA 위치             | ViT의 다른 Layer에 삽입 | 7·9번째 Layer가 가장 우수       |
| TCA 개수             | 추가 모듈 사용          | 추가 모듈이 항상 성능 개선을 보장하지 않음 |
| LTA Reduction Rate | MLP 압축 비율 변경      | $r=8$ 설정이 우수             |

[출처: 원문 Tables 1–2, pp. 6087–6088](https://ojs.aaai.org/index.php/AAAI/article/download/28424/28828)

<strong>평가에 대한 해석</strong>

논문은 모듈 단위 Ablation을 통해 TCA와 LTA가 유효함을 비교적 명확하게 보여줌. 특히 Feature Alignment를 위해 계산 비용이 증가하는 TCA와 경량 Aggregation인 LTA의 효율성 차이를 확인할 수 있음.

그러나 Occlusion의 종류나 강도를 통제하여 성능 감소를 측정한 실험은 충분하지 않음. 따라서 모델이 왜 강건한지에 대한 근거는 Retrieval 성능 향상과 시각화에 주로 의존함.

### <strong>5.5 Qualitative Results — 원문 시각화</strong>

![Figure 5. TCA의 Filter-based Patch Alignment 및 Correlation Attention. 원문 p. 6089에서 캡처.](/notion-assets/reading-note-temporal-correlation-vision-transformer-for-video-person-re-identification/42214b84a0f281c2bc6fd2c6c1fe13c4.png)

*Figure 5. TCA의 Filter-based Patch Alignment 및 Correlation Attention. 원문 p. 6089에서 캡처.*

(a)는 정렬 전후 프레임을, (b)는 가림이 있는 프레임과 대응하는 시간적 상관관계 맵을 보여줌.

![Figure 6. MARS·iLIDS-VID에서 Baseline과 TCViT의 활성화 맵 비교. 원문 p. 6089에서 캡처.](/notion-assets/reading-note-temporal-correlation-vision-transformer-for-video-person-re-identification/42214b84a0f281648fefe11cb2c75760.png)

*Figure 6. MARS·iLIDS-VID에서 Baseline과 TCViT의 활성화 맵 비교. 원문 p. 6089에서 캡처.*

Input → Base → TCViT 순서로 비교. 이 시각화는 모델이 집중하는 영역에 대한 정성적 근거이며, 정렬 정확도나 Occlusion 인식 정확도를 직접 측정한 결과는 아님.

[출처: 원문 Figures 5–6, p. 6089](https://ojs.aaai.org/index.php/AAAI/article/download/28424/28828)

## <strong>6. Limitation</strong>

<strong>1. Temporal Consistency 가정의 한계</strong>

TCA는 시간적으로 일관된 특징이 Target에 속할 가능성이 높다고 가정함. 그러나 배경이나 비대상 객체 역시 일정 시간 동안 안정적으로 나타날 수 있으며, 반대로 실제 Target은 빠르게 움직일 수 있음.

<strong>2. Frame Completeness의 간접적인 추정</strong>

LTA는 Identity Classification Score를 이용하지만, 높은 분류 신뢰도가 프레임의 높은 품질이나 완전성을 보장하지는 않음.

<strong>3. 통제된 Occlusion 실험 부족</strong>

일반적인 Re-ID Benchmark 성능은 평가했으나 Occlusion 비율, Motion Blur, Misalignment 정도를 독립적으로 변화시키는 Robustness 분석은 부족함.

<strong>4. 계산 비용 및 재현성</strong>

TCA는 Parameter-free이지만 Correlation Filter 계산으로 추론 시간이 증가함. 또한 공식 구현 코드를 확인하지 못해 정확한 재현에는 추가 작업이 필요함.

## <strong>7. Connection to My Research</strong>

현재 구현한 <strong>RoVF의 Temporal Aggregation과 TCViT의 LTA를 비교</strong>할 수 있음.

| 관점                   | RoVF                     | TCViT                    |
| -------------------- | ------------------------ | ------------------------ |
| Frame Encoder        | DINOv2                   | ViT                      |
| Temporal Aggregation | Recurrent Perceiver      | LTA                      |
| Spatial Alignment    | 명시적인 Patch 정렬 없음         | TCA                      |
| Feature Quality 처리   | Aggregator가 특징을 학습적으로 통합 | 분류 점수 기반 Frame Weighting |
| 주요 연구 질문             | 영상 특징을 어떻게 집계하는가?        | 오염된 특징을 어떻게 억제하고 집계하는가?  |

TCViT는 사람 영상에서 상대적으로 정적인 특징을 강조하는 방식이므로, Non-rigid Deformation이 큰 동물에게 그대로 적용하기 어려울 수 있음.

특히 동물의 움직임 자체가 개체 식별에 중요한 정보라면, 시간적으로 변화하는 특징을 억제하는 과정에서 유용한 정보까지 손실할 가능성이 있음.

## <strong>8. What I Can Apply</strong>

지금 단계에서 TCViT를 전체 구현하기보다는 <strong>RoVF가 프레임 오염에 얼마나 강건한지 먼저 검증</strong>하는 것이 현실적임.

실험에 활용 가능한 요소:

- Frame Occlusion 및 Blur를 인위적으로 추가하여 RoVF 성능 변화 측정.

- 오염 프레임의 비율과 위치를 바꾸어 Temporal Aggregation의 민감도 비교.

- 향후 Mean Pooling과 Quality-aware Aggregation을 Baseline으로 추가하여 RoVF와 비교.

- 성능 개선이 실제 오염 프레임의 억제 때문인지 확인하기 위해 Frame Weight 또는 Attention 분석.

단, RoVF의 Recurrent Perceiver는 TCViT의 LTA처럼 직접 해석 가능한 단일 프레임 가중치를 출력한다고 가정해서는 안 됨.

TCA는 대상 객체가 Bounding Box 내부에서 상대적으로 정적이고, Occluder가 상대적으로 동적이라는 가정에 기반한다. 그러나 논문은 이러한 상대적 위치 안정성이 깨지는 조건에서 TCA의 유효성을 직접 검증하지 않았다. 따라서 Uncropped Video, Tracking Error, Camera Motion 및 Non-rigid Deformation이 큰 객체에 대한 일반화 가능성은 불확실하다.

## <strong>9. Next Step</strong>

현재는 RoVF 구현만 완료한 상태이므로 다음 순서가 적절함.

1. <strong>RoVF 재현 성능 확인:</strong> PolarBearVidID에서 공식 Evaluation Protocol에 따른 Rank-1, Rank-3, mAP 측정 및 논문 수치와 비교.

2. <strong>실패 조건 분석:</strong> 동일 모델에 Occlusion, Blur, Bounding Box Shift 등을 주입하고 오염 강도별 Retrieval 성능 감소 측정.

3. <strong>비교 Baseline 구축:</strong> DINOv2 + Mean Pooling을 추가하여 단순 집계와 RoVF의 차이를 확인.

4. <strong>Quality-aware Aggregation 검토:</strong> 명시적으로 품질을 추정하는 방식이 실제로 필요한지 실험 결과를 바탕으로 결정.

### <strong>Research Question</strong>

> Does temporal aggregation in animal video Re-ID remain robust when neighboring frames contain occlusion, deformation, or unreliable visual features?

<strong>핵심 판단:</strong> TCViT의 가장 유용한 점은 새로운 Transformer 구조 자체보다, Alignment와 Frame Aggregation을 분리하여 성능을 검증했다는 데 있음. 다만 Retrieval 성능 향상이 곧 실제 정렬 정확도나 오염 프레임 식별 능력을 입증하는 것은 아니므로, 이 부분을 추가 검증할 여지가 있음.
