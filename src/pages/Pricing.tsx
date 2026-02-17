import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const plans = [
  {
    name: "Starter",
    price: { monthly: "무료", yearly: "무료" },
    desc: "AI 마케팅을 처음 시작하는 사장님",
    badge: null,
    features: [
      "월 5건 콘텐츠 생성",
      "블로그 또는 SNS 택 1",
      "기본 템플릿 제공",
    ],
  },
  {
    name: "Growth",
    price: { monthly: "39,000", yearly: "31,200" },
    desc: "본격적으로 마케팅을 시작할 사장님",
    badge: "가장 인기",
    features: [
      "월 50건 콘텐츠 생성",
      "블로그 + 인스타그램 + Shorts",
      "AI 톤 & 스타일 커스터마이징",
      "예약 발행 기능",
    ],
  },
  {
    name: "Pro",
    price: { monthly: "79,000", yearly: "63,200" },
    desc: "마케팅을 완전 자동화할 사장님",
    badge: null,
    features: [
      "무제한 콘텐츠 생성",
      "리뷰 자동 연동",
      "광고 카피 생성기",
      "분석 리포트 제공",
      "전담 온보딩 지원",
    ],
  },
];

const faqs = [
  { q: "연간 결제 시 얼마나 할인되나요?", a: "연간 결제 시 월 요금 대비 20% 할인이 적용됩니다." },
  { q: "플랜 변경이 가능한가요?", a: "네, 언제든지 플랜을 업그레이드하거나 다운그레이드할 수 있습니다." },
  { q: "숨겨진 비용이 있나요?", a: "아닙니다. 표시된 가격 외에 추가 비용은 없습니다." },
  { q: "환불 정책은 어떻게 되나요?", a: "결제 후 7일 이내 미사용 시 전액 환불이 가능합니다." },
];

const Pricing = () => {
  const [yearly, setYearly] = useState(false);
  const navigate = useNavigate();

  const handleContact = () => {
    navigate("/#contact-section");
  };

  return (
    <main className="pt-28 pb-20">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-4">
          합리적인 요금제
        </h1>
        <p className="text-muted-foreground text-center mb-8 max-w-xl mx-auto">
          비즈니스 규모에 맞는 플랜을 선택하세요. 숨겨진 비용 없이 투명하게 운영됩니다.
        </p>

        {/* Toggle */}
        <div className="flex items-center justify-center gap-3 mb-12">
          <span className={`text-sm ${!yearly ? "font-semibold" : "text-muted-foreground"}`}>월간 결제</span>
          <Switch checked={yearly} onCheckedChange={setYearly} />
          <span className={`text-sm ${yearly ? "font-semibold" : "text-muted-foreground"}`}>
            연간 결제 <Badge variant="secondary" className="ml-1 text-xs">20% 할인</Badge>
          </span>
        </div>

        {/* Plan cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-16">
          {plans.map((plan) => {
            const isPopular = plan.badge !== null;
            return (
              <Card
                key={plan.name}
                className={`relative ${isPopular ? "border-primary shadow-lg ring-2 ring-primary/20" : "shadow-md"}`}
              >
                {isPopular && (
                  <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                    {plan.badge}
                  </Badge>
                )}
                <CardHeader className="text-center pb-2">
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{plan.desc}</p>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="my-6">
                    <span className="text-4xl font-extrabold">
                      {yearly ? plan.price.yearly : plan.price.monthly}
                    </span>
                    {plan.price.monthly !== "무료" && (
                      <span className="text-muted-foreground text-sm">원/월</span>
                    )}
                  </div>
                  <ul className="space-y-3 text-sm text-left mb-6">
                    {plan.features.map((f, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-primary mt-0.5 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    onClick={handleContact}
                    variant={isPopular ? "default" : "outline"}
                    className="w-full"
                  >
                    문의하기
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Policies */}
        <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground mb-16">
          <span>✓ 숨겨진 비용 없음</span>
          <span>✓ 언제든 플랜 변경 가능</span>
          <span>✓ 7일 이내 환불 보장</span>
        </div>

        {/* FAQ */}
        <h2 className="text-2xl font-bold text-center mb-8">자주 묻는 질문</h2>
        <Accordion type="single" collapsible className="max-w-2xl mx-auto mb-16">
          {faqs.map((f, i) => (
            <AccordionItem key={i} value={`faq-${i}`}>
              <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {/* Bottom CTA */}
        <div className="text-center">
          <Button size="lg" className="text-lg px-8 py-6" onClick={handleContact}>
            문의하기
          </Button>
        </div>
      </div>
    </main>
  );
};

export default Pricing;
