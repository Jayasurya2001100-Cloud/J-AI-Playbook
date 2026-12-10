const chapters = [
  {
    id: "ai-foundations", title: "What is artificial intelligence?", short: "What is AI?", category: "Foundations",
    group: "Start with the big picture", icon: "✳", duration: "12 min", level: "First steps",
    summary: "Separate the science-fiction version of AI from the practical ideas behind the tools we use every day.",
    subtitle: "A field of ideas and methods that helps machines perform tasks we associate with human intelligence.",
    intuition: `<p>Imagine teaching a friend to recognize a bird. You might point out wings, feathers, and a beak. In <strong>traditional programming</strong>, a person writes explicit rules. In <strong>machine learning</strong>, we instead show a computer many examples and let it discover useful patterns.</p><p>“AI” is the broad umbrella: systems that perceive, reason, generate, or act. Machine learning (ML) is one way to build AI—not a synonym for all of it. Deep learning is a family of ML methods built from layered neural networks.</p><ul><li><strong>Narrow AI:</strong> designed for a particular task, such as translating or recommending.</li><li><strong>General intelligence:</strong> a proposed ability to flexibly learn across many tasks; today's tools are not human-level general intelligence.</li></ul>`,
    exampleLabel: "THE SPAM FILTER",
    example: "A rule-based filter might block messages containing a specific phrase. An ML filter learns from labeled examples—“spam” and “not spam”—and estimates which new messages resemble each group. It can adapt when the patterns change, but it can also make mistakes.",
    mathIntro: "A simple way to describe a prediction task is: take an input, apply a learned function, and produce an output.",
    equation: "ŷ = fθ(x)",
    mathExplain: "x is the input (an email), f is the model, θ represents its learned settings or parameters, and ŷ is its prediction. Learning means choosing θ so predictions are useful on new examples—not merely memorized ones.",
    code: `# A tiny rule-based baseline—not machine learning\n\ndef predict_spam(message):\n    signals = [\"win a prize\", \"claim now\", \"free gift\"]\n    text = message.lower()\n    return any(signal in text for signal in signals)\n\nprint(predict_spam(\"Claim now: a free gift!\"))`,
    exploreIntro: "Change the number of examples in your toy training set. Why is a conclusion from a handful of examples less trustworthy?",
    explore: { type: "slider", label: "Examples seen", min: 2, max: 100, value: 12, suffix: "examples" },
    exploreResult: (n) => n < 10 ? `With ${n} examples, one unusual case can distort the picture. More varied examples can help, though quantity alone cannot fix biased or mislabeled data.` : `You've seen ${n} examples. Variety matters as much as quantity: a hundred near-identical messages teach less than examples covering many kinds of real mail.`
  },
  {
    id: "data-learning", title: "How machines learn from data", short: "Learning from data", category: "Foundations",
    group: "Start with the big picture", icon: "▧", duration: "15 min", level: "Beginner",
    summary: "Follow the learning loop: examples, a model, feedback, and better predictions.",
    subtitle: "Learning is the process of turning examples and feedback into a model that generalizes.",
    intuition: `<p>Think about practicing a new language. You make a guess, hear a correction, and adjust. A learning system does something similar: it makes predictions, measures how far they are from the examples, then adjusts its internal settings.</p><p>A dataset is a collection of examples. Each example may have <strong>features</strong> (clues such as size and color) and, for supervised learning, a <strong>label</strong> (the answer we want). The model is the adjustable pattern-finder; training is repeated feedback and adjustment.</p><p>Crucially, a model should work on examples it hasn't seen. We keep a test set aside to estimate that ability. A model that memorizes its practice questions is overfit, like a student who memorizes one answer sheet but cannot explain the subject.</p>`,
    exampleLabel: "GUESSING A COMMUTE",
    example: "Give a model past trips with distance, time of day, and travel time. It can learn associations and predict tomorrow's travel time. A road closure changes the situation, however; historical examples cannot guarantee tomorrow's answer.",
    mathIntro: "Training often means finding model settings θ that make average prediction error small over a dataset.",
    equation: "θ* = arg minθ  (1/n) Σᵢ ℓ(fθ(xᵢ), yᵢ)",
    mathExplain: "For each of n training examples, compare the prediction fθ(xᵢ) with the known answer yᵢ using a loss function ℓ. The optimizer searches for settings θ that reduce the average loss. Low training loss alone does not prove good performance on new data.",
    code: `# One gradient step for a tiny commute-time model\nexamples = [(1.0, 2.0), (2.0, 4.0), (3.0, 6.0)]\nweight, learning_rate = 0.0, 0.02\n\ngradient = sum(2 * x * (weight * x - y) for x, y in examples) / len(examples)\nweight -= learning_rate * gradient\nprint(round(weight, 2))  # 0.37`,
    exploreIntro: "A toy model predicts travel time from distance. Use the slider to change the distance and watch a simple prediction update.",
    explore: { type: "slider", label: "Trip distance", min: 1, max: 50, value: 12, suffix: "km" },
    exploreResult: (n) => `At ${n} km, a simple 3-minutes-per-kilometre model predicts ${n * 3} minutes. Real journeys also depend on traffic, route, and time of day.`
  },
  {
    id: "math-toolkit", title: "The math behind the magic", short: "Math for AI", category: "Mathematical toolkit",
    group: "Build the mathematical toolkit", icon: "∑", duration: "18 min", level: "Beginner → degree level",
    summary: "Meet vectors, matrices, probability, and derivatives through friendly, concrete examples.",
    subtitle: "Linear algebra, probability, and calculus are the shared language behind many AI methods.",
    intuition: `<p>The mathematics of AI is not a secret code. It is a compact way to describe patterns. <strong>Linear algebra</strong> organizes many numbers and transformations. <strong>Probability</strong> describes uncertainty. <strong>Calculus</strong> tells us how a small change in a setting affects a result.</p><p>A feature vector is a list of measurements—for a house, perhaps square metres, bedrooms, and age. A model combines these clues with weights. A matrix lets us perform many such combinations efficiently. Probabilities help express what a model believes; derivatives help training adjust its weights.</p><p>You can understand the intuition before mastering every proof. As your questions get more advanced, these ideas provide a precise way to reason about how a system behaves.</p>`,
    exampleLabel: "A HOUSE PRICE ESTIMATE",
    example: "Represent a home with a vector x = [area, bedrooms]. Multiply each measurement by a learned importance (a weight), then add a starting value. The model is a weighted scoring rule; training chooses the weights from examples.",
    mathIntro: "A linear model computes a weighted sum. This dot product is one of the most frequently reused operations in machine learning.",
    equation: "ŷ = w · x + b = Σⱼ wⱼxⱼ + b",
    mathExplain: "For two features, ŷ = w₁x₁ + w₂x₂ + b. If x = [80, 2], w = [3, 10], and b = 5, then ŷ = 3×80 + 10×2 + 5 = 265. Units and feature scaling matter when interpreting real data.",
    code: `# A dot product, without a numerical library\nfeatures = [80, 2]       # area, bedrooms\nweights = [3, 10]\nbias = 5\nprediction = sum(x * w for x, w in zip(features, weights)) + bias\nprint(prediction)  # 265`,
    exploreIntro: "Explore how changing the area feature changes the output of this tiny weighted-sum model.",
    explore: { type: "slider", label: "Area", min: 20, max: 200, value: 80, suffix: "m²" },
    exploreResult: (n) => `With the example weights, area contributes ${n * 3} units. Including bedrooms (2 × 10) and the bias (+5), the model outputs ${n * 3 + 25}. These are toy units, not a real market price.`
  },
  {
    id: "supervised-learning", title: "Supervised learning", short: "Supervised learning", category: "Machine learning",
    group: "Teach machines to find patterns", icon: "◉", duration: "16 min", level: "Beginner",
    summary: "Learn how labeled examples teach a model to classify or predict.",
    subtitle: "A model learns a mapping from example inputs to known answers.",
    intuition: `<p>Imagine a stack of fruit cards. Each card shows an image and a label: apple, orange, or pear. In supervised learning, we feed a model examples paired with their answers. It practices predicting the label, gets feedback, and adjusts.</p><p><strong>Classification</strong> chooses a category (fraud or legitimate). <strong>Regression</strong> predicts a number (tomorrow's temperature). The examples used to fit a model are its training data. A validation set helps us choose between approaches; a final test set offers a less biased check.</p><p>The quality of the labels and the match between training examples and real use are vital. A model can learn shortcuts from data that look predictive but fail in the world.</p>`,
    exampleLabel: "SORTING FRUIT",
    example: "Suppose fruit are described by colour and weight, with a known fruit name for each example. A classifier learns a boundary between categories. A strangely coloured fruit or a new variety may still confuse it—that is why uncertainty and testing matter.",
    mathIntro: "For a two-class classifier, the sigmoid function turns a score into a value between zero and one.",
    equation: "P(y = 1 | x) = σ(w · x + b),   σ(z) = 1 / (1 + e⁻ᶻ)",
    mathExplain: "The output can be interpreted as a model score for class 1. A threshold (often 0.5, but chosen for the task) turns the score into a decision. A score of 0.8 is not automatically an 80% calibrated chance; calibration must be checked.",
    code: `# The logistic sigmoid maps any score to (0, 1)\nimport math\n\ndef sigmoid(score):\n    return 1 / (1 + math.exp(-score))\n\nscore = 1.4\nprint(round(sigmoid(score), 3))  # 0.802`,
    exploreIntro: "Move the model's score. See how the sigmoid turns positive and negative evidence into a probability-like score.",
    explore: { type: "slider", label: "Model score", min: -6, max: 6, value: 1, suffix: "z" },
    exploreResult: (n) => { const p = 1 / (1 + Math.exp(-n)); return `σ(${n}) = ${p.toFixed(3)}. The sigmoid stays between 0 and 1; it is a useful score, but whether it is a trustworthy probability depends on calibration.`; }
  },
  {
    id: "unsupervised-learning", title: "Learning without answer keys", short: "Unsupervised learning", category: "Machine learning",
    group: "Teach machines to find patterns", icon: "◌", duration: "13 min", level: "Beginner",
    summary: "Discover clustering, structure, and what it means to learn without labels.",
    subtitle: "Find useful structure in data when examples do not come with answers.",
    intuition: `<p>Imagine pouring a box of mixed buttons onto a table and sorting them by size and colour—with no labels telling you what each group should be called. That is the spirit of <strong>unsupervised learning</strong>: discover structure in unlabelled examples.</p><p><strong>Clustering</strong> groups similar points. <strong>Dimensionality reduction</strong> compresses many measurements into fewer useful directions. These techniques can help explore a dataset, but the groups are not necessarily “real kinds” waiting to be discovered; they depend on the features and distance measure we choose.</p><p>With no answer key, evaluation requires care. A neat-looking cluster does not prove it is useful, fair, or meaningful. Domain knowledge and the goal of the analysis matter.</p>`,
    exampleLabel: "A LIBRARY WITH NO CATEGORIES",
    example: "A librarian could group books using similarities in their descriptions. The clusters might reveal themes, but they will reflect the text and similarity method—not an objective, perfect taxonomy of knowledge.",
    mathIntro: "In k-means clustering, assign each point to its closest centre, then update each centre to the mean of its assigned points.",
    equation: "J = Σᵢ ‖xᵢ − μcᵢ‖²",
    mathExplain: "xᵢ is a data point, μcᵢ is the centre of its assigned cluster, and the squared distance measures how spread out points are around their centres. Choosing k in advance and distance in feature space strongly shapes the result.",
    code: `# One assignment step for two 1D cluster centres\npoints = [1, 2, 3, 9, 10]\ncentres = [2, 9]\nfor point in points:\n    nearest = min(centres, key=lambda c: abs(point - c))\n    print(point, \"→\", nearest)`,
    exploreIntro: "Move a point on a number line. Which of two cluster centres is nearer?",
    explore: { type: "slider", label: "Your point", min: 0, max: 12, value: 5, suffix: "" },
    exploreResult: (n) => `Point ${n} is ${Math.abs(n - 2)} units from centre 2 and ${Math.abs(n - 9)} units from centre 9. It is assigned to centre ${Math.abs(n - 2) <= Math.abs(n - 9) ? 2 : 9}.`
  },
  {
    id: "neural-networks", title: "Neural networks, layer by layer", short: "Neural networks", category: "Deep learning",
    group: "Open the neural-network box", icon: "⌘", duration: "20 min", level: "Beginner → degree level",
    summary: "Build an intuition for neurons, layers, activation functions, and learning.",
    subtitle: "A neural network stacks simple computations to learn increasingly useful representations.",
    intuition: `<p>Think of a neural network as a team passing notes. Each unit takes a few numbers, gives them different importance, adds them up, and passes the result onward. Layers repeat this process. Early layers can respond to simple patterns; later ones combine them into more complex signals.</p><p>A “neuron” in this model is a small mathematical operation, not a tiny human brain. Without an activation function, stacking linear layers is still just one linear transformation. Nonlinear activations such as ReLU let the network represent richer relationships.</p><p>During training, <strong>backpropagation</strong> calculates how changing each weight would affect the loss. An optimizer then nudges the weights. This recipe is powerful but depends on data, architecture, compute, and careful evaluation.</p>`,
    exampleLabel: "FROM PIXELS TO A LABEL",
    example: "In a toy image classifier, an input layer receives pixel values. Hidden layers transform them into intermediate features. The output layer produces scores for classes such as cat or dog. A score is a prediction—not an explanation of how a person reasons.",
    mathIntro: "A single neuron makes a weighted sum, then applies a nonlinear activation.",
    equation: "a = φ(w · x + b),    ReLU(z) = max(0, z)",
    mathExplain: "x is the input vector, w the weights, b the bias, and φ the activation. ReLU keeps positive values and clips negative ones. A dense layer applies this operation to many units at once: a = φ(Wx + b).",
    code: `# One ReLU neuron using plain Python\ninputs = [2.0, -1.0]\nweights = [0.7, 0.4]\nbias = -0.5\nscore = sum(x * w for x, w in zip(inputs, weights)) + bias\nactivation = max(0, score)\nprint(activation)  # 0.5`,
    exploreIntro: "A neuron uses the weights below. Change the first input and see the ReLU output; negative scores are clipped to zero.",
    explore: { type: "slider", label: "First input", min: -4, max: 6, value: 2, suffix: "" },
    exploreResult: (n) => { const score = n * 0.7 - 0.4 - 0.5; return `Score = 0.7 × ${n} + 0.4 × (−1) − 0.5 = ${score.toFixed(1)}. ReLU(score) = ${Math.max(0, score).toFixed(1)}.`; }
  },
  {
    id: "computer-vision", title: "Computer vision & convolution", short: "Computer vision", category: "Deep learning",
    group: "Open the neural-network box", icon: "▦", duration: "18 min", level: "Beginner → degree level",
    summary: "See how image models use local patterns, filters, and shared weights.",
    subtitle: "Computer vision systems transform pixels into useful signals such as objects, regions, or labels.",
    intuition: `<p>A digital image is a grid of numbers: each pixel records brightness or colour. A vision model needs to find useful visual patterns without treating every pixel as unrelated. <strong>Convolutional neural networks (CNNs)</strong> use small filters that scan across the image, looking for local patterns such as edges. Later layers combine these patterns into richer features.</p><p>A convolution reuses the same filter weights at many locations. This <strong>weight sharing</strong> reduces the number of learned parameters and helps detect a pattern wherever it appears. Pooling or strided convolutions can shrink feature maps, though modern vision architectures use many variations on this basic idea.</p><p>Models can classify an entire image, locate objects, or label each pixel. Their predictions can fail under changed lighting, camera angles, or unfamiliar conditions; real-world testing matters.</p>`,
    exampleLabel: "SPOTTING A STRAIGHT EDGE",
    example: "Imagine sliding a tiny stencil over an image. If a patch looks like a vertical edge, the filter produces a strong response. Scanning the stencil across the image creates a map of where that visual clue appears.",
    mathIntro: "A 2D convolution combines a small kernel with each local image patch. This one-dimensional example shows the same sliding operation.",
    equation: "y[i] = Σₖ x[i + k] · w[k]",
    mathExplain: "For input x = [1, 2, 0, 1] and kernel w = [1, 1], the first two outputs are 1+2=3 and 2+0=2. Real CNNs apply many learned 2D kernels to image channels, often with padding and stride.",
    code: `# A tiny sliding filter on a 1D signal\nsignal = [1, 2, 0, 1]\nkernel = [1, 1]\nresponses = [\n    sum(signal[i + k] * kernel[k] for k in range(len(kernel)))\n    for i in range(len(signal) - len(kernel) + 1)\n]\nprint(responses)  # [3, 2, 1]`,
    exploreIntro: "Move a simple two-value filter along this toy signal. The response is the sum of neighbouring values.",
    explore: { type: "slider", label: "First signal value", min: 0, max: 10, value: 1, suffix: "" },
    exploreResult: (n) => `With the local patch [${n}, 2] and filter [1, 1], the convolution response is ${n + 2}. A real filter learns its own weights from examples.`
  },
  {
    id: "training-optimization", title: "How a model gets better", short: "Training & optimization", category: "Deep learning",
    group: "Open the neural-network box", icon: "↗", duration: "18 min", level: "Degree level",
    summary: "Understand loss, gradient descent, learning rates, and the training loop.",
    subtitle: "Optimization repeatedly adjusts model parameters to reduce a chosen measure of error.",
    intuition: `<p>Picture standing on a foggy hillside and wanting to reach a low point. You feel which direction slopes downward, take a step, and check again. <strong>Gradient descent</strong> is a mathematical version of this idea: compute the slope of the loss with respect to the parameters, then move in the direction that reduces it.</p><p>The <strong>learning rate</strong> controls step size. Too large, and you may bounce past a good solution; too small, and learning can be slow. Training often uses minibatches—small samples that make each update practical while adding some noise.</p><p>A loss function defines what “better” means. It cannot capture every human value or consequence. Optimizing a metric is not the same as optimizing what we truly care about.</p>`,
    exampleLabel: "A THERMOSTAT WITH A KNOB",
    example: "Imagine a knob controls a room-temperature prediction. If the prediction is too low, increase the knob; if too high, reduce it. Gradient descent formalizes the direction and size of that adjustment, using a local slope instead of guessing.",
    mathIntro: "For a parameter θ and loss L, a gradient-descent update takes a step opposite the slope.",
    equation: "θₜ₊₁ = θₜ − η · ∇θ L(θₜ)",
    mathExplain: "η is the learning rate; ∇θ L is the gradient, the direction and size of steepest increase. Subtracting it aims downhill. This local method may find a useful low-loss solution without guaranteeing the global best one.",
    code: `# Minimize L(w) = (w - 3)² by gradient descent\nw, learning_rate = 0.0, 0.1\nfor step in range(20):\n    gradient = 2 * (w - 3)\n    w -= learning_rate * gradient\nprint(round(w, 2))  # approaches 3`,
    exploreIntro: "Change the learning rate in the same one-dimensional problem. Larger steps are not always better.",
    explore: { type: "slider", label: "Learning rate", min: 1, max: 50, value: 10, suffix: "%" },
    exploreResult: (n) => { const eta = n / 100; let w = 0; for (let i = 0; i < 12; i++) w -= eta * 2 * (w - 3); return n >= 100 ? "Very large updates can jump across the minimum. The run can become unstable." : `After 12 updates at η = ${eta.toFixed(2)}, w ≈ ${w.toFixed(2)} (the minimum is at w = 3). Step size changes how quickly—and reliably—the value approaches the target.`; }
  },
  {
    id: "reinforcement-learning", title: "Reinforcement learning", short: "Reinforcement learning", category: "Learning through feedback",
    group: "Learn by acting and observing", icon: "↻", duration: "19 min", level: "Beginner → degree level",
    summary: "Understand agents, actions, rewards, and the exploration–exploitation tradeoff.",
    subtitle: "An agent learns which actions tend to earn rewards while interacting with an environment.",
    intuition: `<p>Imagine learning a simple game by trying moves and noticing what happens. In <strong>reinforcement learning</strong>, an agent observes a state, chooses an action, receives a reward, and sees a new state. It aims to choose actions that produce high reward over time—not just the next immediate point.</p><p>The policy is the agent's strategy. <strong>Exploration</strong> tries actions to discover what works; <strong>exploitation</strong> uses what it currently believes is best. Exploring too little can miss better strategies; exploring too much wastes opportunities or creates risk.</p><p>Rewards are only a proxy for the outcome we want. A poorly designed reward can encourage unwanted behaviour. Simulations, safe constraints, and careful evaluation are important before learned strategies affect people or physical systems.</p>`,
    exampleLabel: "A ROBOT LEARNING A ROUTE",
    example: "A simulated robot receives a small reward for moving closer to a goal and a penalty for hitting a wall. It can learn a route through repeated trials. If the reward ignores battery use or passenger safety, the learned route may not be acceptable.",
    mathIntro: "The Bellman equation expresses the value of a state as its immediate reward plus discounted future value.",
    equation: "Vπ(s) = Eπ[ rₜ₊₁ + γ Vπ(sₜ₊₁) | sₜ = s ]",
    mathExplain: "s is a state, π a policy, r the next reward, and γ between 0 and 1 discounts the future. The expectation averages possible actions and outcomes. A high γ values long-term consequences more strongly.",
    code: `# A tiny tabular action-value update\nq_value = 0.0\nreward, next_best_value = 1.0, 4.0\nlearning_rate, discount = 0.2, 0.9\n\ntarget = reward + discount * next_best_value\nq_value += learning_rate * (target - q_value)\nprint(round(q_value, 2))  # 0.92`,
    exploreIntro: "Adjust how much the agent values the future. A larger discount factor puts more weight on later rewards.",
    explore: { type: "slider", label: "Future discount (γ)", min: 0, max: 99, value: 90, suffix: "%" },
    exploreResult: (n) => { const gamma = n / 100; return `With γ = ${gamma.toFixed(2)}, a reward of 1 now plus a future value of 4 contributes ${ (1 + gamma * 4).toFixed(2)} to the target. Discounting helps express the tradeoff between immediate and future reward.`; }
  },
  {
    id: "language-models", title: "Large language models", short: "Language models", category: "Language & generative AI",
    group: "Meet language and generative AI", icon: "Aa", duration: "19 min", level: "Beginner → degree level",
    summary: "See how tokens, next-word prediction, transformers, and fine-tuning fit together.",
    subtitle: "Language models learn statistical patterns in text and generate one token at a time.",
    intuition: `<p>Imagine a very capable autocomplete. A language model receives a sequence of tokens—pieces of text—and estimates what token might come next. It repeats that step to create a longer response. Training on lots of text can teach useful patterns, but does not guarantee that each sentence is true.</p><p>Modern large language models usually use the <strong>transformer</strong> architecture. Its attention mechanism lets each position draw on relevant earlier tokens. During pretraining, the model adjusts its parameters to predict tokens in training text. Instruction tuning and preference-based methods can further shape responses.</p><p>These systems do not browse reality by default. They can produce fluent mistakes, reproduce biases, or miss recent information. Use them as fallible tools, and verify important claims.</p>`,
    exampleLabel: "FINISH THE SENTENCE",
    example: "After “The capital of France is …” many examples make “Paris” a likely continuation. The model predicts what text fits its learned patterns; it is not automatically looking up a verified world database.",
    mathIntro: "Next-token prediction is often trained with cross-entropy: reward high probability on the actual next token.",
    equation: "L = − Σₜ log Pθ(xₜ | x₁, …, xₜ₋₁)",
    mathExplain: "At each position t, the model assigns probabilities to possible next tokens using the preceding context. The loss is smaller when it assigns a higher probability to the observed token. Strong text prediction is useful, but is not the same objective as truth or reasoning.",
    code: `# Conceptual next-token sampling (toy probabilities)\nimport random\n\nchoices = [\"Paris\", \"a city\", \"unknown\"]\nprobabilities = [0.75, 0.20, 0.05]\nnext_token = random.choices(choices, probabilities)[0]\nprint(next_token)\n# Real language models use learned tokenizers and neural nets.`,
    exploreIntro: "Change the model's confidence in its most likely next word. A probability distribution captures uncertainty.",
    explore: { type: "slider", label: "Probability of “Paris”", min: 5, max: 95, value: 75, suffix: "%" },
    exploreResult: (n) => `If “Paris” has probability ${n}%, the remaining ${100 - n}% belongs to other possible tokens. A confident model can still be wrong; confidence needs external checking.`
  },
  {
    id: "retrieval-generation", title: "Embeddings, search & RAG", short: "Search & RAG", category: "Language & generative AI",
    group: "Meet language and generative AI", icon: "⌕", duration: "18 min", level: "Beginner → degree level",
    summary: "Connect semantic search with retrieval-augmented generation and source checking.",
    subtitle: "Retrieval-augmented generation brings relevant reference material into a model's context.",
    intuition: `<p>A language model may not know your team's latest handbook or a newly published article. One approach is <strong>retrieval-augmented generation (RAG)</strong>: search a trusted collection for relevant passages, then give those passages to a language model alongside the question.</p><p>To search by meaning, text can be converted into <strong>embeddings</strong>—vectors whose distances often reflect semantic similarity. Break long documents into chunks, embed those chunks, retrieve likely matches, and present them as context. The model can then write an answer grounded in what it was shown.</p><p>RAG is not a truth guarantee. Poor retrieval, outdated sources, incomplete context, and model mistakes can still produce wrong answers. Keep source links, test retrieval quality, and make it easy to check evidence.</p>`,
    exampleLabel: "ASK THE COURSE HANDBOOK",
    example: "A student asks about a late-assignment rule. A search system first retrieves the relevant handbook section. The language model summarizes that passage and links to it, so the student can check the original wording.",
    mathIntro: "Cosine similarity compares the direction of two embedding vectors; in this simplified view, a score near 1 means they point in similar directions.",
    equation: "cos(u, v) = (u · v) / (‖u‖ ‖v‖)",
    mathExplain: "For u = [1, 0] and v = [0.8, 0.6], the dot product is 0.8 and both vectors have length 1, so cosine similarity is 0.8. Real embedding quality depends on the model, text, and retrieval task.",
    code: `# Rank short passages by cosine similarity\nfrom math import sqrt\n\ndef cosine(a, b):\n    dot = sum(x * y for x, y in zip(a, b))\n    norm_a = sqrt(sum(x * x for x in a))\n    norm_b = sqrt(sum(y * y for y in b))\n    return dot / (norm_a * norm_b)\n\nprint(cosine([1, 0], [0.8, 0.6]))  # 0.8`,
    exploreIntro: "Change one coordinate of a unit-length query vector and compare it to a fixed passage vector.",
    explore: { type: "slider", label: "Matching direction", min: 0, max: 100, value: 80, suffix: "%" },
    exploreResult: (n) => { const x = n / 100; const y = Math.sqrt(1 - x * x); return `For unit vectors [1, 0] and [${x.toFixed(2)}, ${y.toFixed(2)}], cosine similarity is ${x.toFixed(2)}. Higher similarity can help rank candidates; the system still needs relevant, up-to-date sources.`; }
  },
  {
    id: "generative-ai", title: "Generative AI & prompting", short: "Generative AI", category: "Language & generative AI",
    group: "Meet language and generative AI", icon: "✧", duration: "17 min", level: "Beginner",
    summary: "Explore image and text generation, prompts, sampling, and practical limits.",
    subtitle: "Generative systems create new outputs by sampling from patterns learned during training.",
    intuition: `<p>A generative model learns patterns in examples and uses them to create new samples: text, images, audio, or other media. It is not simply cutting and pasting a complete answer. The output can be novel—and can also echo limitations, errors, or biases in the learned patterns.</p><p>A useful prompt states the task, context, constraints, and desired output. Examples can show the style or format you want. But a prompt is not a guarantee: the model may misunderstand, invent details, or behave differently with small changes.</p><p>At generation time, sampling settings affect variety. Lower temperature tends to make high-probability choices more dominant; higher temperature tends to spread probability more broadly. Temperature does not make a model more knowledgeable.</p>`,
    exampleLabel: "ASK FOR A USEFUL EXPLANATION",
    example: "Instead of “Explain trees,” try: “Explain decision trees to a high-school student. Use a simple fruit example, then show a three-step classification in a numbered list.” Clear audience, context, and format make it easier to judge the result.",
    mathIntro: "Temperature rescales token scores before turning them into a probability distribution.",
    equation: "Pᵢ = exp(zᵢ / T) / Σⱼ exp(zⱼ / T)",
    mathExplain: "zᵢ is a token's score and T is temperature. Positive T below 1 sharpens the distribution; larger T flattens it. This changes randomness in sampling, not the underlying facts stored in the model.",
    code: `# A prompt scaffold you can adapt\nprompt = \"\"\"\nTask: Explain [concept].\nAudience: A curious beginner.\nContext: Use [everyday analogy].\nFormat: 3 short steps, then 1 caveat.\nIf unsure, say what should be verified.\n\"\"\"\nprint(prompt)`,
    exploreIntro: "In a simplified example, change temperature. The result illustrates how probability concentration shifts—not factual accuracy.",
    explore: { type: "slider", label: "Temperature", min: 1, max: 20, value: 7, suffix: "× 0.1" },
    exploreResult: (n) => { const t = n / 10; const p = 1 / (1 + Math.exp(-(1 / t))); return `At temperature ${t.toFixed(1)}, this toy two-choice distribution has a top-choice probability of ${(p * 100).toFixed(0)}%. Lower temperature sharpens this example; real token distributions have many choices.`; }
  },
  {
    id: "evaluation-testing", title: "Test what your model can do", short: "Evaluation & testing", category: "Using AI well",
    group: "Use AI thoughtfully", icon: "✓", duration: "17 min", level: "Beginner → degree level",
    summary: "Design a fair test set and choose metrics that match the cost of model mistakes.",
    subtitle: "Evaluation is an evidence-based check that a model works for the people and situations it will meet.",
    intuition: `<p>Imagine a student takes the same practice questions during revision and the final exam. A high score would tell you very little about what they learned. Model evaluation has the same problem: if test examples leaked into training, a score can look impressive without showing how the model handles new cases.</p><p>Split examples into <strong>training</strong> data for learning, <strong>validation</strong> data for model and setting choices, and a <strong>test</strong> set for a final check. Keep the test set separate until decisions are made. For small datasets, cross-validation rotates which examples are held out.</p><p>Pick metrics for the real task. Accuracy summarizes correct predictions, precision and recall highlight different errors, and calibration asks whether stated probabilities match observed frequencies. Inspect errors and test subgroups; no single score captures the whole experience.</p>`,
    exampleLabel: "THE RARE-FRAUD PROBLEM",
    example: "If just 1 in 100 purchases is fraud, a model that always says “not fraud” is 99% accurate—and useless for finding fraud. Recall can show how many fraudulent cases it misses; precision can show how many flagged purchases are actually fraud.",
    mathIntro: "For imbalanced classes, precision, recall, and the F₁ score expose different tradeoffs more clearly than accuracy alone.",
    equation: "F₁ = 2 · (precision · recall) / (precision + recall)",
    mathExplain: "F₁ is the harmonic mean of precision and recall, so it is low when either one is low. It weights both equally; if one type of mistake matters more, report the relevant metric separately and explain why.",
    code: `# Keep training and test examples separate\nfrom sklearn.model_selection import train_test_split\nfrom sklearn.metrics import classification_report\n\nX_train, X_test, y_train, y_test = train_test_split(\n    features, labels, test_size=0.2, random_state=7, stratify=labels\n)\nmodel.fit(X_train, y_train)\nprint(classification_report(y_test, model.predict(X_test)))`,
    exploreIntro: "Adjust precision while holding recall at 0.6. Watch the harmonic mean and remember it is only one part of an evaluation.",
    explore: { type: "slider", label: "Precision", min: 1, max: 100, value: 80, suffix: "%" },
    exploreResult: (n) => { const p = n / 100; const r = 0.6; const f1 = 2 * p * r / (p + r); return `With precision ${(p * 100).toFixed(0)}% and recall 60%, F₁ is ${(f1 * 100).toFixed(1)}%. Also examine the underlying errors, class balance, and outcomes for different groups.`; }
  },
  {
    id: "responsible-ai", title: "Responsible AI & safety", short: "Responsible AI", category: "Using AI well",
    group: "Use AI thoughtfully", icon: "♡", duration: "16 min", level: "All levels",
    summary: "Consider bias, privacy, reliability, accessibility, and how to evaluate a model.",
    subtitle: "A useful AI system must be evaluated in the real context where people will use it.",
    intuition: `<p>A system can be technically impressive and still cause harm if it fails unevenly, exposes private data, or is used for a purpose it was not designed for. Responsible AI is not one final “ethics checkbox”; it includes the people, data, design, deployment, and decisions around a system.</p><p>Evaluation asks whether a system performs well for the actual task and for different groups of people. A single accuracy number can hide important failures. <strong>Precision</strong> asks how many positive flags are correct; <strong>recall</strong> asks how many of the true cases were found. Which matters more depends on the costs of each error.</p><p>Use human review where stakes warrant it, protect sensitive information, document limitations, monitor changes, and provide ways to question or correct consequential decisions.</p>`,
    exampleLabel: "A SCREENING TOOL",
    example: "For a medical screening test, a false negative may delay care, while a false positive may prompt extra testing and worry. A responsible evaluation discusses both error types, performance across groups, and the human process—not just the overall accuracy.",
    mathIntro: "Precision and recall describe different tradeoffs for a binary classifier.",
    equation: "Precision = TP / (TP + FP)    ·    Recall = TP / (TP + FN)",
    mathExplain: "TP = true positives; FP = false positives; FN = false negatives. The F₁ score is the harmonic mean of precision and recall: 2PR / (P + R). These metrics do not replace context-specific harm analysis or fairness evaluation.",
    code: `# Counts from a toy evaluation\ntrue_positive, false_positive, false_negative = 8, 2, 4\nprecision = true_positive / (true_positive + false_positive)\nrecall = true_positive / (true_positive + false_negative)\nprint(round(precision, 2), round(recall, 2))  # 0.80, 0.67`,
    exploreIntro: "Change the number of missed positive cases. Notice what happens to recall; then consider who bears the cost of a miss.",
    explore: { type: "slider", label: "Missed cases (FN)", min: 0, max: 15, value: 4, suffix: "cases" },
    exploreResult: (n) => { const recall = 8 / (8 + n); return `With 8 detected cases and ${n} misses, recall is ${(recall * 100).toFixed(1)}%. This metric alone does not tell us whether the tool is safe or appropriate for a real decision.`; }
  },
  {
    id: "build-with-ai", title: "Build with AI: a practical project", short: "Build with AI", category: "Using AI well",
    group: "Use AI thoughtfully", icon: "⌘", duration: "22 min", level: "Hands-on",
    summary: "Turn an idea into a small, testable AI project with clear boundaries and useful evaluation.",
    subtitle: "Good AI projects start with a human problem, a baseline, and a way to test success.",
    intuition: `<p>Start with the problem, not the most impressive model. Who has the problem? What do they do today? What outcome would genuinely help? Sometimes a search box, clear rules, or a small classifier is a better solution than a large model.</p><p>For a first text classifier, gather examples you have permission to use, write down labels, split the data before training, build a simple baseline, and compare it with a more complex approach. Inspect mistakes; aggregate scores can conceal patterns. Keep personal or sensitive data out unless the project has appropriate consent and safeguards.</p><p>For a language-model feature, test realistic prompts and failure cases, show users what the system can and cannot do, and keep an accountable person involved in important decisions. Ship a small prototype before scaling it.</p>`,
    exampleLabel: "A STUDY-NOTE ORGANIZER",
    example: "A helpful prototype could sort notes into topics. Begin with ten example notes and a simple manual baseline. Compare a model's suggestions with student choices. Ask: Is the time saved meaningful? Which notes get misfiled? Can a student easily correct the result?",
    mathIntro: "A classification evaluation should include a confusion matrix, not just one summary score.",
    equation: "Accuracy = (TP + TN) / (TP + TN + FP + FN)",
    mathExplain: "Accuracy can look high when one class is very common, even if the model misses most rare cases. Compare it with precision, recall, and per-class results; define acceptable errors before looking at the result.",
    code: `# A first project: define the task and check a baseline\nnotes = [\"photosynthesis notes\", \"linear algebra review\"]\nkeywords = [\"biology\", \"math\"]\n\ndef route_note(text):\n    text = text.lower()\n    return \"math\" if any(k in text for k in [\"algebra\", \"calculus\"]) else \"review\"\n\nfor note in notes:\n    print(note, \"→\", route_note(note))\n# Compare suggestions with real user corrections.`,
    exploreIntro: "For a toy dataset, change the number of correct predictions and see how accuracy can mask important errors.",
    explore: { type: "slider", label: "Correct predictions", min: 0, max: 20, value: 16, suffix: "out of 20" },
    exploreResult: (n) => `This toy system is ${(n / 20 * 100).toFixed(0)}% accurate. To interpret that number, ask: What is the class balance? Which mistakes occurred? Is this good enough for this use?`
  },
  {
    id: "deployment-monitoring", title: "From prototype to production", short: "Deployment & monitoring", category: "Using AI well",
    group: "Use AI thoughtfully", icon: "⇧", duration: "17 min", level: "Hands-on → degree level",
    summary: "Learn the deployment, monitoring, and lifecycle practices that keep AI useful.",
    subtitle: "A trained model is only one part of a reliable AI product.",
    intuition: `<p>A notebook demo is not yet a dependable product. A real system also needs an interface, a way to serve predictions, privacy and security controls, monitoring, and a plan for what happens when the model is unsure or unavailable.</p><p><strong>MLOps</strong> brings software-engineering practices to the model lifecycle: version data and code, test changes, track model quality, monitor performance, and make updates reproducible. After launch, inputs can change (<strong>data drift</strong>), and a model that once worked well may need review or retraining.</p><p>For generative systems, monitor latency, cost, user feedback, and safety failures as well as output quality. Use clear fallback behaviour, protect secrets and personal data, and keep a rollback path. Deployment is an ongoing responsibility, not a finish line.</p>`,
    exampleLabel: "A LIBRARY SEARCH ASSISTANT",
    example: "Before launch, test the assistant on questions librarians expect, check that cited sources are real, and decide how it responds when no useful source is found. After launch, sample failures, track slow responses, update the collection, and let staff report problems.",
    mathIntro: "For an operational service, a simple availability measure is the share of time it responds successfully.",
    equation: "Availability = successful service time / total service time",
    mathExplain: "A 99.9% availability target still permits outages; translate the percentage into an acceptable time budget. Reliability goals should include response quality and safe failure, not just whether a server is online.",
    code: `# A small service-quality check (conceptual)\nrequests = 1000\nsuccessful = 997\navailability = successful / requests\n\nif availability < 0.999:\n    print(\"Review errors and activate fallback\")\nprint(f\"Availability: {availability:.1%}\")`,
    exploreIntro: "Explore how many failed requests fit within a toy batch while maintaining a chosen success rate.",
    explore: { type: "slider", label: "Successful requests", min: 900, max: 1000, value: 997, suffix: " / 1,000" },
    exploreResult: (n) => `${1000 - n} failed requests out of 1,000 means ${(n / 10).toFixed(1)}% success in this sample. A short sample is not a long-term reliability guarantee; track trends and user impact.`
  }
];

