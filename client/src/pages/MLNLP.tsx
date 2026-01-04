import PageLayout from "@/components/PageLayout";
import ContentPage from "@/components/ContentPage";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, FileText, Layers, MessageSquare, Tags, Settings, Zap } from "lucide-react";
import TLDRBox from "@/components/TLDRBox";

export default function MLNLP() {
  return (
    <PageLayout>
      <ContentPage
        title="Chapter 28: Natural Language Processing (NLP)"
        subtitle="Represent, understand, and generate human language for classification, search, translation, and dialogue."
        badge="Specialized Topics"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Machine Learning", href: "/ml" },
          { label: "NLP", href: "/ml/nlp" },
        ]}
      >
        <TLDRBox points={[
          "BoW/TF-IDF: classic sparse representations, lose word order",
          "Embeddings: dense vectors capturing semantic/syntactic relationships",
          "Topic modeling: LDA discovers latent topics as word distributions",
          "Sequence models: RNNs/LSTMs for order, Transformers for long-range attention"
        ]} />

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">28.1 Text Representation Fundamentals</h2>
          
          <Card className="border-blue-500/30 bg-blue-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-400" />
                From Raw Text to Features
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3">
                Traditional pipelines convert text to <span className="font-medium text-foreground">tokens</span> (words, subwords, characters), normalize (lowercasing, stemming/lemmatization), and remove noise (punctuation, stopwords).
              </p>
              <div className="grid gap-2 md:grid-cols-2 text-sm">
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Bag-of-Words (BoW):</span>
                  <span className="text-muted-foreground"> counts of tokens; ignores order</span>
                </div>
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">TF-IDF:</span>
                  <span className="text-muted-foreground"> reweights by term rarity to emphasize discriminative words</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-orange-500/30 bg-orange-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Limits of BoW/TF-IDF</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Lose word order and context information</li>
                <li>Produce high-dimensional sparse vectors, may require dimensionality reduction</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">28.2 Word and Document Embeddings</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Layers className="w-5 h-5 text-emerald-400" />
                Dense Vector Representations
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">
                Embeddings map words or documents to <span className="font-medium text-foreground">low-dimensional dense vectors</span> such that similar tokens or texts are close in vector space.
              </p>
              <p className="text-xs text-muted-foreground">
                Learned embeddings capture semantic and syntactic relationships beyond simple co-occurrence counts.
              </p>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2">
            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Word-Level Embeddings</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Classic word vector methods encode relationships such that <span className="font-medium text-foreground">similar words cluster together</span> in vector space.
                </p>
              </CardContent>
            </Card>

            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Document/Sentence Embeddings</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Aggregate or directly learn vector representations for longer texts, enabling <span className="font-medium text-foreground">similarity search, clustering, and classification</span>.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">28.3 Topic Modeling</h2>
          
          <Card className="border-purple-500/30 bg-purple-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Tags className="w-5 h-5 text-purple-400" />
                Goal
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Uncover <span className="font-medium text-foreground">latent "topics"</span> in a corpus, where each topic is a distribution over words and each document is a mixture of topics.
              </p>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">LDA (Latent Dirichlet Allocation)</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Probabilistic model where documents are generated by sampling <span className="font-medium text-foreground">topic proportions</span> and then words from topic distributions.
                </p>
              </CardContent>
            </Card>

            <Card className="border-blue-500/30 bg-blue-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Matrix Factorization Style</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Approximate the term-document matrix with lower-dimensional factors representing <span className="font-medium text-foreground">topics and document loadings</span>.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="border-emerald-500/30 bg-emerald-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Applications</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Exploratory analysis of large text corpora</li>
                <li>Feature generation for classification, recommendation, and search</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">28.4 Sequence Models for NLP</h2>
          
          <Card className="border-blue-500/30 bg-blue-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Why Sequence Models?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Language is sequential: meaning depends on <span className="font-medium text-foreground">order and context</span>. Sequence models explicitly handle word order and dependencies across tokens.
              </p>
            </CardContent>
          </Card>

          <div className="grid gap-4 md:grid-cols-2 mb-4">
            <Card className="border-purple-500/30 bg-purple-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Recurrent and CNN Approaches</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">RNNs, LSTMs, GRUs:</span> process tokens one by one, maintain hidden states summarizing context</li>
                  <li><span className="font-medium text-foreground">CNNs over text:</span> temporal convolutions capture local n-gram patterns</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-cyan-500/30 bg-cyan-500/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Zap className="w-5 h-5 text-cyan-400" />
                  Attention and Transformers
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li><span className="font-medium text-foreground">Attention:</span> focus on relevant tokens across sequence for predictions</li>
                  <li><span className="font-medium text-foreground">Transformers:</span> self-attention layers model token relationships in parallel, backbone of modern NLP</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">28.5 Putting It Together: NLP Workflows and Tasks</h2>
          
          <Card className="border-emerald-500/30 bg-emerald-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-emerald-400" />
                Common Tasks
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid gap-2 md:grid-cols-3 text-sm">
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Classification:</span>
                  <span className="text-muted-foreground"> sentiment, spam, intent</span>
                </div>
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Sequence Labeling:</span>
                  <span className="text-muted-foreground"> POS tagging, NER</span>
                </div>
                <div className="p-2 rounded bg-background/50">
                  <span className="font-medium text-foreground">Seq-to-Seq:</span>
                  <span className="text-muted-foreground"> translation, summarization, QA</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-blue-500/30 bg-blue-500/5 mb-4">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Typical Workflow</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="px-2 py-1 rounded bg-blue-500/20 text-blue-300">Preprocess text</span>
                <span className="text-muted-foreground">→</span>
                <span className="px-2 py-1 rounded bg-purple-500/20 text-purple-300">Choose representation</span>
                <span className="text-muted-foreground">→</span>
                <span className="px-2 py-1 rounded bg-cyan-500/20 text-cyan-300">Train model</span>
                <span className="text-muted-foreground">→</span>
                <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300">Evaluate</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-purple-500/30 bg-purple-500/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Settings className="w-5 h-5 text-purple-400" />
                Design Patterns
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li><span className="font-medium text-foreground">Small datasets, simple tasks:</span> linear models with TF-IDF or static embeddings remain strong baselines</li>
                <li><span className="font-medium text-foreground">Richer semantics, sequence-heavy:</span> sequence models with learned embeddings and attention-based architectures</li>
              </ul>
            </CardContent>
          </Card>
        </section>

        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Key Takeaways</h2>
          
          <div className="grid gap-3">
            {[
              "BoW/TF-IDF: classic sparse representations, lose word order and context",
              "Embeddings: dense vectors capturing semantic/syntactic similarity",
              "Topic modeling (LDA): discover latent topics as distributions over words",
              "RNNs/LSTMs: process tokens sequentially, maintain hidden state for context",
              "Attention/Transformers: focus on relevant tokens, handle long-range dependencies",
              "Tasks: classification, sequence labeling (NER), seq-to-seq (translation, summarization)",
              "Simple tasks: TF-IDF + linear models; complex: sequence models with attention"
            ].map((takeaway, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-md bg-emerald-500/5 border border-emerald-500/20">
                <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <p className="text-sm text-foreground">{takeaway}</p>
              </div>
            ))}
          </div>
        </section>
      </ContentPage>
    </PageLayout>
  );
}
