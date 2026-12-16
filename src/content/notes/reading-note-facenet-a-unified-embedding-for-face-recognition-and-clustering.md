---
title: "[Reading Note] FaceNet: A Unified Embedding for Face Recognition and Clustering"
slug: "reading-note-facenet-a-unified-embedding-for-face-recognition-and-clustering"
generated: true
status: "completed"
domain: 
  - "Face Recognition"
type: "paper-review"
researchFields: 
  - "ML"
featured: false
methods: 
  - "Triplet Loss"
  - "CNN"
date: "2026-10-30"
paperUrl: "https://arxiv.org/abs/1503.03832"
notion: "https://app.notion.com/p/Reading-Note-FaceNet-A-Unified-Embedding-for-Face-Recognition-and-Clustering-40914b84a0f280acab6fee07d791ee4b"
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

## Paper Information

> Title: [FaceNet: A Unified Embedding for Face Recognition and Clustering](https://arxiv.org/abs/1503.03832?utm_source=chatgpt.com)
>
> Authors: Florian Schroff, Dmitry Kalenichenko, James Philbin
>
> Affiliation: Google Inc.
>
> arXiv ID: [1503.03832](https://arxiv.org/abs/1503.03832?utm_source=chatgpt.com)
>
> Topic: Face Recognition, Face Verification, Face Clustering, Deep Metric Learning, Triplet Loss, Face Embedding, CNN
>
> Venue: IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR), 2015
>
> Pages: 815–823 (9 pages)

## 1. One-line Summary

> Euclidean Embedding optimization &amp; Triplet Loss

## 2. Problem

> 세가지에 집중한다.
>
> 1. <span class="notion-color-blue"><strong>Face verification : </strong></span>“Is this the same person?”
>
> 2. <span class="notion-color-blue"><strong>Recognition </strong></span>: “Who is this person?”
>
> 3. <span class="notion-color-blue"><strong>Clustering : </strong></span>“Find common people among these faces.”<span class="notion-color-blue"><strong> </strong></span>
>
> | 작업                | 논문에서 의미하는 것      | 구현 방법                                                                                          |
> | ----------------- | ---------------- | ---------------------------------------------------------------------------------------------- |
> | Face Verification | 두 얼굴이 동일인인가?     | 임베딩 거리와 <span class="notion-color-blue"><strong>Threshold (Hyper parameter)</strong></span> 비교 |
> | Face Recognition  | 이 얼굴은 누구인가?      | k-NN 기반 식별                                                                                     |
> | Face Clustering   | 어떤 얼굴들이 같은 사람인가? | 임베딩 기반 군집화                                                                                     |

이전 Face Recognition의 경우 classification layer를 활용한 deep networks를 활용한 경우가 많았다.

- intermediate bottleneck layer as a representation

  ⇒ 모델의 prediction과 배우는 것이 그렇게 직접적이지 않았고 비효율적이었다

  - 만약 기존에 학습하지않은 얼굴이 등장한다면 그저 이에 대해 bottleneck representation이 잘 일반화하기를 바래야 한다.

  - 얼굴당 representation size가 매우 크다 (1000s of dimensions)

    - 이에 대해 PCA를 활용한 dimensionality reduction이 진행된 사례도 있지만 이건 linear layer 하나 붙이는 것도 동일한 효과였다.

  ⇒ 그래서 그냥 LMNN 구조를 가져가며 triplet loss에 기반해 학습을 진행하자

  > ❓ <span class="notion-color-green_background">LMNN이란 어떤 개념인가?</span>
  > [Distance Metric Learning for Large Margin Nearest Neighbor Classification](https://papers.neurips.cc/paper_files/paper/2005/hash/a7f592cef8b130a6967a90617db5681b-Abstract.html?utm_source=chatgpt.com)
  >
  > : CNN이나 Transformer처럼 여러 계층으로 구성된 신경망이 아니라 <span class="notion-color-blue"><strong>Mahalanobis Distance</strong></span>를 학습하는 선형 변환 기반 알고리즘
  >
  > - Pull: 같은 클래스에 속하는 목표 이웃(target neighbors)의 거리를 줄입니다.
  >
  > - Push: 다른 클래스의 샘플(impostors)이 목표 이웃보다 가까워지지 않도록 margin을 확보 합니다.
  >
  > $d_M(x_i,x_j)=(x_i-x_j)^TM(x_i-x_j)$
  >
  > 여기서 $M=L^TL$이며, $M$은 양의 준정부호 행렬. 어떤 특징 차이를 중요하게 볼 것인지 학습하여 k-NN 분류에 적합한 거리 공간을 만드는 것이 목적
  >
  > ⇒ 이것을 모티브로 FaceNet의 구조가 나온듯하다
  >
  > | 분        | LMNN                 | FaceNet              |
  > | -------- | -------------------- | -------------------- |
  > | 발표       | NeurIPS 2005         | CVPR 2015            |
  > | 학습 대상    | 거리 행렬 $M$            | CNN 파라미터             |
  > | 변환 방식    | 선형 변환 $Lx$           | 비선형 변환 $f_\theta(x)$ |
  > | 학습 목적    | k-NN 분류 성능 향상        | 얼굴 임베딩 학습            |
  > | 손실 함수    | Pull + Push Loss     | Triplet Loss         |
  > | Positive | 미리 지정한 같은 클래스의 목표 이웃 | 같은 인물의 다른 이미지        |
  > | Negative | 다른 클래스의 샘플           | 다른 인물의 이미지           |

  - Two matching face thumbnails (positive, anchor)와 한개의 non-matching face thumbnail (negative)

    - 이때 thumbnail들은 2D/3D alignment를 거치지 않는다. (계산의 효율성)

    > ❓ <span class="notion-color-green_background">Face Recognition에서 2D Alignment와 3D Alignment는 어떤 의미를 갖는가?</span>
    > 1. <strong>2D Face Alignment</strong>
    >
    > 2. <strong>3D Face Alignment</strong>

### 2.1. Related Works

1. 여러 단계로 구성된 복잡한 시스템을 활용한 케이스

   > 다단계 파이프라인(CNN + PCA + SVM 등)이나 복잡한 3D 정렬을 사용했던 초기 딥러닝 얼굴 인식 연구

   - end-to-end learning : 인공지능(AI)과 머신러닝에서 입력(Input)부터 최종 출력(Output)까지를 <strong>중간 단계(수동 특징 추출 등) 없이 하나의 신경망(Neural Network)으로 한번에 처리</strong>하는 방식

   - <strong>Y. Sun et al., 2014 ("Deeply learned face representations are sparse, selective, and robust.")</strong>

     - DeepID2+ 등 심층 합성곱 신경망(CNN)에서 학습된 얼굴 표현(representation)의 특징을 분석한 논문

     > 신경망 활성화가 <span class="notion-color-blue"><strong>희소(sparse), 선택적(selective), 강건(robust)</strong></span>하다

   - <strong>Y. Taigman et al., 2014 ("Deepface: Closing the gap to human-level performance in face verification.")</strong>

     - 페이스북(Meta) 연구팀이 발표한 <strong>DeepFace</strong> 모델

     - 3D 얼굴 형상 모델을 이용해 얼굴을 정렬(3D alignment)하고 다중 클래스/샴 네트워크(Siamese network)를 통해 사람 수준의 얼굴 검증 성능에 근접한 논문

   - <strong>Z. Zhu et al., 2014 ("Recover canonical-view faces in the wild with deep neural networks.")</strong>

     - 딥러닝을 이용해 야외의 다양한 각도나 포즈를 가진 얼굴 이미지를 정면의 표준 뷰로 복원하는 연구

2. CNN에게 cannonical frontal view를 제공해서 객체 인식을 하는 방법을 얼굴을 통해 학습시킨 케이스

   - Cannonical frontal view란 <strong>어떤 대상을 인식하거나 분석할 때 가장 기준이 되는 표준 상태의 시점이나 구도</strong>를 의미한다

     - 얼굴 인식 : 조명이 일정하고, 고해상도이며, 가려짐이 없는 정면 얼굴(Frontal View)

     - 사물이 어떤 방향으로 회전해 있든 관계없이, AI 모델 내부의 고정된 가상 공간(Canonical Space)의 중심축에 맞춰 <strong>X, Y, Z축을 바르게 정렬해 놓은 표준 자세</strong>

   - <strong>Z. Zhu, P. Luo, X. Wang, and X. Tang, "Recover Canonical-View Faces in the Wild with Deep Neural Networks”</strong>

3. 얼굴을 3D 모델로 정렬한 뒤, CNN으로 Identity를 분류하도록 학습하고, 학습된 특징을 이용해 두 얼굴이 동일인인지 판단한 케이스

   - <strong>Y. Taigman, M. Yang, M. Ranzato, and L. Wolf. “Deepface: Closing the gap to human-level performance in face verification. In IEEE Conf. on CVPR, 2014”</strong>

   > ❓ <span class="notion-color-green_background"><strong>Siamese(샴) Network란 무엇인가?</strong></span>
   > 클래스가 많아 이미지 분류 네트워크를 전이하여 사용할 수 없고, 클래스 사진을 대량으로 구할 수 없을 때 추가적인 학습 없이 새로운 클래스에 대해서도 좋은 성능을 낼 수 있도록 설계된 모델 (One-shot)
   >
   > ![Notion image](/notion-assets/reading-note-facenet-a-unified-embedding-for-face-recognition-and-clustering/40d14b84a0f280a2913cfd050ec2885d.png)
   >
   > Source: [https://wikidocs.net/150813](https://wikidocs.net/150813)
   >
   > 학습 과정
   >
   > 1. 입력 데이터(Input 1, Input 2)쌍을 준비합니다. <span class="notion-color-blue"><strong>동일한 클래스 쌍의 경우 출력값을 1로, 다를 경우 0</strong></span>
   >
   > 2. 파라미터를 공유하는 CNN을 통과시켜 각 입력에 대한 임베딩 값 (Embedding 1, Embedding 2)을 얻습니다.
   >
   > 3. 두 임베딩 사이의 거리를 계산합니다. L1, L2 norm등의 방법을 사용합니다.
   >
   > 4. 두 입력이 같은 클래스면 거리를 가깝게, 다른 클래스면 거리를 멀게하는 Contrastive loss를 이용하여 학습합니다.
   >
   > <span class="notion-color-blue"><strong>Neural Network의 복수사용+regularized cross-entropy 를 활용한 loss function사용</strong></span>
   >
   > ![Notion image](/notion-assets/reading-note-facenet-a-unified-embedding-for-face-recognition-and-clustering/40d14b84a0f280ba979ad6f960f28ff6.png)
   >
   > Source: Siamese Neural Networks for One-shot Image Recognition, [https://www.cs.cmu.edu/~rsalakhu/papers/oneshot1.pdf](https://www.cs.cmu.edu/~rsalakhu/papers/oneshot1.pdf)

4. DeepID 계열 연구 :<span class="notion-color-blue"><strong> Identity Classification과 Face Verification을 동시에 학습</strong></span>하면, 처음 보는 사람도 구분할 수 있는 좋은 얼굴 임베딩을 얻을 수 있다

   > Both PCA and a Joint Bayesian model that effectively correspond to a linear transform in the embedding space are employed.

   - 저자들이 제안한 triplet loss와 유사한 개념인 verification loss를 설계했는데 이 verification loss란 서로 같은 객체의 얼굴 간의 $L_2$-distance 를 최소하함과 동시에 서로 다른 객체간의 거리는 최대한 떨어뜨리는 것이다.

   - Triplet loss와는 어떻게 다른가? ⇒ Verification Loss는 두 이미지 사이의 거리를 절대적인 기준으로 학습하고, Triplet Loss는 세 이미지 사이의 상대적인 거리 관계를 학습한

     > The main difference is that only pairs of images are compared, whereas the triplet loss encourages a relative distance constraint.

## 3. Method

> Triplet Loss를 위한 Anchor, Positive, Negative를 어떻게 효율적으로 선택했는가?

> Instead of picking the hardest positive, we use all anchorpositive pairs in a mini-batch while still selecting the hard negatives

![Notion image](/notion-assets/reading-note-facenet-a-unified-embedding-for-face-recognition-and-clustering/40d14b84a0f28081844ecacf59ff71e6.png)

Source: Original Document

모델의 구조에서 저자들은 end-to-end learning을 강조한다.

end에 triplet loss를 설정하는데 이는 얼굴 인식에서 달성하고 싶은 것인 <span class="notion-color-blue"><strong>recognition과 clustering</strong></span>을 반영한 설계라고 한다.

### 3.1. Triplet Loss

$f (x) ∈ R^d$: embedding process that <span class="notion-color-blue"><strong>image </strong></span>$x$<span class="notion-color-blue"><strong> → </strong></span>$d$<span class="notion-color-blue"><strong>-dimensional Euclidean space</strong></span>

이때 이 임베딩이 $|| f(x)||_2 = 1$를 만족하게 하여 $d$-dimensional hypersphere에 살도록 한다

> <strong>Main Idea</strong>
>
> Here we want to ensure that an image $x^a_i $(anchor) of  a specific person is closer to all other images $x^p_i$ (positive)  of the same person than it is to any image  $x^n_i$ (negative) of any other person

![Notion image](/notion-assets/reading-note-facenet-a-unified-embedding-for-face-recognition-and-clustering/40d14b84a0f280d7a843e8746f9cb712.png)

Source: Original Document

- $α$ is a margin that is enforced between positive and negative pairs

- $T$ is the set of all possible triplets in the training set and has cardinality $N$

그런데 이때 모든 가능한 triplet에 대해서 Loss를 따지는건 training에 도움이 되지 않을 뿐더러 정답으로 수렴하는데 있어 더 느리게 할 뿐이다.

⇒ 따라서 hard triplet, 모델이 실제로 개선하는데 도움이 되는 후보를 골라야한다. 어떻게 가능한가?

3.1.1. Harmonic Triplet Loss

> NN1에서 변환한 embedding 값을 그대로 NN2에 적용할 수 있는가?
>
> ⇒ 성능이 소폭 하락하긴 하지만 유의미하다.
>
> 단순히 성능이 잘 나온다를 연구목표로 삼을 뿐만 아니라 distillation 처럼 모델을 줄였을때 이전의 모델을 어떻게 활용할 것인가? 어떻게 하면 성능 하락을 최소한으로 할 것인가?에 대해서 알 수 있다.

![Notion image](/notion-assets/reading-note-facenet-a-unified-embedding-for-face-recognition-and-clustering/40d14b84a0f2802e8010cf253dacf432.png)

Source: Original Document

Triplet Loss 역시 두가지 버전의 임베딩을 모두 고려해서 Loss를 계산한다.

![Notion image](/notion-assets/reading-note-facenet-a-unified-embedding-for-face-recognition-and-clustering/40d14b84a0f280e8a2edf44d1a23d43c.png)

Source: Original Document

---

### 3.2. Triplet Selection

$x^p_i $(hard positive) : $argmax_{x^p_i} ‖f(x^a_i) − f(x^p_i)‖_2 ^2$를 만족하는 $x_i$

$x^n_i$ (hard negative) : $argmin_{x^p_i} ‖f(x^a_i) − f(x^n_i)‖_2 ^2$를 만족하는 $x_i$

그런데 이 두개를 고르기 위해 모든 샘플에 대하여 연산을 하는 건 불가능에 가깝고 training을 방해할 수 있다 (mislabelling case도 있을 수 있고 애초에 사진의 상태가 별로 좋지 않은 것들이 hard positive, negative로 선정될 가능성이 높다)

어떻게 하면 해결할 수 있을까? 두가지 해결 방법이 제안되었다.

1. 일정한 학습 Step마다 모델의 최신 Checkpoint를 이용해 Triplet을 <span class="notion-color-blue"><strong>미리 생성(Offline)</strong></span>하는 방식

2. <span class="notion-color-blue"><strong>학습 중 (Online)</strong></span> 현재 Mini-batch에 포함된 이미지들의 임베딩을 이용하여 즉시 Triplet을 생성하는 방식

⇒ 논문에서는 두번째 방식 online generation을 선택했다.

> online generation and use large mini-batches in the order of a few thousand exemplars
>
> 40 faces are selected per identity per minibatch.

- Hard negative는 그대로 사용하고 Hard positive를 선택하는 대신에 mini-batch에서 모든 positive pairs를 활용한다.

- 하나의 Anchor에 여러 Positive를 매칭하고, 이 과정을 Mini-batch 내 가능한 모든 Anchor에 대해 반복한다 (단일 Anchor만 사용 X)

  ![Notion image](/notion-assets/reading-note-facenet-a-unified-embedding-for-face-recognition-and-clustering/40d14b84a0f280aaa5c4fb72daae9c7c.png)

  Semi-hard Negative는 Anchor와 다른 ID이면서, Positive보다는 멀지만 Triplet Loss의 Margin을 만족할 만큼 충분히 멀지는 않은 Negative

  > Negative의 세 가지 유형

  | 유형                 | 거리 조건                           | 의미                  |
  | ------------------ | ------------------------------- | ------------------- |
  | Hard Negative      | $(d(a,n)\leq d(a,p))$           | 다른 ID가 같은 ID보다 가까움  |
  | Semi-hard Negative | $(d(a,p)<d(a,n)<d(a,p)+\alpha)$ | 순서는 맞지만 Margin이 부족함 |
  | Easy Negative      | $(d(a,n)\geq d(a,p)+\alpha)$    | 이미 Margin을 만족함      |

  ⇒ 모든 앵커를 활용하니 초기 수렴이 안정적으로 더 빠르게 이루어졌다고 한다.

---

### 3.3. Deep Convolutional Networks

> 표준 backpropagation을 활용한 Stochastic Gradient Descent + AdaGrad로 CNN을 학습한다.

사전학습된 모델 없이 random initialization을 한 weight에 대해 CPU Cluster를 활용해서 1000 - 2000시간을 할애했다.

NN1

> Zeiler&amp;Fergus style networks

![Notion image](/notion-assets/reading-note-facenet-a-unified-embedding-for-face-recognition-and-clustering/40d14b84a0f280ec8e46c970ae9ade5d.png)

Source: Original Document

140M개의 parameters, 1.6N FLOPS per image

NN2

> GooLeNet Style의 Inception model

![Notion image](/notion-assets/reading-note-facenet-a-unified-embedding-for-face-recognition-and-clustering/40d14b84a0f280fd9d5cd883af72ad7d.png)

NN1에 비해 20배 적은 parameter를 사용하고 5배 더 적은 FLOPS를 요구한다.

깊이와 필터의 개수도 차이나게 줄인다.

- NNS1처럼 경량화한 모델도 제안한다

  > One, NNS1, has 26M parameters and only requires 220M FLOPS per image.

---

### 3.4. Datasets and Evaluation

Labelled Faces in the Wild and YouTube Faces를 포함한 다른 네가지 데이터셋을 활용했다고 한다.

$D(x_i, x_j)$에 대하여 $L_2$ distance threshold를 활용해서 same / different를 구분한다고 한다. 같은 identity의 경우 $P_{same}$으로 명명하며 모든 다른 객체쌍에 대한 것은 $P_{diff}$를 진행한다고 한다.

- $TA(d)\text{ true accepts} = \{(i, j)\in P_{same}, \text{ with }D(x_i, x_j) \le d\}$

- $FA(d)\text{ false accepts} = \{(i, j)\in P_{different}, \text{ with }D(x_i, x_j) \le d\}$

> <span class="notion-color-blue"><strong>Validation Rate</strong></span>

$\text{VAL(d), validation rate} = \frac{|TA(d)|}{|P_{same}|}$

$\text{FAR(d), false accept rate} = \frac{|FA(d)|}{|P_{diff}|}$

> <span class="notion-color-blue"><strong>Datasets</strong></span>

- Hold-out Test Set

  >
  >
  > 새로운 ID에 대해서도 잘 작동하는가?

  : Training set과 동일한 분포의 1M 이미지들을 쌍을 만들때 서로 다른 객체들에 대해서 묶어주는 것. 5세트로 (한세트 당 200k개). 그 뒤에 FAR과 VAL rate를 $100k \times 100k$ 이미지 쌍에 대해서 계산된다.

- Personal Photos

  > Label이 정확한 데이터에서도 잘 작동하는가?

  : Training set과 비슷한 분포를 가지고 있지만 직접 손수 확인한 clean label로 이루어진 사진들. 세명의 개인 사진을 포함하며 12k정도의 image이다.

- Academic Datasets

  > 기존 논문들과 비교하면 얼마나 좋은가?

  : Labeled Faces in the Wild (LFW) + Youtube Faces DB를 활용해서 academic test를 진행했다.

## 4. Key Idea

Directly learns a mapping from face images to a <span class="notion-color-blue"><strong>compact Euclidean space </strong></span>where distances directly correspond to a measure of face similarity

## 5. Result

따로 명시되지 않은 경우 8M명의 서로 다른 사람들로 이루어진 100M-200M trainin g face thumbnails를 활용한다.

face detector는 각각의 이미지에 대해서 진행을 하고 각 <span class="notion-color-blue"><strong>얼굴에 대해서 bbox는 타이트하게 진행</strong></span>된다

평면화는 진행하지 않았다.

그뒤 thumbnails들은 각각의 네트워크에 대하여 input size로 resize되는데 $96\times96$ pixels부터 $224\times224$ pixel들까지 입력에 대하여 검증했다고 한다.

### 5.1. Computation Accuracy Trade-off

> 요구되는 FLPOPS가 증가(Computation)할때마다 VAL의 점수 (Accuracy)는 어떻게 얼마나 변화하는가?

![Notion image](/notion-assets/reading-note-facenet-a-unified-embedding-for-face-recognition-and-clustering/40d14b84a0f28078b341f51a46b69463.png)

Source: Original Document

⇒ 대체로 선형적인 증가 양상을 보인다.

반면 parameter를 x축으로 해서 비교해본다면 그렇게 유의미한 차이는 보이지 않는다. 하지만 특정 임계점 이후로는 성능이 하락하는 양상을 보인다.

### 5.2. Effect of CNN model

> 모델의 구조를 줄일수록 VAL로 측정된 모델 성능은 어떤 변화양상을 보이는가?

![Notion image](/notion-assets/reading-note-facenet-a-unified-embedding-for-face-recognition-and-clustering/40d14b84a0f28078b28ecc3d901da52d.png)

Source: Original Document

> NN의 구조에 대한 VAL의 변화양상의 경우 NN2가 오히려 NN1보다 더 좋은 성능을 보여주고 이외에는 구조의 크기가 감소할 수록 성능도 같이 떨어지는 양상을 보인다.

### 5.3. Sensitivity to Image Quality

> input quality에 따라 어떻게 성능이 변화하는가?
>
> - JPEG compression은 20까지는 괜찮지만 그 이하로는 성능이 급격하게 떨어진다
>
> - pixel 수는 6,400까지는 용인가능한 성능을 보인다
>
> ⇒ 두 요소 모두 사실 고고익선이다.

![Notion image](/notion-assets/reading-note-facenet-a-unified-embedding-for-face-recognition-and-clustering/40d14b84a0f280159bf6d76e04a29655.png)

Source: Original Document

### 5.4. Embedding Dimensionality

> embedding dimension을 바꾸면 VAL 성능이 어떻게 변화하는가?
>
> ⇒ 256-dimension이 적절하다

![Notion image](/notion-assets/reading-note-facenet-a-unified-embedding-for-face-recognition-and-clustering/40d14b84a0f280649456da4a3081b247.png)

### 5.5. Amount of Training Data

> 예상과 동일하게 많으면 많을수록 좋다. 하지만 가장 좋은 성능 개선을 보여주는 부분은 2,600,000 → 26,000,000이다.

![Notion image](/notion-assets/reading-note-facenet-a-unified-embedding-for-face-recognition-and-clustering/40d14b84a0f280999e22ef859db0313e.png)

Source: Original Document

> ❓ <span class="notion-color-green_background"><strong>그래서 이 모델은 이전의 모델에 비해 무엇이 좋은가?</strong></span>
> 1. <span class="notion-color-blue"><strong>CNN bottleneck layer를 사용</strong></span>하거나 여러 모델의 concatenation 또는 PCA, SVM classification과 같은 <span class="notion-color-blue"><strong>추가적인 post-processing </strong></span>부차적인 과정을 겪지 않아도 된다.
>
> 2. tight crop around the face area와 같은 최소한의 alignment만 요구한다.

## 6. Limitation

## 7. Connection to My Research

> JEPA로 사전학습한 Encoder에 Triplet Loss를 적용해 <span class="notion-color-blue"><strong>Fine-tuning</strong></span>하면, 처음부터 ID 기반으로 학습한 Encoder보다 Animal Re-ID에서 더 좋은 일반화 성능을 얻을 수 있을까?

| 구분      | FaceNet                         | I-JEPA / V-JEPA                |
| ------- | ------------------------------- | ------------------------------ |
| 주요 목적   | 개체 식별                           | 시각적 표현 학습                      |
| Encoder | CNN                             | 주로 ViT                         |
| 학습 방식   | Supervised Metric Learning      | Self-supervised Learning       |
| 학습 신호   | 개체 ID                           | 입력 데이터 자체                      |
| Loss    | Triplet Loss                    | Latent Prediction Loss         |
| 학습 목표   | 같은 ID는 가깝게, 다른 ID는 멀게           | 관측된 Context로 가려진 Target의 표현 예측 |
| 임베딩의 성격 | Identity-discriminative         | 시각적·의미적 정보 표현                  |
| 주된 평가   | Face Verification / Recognition | 다양한 Downstream Task            |