const mathWalkthroughs = {
  "ai-foundations": {
    scenario: "A spam filter scores one message",
    setup: "Pretend a tiny model looks for three clues: urgent wording, a link, and a known sender. This is a teaching example, not a real email filter.",
    steps: [
      "Encode the message as x = [1, 1, 0]: urgent wording is present, a link is present, and the sender is not known.",
      "Give those clues weights w = [1.2, 0.8, −1.0], and use a starting bias b = −0.5. The model score is z = (1×1.2) + (1×0.8) + (0×−1.0) − 0.5 = 1.5.",
      "The model function fθ turns that score into its output. If we use a sigmoid, σ(1.5) = 1 / (1 + e⁻¹·⁵) ≈ 0.818.",
      "With a teaching threshold of 0.5, 0.818 is flagged as spam. A real decision needs a tested, calibrated model and a careful choice of threshold."
    ],
    answer: "The toy model outputs about 0.82, so it flags this message under the example rule.",
    meaning: "The equation ŷ = fθ(x) describes the whole pipeline: encode clues, apply learned settings θ, and produce a prediction. A prediction score is not a guarantee or proof.",
    visual: { kind: "network", title: "From message clues to a score", parts: [["INPUT CLUES", "urgent · link · sender"], ["WEIGHTED MODEL", "1.2 · 0.8 · −1.0"], ["OUTPUT", "0.818 → flag"]], labels: ["3 features", "bias −0.5", "threshold 0.5"] }
  },
  "data-learning": {
    scenario: "Learning commute time from three trips",
    setup: "For practice, suppose three trips had actual travel times of 20, 30, and 40 minutes. A model predicts 18, 34, and 36 minutes.",
    steps: [
      "Compare each prediction with its known answer: errors are 18−20 = −2, 34−30 = 4, and 36−40 = −4 minutes.",
      "Square the errors so negative and positive mistakes do not cancel: 4, 16, and 16.",
      "Average the three squared errors: (4 + 16 + 16) / 3 = 12 squared-minutes. This is the training loss for this toy batch.",
      "Training adjusts θ to reduce this loss. A separate set of trips is needed to check whether the improved model generalizes."
    ],
    answer: "The mean squared error for these three predictions is 12 min². It measures this batch, not future commute accuracy.",
    meaning: "The arg min in the formula means “choose the settings θ that make average loss as small as possible.” A lower training loss can still come from memorizing; validation and test examples check new cases.",
    visual: { kind: "trip", title: "Trip distance → predicted minutes", parts: [["INPUT", "distance in km"], ["MODEL", "3 min / km"], ["OUTPUT", "predicted travel time"]], labels: ["distance is the input", "multiply by 3", "prediction changes with distance"] }
  },
  "math-toolkit": {
    scenario: "Turn two house measurements into one score",
    setup: "Use a deliberately simple score: area x₁ = 80, bedrooms x₂ = 2, weights w₁ = 3 and w₂ = 10, and bias b = 5.",
    steps: [
      "Match each feature with its weight: area contributes 3×80 = 240; bedrooms contribute 10×2 = 20.",
      "Add the contributions: the dot product w·x is 240 + 20 = 260.",
      "Add the bias, which is the model's starting offset: ŷ = 260 + 5 = 265.",
      "Changing the area by one unit changes this score by 3. In a real model, units, scaling, data quality, and the meaning of the target all matter."
    ],
    answer: "The toy model returns 265 score-units. It is not a real house-price quote.",
    meaning: "A vector x stores features, w stores their learned importance, and the dot product multiplies and adds matching entries. Matrices repeat this operation for many examples or outputs.",
    visual: { kind: "vector", title: "Feature vector · weights · prediction", parts: [["FEATURES x", "[80 m², 2 beds]"], ["WEIGHTS w", "[3, 10]"], ["OUTPUT ŷ", "265 units"]], labels: ["area → 240", "beds → 20", "bias → +5"] }
  },
  "supervised-learning": {
    scenario: "Turn a classifier score into a probability-like value",
    setup: "Suppose the weighted evidence for a fruit's class gives score z = 1.4. The sigmoid maps this score to a number between zero and one.",
    steps: [
      "Start with σ(z) = 1 / (1 + e⁻ᶻ), and substitute z = 1.4.",
      "Calculate e⁻¹·⁴ ≈ 0.247. The denominator is therefore 1 + 0.247 = 1.247.",
      "Divide: σ(1.4) ≈ 1 / 1.247 ≈ 0.802. The model assigns class 1 a score of about 0.80.",
      "At a 0.5 decision threshold, this becomes class 1. Changing the threshold changes the false-positive/false-negative tradeoff."
    ],
    answer: "The model score is about 0.802, above the example threshold of 0.5.",
    meaning: "Supervised learning compares predictions with labelled answers. The sigmoid bounds a score, but it does not automatically make the score a well-calibrated real-world probability.",
    visual: { kind: "sigmoid", title: "A classification score becomes a decision", parts: [["FEATURES", "colour · weight"], ["SIGMOID", "z = 1.4"], ["CLASS 1", "0.802 > 0.5"]], labels: ["score below 0.5 → class 0", "decision boundary 0.5", "score above 0.5 → class 1"] }
  },
  "unsupervised-learning": {
    scenario: "Group five books by a one-number feature",
    setup: "Represent five books by their toy topic scores [1, 2, 3, 9, 10]. Start with two cluster centres at 2 and 9.",
    steps: [
      "Assign each point to the nearest centre: [1, 2, 3] go to centre 2; [9, 10] go to centre 9.",
      "Measure squared distances in the first group: (1−2)² + (2−2)² + (3−2)² = 1 + 0 + 1 = 2.",
      "For the second group: (9−9)² + (10−9)² = 0 + 1 = 1. Total within-cluster objective J = 2 + 1 = 3.",
      "Recompute each centre as its group's mean: (1+2+3)/3 = 2, and (9+10)/2 = 9.5. Repeat assignment and update until the groups stop changing."
    ],
    answer: "The initial within-cluster squared distance is J = 3; after the update the second centre moves from 9 to 9.5.",
    meaning: "K-means makes nearby points share a centre. It does not discover the one true meaning of a group: the features, distance, and chosen number k shape what appears.",
    visual: { kind: "clusters", title: "Points gather around learned centres", parts: [["CLUSTER A", "1 · 2 · 3"], ["CENTRES", "2 and 9 → 9.5"], ["CLUSTER B", "9 · 10"]], labels: ["distance is measured in feature space", "two groups (k = 2)", "centre = group mean"] }
  },
  "neural-networks": {
    scenario: "Calculate one neuron by hand",
    setup: "A toy neuron receives inputs x = [2, −1], weights w = [0.7, 0.4], and bias b = −0.5.",
    steps: [
      "Multiply matching inputs and weights: 2×0.7 = 1.4 and (−1)×0.4 = −0.4.",
      "Add the products and bias: z = 1.4 − 0.4 − 0.5 = 0.5.",
      "Apply ReLU: max(0, 0.5) = 0.5. If z had been −0.5, ReLU would output 0.",
      "A layer repeats this calculation for many neurons. Their outputs become the next layer's inputs; training changes the weights to reduce the task's loss."
    ],
    answer: "This neuron outputs 0.5. Its parts are two inputs, two weights, a bias, a sum, and a ReLU activation.",
    meaning: "The dot product combines evidence; the bias shifts the activation point; a nonlinear activation lets stacked layers model more than one straight-line relationship.",
    visual: { kind: "network", title: "Signal passes through a tiny neural network", parts: [["INPUT x", "[2, −1]"], ["WEIGHTED SUM z", "1.4 − 0.4 − 0.5"], ["ReLU OUTPUT", "max(0, 0.5) = 0.5"]], labels: ["weight 0.7", "weight 0.4", "bias −0.5"] }
  },
  "computer-vision": {
    scenario: "Slide a 2-pixel filter across a tiny image row",
    setup: "Treat the pixel brightness row [1, 2, 0, 1] as a miniature image. Use the edge-detecting toy filter [1, 1], stride 1, and no padding.",
    steps: [
      "Place the filter over pixels [1, 2]: 1×1 + 2×1 = 3.",
      "Slide one step to [2, 0]: 2×1 + 0×1 = 2.",
      "Slide again to [0, 1]: 0×1 + 1×1 = 1. The output feature row is [3, 2, 1].",
      "A real 2D CNN repeats learned filters across image rows, columns, and channels. The same weights are reused at each location."
    ],
    answer: "The three filter responses are 3, 2, and 1. Stronger response means a stronger match for this particular filter.",
    meaning: "Convolution is a local weighted sum. A CNN learns its filters; it does not receive a hand-authored edge rule in advance.",
    visual: { kind: "vision", title: "Pixels → sliding filter → feature map", parts: [["PIXEL ROW", "[1, 2, 0, 1]"], ["2-PIXEL FILTER", "[1, 1]"], ["FEATURE MAP", "[3, 2, 1]"]], labels: ["window 1 → 3", "window 2 → 2", "window 3 → 1"] }
  },
  "training-optimization": {
    scenario: "Take one gradient-descent step toward w = 3",
    setup: "Minimize L(w) = (w−3)². Start at w₀ = 0 and use learning rate η = 0.1.",
    steps: [
      "Differentiate the loss: dL/dw = 2(w−3). This slope says which direction the loss rises fastest.",
      "At w₀ = 0, the gradient is 2(0−3) = −6. A negative slope means moving w upward will reduce this loss.",
      "Update opposite the gradient: w₁ = 0 − 0.1×(−6) = 0.6.",
      "Check progress: L(0) = 9, while L(0.6) = (0.6−3)² = 5.76. The loss fell; repeated small updates move toward 3."
    ],
    answer: "After one update the parameter is 0.6 and the loss falls from 9 to 5.76.",
    meaning: "The gradient gives direction and steepness; η sets step size. If η is too big, steps may overshoot the low point; if too small, progress can be slow.",
    visual: { kind: "loss", title: "A parameter moves downhill on a loss curve", parts: [["START", "w₀ = 0, L = 9"], ["STEP", "η = 0.1, gradient = −6"], ["AFTER UPDATES", "12 steps toward w = 3"]], labels: ["high loss", "descending path", "minimum at w = 3"] }
  },
  "reinforcement-learning": {
    scenario: "Update a robot's value for one move",
    setup: "A robot earns immediate reward r = 1. Its next state has estimated value 4. Use future discount γ = 0.9 and learning rate α = 0.2.",
    steps: [
      "Estimate the one-step target: r + γV(next) = 1 + 0.9×4 = 4.6.",
      "The current action-value estimate is Q = 0. Move 20% of the way from Q toward the target.",
      "Update: Qnew = Q + α(target−Q) = 0 + 0.2(4.6−0) = 0.92.",
      "The target includes future value, while the updated Q changes only partway because outcomes may be noisy or uncertain."
    ],
    answer: "The target is 4.6; one learning update moves Q from 0 to 0.92.",
    meaning: "An agent learns from action, reward, and next state. The reward is only a proxy for the goal, so a badly designed reward can teach the wrong behaviour.",
    visual: { kind: "agent", title: "State → action → reward → next state", parts: [["STATE A", "value 0"], ["ACTION", "move right"], ["REWARD + FUTURE", "1 + 0.9×4 = 4.6"]], labels: ["take an action", "observe reward +1", "next-state value 4"] }
  },
  "language-models": {
    scenario: "Compare two guesses for the next token",
    setup: "After “The capital of France is …”, suppose the actual next token is “Paris”. Compare a model that assigns it probability 0.8 with one that assigns 0.1.",
    steps: [
      "For one token, cross-entropy loss is −ln(p), where p is the probability assigned to the token that actually appeared.",
      "For p = 0.8: −ln(0.8) ≈ 0.223. The model gave the observed token relatively high probability, so the penalty is small.",
      "For p = 0.1: −ln(0.1) ≈ 2.303. The observed token was unlikely under that model, so the penalty is much larger.",
      "Training sums or averages this loss across token positions. Good next-token prediction is not a direct measure of truth or understanding."
    ],
    answer: "The 0.8 guess incurs about 0.223 nats of loss; the 0.1 guess incurs about 2.303 nats.",
    meaning: "The logarithm strongly penalizes assigning tiny probability to the observed token. An LLM learns text patterns by reducing this objective over many sequences.",
    visual: { kind: "sequence", title: "Context tokens focus attention on the next token", parts: [["CONTEXT", "The · capital · of"], ["PREDICT", "France · is · …"], ["NEXT TOKEN", "Paris · p = 0.8"]], labels: ["token positions 1–3", "context used to score", "−ln(0.8) = 0.223"] }
  },
  "retrieval-generation": {
    scenario: "Rank two handbook passages for a question",
    setup: "For a tiny two-dimensional example, represent the question as q = [1, 0]. Candidate passage A is [0.8, 0.6]; passage B is [0.2, 0.98].",
    steps: [
      "For unit-length vectors, cosine similarity is their dot product. Passage A scores 1×0.8 + 0×0.6 = 0.8.",
      "Passage B scores 1×0.2 + 0×0.98 = 0.2. A is the closer direction for this query.",
      "Retrieve passage A, include its text and source in the prompt, then ask the language model to answer using that context.",
      "Check the actual passage and citation. Similarity ranks candidates; it does not guarantee that the text is current, complete, or correct."
    ],
    answer: "A ranks first (0.8 versus 0.2). Retrieval chooses context; a person or evaluation still checks the evidence.",
    meaning: "RAG combines a search step with generation. Embedding geometry helps find likely passages, while grounding and source checks help manage unsupported answers.",
    visual: { kind: "vector", title: "Question vector finds a nearby passage", parts: [["QUESTION q", "[1, 0]"], ["PASSAGE A", "similarity 0.8"], ["PASSAGE B", "similarity 0.2"]], labels: ["embed the query", "retrieve the closer chunk", "show its source"] }
  },
  "generative-ai": {
    scenario: "See what temperature does to two token choices",
    setup: "Imagine two next-token scores (logits): Paris has z₁ = 2 and another word has z₂ = 0. Temperature T rescales these scores before softmax.",
    steps: [
      "At T = 1, the unnormalized weights are e² ≈ 7.389 and e⁰ = 1. Normalize: P(Paris) = 7.389/(7.389+1) ≈ 0.881.",
      "At T = 2, weights become e¹ ≈ 2.718 and 1. The normalized probability is about 0.731, so choices are less concentrated.",
      "At T = 0.5, weights are e⁴ ≈ 54.598 and 1, giving about 0.982 for Paris.",
      "Temperature changes sampling variety, not the model's knowledge or whether Paris is factually correct in a different prompt."
    ],
    answer: "For these logits, P(Paris) is about 0.731 at T=2, 0.881 at T=1, and 0.982 at T=0.5.",
    meaning: "Softmax converts scores into probabilities. Dividing by a smaller positive temperature sharpens the distribution; a larger temperature flattens it.",
    visual: { kind: "distribution", title: "Temperature reshapes a token distribution", parts: [["LOGITS", "[2, 0]"], ["TEMPERATURE", "T = 1"], ["TOKEN PROBABILITY", "[0.881, 0.119]"]], labels: ["T = 0.5 → sharper", "T = 1 → baseline", "T = 2 → flatter"] }
  },
  "evaluation-testing": {
    scenario: "Evaluate a detector across 100 cases",
    setup: "Suppose a fraud detector catches 24 fraudulent cases (TP), flags 6 legitimate ones (FP), and misses 16 fraud cases (FN).",
    steps: [
      "Precision = TP/(TP+FP) = 24/(24+6) = 24/30 = 0.80. Four out of five alerts are correct.",
      "Recall = TP/(TP+FN) = 24/(24+16) = 24/40 = 0.60. The system catches three out of every five fraudulent cases.",
      "F₁ = 2×(0.80×0.60)/(0.80+0.60) = 0.96/1.40 ≈ 0.686.",
      "Decide whether that tradeoff is acceptable for the real use. Keep the final test set untouched while choosing models, and inspect subgroup errors."
    ],
    answer: "Precision = 80%, recall = 60%, and F₁ ≈ 68.6% for these counts.",
    meaning: "F₁ combines precision and recall but hides their individual values and real-world costs. Always report the underlying measures and explain which errors matter.",
    visual: { kind: "metrics", bars: ["precision", "recall", "F₁"], ratios: [0.8, 0.6, 0.686], title: "A confusion matrix becomes evaluation metrics", parts: [["TRUE POSITIVE", "24 caught"], ["FALSE POSITIVE", "6 false alerts"], ["FALSE NEGATIVE", "16 missed"]], labels: ["precision 80%", "recall 60%", "F₁ 68.6%"] }
  },
  "responsible-ai": {
    scenario: "Review a screening model before people rely on it",
    setup: "Suppose a screening model produces TP = 8, FP = 2, and FN = 4 on one evaluation group. A wrong decision can have a real human cost.",
    steps: [
      "Precision = 8/(8+2) = 0.80: two of every ten alerts in this small example would be false alarms.",
      "Recall = 8/(8+4) = 0.667: four of twelve true cases are missed.",
      "Ask what those false alarms and missed cases mean for the people affected; the same numeric tradeoff can have very different consequences in different settings.",
      "Repeat the evaluation on representative groups, check consent and privacy, involve qualified reviewers, and provide an appeal or correction route."
    ],
    answer: "The toy group has 80% precision and about 66.7% recall; these numbers alone cannot establish that deployment is fair or safe.",
    meaning: "Responsible evaluation combines metrics with context, affected people's perspectives, privacy safeguards, human oversight, and monitoring after launch.",
    visual: { kind: "metrics", bars: ["precision", "recall", "F₁"], ratios: [0.8, 0.667, 0.727], title: "Model outcomes have human consequences", parts: [["CORRECT FLAGS", "8 supported"], ["FALSE ALERTS", "2 to review"], ["MISSED CASES", "4 not found"]], labels: ["precision 80%", "recall 66.7%", "impact depends on context"] }
  },
  "build-with-ai": {
    scenario: "Why 99% accuracy can still fail",
    setup: "A sample has 100 purchases: 99 are legitimate and 1 is fraud. A trivial model predicts “legitimate” for every purchase.",
    steps: [
      "It gets all 99 legitimate purchases right and the one fraud case wrong: accuracy = 99/100 = 99%.",
      "But it catches no fraud, so fraud recall is 0/1 = 0%. The headline accuracy hides the key failure.",
      "Define success before building: for example, require minimum recall while reviewing the false-alert workload and user impact.",
      "Compare a simple baseline with a model on held-out examples; inspect errors with domain experts before a user-facing pilot."
    ],
    answer: "Accuracy is 99%, but fraud recall is 0%. This baseline does not solve the fraud-detection problem.",
    meaning: "A project should start from the user's problem and acceptable outcomes, not a model score alone. A baseline helps reveal whether added AI provides useful improvement.",
    visual: { kind: "metrics", bars: ["accuracy", "errors", "fraud rate"], ratios: [0.8, 0.2, 0.05], title: "Accuracy can hide a missed minority class", parts: [["LEGITIMATE", "99 examples"], ["FRAUD", "1 example"], ["ALWAYS-NO MODEL", "99% accuracy"]], labels: ["accuracy alone can mislead", "class imbalance", "check recall too"] }
  },
  "deployment-monitoring": {
    scenario: "Translate 99.9% monthly availability into minutes",
    setup: "Assume a 30-day month and a service target of 99.9% availability. This is an illustrative budget, not a promise that outages will be evenly spread.",
    steps: [
      "Convert the month to minutes: 30×24×60 = 43,200 minutes.",
      "The unavailable fraction at 99.9% availability is 1−0.999 = 0.001, or one-thousandth of the month.",
      "Multiply: 43,200×0.001 = 43.2 minutes of unavailable time in this simple monthly budget.",
      "Also monitor quality, latency, cost, drift, and safe fallback behaviour. Being online does not mean the model's answers are useful."
    ],
    answer: "At 99.9% over 30 days, the simple downtime budget is 43.2 minutes.",
    meaning: "Availability is a ratio over a defined time window. State the window and measurement method; an operational target should include user impact and quality, not only uptime.",
    visual: { kind: "pipeline", title: "A deployed model is a monitored system", parts: [["REQUEST", "input + checks"], ["MODEL SERVICE", "versioned response"], ["MONITOR", "quality · uptime · drift"]], labels: ["30 days = 43,200 min", "0.1% downtime", "budget ≈ 43.2 min"] }
  }
};

