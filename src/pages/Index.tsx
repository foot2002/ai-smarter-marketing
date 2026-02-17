import {
  Star,
  Clock,
  HelpCircle,
  DollarSign,
  MessageSquare,
  Search,
  FileText,
  Film,
  Megaphone,
  Instagram,
  ArrowRight,
  CheckCircle,
  BarChart3,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import ContactSection from "@/components/ContactSection";
import heroBg from "@/assets/hero-bg.jpg";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { useTypingAnimation } from "@/hooks/use-typing-animation";

const scrollToContact = () => {
  document.getElementById("contact-section")?.scrollIntoView({ behavior: "smooth" });
};

/* ───── Hero ───── */
const HeroSection = () => {
  const fullText = "가게 리뷰를 자동 마케팅으로 바꿔보세요.";
  const highlightStart = fullText.indexOf("자동 마케팅");
  const highlightEnd = highlightStart + "자동 마케팅".length;
  
  const { displayedText, isTyping } = useTypingAnimation({
    text: fullText,
    speed: 100,
    delay: 3000,
    loop: true,
  });

  // 타이핑 애니메이션에 따라 텍스트를 렌더링
  const renderTypingText = () => {
    const cursor = isTyping ? <span className="typing-cursor">|</span> : null;
    
    if (displayedText.length <= highlightStart) {
      // 강조 부분 이전
      return (
        <>
          {displayedText}
          {cursor}
        </>
      );
    } else if (displayedText.length <= highlightEnd) {
      // 강조 부분
      const beforeHighlight = fullText.slice(0, highlightStart);
      const highlightPart = displayedText.slice(highlightStart);
      return (
        <>
          {beforeHighlight}
          <span className="text-purple-300">{highlightPart}</span>
          {cursor}
        </>
      );
    } else {
      // 강조 부분 이후
      const beforeHighlight = fullText.slice(0, highlightStart);
      const highlightPart = fullText.slice(highlightStart, highlightEnd);
      const afterHighlight = displayedText.slice(highlightEnd);
      return (
        <>
          {beforeHighlight}
          <span className="text-purple-300">{highlightPart}</span>
          {afterHighlight}
          {cursor}
        </>
      );
    }
  };

  return (
    <section
      className="relative pt-32 pb-24 overflow-hidden"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-purple-900/80 via-purple-800/70 to-purple-950/90" />

      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-white drop-shadow-lg min-h-[1.2em]">
          {renderTypingText()}
        </h1>
        <p className="text-lg md:text-xl text-purple-100/90 max-w-2xl mx-auto mb-10">
          AI SMater가 리뷰를 분석해 블로그, 인스타그램, 숏폼 영상 콘텐츠를 즉시 만들어 드립니다.
          사장님은 가게 운영에만 집중하세요.
        </p>
        <Button
          size="lg"
          className="text-lg px-8 py-6 shadow-xl bg-purple-500 hover:bg-purple-400 text-white border-none"
          onClick={scrollToContact}
        >
          문의하기
        </Button>

        {/* Flow diagram */}
        <div className="mt-16 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-6">
          {[
            { icon: Star, label: "고객 리뷰" },
            { icon: Search, label: "AI 분석" },
            { icon: FileText, label: "마케팅 콘텐츠" },
          ].map((step, i) => (
            <div key={i} className="flex items-center gap-4 md:gap-6">
              <div className="flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/20">
                  <step.icon className="h-8 w-8 text-purple-200" />
                </div>
                <span className="text-sm font-medium text-purple-100">{step.label}</span>
              </div>
              {i < 2 && <ArrowRight className="h-5 w-5 text-purple-300/70 hidden md:block" />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ───── Problem ───── */
const ProblemSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const pains = [
    { icon: Clock, title: "콘텐츠 쓸 시간이 없어요", desc: "가게 운영만으로도 하루가 부족합니다." },
    { icon: HelpCircle, title: "SNS에 뭘 올려야 할지 모르겠어요", desc: "매번 고민만 하다 지나가고 있진 않나요?" },
    { icon: DollarSign, title: "마케팅 대행사는 너무 비싸요", desc: "월 수십만 원의 대행비, 부담스럽습니다." },
    { icon: MessageSquare, title: "리뷰가 쌓여만 가고 있어요", desc: "소중한 고객 리뷰를 활용하지 못하고 있습니다." },
  ];

  return (
    <section ref={ref} className={`py-20 scroll-animate ${isVisible ? 'visible' : ''}`}>
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          리뷰는 있는데, 매출로 이어지고 있나요?
        </h2>
        <p className="text-muted-foreground text-center mb-12 max-w-xl mx-auto">
          많은 사장님들이 같은 고민을 하고 계십니다.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {pains.map((p, i) => (
            <Card 
              key={i} 
              className={`text-center border-none shadow-md hover:shadow-lg transition-shadow scroll-animate ${isVisible ? 'visible' : ''}`}
              style={isVisible ? { transitionDelay: `${(i + 1) * 100}ms` } : undefined}
            >
              <CardContent className="pt-8 pb-6 px-6">
                <div className="w-12 h-12 rounded-xl bg-destructive/10 flex items-center justify-center mx-auto mb-4">
                  <p.icon className="h-6 w-6 text-destructive" />
                </div>
                <h3 className="font-semibold mb-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground">{p.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ───── Solution ───── */
const SolutionSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const steps = [
    { num: "01", icon: Star, title: "리뷰 자동 수집", desc: "네이버 플레이스, 배달앱, 구글 리뷰 등에서 자동으로 리뷰를 수집합니다." },
    { num: "02", icon: Search, title: "AI 키워드 & 감성 분석", desc: "리뷰 속 핵심 키워드와 고객 감성을 AI가 분석합니다." },
    { num: "03", icon: Zap, title: "마케팅 콘텐츠 자동 생성", desc: "블로그, 인스타, 숏폼, 광고 카피까지 바로 발행 가능한 콘텐츠를 만들어 드립니다." },
  ];

  return (
    <section ref={ref} className={`py-20 bg-secondary/40 scroll-animate ${isVisible ? 'visible' : ''}`}>
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          3단계로 끝나는 AI 마케팅
        </h2>
        <p className="text-muted-foreground text-center mb-12 max-w-xl mx-auto">
          복잡한 마케팅, AI SMater가 간단하게 해결합니다.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((s, i) => (
            <div 
              key={i} 
              className={`text-center scroll-animate ${isVisible ? 'visible' : ''}`}
              style={isVisible ? { transitionDelay: `${(i + 1) * 100}ms` } : undefined}
            >
              <span className="text-5xl font-extrabold text-primary/20">{s.num}</span>
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mt-2 mb-4">
                <s.icon className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ───── Content Examples ───── */
const ContentExamplesSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const examples = [
    { icon: FileText, title: "블로그 포스트", sample: '"강남역 맛집 숨은 보석! 고객 리뷰가 증명하는 우리 가게 시그니처 메뉴 TOP3"' },
    { icon: Instagram, title: "인스타그램 게시물", sample: '"오늘도 감사한 리뷰 💛 고객님이 말씀하신 그 메뉴, 직접 확인해보세요! #맛집추천"' },
    { icon: Film, title: "숏폼 영상 스크립트", sample: '"[Hook] 리뷰 500개 넘은 이 가게의 비밀? [Body] 고객들이 직접 말하는 인기 메뉴..."' },
    { icon: Megaphone, title: "광고 카피", sample: '"리뷰 평점 4.9! 500명이 선택한 시그니처 라떼, 지금 첫 방문 20% 할인"' },
  ];

  return (
    <section ref={ref} className={`py-20 scroll-animate ${isVisible ? 'visible' : ''}`}>
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          이런 콘텐츠가 자동으로 만들어집니다
        </h2>
        <p className="text-muted-foreground text-center mb-12 max-w-xl mx-auto">
          리뷰 데이터 기반으로 생성된 실제 콘텐츠 예시입니다.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {examples.map((e, i) => (
            <Card 
              key={i} 
              className={`overflow-hidden hover:shadow-lg transition-shadow scroll-animate ${isVisible ? 'visible' : ''}`}
              style={isVisible ? { transitionDelay: `${(i + 1) * 100}ms` } : undefined}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <e.icon className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className="font-semibold">{e.title}</h3>
                </div>
                <p className="text-sm text-muted-foreground italic leading-relaxed">{e.sample}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ───── Trust ───── */
const TrustSection = () => {
  const { ref, isVisible } = useScrollAnimation();
  const testimonials = [
    { name: "김민수 사장님", biz: "강남 카페", quote: "매일 블로그 쓰느라 고생했는데, 이제 리뷰만 쌓이면 콘텐츠가 자동으로 나옵니다. 매출이 눈에 띄게 올랐어요." },
    { name: "박지영 원장님", biz: "피부과 클리닉", quote: "SNS 마케팅을 대행사에 맡기면 월 100만 원이었는데, AI SMater로 월 4만 원에 더 좋은 결과를 얻고 있어요." },
    { name: "이준호 사장님", biz: "삼성동 음식점", quote: "숏폼 스크립트까지 자동으로 만들어줘서 릴스 조회수가 3배나 늘었습니다." },
  ];

  const metrics = [
    { value: "90%", label: "콘텐츠 제작 시간 절감" },
    { value: "3배", label: "포스팅 빈도 증가" },
  ];

  const faqs = [
    { q: "AI SMater는 어떤 리뷰 플랫폼을 지원하나요?", a: "네이버 플레이스, 배달의민족, 요기요, 쿠팡이츠, 구글 리뷰 등 주요 플랫폼을 모두 지원합니다." },
    { q: "콘텐츠 품질은 어떤가요?", a: "GPT 기반 AI가 리뷰의 핵심을 파악해 자연스러운 마케팅 문구를 생성합니다. 직접 수정도 가능합니다." },
    { q: "설정이 어렵지 않나요?", a: "가입 후 가게 정보만 입력하면 바로 사용할 수 있습니다. 별도의 기술 지식이 필요 없습니다." },
    { q: "무료 플랜으로도 충분한가요?", a: "월 5건의 콘텐츠를 무료로 체험하실 수 있습니다. 더 많은 콘텐츠가 필요하시면 Growth 플랜을 추천합니다." },
    { q: "환불이 가능한가요?", a: "결제 후 7일 이내 미사용 시 전액 환불이 가능합니다. 부분 사용 시에도 잔여 기간에 대해 환불해 드립니다." },
  ];

  return (
    <section ref={ref} className={`py-20 bg-secondary/40 scroll-animate ${isVisible ? 'visible' : ''}`}>
      <div className="container mx-auto px-4">
        {/* Metrics */}
        <div className="flex flex-col sm:flex-row justify-center gap-8 mb-16">
          {metrics.map((m, i) => (
            <div 
              key={i} 
              className={`text-center scroll-animate ${isVisible ? 'visible' : ''}`}
              style={isVisible ? { transitionDelay: `${(i + 1) * 100}ms` } : undefined}
            >
              <p className="text-5xl font-extrabold text-primary">{m.value}</p>
              <p className="text-muted-foreground mt-1">{m.label}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">고객 후기</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <Card 
              key={i} 
              className={`border-none shadow-md scroll-animate ${isVisible ? 'visible' : ''}`}
              style={isVisible ? { transitionDelay: `${(i + 1) * 100}ms` } : undefined}
            >
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">"{t.quote}"</p>
                <p className="font-semibold text-sm">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.biz}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* FAQ */}
        <h2 className="text-3xl font-bold text-center mb-8">자주 묻는 질문</h2>
        <Accordion type="single" collapsible className="max-w-2xl mx-auto">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`faq-${i}`}>
              <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

/* ───── Main Page ───── */
const Index = () => (
  <main className="pt-16">
    <HeroSection />
    <ProblemSection />
    <SolutionSection />
    <ContentExamplesSection />
    <TrustSection />
    <ContactSection />
  </main>
);

export default Index;