const glossary = [
  ["Activation function", "A nonlinear step in a neural network that helps it represent relationships beyond a simple weighted sum."],
  ["Algorithm", "A set of steps or rules for solving a problem. Some AI uses hand-written algorithms; machine learning learns patterns from data."],
  ["Attention", "A mechanism that lets a model weigh different parts of its input when processing a particular position."],
  ["Bias (statistical)", "A systematic error or skew in data, a model, or a measurement. It can also mean the learned offset in a model equation."],
  ["Classification", "Predicting a category, such as whether a message is spam or not spam."],
  ["Dataset", "A structured collection of examples used to train, validate, or evaluate a model."],
  ["Embedding", "A numeric representation of an item—such as a word—that places related items near each other in a learned space."],
  ["Feature", "An input measurement or attribute used by a model, such as a product's price or a word in a message."],
  ["Fine-tuning", "Continuing model training on a focused dataset to adapt its behaviour or specialize it for a task."],
  ["Generalization", "A model's ability to perform usefully on examples beyond those it saw during training."],
  ["Gradient descent", "An optimization method that updates parameters by stepping opposite the direction in which a loss increases."],
  ["Hallucination", "A plausible-sounding generated statement that is inaccurate, unsupported, or invented."],
  ["Inference", "Using a trained model to produce a prediction or output for new inputs."],
  ["Label", "The target answer attached to a training example in supervised learning."],
  ["Large language model (LLM)", "A language model with many learned parameters, trained to predict text tokens and often adapted to follow instructions."],
  ["Loss function", "A numeric measure of model error or mismatch that training aims to reduce."],
  ["Overfitting", "When a model learns training-specific details and then performs poorly on new examples."],
  ["Parameter", "A value learned during model training, such as a neural-network weight."],
  ["Prompt", "Instructions and context given to a generative model to guide its output."],
  ["Token", "A chunk of text—sometimes a whole word, part of a word, or punctuation—that a language model processes."],
  ["Transformer", "A neural-network architecture that uses attention to process relationships among elements in sequences."],
  ["Training", "The process of adjusting a model's parameters using examples and a learning objective."]
];

const icons = ["✳", "▧", "∑", "◉", "◌", "⌘", "▦", "↗", "↻", "Aa", "⌕", "✧", "✓", "♡", "⌘", "⇧"];
const STORAGE_KEY = "ai-playbook-progress-v1";
const BOOKMARK_STORAGE_KEY = "ai-playbook-bookmarks-v1";
const learningContent = window.AI_PLAYBOOK_CONTENT;
const state = { view: "home", activeIndex: 0, completed: loadProgress(), bookmarks: loadBookmarks(), difficulty: "all" };

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter((id) => chapters.some((chapter) => chapter.id === id)) : [];
  } catch (error) {
    console.warn("Could not read saved lesson progress.", error);
    return [];
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.completed));
  } catch (error) {
    console.warn("Could not save lesson progress in this browser.", error);
    showToast("Progress could not be saved in this browser.");
  }
}

function loadBookmarks() {
  try {
    const saved = JSON.parse(localStorage.getItem(BOOKMARK_STORAGE_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter((id) => chapters.some((chapter) => chapter.id === id)) : [];
  } catch (error) {
    console.warn("Could not read saved lesson bookmarks.", error);
    return [];
  }
}

function saveBookmarks() {
  try {
    localStorage.setItem(BOOKMARK_STORAGE_KEY, JSON.stringify(state.bookmarks));
  } catch (error) {
    console.warn("Could not save lesson bookmarks in this browser.", error);
    showToast("Bookmarks could not be saved in this browser.");
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function updateProgress() {
  const count = state.completed.length;
  const nextChapter = chapters.find((chapter) => !state.completed.includes(chapter.id)) || chapters[0];
  document.getElementById("interview-count").textContent = learningContent.interviews.length;
  document.getElementById("sidebar-count").textContent = chapters.length;
  document.getElementById("resume-title").textContent = count ? `Pick up with ${nextChapter.short}` : "Start with the big picture";
  document.getElementById("resume-description").textContent = count ? nextChapter.summary : "Discover what we mean when we say “artificial intelligence.”";
  renderSidebarModules();
  renderRoadmap();
  renderCurriculum();
  renderBookmarkList();
}

function renderSidebarModules() {
  const container = document.getElementById("sidebar-modules");
  container.innerHTML = chapters.map((chapter, index) =>
    `<button class="module-link ${index === state.activeIndex && state.view === "lesson" ? "current" : ""}" data-chapter="${index}"><span class="module-index">${String(index + 1).padStart(2, "0")}</span><span class="module-label">${escapeHTML(chapter.short)}</span></button>`
  ).join("");
}

function roadmapGroups() {
  const groups = [];
  for (const chapter of chapters) {
    let group = groups.find((item) => item.title === chapter.group);
    if (!group) { group = { title: chapter.group, chapters: [] }; groups.push(group); }
    group.chapters.push(chapter);
  }
  return groups;
}

function renderRoadmap() {
  const groups = roadmapGroups();
  const container = document.getElementById("roadmap-grid");
  container.innerHTML = groups.map((group, index) => {
    const first = chapters.indexOf(group.chapters[0]);
    const descriptions = {
      "Start with the big picture": "Get comfortable with the questions AI tries to answer.",
      "Build the mathematical toolkit": "Give your intuition a mathematical toolkit.",
      "Teach machines to find patterns": "Learn how data can teach a model useful patterns.",
      "Open the neural-network box": "Explore layers, vision, and model training.",
      "Learn by acting and observing": "Discover how an agent learns from rewards.",
      "Meet language and generative AI": "Explore language models, generation, and retrieval.",
      "Use AI thoughtfully": "Build carefully, measure outcomes, and monitor systems."
    };
    return `<article class="roadmap-card" tabindex="0" role="button" data-chapter="${first}" aria-label="Open ${escapeHTML(group.title)}"><div class="card-top"><span class="roadmap-icon">${icons[first % icons.length]}</span><span class="card-number">${String(index + 1).padStart(2, "0")}</span></div><h3>${escapeHTML(group.title)}</h3><p>${descriptions[group.title] || "Explore the ideas, examples, and practical details."}</p><div class="card-footer"><span>${group.chapters.length} ${group.chapters.length === 1 ? "chapter" : "chapters"} · ${chapters[first].duration}</span><b>→</b></div></article>`;
  }).join("");
}

function renderCurriculum() {
  const groups = roadmapGroups().map((group) => ({
    ...group,
    chapters: group.chapters.filter((chapter) => chapterMatchesDifficulty(chapter, state.difficulty))
  })).filter((group) => group.chapters.length);
  const visibleCount = groups.reduce((count, group) => count + group.chapters.length, 0);
  const difficultyLabel = state.difficulty === "all" ? "all levels" : `${state.difficulty} level`;
  document.getElementById("curriculum-chapter-count").textContent = `${visibleCount} chapters shown · ${difficultyLabel}`;
  document.getElementById("curriculum-list").innerHTML = groups.length ? groups.map((group) => {
    const rows = group.chapters.map((chapter) => {
      const index = chapters.indexOf(chapter);
      return `<div class="curriculum-row" data-chapter="${index}" tabindex="0" role="button"><span class="row-index">${String(index + 1).padStart(2, "0")}</span><span class="row-text"><strong>${escapeHTML(chapter.title)}</strong><span>${escapeHTML(chapter.summary)}</span></span><span class="row-level">${escapeHTML(chapter.level)}</span><span class="row-time">${escapeHTML(chapter.duration)}</span><span class="row-arrow">›</span></div>`;
    }).join("");
    return `<section class="curriculum-group"><div class="group-header"><span class="group-dot"></span><h2>${escapeHTML(group.title)}</h2><span>${group.chapters.length} ${group.chapters.length === 1 ? "chapter" : "chapters"}</span></div>${rows}</section>`;
  }).join("") : `<div class="interview-empty">No chapters match this difficulty filter.</div>`;
}

function chapterMatchesDifficulty(chapter, difficulty) {
  if (difficulty === "all") return true;
  const level = chapter.level.toLowerCase();
  if (difficulty === "beginner") return level.includes("beginner") || level.includes("first steps") || level.includes("all levels");
  if (difficulty === "intermediate") return level.includes("degree") || level.includes("hands-on") || level.includes("all levels");
  if (difficulty === "advanced") return level.includes("degree");
  return true;
}

function renderGlossary(filter = "") {
  const query = filter.trim().toLowerCase();
  const terms = glossary.filter(([term, definition]) => !query || `${term} ${definition}`.toLowerCase().includes(query));
  document.getElementById("glossary-grid").innerHTML = terms.length
    ? terms.map(([term, definition]) => `<article class="glossary-term"><h3>${escapeHTML(term)}</h3><p>${escapeHTML(definition)}</p></article>`).join("")
    : `<div class="glossary-term"><h3>No matching terms</h3><p>Try a shorter search, or explore a chapter in the learning path.</p></div>`;
}

function setView(view) {
  const validViews = ["home", "curriculum", "lesson", "glossary", "bibliography", "interviews"];
  if (!validViews.includes(view)) throw new Error(`Unknown app view: ${view}`);
  state.view = view;
  document.querySelectorAll(".view").forEach((element) => element.classList.toggle("active", element.id === `${view}-view`));
  document.querySelectorAll(".nav-link").forEach((element) => element.classList.toggle("active", element.dataset.view === view));
  const names = { home: "Overview", curriculum: "Learning path", lesson: "Chapter", glossary: "AI glossary", bibliography: "Further study", interviews: "Interview practice" };
  document.getElementById("breadcrumb-current").textContent = names[view] || "Overview";
  document.getElementById("sidebar").classList.remove("open");
  renderSidebarModules();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderMathWalkthrough(chapter) {
  const detail = mathWalkthroughs[chapter.id];
  if (!detail) throw new Error(`Missing math walkthrough for ${chapter.id}`);
  const mathExtensions = chapter.id === "math-toolkit"
    ? `<div class="math-foundations"><h3>Build the mathematical toolkit, one idea at a time</h3>${learningContent.mathFoundations.map((topic, index) => `
      <details class="math-module" ${index === 0 ? "open" : ""}>
        <summary>${escapeHTML(topic.title)}</summary>
        <div class="math-module-body">
          <p><strong>Core relationship:</strong> <code>${escapeHTML(topic.equation)}</code></p>
          <p><strong>Scenario:</strong> ${escapeHTML(topic.scenario)}</p>
          <p><strong>Work through it:</strong> ${escapeHTML(topic.calculation)}</p>
          <p><strong>Interpretation:</strong> ${escapeHTML(topic.meaning)}</p>
        </div>
      </details>`).join("")}</div>`
    : "";
  document.getElementById("lesson-math").innerHTML = `
    <p class="math-intro">${escapeHTML(chapter.mathIntro)}</p>
    <div class="equation">${escapeHTML(chapter.equation)}</div>
    <p class="math-explain">${escapeHTML(chapter.mathExplain)}</p>
    <div class="worked-example">
      <div class="worked-kicker">NUMBERS, NOT JUST SYMBOLS</div>
      <h3>${escapeHTML(detail.scenario)}</h3>
      <p class="worked-setup">${escapeHTML(detail.setup)}</p>
      <ol>${detail.steps.map((step) => `<li>${escapeHTML(step)}</li>`).join("")}</ol>
      <div class="worked-answer"><strong>Worked result</strong><p>${escapeHTML(detail.answer)}</p></div>
      <p class="worked-meaning"><strong>What the math tells us:</strong> ${escapeHTML(detail.meaning)}</p>
    </div>${mathExtensions}`;
}

function renderLessonSupplement(chapter) {
  const detail = learningContent.lessons[chapter.id];
  if (!detail) throw new Error(`Missing lesson detail for ${chapter.id}`);

  document.getElementById("lesson-goals").innerHTML = detail.goals
    .map((goal) => `<div class="goal-item">${escapeHTML(goal)}</div>`).join("");
  const prerequisiteTargets = {
    "AI foundations": "ai-foundations",
    "Learning from data": "data-learning",
    "Math for AI": "math-toolkit",
    "Vectors": "math-toolkit",
    "Vectors and dot products": "math-toolkit",
    "Vectors and basic statistics": "math-toolkit",
    "Arithmetic and basic algebra": "math-toolkit",
    "Probability": "math-toolkit",
    "Derivatives": "math-toolkit",
    "Optimization basics": "training-optimization",
    "Supervised learning": "supervised-learning",
    "Neural networks": "neural-networks",
    "Evaluation & testing": "evaluation-testing",
    "Build with AI": "build-with-ai"
  };
  const prerequisites = detail.prerequisites.map((name) => {
    const targetId = prerequisiteTargets[name];
    const index = targetId ? chapters.findIndex((item) => item.id === targetId) : -1;
    return index >= 0
      ? `<button class="prerequisite-link" type="button" data-chapter="${index}">${escapeHTML(name)}</button>`
      : `<span>${escapeHTML(name)}</span>`;
  });
  document.getElementById("lesson-prereqs").innerHTML =
    `<strong>Before this lesson:</strong> ${prerequisites.join(" · ")}`;
  document.getElementById("lesson-formal").innerHTML =
    `<p>${escapeHTML(detail.formal)}</p><div class="vocabulary-list">${detail.terms.map(([term, definition]) => `<div class="vocabulary-item"><strong>${escapeHTML(term)}</strong><span>${escapeHTML(definition)}</span></div>`).join("")}</div>`;
  document.getElementById("lesson-misconceptions").innerHTML = detail.misconceptions
    .map((item) => `<div class="misconception-item">${escapeHTML(item)}</div>`).join("");
  document.getElementById("lesson-quiz").innerHTML = `
    <p class="quiz-question">${escapeHTML(detail.quiz.question)}</p>
    <div class="quiz-options">${detail.quiz.options.map((option, index) => `<button class="quiz-option" type="button" data-quiz-choice="${index}">${escapeHTML(option)}</button>`).join("")}</div>
    <div class="quiz-feedback" id="quiz-feedback" aria-live="polite"></div>`;
  document.getElementById("lesson-practice").innerHTML = `
    <p class="practice-prompt">${escapeHTML(detail.practice.question)}</p>
    <details class="practice-solution"><summary>Show a worked solution</summary><p>${escapeHTML(detail.practice.solution)}</p></details>`;
  const nextIndex = chapters.findIndex((item) => item.short === detail.next);
  const references = detail.references.map((id) => learningContent.bibliography.find((item) => item.id === id)).filter(Boolean);
  document.getElementById("lesson-summary").innerHTML = `
    <ul>${detail.summary.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}</ul>
    <div class="next-step"><strong>Continue:</strong> ${nextIndex >= 0
      ? `<button class="text-button" type="button" data-chapter="${nextIndex}">${escapeHTML(detail.next)} →</button>`
      : escapeHTML(detail.next)}</div>
    <div class="lesson-references"><strong>Further reading:</strong>${references.map((item) => `<a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(item.author.split(" and ")[0])} · ${escapeHTML(item.title)}</a>`).join("")}</div>`;
  updateBookmarkButton(chapter);
}

function updateBookmarkButton(chapter) {
  const button = document.getElementById("bookmark-button");
  if (!button) return;
  const saved = state.bookmarks.includes(chapter.id);
  button.classList.toggle("bookmarked", saved);
  button.setAttribute("aria-pressed", String(saved));
  button.textContent = saved ? "★ Bookmarked" : "☆ Bookmark";
}

function renderBookmarkList() {
  const container = document.getElementById("bookmark-list");
  if (!container) return;
  const saved = chapters.map((chapter, index) => ({ chapter, index })).filter(({ chapter }) => state.bookmarks.includes(chapter.id));
  container.innerHTML = saved.length
    ? saved.map(({ chapter, index }) => `<button class="bookmark-item" type="button" data-chapter="${index}">★ ${escapeHTML(chapter.short)}</button>`).join("")
    : `<p class="no-bookmarks">Save a lesson here to return to it later.</p>`;
}

function renderBibliography() {
  document.getElementById("bibliography-list").innerHTML = learningContent.bibliography.map((item) => `
    <article class="reference-card" id="reference-${escapeHTML(item.id)}">
      <span class="section-kicker">BOOKS, PAPERS &amp; OPEN COURSES</span>
      <h2>${escapeHTML(item.title)}</h2>
      <p class="reference-author">${escapeHTML(item.author)}</p>
      <p>${escapeHTML(item.detail)}</p>
      <a href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer">Open reference ↗</a>
    </article>`).join("");
}

function renderInterviewQuestions() {
  const experience = document.getElementById("interview-experience").value;
  const topic = document.getElementById("interview-topic").value;
  const query = document.getElementById("interview-search").value.trim().toLowerCase();
  const matches = learningContent.interviews.filter((item) =>
    (experience === "all" || item.experience === experience) &&
    (topic === "all" || item.topic === topic) &&
    (!query || `${item.topic} ${item.question} ${item.scenario} ${item.sample} ${item.tip} ${item.followUp}`.toLowerCase().includes(query))
  );
  document.getElementById("interview-results-count").textContent =
    `${matches.length} question${matches.length === 1 ? "" : "s"} · ${new Set(matches.map((item) => item.topic)).size} topic${new Set(matches.map((item) => item.topic)).size === 1 ? "" : "s"}`;
  document.getElementById("interview-list").innerHTML = matches.length
    ? matches.map((item) => `
      <details class="interview-question">
        <summary><span class="interview-topic-chip">${escapeHTML(item.topic)} · ${escapeHTML(item.experienceLabel || experienceLabel(item.experience))}</span><span class="interview-question-title">${escapeHTML(item.question)}</span></summary>
        <div class="interview-answer">
          <div class="interview-scenario"><h3>Scenario</h3>${escapeHTML(item.scenario)}</div>
          <div class="interview-sample"><h3>Example answer</h3>${escapeHTML(item.sample)}</div>
          <div class="interview-tip"><h3>How to answer</h3>${escapeHTML(item.tip)}</div>
          <div class="interview-followup"><h3>Likely follow-up</h3>${escapeHTML(item.followUp)}</div>
        </div>
      </details>`).join("")
    : `<div class="interview-empty">No questions match those filters. Try another experience band, topic, or search term.</div>`;
}

function experienceLabel(experience) {
  return ({
    fresher: "Fresher · 0 years",
    "1-year": "Around 1 year",
    "2-3-years": "2–3 years",
    "4-5-years": "4–5 years",
    "6-8-years": "6–8 years",
    "9-plus-years": "9+ years"
  })[experience] || experience;
}

function initializeInterviewView() {
  const topics = [...new Set(learningContent.interviews.map((item) => item.topic))].sort();
  document.getElementById("interview-topic").insertAdjacentHTML("beforeend",
    topics.map((topic) => `<option value="${escapeHTML(topic)}">${escapeHTML(topic)}</option>`).join(""));
  ["interview-experience", "interview-topic"].forEach((id) =>
    document.getElementById(id).addEventListener("change", renderInterviewQuestions));
  document.getElementById("interview-search").addEventListener("input", renderInterviewQuestions);
  document.getElementById("clear-interview-filters").addEventListener("click", () => {
    document.getElementById("interview-experience").value = "all";
    document.getElementById("interview-topic").value = "all";
    document.getElementById("interview-search").value = "";
    renderInterviewQuestions();
  });
  renderInterviewQuestions();
}

let activeThreeModel = null;

function addThreeLabel(text, position, color = "#334b63", target = activeThreeModel.group) {
  const THREE = window.THREE;
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 96;
  const context = canvas.getContext("2d");
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.font = "600 34px Segoe UI, sans-serif";
  context.fillStyle = color;
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText(text, canvas.width / 2, canvas.height / 2);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false }));
  sprite.position.set(...position);
  sprite.scale.set(Math.max(0.7, text.length * 0.075), 0.2, 1);
  target.add(sprite);
}

function addThreeLine(points, color = 0x8ca6c0, opacity = 1) {
  const THREE = window.THREE;
  const geometry = new THREE.BufferGeometry().setFromPoints(points.map((point) => new THREE.Vector3(...point)));
  activeThreeModel.group.add(new THREE.Line(geometry, new THREE.LineBasicMaterial({ color, transparent: opacity < 1, opacity })));
}

function addThreeSphere(position, color, radius = 0.13, label = "") {
  const THREE = window.THREE;
  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(radius, 18, 14),
    new THREE.MeshStandardMaterial({ color, roughness: 0.42, metalness: 0.05 })
  );
  mesh.position.set(...position);
  activeThreeModel.group.add(mesh);
  if (label) addThreeLabel(label, [position[0], position[1] + radius + 0.18, position[2]]);
  return mesh;
}

function addThreeBar(x, z, value, color, label) {
  const THREE = window.THREE;
  const height = Math.max(0.08, Math.abs(value));
  const bar = new THREE.Mesh(
    new THREE.BoxGeometry(0.6, height, 0.6),
    new THREE.MeshStandardMaterial({ color, roughness: 0.4, metalness: 0.05 })
  );
  bar.position.set(x, height / 2, z);
  activeThreeModel.group.add(bar);
  addThreeLabel(label, [x, height + 0.18, z]);
}

function clearThreeGroup(group) {
  for (const child of [...group.children]) {
    child.traverse((node) => {
      if (node.geometry) node.geometry.dispose();
      if (node.material) {
        const materials = Array.isArray(node.material) ? node.material : [node.material];
        materials.forEach((material) => {
          if (material.map) material.map.dispose();
          material.dispose();
        });
      }
    });
    group.remove(child);
  }
}

function buildThreeModel(chapter, value) {
  const THREE = window.THREE;
  const kind = mathWalkthroughs[chapter.id].visual.kind;
  const min = chapter.explore.min;
  const max = chapter.explore.max;
  const fraction = Math.min(1, Math.max(0, (Number(value) - min) / Math.max(1, max - min)));
  const group = activeThreeModel.group;
  clearThreeGroup(group);
  const colors = [0x2586c4, 0x795cae, 0x2d9a7a, 0xe59a43];

  if (kind === "network") {
    const layers = [
      [[-2.7, -1.1, 0], [-2.7, 0, 0], [-2.7, 1.1, 0]],
      [[0, -1.5, -0.5], [0, -0.5, 0.5], [0, 0.5, -0.5], [0, 1.5, 0.5]],
      [[2.7, -0.7, 0], [2.7, 0.7, 0]]
    ];
    layers.slice(0, -1).forEach((layer, index) => {
      layer.forEach((from) => layers[index + 1].forEach((to) => addThreeLine([from, to], 0x8ca6c0, 0.5)));
    });
    layers.forEach((layer, layerIndex) => layer.forEach((point, nodeIndex) => {
      const score = Math.max(0, Number(value) * 0.7 - 0.9);
      addThreeSphere(point, colors[layerIndex], 0.16, layerIndex === 2 && chapter.id === "neural-networks" ? score.toFixed(1) : `${layerIndex === 0 ? "x" : layerIndex === 1 ? "h" : "ŷ"}${nodeIndex + 1}`);
    }));
    addThreeLabel("INPUT LAYER", [-2.7, 2.05, 0]);
    addThreeLabel("HIDDEN LAYER", [0, 2.05, 0]);
    addThreeLabel("OUTPUT", [2.7, 1.25, 0]);
  } else if (kind === "trip") {
    const distance = Number(value);
    const minutes = distance * 3;
    addThreeBar(-0.9, 0, Math.min(3.5, minutes / 36), colors[0], `${distance} km`);
    addThreeBar(0.9, 0, Math.min(3.5, minutes / 36), colors[2], `${minutes} min`);
    addThreeLine([[-1.4, 0, 0], [1.4, 0, 0]], 0x778da3);
    addThreeLabel("INPUT → MODEL OUTPUT", [0, 3.7, 0]);
  } else if (kind === "loss" || kind === "surface") {
    const divisions = 22;
    const positions = [];
    const indices = [];
    for (let row = 0; row <= divisions; row += 1) {
      for (let column = 0; column <= divisions; column += 1) {
        const x = (column / divisions - 0.5) * 5.2;
        const z = (row / divisions - 0.5) * 4.2;
        const y = 0.12 + ((x - 1.05) ** 2 + z ** 2 * 0.35) * 0.28;
        positions.push(x, y, z);
      }
    }
    for (let row = 0; row < divisions; row += 1) {
      for (let column = 0; column < divisions; column += 1) {
        const a = row * (divisions + 1) + column;
        const b = a + divisions + 1;
        indices.push(a, b, a + 1, b, b + 1, a + 1);
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    group.add(new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: 0x81b4d7, side: THREE.DoubleSide, transparent: true, opacity: 0.78, wireframe: true })));
    let parameter = 0;
    for (let step = 0; step < 12; step += 1) parameter -= (Number(value) / 100) * 2 * (parameter - 3);
    const x = (parameter - 3) * 0.85;
    const z = 0;
    const y = 0.22 + ((x - 1.05) ** 2) * 0.28;
    addThreeSphere([x, y, z], 0xf08c45, 0.14, `w=${parameter.toFixed(2)}`);
    addThreeLabel("LOSS SURFACE · LOWER IS BETTER", [0, 3.6, 0]);
    addThreeLine([[-2.2, 2.7, 0], [x, y + 0.12, z]], 0xe08c49);
  } else if (kind === "sigmoid") {
    const points = [];
    for (let index = 0; index <= 60; index += 1) {
      const x = -3 + index / 10;
      const probability = 1 / (1 + Math.exp(-x * 2));
      points.push([x, probability * 3.2, 0]);
    }
    addThreeLine(points, colors[0], 1);
    const probability = 1 / (1 + Math.exp(-Number(value)));
    addThreeSphere([Number(value) / 2, probability * 3.2, 0], 0xef9143, 0.16, `${probability.toFixed(3)}`);
    addThreeLine([[-3, 1.6, 0], [3, 1.6, 0]], 0xc3a36a, 0.75);
    addThreeLabel("SCORE z", [3.35, 0, 0]);
    addThreeLabel("PROBABILITY", [-2.3, 3.55, 0]);
  } else if (kind === "distribution") {
    const temperature = Math.max(0.1, Number(value) / 10);
    const p = 1 / (1 + Math.exp(-2 / temperature));
    addThreeBar(-1, 0, 2.8 * p, colors[0], `Paris ${(p * 100).toFixed(1)}%`);
    addThreeBar(1, 0, 2.8 * (1 - p), colors[1], `Other ${((1 - p) * 100).toFixed(1)}%`);
    addThreeLabel(`SOFTMAX · T=${temperature.toFixed(1)}`, [0, 3.6, 0]);
  } else if (kind === "vector") {
    const origin = new THREE.Vector3(0, 0, 0);
    if (chapter.id === "retrieval-generation") {
      const cosine = Number(value) / 100;
      const direction = new THREE.Vector3(cosine, 0, Math.sqrt(Math.max(0, 1 - cosine ** 2))).normalize();
      const candidate = new THREE.ArrowHelper(direction, origin, 2.5, colors[0], 0.25, 0.15);
      group.add(candidate);
      const query = new THREE.ArrowHelper(new THREE.Vector3(1, 0, 0), origin, 2.5, colors[1], 0.25, 0.15);
      group.add(query);
      addThreeLabel(`COSINE SIMILARITY ${cosine.toFixed(2)}`, [0, 1.1, 0.8]);
      addThreeLabel("QUERY", [2.8, 0.25, 0]);
      addThreeLabel("PASSAGE", [2.1 * direction.x, 0.45, 2.1 * direction.z]);
    } else {
      const endpoint = new THREE.Vector3(0.6 + fraction * 2.3, 0.7 + fraction, 0.4 + fraction * 1.7);
      group.add(new THREE.ArrowHelper(endpoint.clone().normalize(), origin, endpoint.length(), colors[0], 0.28, 0.16));
      addThreeSphere(endpoint.toArray(), 0xef9143, 0.13, `x=${value}`);
      addThreeLabel("FEATURE VECTOR", [-0.5, 2.7, 0]);
    }
  } else if (kind === "clusters") {
    const clusters = [
      [[-2, 0.5, -0.8], [-1.6, 1.2, -0.3], [-1.1, 0.7, -1.1]],
      [[1.1, 1, 0.8], [1.6, 0.4, 1.3], [2, 1.3, 0.5]]
    ];
    clusters.forEach((cluster, index) => cluster.forEach((point) => addThreeSphere(point, colors[index], 0.11)));
    const query = new THREE.Vector3(-2 + fraction * 4.2, 0.8, -0.5 + fraction * 1.4);
    addThreeSphere(query.toArray(), 0xef9143, 0.17, "new point");
    addThreeSphere([-1.57, 0.8, -0.73], colors[0], 0.2, "centroid A");
    addThreeSphere([1.57, 0.9, 0.87], colors[1], 0.2, "centroid B");
    addThreeLabel("FEATURE SPACE · DISTANCE DEFINES NEIGHBORHOOD", [0, 2.8, 0]);
  } else if (kind === "vision") {
    const pixels = [Number(value), 2, 0, 1];
    pixels.forEach((pixel, index) => {
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.68, 0.22), new THREE.MeshStandardMaterial({ color: [0x91c1e3, 0x6da6d2, 0xd7e9f6, 0x4e91c3][index] }));
      box.position.set(index * 0.78 - 1.25, 0.5, 0);
      group.add(box);
      addThreeLabel(String(pixel), [index * 0.78 - 1.25, 0.55, 0.2]);
    });
    const kernel = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.28), new THREE.MeshStandardMaterial({ color: 0x7658aa, transparent: true, opacity: 0.72, wireframe: true }));
    kernel.position.set(-1.25 + fraction * 2.34, 0.5, 0.35);
    group.add(kernel);
    addThreeLabel("SLIDING FILTER", [kernel.position.x, 1.35, 0.3]);
    addThreeBar(2.2, 0, Number(value) + 2, colors[2], `response ${Number(value) + 2}`);
  } else if (kind === "agent") {
    const route = [[-2, 0.2, -1], [-1, 0.2, -0.2], [0, 0.2, 0.7], [1, 0.2, 1.6], [2, 0.2, 2]];
    addThreeLine(route, 0xe3a252, 0.95);
    route.forEach((point, index) => addThreeSphere(point, index === route.length - 1 ? colors[2] : 0x89b6d8, 0.12, index === route.length - 1 ? "+1" : `s${index}`));
    const position = route[Math.min(route.length - 1, Math.floor(fraction * route.length))];
    addThreeSphere([position[0], position[1] + 0.35, position[2]], 0xef9143, 0.16, "agent");
    addThreeLabel("STATE → ACTION → REWARD", [0, 2.4, 0]);
  } else if (kind === "sequence") {
    const tokens = ["The", "capital", "of", "France", "is", "Paris"];
    const positions = tokens.map((_, index) => [-2.6 + index * 1.05, index % 2 ? 0.5 : 0.15, index === 5 ? fraction * 0.6 : 0]);
    positions.forEach((position, index) => {
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.48, 0.42), new THREE.MeshStandardMaterial({ color: index === 5 ? colors[2] : colors[0] }));
      box.position.set(...position);
      group.add(box);
      addThreeLabel(tokens[index], [position[0], position[1] + 0.42, position[2]]);
    });
    const curve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(-0.4, 1.1, 0.1), new THREE.Vector3(0.9, 2.2, 0.4), new THREE.Vector3(2.65, 0.9, 0.2));
    group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(24)), new THREE.LineDashedMaterial({ color: 0x1899aa, dashSize: 0.12, gapSize: 0.08 })));
    addThreeLabel(`ATTENTION · p=${(0.5 + fraction * 0.49).toFixed(2)}`, [0.7, 2.4, 0.4]);
  } else if (kind === "metrics") {
    let ratios = mathWalkthroughs[chapter.id].visual.ratios || [0.8, 0.6, 0.68];
    const labels = mathWalkthroughs[chapter.id].visual.bars || ["precision", "recall", "F1"];
    if (chapter.id === "evaluation-testing") {
      const precision = Number(value) / 100;
      const recall = 0.6;
      ratios = [precision, recall, 2 * precision * recall / (precision + recall)];
    } else if (chapter.id === "responsible-ai") {
      const precision = 0.8;
      const recall = 8 / (8 + Number(value));
      ratios = [precision, recall, 2 * precision * recall / (precision + recall)];
    } else if (chapter.id === "build-with-ai") {
      ratios = [Number(value) / 20, 1 - Number(value) / 20, 0.05];
    }
    ratios.forEach((ratio, index) => addThreeBar(-1.4 + index * 1.4, 0, ratio * 2.8, colors[index], `${labels[index]} ${(ratio * 100).toFixed(0)}%`));
    addThreeLabel("METRIC VALUE · 0 TO 1", [0, 3.4, 0]);
  } else {
    const labels = ["REQUEST", "MODEL", "MONITOR"];
    labels.forEach((label, index) => {
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.8 + (index === 1 ? fraction * 0.5 : 0), 0.8), new THREE.MeshStandardMaterial({ color: colors[index] }));
      box.position.set(-1.7 + index * 1.7, box.geometry.parameters.height / 2, 0);
      group.add(box);
      addThreeLabel(label, [box.position.x, box.position.y + 0.65, 0]);
    });
    addThreeLine([[-1.1, 0.45, 0], [-0.45, 0.45, 0]], 0x657f98);
    addThreeLine([[0.55, 0.45, 0], [1.2, 0.45, 0]], 0x657f98);
    addThreeLabel("QUALITY · LATENCY · DRIFT", [0, 2.4, 0]);
  }
}

function drawThreeModel() {
  if (activeThreeModel) activeThreeModel.renderer.render(activeThreeModel.scene, activeThreeModel.camera);
}

function updateThreeModel(chapter, value) {
  if (!activeThreeModel || activeThreeModel.chapterId !== chapter.id) {
    render3DModel(chapter, value);
    return;
  }
  activeThreeModel.canvas.dataset.modelValue = String(value);
  document.getElementById("model-live-number").textContent = `${chapter.explore.label}: ${value}${chapter.explore.suffix}`;
  buildThreeModel(chapter, value);
  drawThreeModel();
}

function render3DModel(chapter, value) {
  const spec = mathWalkthroughs[chapter.id].visual;
  const details = spec.parts.map(([label, number], index) => `<div class="model-component"><span>0${index + 1}</span><div><strong>${escapeHTML(label)}</strong><small>${escapeHTML(number)}</small></div></div>`).join("");
  const container = document.getElementById("lesson-visual");
  container.innerHTML = `
    <div class="model-card-heading"><div><span class="worked-kicker">INTERACTIVE 3D EXPLAINER</span><h3>${escapeHTML(spec.title)}</h3><p>${escapeHTML(spec.labels.join(" · "))}</p></div><span class="live-number" id="model-live-number">${escapeHTML(chapter.explore.label)}: ${value}${escapeHTML(chapter.explore.suffix)}</span></div>
    <div class="model-stage" id="model-stage">
      <canvas class="model-canvas" id="model-canvas" tabindex="0" role="img" aria-label="${escapeHTML(spec.title)}. ${escapeHTML(spec.labels.join(". "))}. Use arrow keys to rotate and plus or minus to zoom."></canvas>
      <div class="model-controls" role="group" aria-label="3D model controls">
        <button type="button" data-model-action="rotate-left" aria-label="Rotate model left" title="Rotate left">↶</button>
        <button type="button" data-model-action="rotate-right" aria-label="Rotate model right" title="Rotate right">↷</button>
        <button type="button" data-model-action="zoom-in" aria-label="Zoom in" title="Zoom in">＋</button>
        <button type="button" data-model-action="zoom-out" aria-label="Zoom out" title="Zoom out">−</button>
        <button type="button" data-model-action="reset" aria-label="Reset model view" title="Reset view">Reset</button>
      </div>
      <div class="model-axis-labels" aria-hidden="true"><span>X · feature</span><span>Y · value</span><span>Z · context</span></div>
      <span class="model-hint">Drag to rotate · scroll or use controls to zoom</span>
    </div>
    <p class="model-description">${escapeHTML(spec.title)}. ${escapeHTML(spec.labels.join(". "))}. The diagram uses labeled geometry to connect model components with the worked values.</p>
    <div class="model-components">${details}</div>`;

  if (activeThreeModel) {
    activeThreeModel.resizeObserver.disconnect();
    activeThreeModel.scene.traverse((node) => {
      if (node.geometry) node.geometry.dispose();
      if (node.material) {
        const materials = Array.isArray(node.material) ? node.material : [node.material];
        materials.forEach((material) => material.dispose());
      }
    });
    activeThreeModel.renderer.dispose();
    activeThreeModel = null;
  }
  const canvas = document.getElementById("model-canvas");
  const stage = document.getElementById("model-stage");
  if (!window.THREE) {
    stage.innerHTML = `<p class="model-error" role="alert">The 3D library could not be loaded. The lesson text and numeric component list remain available; reconnect to the internet and reload to try the interactive model again.</p>`;
    console.error("Three.js is unavailable; interactive model could not be created.");
    return;
  }

  try {
    const THREE = window.THREE;
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(Math.max(1, stage.clientWidth), 310, false);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, Math.max(1, stage.clientWidth) / 310, 0.1, 100);
    camera.position.set(6.6, 5.4, 8.2);
    camera.lookAt(0, 0.8, 0);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x9aabc0, 2.1));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4, 8, 5);
    keyLight.castShadow = true;
    scene.add(keyLight);
    scene.add(new THREE.GridHelper(8, 8, 0x9eb5c9, 0xd9e4ed));
    const axes = new THREE.AxesHelper(3.3);
    scene.add(axes);
    const axisLabels = new THREE.Group();
    scene.add(axisLabels);
    const group = new THREE.Group();
    scene.add(group);
    const resizeObserver = new ResizeObserver(() => {
      const width = Math.max(1, stage.clientWidth);
      const height = Math.max(240, canvas.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      drawThreeModel();
    });
    activeThreeModel = { chapterId: chapter.id, renderer, scene, camera, group, canvas, stage, resizeObserver, initialCamera: new THREE.Vector3(6.6, 5.4, 8.2) };
    buildThreeModel(chapter, value);
    addThreeLabel("X · FEATURE", [3.65, 0, 0], "#b9453c", axisLabels);
    addThreeLabel("Y · VALUE", [0, 3.65, 0], "#278554", axisLabels);
    addThreeLabel("Z · CONTEXT", [0, 0, 3.65], "#326ac4", axisLabels);
    drawThreeModel();
    resizeObserver.observe(stage);

    let dragging = false;
    let previous = { x: 0, y: 0 };
    canvas.addEventListener("pointerdown", (event) => {
      dragging = true;
      previous = { x: event.clientX, y: event.clientY };
      canvas.setPointerCapture(event.pointerId);
    });
    canvas.addEventListener("pointermove", (event) => {
      if (!dragging || !activeThreeModel) return;
      group.rotation.y += (event.clientX - previous.x) * 0.009;
      group.rotation.x += (event.clientY - previous.y) * 0.009;
      previous = { x: event.clientX, y: event.clientY };
      drawThreeModel();
    });
    canvas.addEventListener("pointerup", () => { dragging = false; });
    canvas.addEventListener("pointercancel", () => { dragging = false; });
    canvas.addEventListener("wheel", (event) => {
      event.preventDefault();
      camera.position.multiplyScalar(event.deltaY < 0 ? 0.9 : 1.1);
      drawThreeModel();
    }, { passive: false });
    canvas.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") group.rotation.y -= 0.12;
      else if (event.key === "ArrowRight") group.rotation.y += 0.12;
      else if (event.key === "ArrowUp") group.rotation.x -= 0.12;
      else if (event.key === "ArrowDown") group.rotation.x += 0.12;
      else if (event.key === "+" || event.key === "=") camera.position.multiplyScalar(0.9);
      else if (event.key === "-") camera.position.multiplyScalar(1.1);
      else return;
      event.preventDefault();
      drawThreeModel();
    });
    stage.querySelectorAll("[data-model-action]").forEach((button) => button.addEventListener("click", () => {
      const action = button.dataset.modelAction;
      if (action === "rotate-left") group.rotation.y -= 0.22;
      else if (action === "rotate-right") group.rotation.y += 0.22;
      else if (action === "zoom-in") camera.position.multiplyScalar(0.88);
      else if (action === "zoom-out") camera.position.multiplyScalar(1.12);
      else if (action === "reset") {
        group.rotation.set(0, 0, 0);
        camera.position.copy(activeThreeModel.initialCamera);
        camera.lookAt(0, 0.8, 0);
      }
      drawThreeModel();
    }));
  } catch (error) {
    console.error("Could not initialize the interactive 3D model.", error);
    stage.innerHTML = `<p class="model-error" role="alert">The interactive 3D model could not start in this browser. The worked example, labeled values, and text explanation are still available.</p>`;
  }
}

const codeOutputs = {
  "ai-foundations": ["True", "Uses only Python's standard library."],
  "data-learning": ["0.37", "Uses only Python's standard library; one gradient update on three toy trips."],
  "math-toolkit": ["265", "Uses only Python's standard library."],
  "supervised-learning": ["0.802", "Uses only Python's standard library."],
  "unsupervised-learning": ["1 → 2\n2 → 2\n3 → 2\n9 → 9\n10 → 9", "Uses only Python's standard library."],
  "neural-networks": ["0.5", "Uses only Python's standard library."],
  "computer-vision": ["[3, 2, 1]", "Uses only Python's standard library."],
  "training-optimization": ["2.97", "Uses only Python's standard library; the value approaches 3 after 20 updates."],
  "reinforcement-learning": ["0.92", "Uses only Python's standard library."],
  "language-models": ["One of: Paris, a city, unknown", "The sample is random; a trained language model is not implemented by this short snippet."],
  "retrieval-generation": ["0.8", "Uses only Python's standard library."],
  "generative-ai": ["Task: Explain [concept].\nAudience: A curious beginner.\nContext: Use [everyday analogy].\nFormat: 3 short steps, then 1 caveat.\nIf unsure, say what should be verified.", "Uses only Python's standard library; prompting alone does not call a model."],
  "evaluation-testing": ["A classification report for the held-out examples", "Requires scikit-learn, a fitted model, and prepared features/labels."],
  "responsible-ai": ["0.8 0.67", "Uses only Python's standard library."],
  "build-with-ai": ["photosynthesis notes → review · linear algebra review → math", "Uses only Python's standard library."],
  "deployment-monitoring": ["Review errors and activate fallback · Availability: 99.7%", "Uses only Python's standard library."]
};

function openChapter(index) {
  if (!Number.isInteger(index) || index < 0 || index >= chapters.length) return;
  state.activeIndex = index;
  const chapter = chapters[index];
  document.getElementById("breadcrumb-current").textContent = chapter.short;
  document.getElementById("lesson-position").textContent = `CHAPTER ${String(index + 1).padStart(2, "0")} / ${String(chapters.length).padStart(2, "0")}`;
  document.getElementById("lesson-category").textContent = chapter.category.toUpperCase();
  document.getElementById("lesson-title").textContent = chapter.title;
  document.getElementById("lesson-subtitle").textContent = chapter.subtitle;
  document.getElementById("lesson-level").textContent = chapter.level;
  document.getElementById("lesson-time").textContent = `◷  ${chapter.duration}`;
  document.getElementById("lesson-intuition").innerHTML = chapter.intuition;
  document.getElementById("lesson-example").innerHTML = `<div class="example-label">${escapeHTML(chapter.exampleLabel)}</div><p>${escapeHTML(chapter.example)}</p>`;
  renderLessonSupplement(chapter);
  renderMathWalkthrough(chapter);
  const [output, requirements] = codeOutputs[chapter.id];
  document.getElementById("lesson-code").innerHTML = `<div class="code-toolbar"><span>PYTHON · TEACHING EXAMPLE</span><button type="button" id="copy-code">Copy code</button></div><pre><code>${escapeHTML(chapter.code)}</code></pre><div class="expected-output"><strong>Expected output</strong><pre class="code-output">${escapeHTML(output)}</pre><p>${escapeHTML(requirements)}</p></div>`;
  renderExplore(chapter);
  document.getElementById("previous-button").disabled = index === 0;
  document.getElementById("previous-button").style.opacity = index === 0 ? ".45" : "1";
  document.getElementById("next-button").innerHTML = index === chapters.length - 1 ? "Finish chapter &nbsp;✓" : "Next chapter &nbsp;→";
  setView("lesson");
  if (typeof window.renderMathInElement === "function") {
    window.renderMathInElement(document.getElementById("lesson-content-article"), {
      delimiters: [{ left: "$$", right: "$$", display: true }, { left: "$", right: "$", display: false }],
      throwOnError: false
    });
  }
}

function renderExplore(chapter) {
  const explore = chapter.explore;
  render3DModel(chapter, explore.type === "slider" ? explore.value : 0);
  let control;
  if (explore.type === "slider") {
    control = `<div class="control-line"><label for="explore-range">${escapeHTML(explore.label)}</label><output id="explore-value">${explore.value}${escapeHTML(explore.suffix)}</output></div><input id="explore-range" type="range" min="${explore.min}" max="${explore.max}" value="${explore.value}" aria-label="${escapeHTML(explore.label)}"><div class="explore-formula" id="explore-formula" aria-live="polite"></div><div class="interactive-result" id="explore-result" aria-live="polite"></div>`;
  } else {
    control = `<div class="interactive-result">${escapeHTML(chapter.exploreResult())}</div>`;
  }
  document.getElementById("lesson-explore").innerHTML = `<p>${escapeHTML(chapter.exploreIntro)}</p><div class="interactive-control">${control}</div>`;
  const slider = document.getElementById("explore-range");
  if (slider) {
    const update = () => {
      const value = Number(slider.value);
      document.getElementById("explore-value").textContent = `${value}${explore.suffix}`;
      document.getElementById("explore-formula").textContent = exploreEquation(chapter, value);
      document.getElementById("explore-result").textContent = chapter.exploreResult(value);
      updateThreeModel(chapter, value);
    };
    slider.addEventListener("input", update);
    update();
  }
}

function exploreEquation(chapter, value) {
  const sigmoid = (x) => 1 / (1 + Math.exp(-x));
  switch (chapter.id) {
    case "ai-foundations": return `Training examples n = ${value}; diversity and label quality affect what the model can learn.`;
    case "data-learning": return `ŷ = distance × rate = ${value} km × 3 min/km = ${value * 3} min`;
    case "math-toolkit": return `ŷ = 3 × ${value} + 10 × 2 + 5 = ${value * 3 + 25} score-units`;
    case "supervised-learning": return `σ(${value}) = 1 / (1 + exp(−(${value}))) ≈ ${sigmoid(value).toFixed(3)}`;
    case "unsupervised-learning": return `d(point, 2) = ${Math.abs(value - 2)}; d(point, 9) = ${Math.abs(value - 9)} → nearest centre ${Math.abs(value - 2) <= Math.abs(value - 9) ? 2 : 9}`;
    case "neural-networks": {
      const score = value * 0.7 - 0.4 - 0.5;
      return `z = 0.7 × ${value} + 0.4 × (−1) − 0.5 = ${score.toFixed(1)}; ReLU(z) = ${Math.max(0, score).toFixed(1)}`;
    }
    case "computer-vision": return `Convolution response = ${value} × 1 + 2 × 1 = ${value + 2}`;
    case "training-optimization": {
      const eta = value / 100;
      let weight = 0;
      for (let step = 0; step < 12; step += 1) weight -= eta * 2 * (weight - 3);
      return `wₜ₊₁ = wₜ − η·2(wₜ−3); after 12 steps with η=${eta.toFixed(2)}, w≈${weight.toFixed(2)}`;
    }
    case "reinforcement-learning": return `Target = r + γV(s′) = 1 + ${(value / 100).toFixed(2)} × 4 = ${(1 + value / 100 * 4).toFixed(2)}`;
    case "language-models": return `Single-token loss = −ln(p) = −ln(${(value / 100).toFixed(2)}) ≈ ${(-Math.log(value / 100)).toFixed(3)} nats`;
    case "retrieval-generation": return `cos(q,d) = q·d/(‖q‖‖d‖) = ${(value / 100).toFixed(2)} for these unit vectors`;
    case "generative-ai": {
      const temperature = value / 10;
      return `p(top) = σ(1/T) = σ(1/${temperature.toFixed(1)}) ≈ ${(sigmoid(1 / temperature) * 100).toFixed(1)}%`;
    }
    case "evaluation-testing": {
      const precision = value / 100;
      const recall = 0.6;
      return `F₁ = 2PR/(P+R) = 2×${precision.toFixed(2)}×0.60/(${precision.toFixed(2)}+0.60) ≈ ${(2 * precision * recall / (precision + recall)).toFixed(3)}`;
    }
    case "responsible-ai": {
      const recall = 8 / (8 + value);
      return `Recall = TP/(TP+FN) = 8/(8+${value}) = ${(recall * 100).toFixed(1)}%`;
    }
    case "build-with-ai": return `Accuracy = correct/total = ${value}/20 = ${(value / 20 * 100).toFixed(0)}%`;
    case "deployment-monitoring": return `Availability = successful/total = ${value}/1000 = ${(value / 10).toFixed(1)}%`;
    default: return "";
  }
}

function markComplete() {
  const chapter = chapters[state.activeIndex];
  if (!state.completed.includes(chapter.id)) {
    state.completed.push(chapter.id);
    saveProgress();
    updateProgress();
    showToast("Chapter complete — nicely done!");
  }
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function searchChapters(query) {
  const term = query.trim().toLowerCase();
  if (!term) return [];
  return chapters.filter((chapter) => {
    const detail = learningContent.lessons[chapter.id];
    return `${chapter.title} ${chapter.category} ${chapter.summary} ${chapter.intuition} ${chapter.example} ${chapter.mathIntro} ${detail.formal} ${detail.goals.join(" ")} ${detail.terms.flat().join(" ")}`.toLowerCase().includes(term);
  });
}

document.addEventListener("click", async (event) => {
  const viewLink = event.target.closest("[data-view]");
  if (viewLink) { setView(viewLink.dataset.view); return; }
  const quizOption = event.target.closest("[data-quiz-choice]");
  if (quizOption) {
    const detail = learningContent.lessons[chapters[state.activeIndex].id];
    const options = document.querySelectorAll(".quiz-option");
    const selected = Number(quizOption.dataset.quizChoice);
    options.forEach((option, index) => {
      option.disabled = true;
      if (index === detail.quiz.answer) option.classList.add("correct");
      else if (index === selected) option.classList.add("incorrect");
    });
    document.getElementById("quiz-feedback").textContent =
      `${selected === detail.quiz.answer ? "Correct. " : "Not quite. "}${detail.quiz.explanation}`;
    return;
  }
  if (event.target.closest("#bookmark-button")) {
    const chapter = chapters[state.activeIndex];
    state.bookmarks = state.bookmarks.includes(chapter.id)
      ? state.bookmarks.filter((id) => id !== chapter.id)
      : [...state.bookmarks, chapter.id];
    saveBookmarks();
    updateBookmarkButton(chapter);
    updateProgress();
    showToast(state.bookmarks.includes(chapter.id) ? "Lesson bookmarked." : "Bookmark removed.");
    return;
  }
  const chapterLink = event.target.closest("[data-chapter]");
  if (chapterLink) { openChapter(Number(chapterLink.dataset.chapter)); return; }
  if (event.target.closest("#copy-code")) {
    try {
      await navigator.clipboard.writeText(chapters[state.activeIndex].code);
      showToast("Code copied to clipboard.");
    } catch (error) {
      console.warn("Could not copy the code sample.", error);
      showToast("Clipboard access is unavailable in this browser.");
    }
  }
});

const searchBox = document.querySelector(".search-box");
searchBox.addEventListener("click", () => {
  if (window.matchMedia("(max-width: 760px)").matches) {
    searchBox.classList.add("expanded");
    document.getElementById("search-input").focus();
  }
});
document.getElementById("search-input").addEventListener("blur", (event) => {
  if (!event.target.value.trim() && window.matchMedia("(max-width: 760px)").matches) searchBox.classList.remove("expanded");
});
document.getElementById("search-input").addEventListener("input", (event) => {
  const query = event.target.value.trim();
  const results = searchChapters(query);
  if (event.target.value.trim() && results.length) {
    setView("curriculum");
    const ids = new Set(results.map((chapter) => chapter.id));
    document.querySelectorAll(".curriculum-row").forEach((row) => {
      row.style.display = ids.has(chapters[Number(row.dataset.chapter)].id) ? "" : "none";
    });
  } else if (query && glossary.some(([term, definition]) => `${term} ${definition}`.toLowerCase().includes(query.toLowerCase()))) {
    setView("glossary");
    document.getElementById("glossary-search").value = query;
    renderGlossary(query);
  } else if (query && learningContent.interviews.some((item) => `${item.topic} ${item.question} ${item.scenario}`.toLowerCase().includes(query.toLowerCase()))) {
    setView("interviews");
    document.getElementById("interview-search").value = query;
    renderInterviewQuestions();
  } else if (event.target.value.trim()) {
    setView("curriculum");
    document.getElementById("curriculum-list").innerHTML = `<div class="curriculum-group"><div class="group-header"><span class="group-dot"></span><h2>No chapters found</h2></div><div class="curriculum-row"><span class="row-index">?</span><span class="row-text"><strong>Try another search</strong><span>Search for topics such as “probability”, “neural networks”, or “language models”.</span></span></div></div>`;
  } else if (state.view === "curriculum") renderCurriculum();
});

document.getElementById("glossary-search").addEventListener("input", (event) => renderGlossary(event.target.value));
document.querySelectorAll(".diff-btn").forEach((button) => button.addEventListener("click", () => {
  state.difficulty = button.dataset.diff;
  document.querySelectorAll(".diff-btn").forEach((item) => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-pressed", String(active));
  });
  document.getElementById("curriculum-difficulty-select").value = state.difficulty;
  setView("curriculum");
  renderCurriculum();
}));
document.getElementById("curriculum-difficulty-select").addEventListener("change", (event) => {
  state.difficulty = event.target.value;
  document.querySelectorAll(".diff-btn").forEach((button) => {
    const active = button.dataset.diff === state.difficulty;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  renderCurriculum();
});
document.getElementById("menu-button").addEventListener("click", () => document.getElementById("sidebar").classList.toggle("open"));
document.getElementById("sidebar-close").addEventListener("click", () => document.getElementById("sidebar").classList.remove("open"));
document.getElementById("help-button").addEventListener("click", () => { document.getElementById("about-modal").hidden = false; });
document.getElementById("close-modal").addEventListener("click", () => { document.getElementById("about-modal").hidden = true; });
document.getElementById("modal-start").addEventListener("click", () => { document.getElementById("about-modal").hidden = true; setView("curriculum"); });
document.getElementById("previous-button").addEventListener("click", () => openChapter(state.activeIndex - 1));
document.getElementById("next-button").addEventListener("click", () => {
  markComplete();
  if (state.activeIndex < chapters.length - 1) openChapter(state.activeIndex + 1);
  else showToast("You’ve explored every chapter. Keep asking great questions!");
});
document.getElementById("back-button").addEventListener("click", () => setView("curriculum"));
document.getElementById("continue-button").addEventListener("click", () => {
  const index = chapters.findIndex((chapter) => !state.completed.includes(chapter.id));
  openChapter(index === -1 ? 0 : index);
});
document.getElementById("resume-button").addEventListener("click", () => {
  const index = chapters.findIndex((chapter) => !state.completed.includes(chapter.id));
  openChapter(index === -1 ? 0 : index);
});
document.getElementById("about-modal").addEventListener("click", (event) => {
  if (event.target.id === "about-modal") event.currentTarget.hidden = true;
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.getElementById("search-input").focus();
  }
  if (event.key === "Escape") {
    document.getElementById("about-modal").hidden = true;
    document.getElementById("sidebar").classList.remove("open");
  }
  if (event.target.matches("[data-chapter]") && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    openChapter(Number(event.target.dataset.chapter));
  }
});

renderGlossary();
renderBibliography();
initializeInterviewView();
updateProgress();

const networkScene = document.getElementById("network-scene");
const heroArt = document.querySelector(".hero-art");
heroArt.addEventListener("pointermove", (event) => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const bounds = heroArt.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  networkScene.style.setProperty("--scene-rotate-y", `${(-12 + x * 14).toFixed(1)}deg`);
  networkScene.style.setProperty("--scene-rotate-x", `${(5 - y * 10).toFixed(1)}deg`);
});
heroArt.addEventListener("pointerleave", () => {
  networkScene.style.setProperty("--scene-rotate-y", "-12deg");
  networkScene.style.setProperty("--scene-rotate-x", "5deg");
});
